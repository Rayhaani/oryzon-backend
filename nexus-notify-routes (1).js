/* nexus-notify-routes.js — mountNotify(app, { admin, requireAuth }) */
module.exports = function mountNotify(app, opts) {
    const admin = opts.admin, col = n => admin.firestore().collection(n);
    const wrap = fn => (req, res) => Promise.resolve(fn(req, res)).catch(e => { console.error('notify error:', e && e.message); if (!res.headersSent) res.status(500).json({ error: 'Server error' }); });
    async function usernameOf(uid) { const s = await col('users').where('uid', '==', uid).limit(1).get(); return s.empty ? '' : s.docs[0].id.toLowerCase(); }
    app.get('/notifs', opts.requireAuth, wrap(async (req, res) => {
        const me = await usernameOf(req.uid); if (!me) return res.json({ items: [], unread: 0 });
        const s = await col('mkNotifs').where('to', '==', me).get();
        const all = s.docs.map(d => Object.assign({ id: d.id }, d.data())).sort((a, b) => b.ts - a.ts);
        res.json({ items: all.slice(0, 40).map(n => ({ id: n.id, type: n.type, title: n.title, body: n.body, link: n.link, ts: n.ts, read: !!n.read })), unread: all.filter(n => !n.read).length });
    }));
    app.post('/notifs/read', opts.requireAuth, wrap(async (req, res) => {
        const me = await usernameOf(req.uid); if (!me) return res.json({ ok: true, updated: 0 });
        const b = req.body || {}; let n = 0;
        if (b.all === true) { const s = await col('mkNotifs').where('to', '==', me).get(); for (const d of s.docs) if (!d.data().read) { await d.ref.update({ read: true }); n++; } }
        else for (const id of (Array.isArray(b.ids) ? b.ids : []).slice(0, 50)) { const r = col('mkNotifs').doc(String(id)), d = await r.get(); if (d.exists && d.data().to === me && !d.data().read) { await r.update({ read: true }); n++; } }
        res.json({ ok: true, updated: n });
    }));
};
