/* nexus-reports-routes.js — report a chat / seller / listing. Mount in server.js:
   const mountReports = require('./nexus-reports-routes'); mountReports(app, { admin, requireAuth, requireAdmin });
   Marketplace chats are not E2E: a chat report attaches the server-side thread (last 200) and admins can open any thread via /reports/admin/thread. */
const REASONS = ['scam', 'fake_item', 'abusive', 'prohibited', 'harassment', 'spam', 'other'];
module.exports = function mountReports(app, opts) {
    const admin = opts.admin, FV = admin.firestore.FieldValue, col = n => admin.firestore().collection(n);
    const str = (v, m) => String(v == null ? '' : v).trim().slice(0, m || 200), lc = s => String(s || '').toLowerCase().trim();
    const wrap = fn => (req, res) => Promise.resolve(fn(req, res)).catch(e => { console.error('reports error:', e && e.message); if (!res.headersSent) res.status(500).json({ error: 'Server error' }); });
    const notify = (to, o) => { try { if (opts.notify && to) Promise.resolve(opts.notify(to, o)).catch(() => {}); } catch (e) { /* ignore */ } };
    async function usernameOf(uid) { const s = await col('users').where('uid', '==', uid).limit(1).get(); return s.empty ? '' : s.docs[0].id; }

    app.post('/reports', opts.requireAuth, wrap(async (req, res) => {
        const b = req.body || {}, type = str(b.type, 10), reason = str(b.reason, 20), target = lc(str(b.target, 60));
        if (!['chat', 'seller', 'listing'].includes(type)) return res.status(400).json({ error: 'Bad type' });
        if (!REASONS.includes(reason)) return res.status(400).json({ error: 'Choose a reason' });
        if (!target) return res.status(400).json({ error: 'Missing user' });
        const me = await usernameOf(req.uid); if (!me) return res.status(403).json({ error: 'Account not found' });
        if (lc(me) === target) return res.status(400).json({ error: 'You cannot report yourself' });
        let messages = [];
        if (type === 'chat') {
            if (b.consent !== true) return res.status(400).json({ error: 'Consent is needed to include messages' });
            messages = (Array.isArray(b.messages) ? b.messages : []).slice(-5).map(m => ({ from: m && m.from === 'me' ? 'reporter' : 'other', text: str(m && m.text, 1000), ts: Number(m && m.ts) || 0 })).filter(m => m.text);
            /* marketplace chats are readable server-side: attach the real thread (last 200) instead of trusting the client copy */
            try { const th = await readThread(me, target, 200); if (th.length) messages = th.map(m => ({ from: lc(m.from) === lc(me) ? 'reporter' : 'other', text: m.text, ts: m.ts })); } catch (e) { console.warn('thread read failed', e.message); }
        }
        const since = Date.now() - 86400e3, mine = await col('userReports').where('reporter', '==', me).get();
        const recent = mine.docs.map(d => d.data()).filter(d => d.createdAt > since);
        if (recent.length >= 10) return res.status(429).json({ error: 'Too many reports today' });
        if (recent.some(d => d.target === target && d.type === type && d.productId === str(b.productId, 80))) return res.status(409).json({ error: 'You already reported this' });
        const ref = await col('userReports').add({ type, reason, target, reporter: me, reporterUid: req.uid, productId: str(b.productId, 80), details: str(b.details, 600), consent: type === 'chat', messages, status: 'open', createdAt: Date.now() });
        res.json({ ok: true, id: ref.id });
    }));

    /* marketplace room id = both usernames sorted, joined with ~biz~ (same as chat-market.js bizRoom) */
    async function readThread(a, b, limit) {
        const ids = Array.from(new Set([[a, b].sort().join('~biz~'), [lc(a), lc(b)].sort().join('~biz~')]));
        for (const id of ids) {
            const s = await col('personalChats').doc(id).collection('messages').orderBy('timestamp', 'desc').limit(limit || 200).get();
            if (s.empty) continue;
            return s.docs.reverse().map(d => { const x = d.data(); const t = x.encrypted ? '[older encrypted message]' : (x.text || x.caption || (x.type ? '[' + x.type + (x.mediaUrl ? ': ' + x.mediaUrl : '') + ']' : '')); return { from: x.senderId || '', text: str(t, 1500), ts: Number(x.timestamp) || 0 }; }).filter(m => m.text);
        }
        return [];
    }
    /* admin: open any marketplace conversation between two users (Alibaba-style Trust & Safety access) */
    app.get('/reports/admin/thread', opts.requireAuth, opts.requireAdmin, wrap(async (req, res) => {
        const a = str(req.query.a, 60), b = str(req.query.b, 60); if (!a || !b) return res.status(400).json({ error: 'Missing users' });
        res.json({ messages: await readThread(a, b, Math.min(500, Number(req.query.limit) || 200)) });
    }));
    app.get('/reports/admin', opts.requireAuth, opts.requireAdmin, wrap(async (req, res) => {
        const st = str(req.query.status, 12) || 'open', s = await col('userReports').get();
        const all = s.docs.map(d => Object.assign({ id: d.id }, d.data()));
        const counts = {}; all.forEach(r => { counts[r.status] = (counts[r.status] || 0) + 1; });
        const byTarget = {}; all.forEach(r => { byTarget[r.target] = (byTarget[r.target] || 0) + 1; });
        const list = all.filter(r => st === 'all' || r.status === st).sort((a, b) => b.createdAt - a.createdAt).slice(0, 100).map(r => Object.assign(r, { targetTotal: byTarget[r.target] || 1, reporterUid: undefined }));
        res.json({ reports: list, counts });
    }));
    app.post('/reports/admin/:id', opts.requireAuth, opts.requireAdmin, wrap(async (req, res) => {
        const a = str((req.body || {}).action, 12); if (!['dismiss', 'warn', 'actioned'].includes(a)) return res.status(400).json({ error: 'Bad action' });
        const ref = col('userReports').doc(req.params.id), d = await ref.get(); if (!d.exists) return res.status(404).json({ error: 'Not found' });
        await ref.update({ status: a === 'dismiss' ? 'dismissed' : 'resolved', action: a, note: str((req.body || {}).note, 400), resolvedAt: Date.now(), resolvedBy: req.uid });
        if (a === 'warn') notify(d.data().target, { type: 'warning', title: 'Warning from Nexus team', body: 'A report about your account was reviewed. Please follow the marketplace rules.', link: '' });
        if (a !== 'dismiss' && d.data().consent) await ref.update({ messages: [] });   // evidence not kept longer than needed
        res.json({ ok: true });
    }));
};
