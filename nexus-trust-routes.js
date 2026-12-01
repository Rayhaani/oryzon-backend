/* nexus-trust-routes.js — seller reviews + verified badge.
   Mount: require('./nexus-trust-routes')(app, { admin, requireAuth, requireAdmin });
   Firestore collections written ONLY by the server: reviews, sellerStats, verifyRequests, verifiedSellers (keep client rules closed; public reads go through these routes). */
module.exports = function mountTrust(app, opts) {
    const admin = opts.admin, col = n => admin.firestore().collection(n);
    const str = (v, m) => String(v == null ? '' : v).trim().slice(0, m || 200), lc = s => String(s || '').toLowerCase().trim();
    const wrap = fn => (req, res) => Promise.resolve(fn(req, res)).catch(e => { console.error('trust error:', e && e.message); if (!res.headersSent) res.status(500).json({ error: 'Server error' }); });
    async function usernameOf(uid) { const s = await col('users').where('uid', '==', uid).limit(1).get(); return s.empty ? '' : s.docs[0].id; }
    const rid = (a, b) => (lc(a) + '__' + lc(b)).replace(/[\/\s]/g, '_');

    async function recompute(seller) {
        const s = await col('reviews').where('seller', '==', seller).get();
        const live = s.docs.map(d => d.data()).filter(r => !r.removed);
        const sum = live.reduce((a, r) => a + r.stars, 0), count = live.length;
        const agg = { count, sum, avg: count ? Math.round(sum / count * 10) / 10 : 0, updatedAt: Date.now() };
        await col('sellerStats').doc(seller).set(agg); return agg;
    }

    /* ---------- reviews ---------- */
    app.post('/reviews', opts.requireAuth, wrap(async (req, res) => {
        const b = req.body || {}, seller = lc(str(b.seller, 60)), stars = Math.round(Number(b.stars));
        if (!seller) return res.status(400).json({ error: 'Missing seller' });
        if (!(stars >= 1 && stars <= 5)) return res.status(400).json({ error: 'Choose 1 to 5 stars' });
        const me = await usernameOf(req.uid); if (!me) return res.status(403).json({ error: 'Account not found' });
        if (lc(me) === seller) return res.status(400).json({ error: 'You cannot review yourself' });
        const su = await col('users').doc(seller).get(); if (!su.exists) return res.status(404).json({ error: 'Seller not found' });
        const room = await col('personalChats').doc([me, su.id].sort().join('~biz~')).get();      // same rule as before: you must have chatted with the seller
        if (!(room.exists && room.data().source === 'market')) return res.status(403).json({ error: 'Chat with the seller first, then you can review' });
        const id = rid(me, seller), ref = col('reviews').doc(id), old = await ref.get(), now = Date.now();
        if (!old.exists) {
            const mine = await col('reviews').where('reviewer', '==', me).get();
            if (mine.docs.filter(d => d.data().createdAt > now - 86400e3).length >= 10) return res.status(429).json({ error: 'Too many reviews today' });
        }
        const data = { seller, reviewer: me, reviewerUid: req.uid, stars, text: str(b.text, 500), productId: str(b.productId, 80), updatedAt: now, removed: false };
        if (old.exists) { await ref.update(data); } else { await ref.set(Object.assign({ createdAt: now }, data)); }
        res.json({ ok: true, stats: await recompute(seller), updated: old.exists });
    }));
    app.get('/reviews/:seller', wrap(async (req, res) => {
        const seller = lc(str(req.params.seller, 60)), s = await col('reviews').where('seller', '==', seller).get();
        const list = s.docs.map(d => d.data()).filter(r => !r.removed).sort((a, b) => b.createdAt - a.createdAt).slice(0, 30).map(r => ({ reviewer: r.reviewer, stars: r.stars, text: r.text, at: r.createdAt }));
        const st = await col('sellerStats').doc(seller).get(), d = st.exists ? st.data() : { count: 0, sum: 0, avg: 0 };
        res.json({ reviews: list, count: d.count || 0, avg: d.avg || 0 });
    }));
    app.post('/reviews/admin/:id/remove', opts.requireAuth, opts.requireAdmin, wrap(async (req, res) => {
        const ref = col('reviews').doc(req.params.id), d = await ref.get(); if (!d.exists) return res.status(404).json({ error: 'Not found' });
        await ref.update({ removed: true, removedAt: Date.now(), removedBy: req.uid, removeNote: str((req.body || {}).note, 300) });
        res.json({ ok: true, stats: await recompute(d.data().seller) });
    }));
    app.get('/reviews/admin/list', opts.requireAuth, opts.requireAdmin, wrap(async (req, res) => {
        const s = await col('reviews').get();
        res.json({ reviews: s.docs.map(d => Object.assign({ id: d.id }, d.data(), { reviewerUid: undefined })).sort((a, b) => b.createdAt - a.createdAt).slice(0, 100) });
    }));

    /* ---------- verification ---------- */
    app.post('/verify/request', opts.requireAuth, wrap(async (req, res) => {
        const me = await usernameOf(req.uid); if (!me) return res.status(403).json({ error: 'Account not found' });
        const v = await col('verifiedSellers').doc(lc(me)).get(); if (v.exists && v.data().verified) return res.status(409).json({ error: 'Already verified' });
        const ref = col('verifyRequests').doc(lc(me)), old = await ref.get();
        if (old.exists && old.data().status === 'pending') return res.status(409).json({ error: 'Request already in review' });
        await ref.set({ seller: lc(me), uid: req.uid, note: str((req.body || {}).note, 300), status: 'pending', createdAt: Date.now() });
        res.json({ ok: true });
    }));
    app.get('/verify/admin', opts.requireAuth, opts.requireAdmin, wrap(async (req, res) => {
        const st = str(req.query.status, 10) || 'pending', s = await col('verifyRequests').get();
        res.json({ requests: s.docs.map(d => Object.assign({ id: d.id }, d.data(), { uid: undefined })).filter(r => st === 'all' || r.status === st).sort((a, b) => b.createdAt - a.createdAt).slice(0, 100) });
    }));
    app.post('/verify/admin/:seller', opts.requireAuth, opts.requireAdmin, wrap(async (req, res) => {
        const seller = lc(req.params.seller), a = str((req.body || {}).action, 8);
        if (!['approve', 'reject'].includes(a)) return res.status(400).json({ error: 'Bad action' });
        const ref = col('verifyRequests').doc(seller), d = await ref.get(); if (!d.exists) return res.status(404).json({ error: 'No request' });
        await ref.update({ status: a === 'approve' ? 'approved' : 'rejected', adminNote: str((req.body || {}).note, 300), decidedAt: Date.now(), decidedBy: req.uid });
        if (a === 'approve') await col('verifiedSellers').doc(seller).set({ verified: true, at: Date.now() });
        res.json({ ok: true });
    }));
    app.get('/verify/badges', wrap(async (req, res) => {
        const names = str(req.query.sellers, 2000).split(',').map(lc).filter(Boolean).slice(0, 50), out = {};
        await Promise.all(names.map(async n => { const d = await col('verifiedSellers').doc(n).get(); if (d.exists && d.data().verified) out[n] = true; }));
        res.json(out);
    }));
};
