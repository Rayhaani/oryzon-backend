/* nexus-ads-routes.js — Marketplace Ads (Ads Manager) backend.
 *
 * Mount in server.js (after the other nexus-* modules):
 *   const mountAds = require('./nexus-ads-routes');
 *   mountAds(app, { admin, adminUids: [ADMIN_UID], requireAuth, requireAdmin });
 *
 * Env vars (Render → Environment):
 *   PAYSTACK_SECRET_KEY   sk_live_… / sk_test_…
 *   FLW_SECRET_KEY        Flutterwave secret key (FLWSECK-…)
 *   FLW_SECRET_HASH       the "secret hash" you set in the Flutterwave dashboard webhook settings
 *   ADS_TOKEN_SECRET      any long random string (signs impression tokens)
 *   SHOP_URL              e.g. https://rayhaani.github.io/Oryzon/shop.html   (payment redirect target)
 *   SERVICES_URL          e.g. https://rayhaani.github.io/Oryzon/services.html (payment redirect target for Services ads; optional, this is the default)
 *
 * Money is kept in KOBO (integer) everywhere. Only this server writes the ad collections
 * (adCampaigns, adStats, adPayments, adWallets, adWalletTx, adAudit, adConfig) — Firestore rules must NOT open them to clients.
 *
 * Surfaces: the same wallet, checkout, review and metering serve BOTH the marketplace (placements without prefix) and the
 *   Services section (svc_* placements, kinds 'provider' / 'service'). One campaign belongs to one surface (campaign.surface).
 *
 * How it measures (global standard, MRC-style display rules):
 *   - /ads/serve signs every ad it returns with an HMAC token (campaign + placement + time).
 *   - an impression counts once per viewer per 30 min, only with a valid token, ≥1 s after it was served
 *     (client sends it only after the ad was ≥50 % visible for 1 s), never from the advertiser themself, never from bots.
 *   - a click needs a valid token, counts once per token, and is charged for CPC placements only.
 *   - an enquiry (Send enquiry / Chat now after an ad click) is a conversion; it is free and counted once per token.
 *   - budget is prepaid. Spend is metered (CPM or CPC); when budget is spent the campaign stops (exhausted).
 *     Unspent budget of finished campaigns, and the full amount of rejected ads, go back to the advertiser's ad credit.
 */
'use strict';
const crypto = require('crypto');

const MARKET_PLACEMENTS = ['home_banner', 'search', 'category_top', 'sponsored_store', 'more_from'];
const SERVICE_PLACEMENTS = ['svc_home_banner', 'svc_featured', 'svc_category_top', 'svc_search', 'svc_profile_related'];   // Services section (same wallet, same payments, same rules)
const PLACEMENTS = MARKET_PLACEMENTS.concat(SERVICE_PLACEMENTS);
const isSvc = p => /^svc_/.test(p);
const DEFAULT_PRICING = {          // admin can change these from the admin page (adConfig/pricing)
    currency: 'USD',                 // base currency: all budgets, rates and ad credit are stored in US cents
    minBudgetCents: 500, maxBudgetCents: 500000, minDays: 1, maxDays: 30,
    placements: {
        home_banner:     { label: 'Home banner',     model: 'cpm', rateCents: 150, enabled: true },   // $1.50 / 1,000 views
        category_top:    { label: 'Category top',    model: 'cpm', rateCents: 110, enabled: true },
        sponsored_store: { label: 'Sponsored store', model: 'cpm', rateCents: 100, enabled: true },
        search:          { label: 'Search results',  model: 'cpc', rateCents: 3,   enabled: true },   // $0.03 / click
        more_from:       { label: 'More from…',      model: 'cpc', rateCents: 2,   enabled: true },
        svc_home_banner:     { label: 'Services · Home banner',      model: 'cpm', rateCents: 120, enabled: true },
        svc_featured:        { label: 'Services · Featured provider', model: 'cpm', rateCents: 90,  enabled: true },
        svc_category_top:    { label: 'Services · Category top',     model: 'cpm', rateCents: 80,  enabled: true },
        svc_search:          { label: 'Services · Search results',   model: 'cpc', rateCents: 4,   enabled: true },
        svc_profile_related: { label: 'Services · Similar providers', model: 'cpc', rateCents: 3,   enabled: true }
    }
};
const DEFAULT_FX = { USD: 1, NGN: 1600, GHS: 15, KES: 130, ZAR: 18 };   // units of each currency per 1 USD — admin keeps these current (adConfig/fx)
const money = c => '$' + (Math.round(c) / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const BOT_RE = /bot|crawl|spider|slurp|headless|lighthouse|python-requests|curl\/|wget|httpclient|postman/i;
const CTAS = ['Send enquiry', 'Visit store', 'View product', 'Shop now', 'View provider', 'Book now', 'Get a quote'];

module.exports = function mountAds(app, opts) {
    const admin = opts.admin, FV = admin.firestore.FieldValue, fs = () => admin.firestore();
    const requireAuth = opts.requireAuth, requireAdmin = opts.requireAdmin;
    const adminUids = opts.adminUids || [];
    const env = opts.env || process.env;
    const col = n => fs().collection(n);
    const notify = (to, o) => { try { if (opts.notify && to) Promise.resolve(opts.notify(to, o)).catch(() => {}); } catch (e) { /* never break a flow */ } };
    const hl = c => (c && c.creative && c.creative.headline) || 'Your ad';
    const now = () => Date.now();
    const dayKey = (t) => new Date((t || now()) + 3600e3).toISOString().slice(0, 10).replace(/-/g, '');   // WAT day
    const num = (v, d) => (typeof v === 'number' && isFinite(v)) ? v : d;
    const str = (v, max) => String(v == null ? '' : v).trim().slice(0, max || 200);
    const lc = s => String(s || '').toLowerCase().trim();
    const wrap = fn => (req, res) => Promise.resolve(fn(req, res)).catch(e => { console.error('ads error:', e && e.message); if (!res.headersSent) res.status(500).json({ error: 'Server error' }); });

    /* ---------- optional auth (serve/event work for guests too) ---------- */
    async function optionalAuth(req, res, next) {
        const h = req.headers.authorization || '';
        if (h.startsWith('Bearer ')) { try { req.uid = (await admin.auth().verifyIdToken(h.slice(7))).uid; } catch (e) { /* guest */ } }
        next();
    }

    /* ---------- pricing config ---------- */
    let pricingCache = null, pricingAt = 0;
    let fxCache = null, fxAt = 0;
    async function getFx() {
        if (fxCache && now() - fxAt < 60e3) return fxCache;
        let f = DEFAULT_FX;
        try { const d = await col('adConfig').doc('fx').get(); if (d.exists) f = Object.assign({}, DEFAULT_FX, d.data().rates || {}); } catch (e) { /* defaults */ }
        fxCache = f; fxAt = now(); return f;
    }
    // what the gateway charges: USD cents → minor units of the chosen currency (all supported currencies have 2 decimals)
    async function chargeFor(cents, cur) {
        const fx = await getFx(), c = String(cur || 'USD').toUpperCase(); if (!(fx[c] > 0)) return null;
        return { currency: c, minor: Math.max(1, Math.round(cents * fx[c])) };
    }
    async function getPricing() {
        if (pricingCache && now() - pricingAt < 60e3) return pricingCache;
        let p = DEFAULT_PRICING;
        try {
            const d = await col('adConfig').doc('pricing').get();
            if (d.exists) { const x = d.data(); p = Object.assign({}, DEFAULT_PRICING, x, { placements: Object.assign({}, DEFAULT_PRICING.placements, x.placements || {}) }); }
        } catch (e) { /* defaults */ }
        pricingCache = p; pricingAt = now(); return p;
    }

    /* ---------- ownership: users/{username}.uid === auth uid (same rule as Firestore isOwnerOfUsername) ---------- */
    async function usernameOf(uid) {
        const q = await col('users').where('uid', '==', uid).limit(1).get();
        return q.empty ? '' : q.docs[0].id;
    }

    /* ---------- tokens ---------- */
    function secret() { return env.ADS_TOKEN_SECRET || 'dev-only-change-me'; }
    function signToken(o) { const b = Buffer.from(JSON.stringify(o)).toString('base64url'); return b + '.' + crypto.createHmac('sha256', secret()).update(b).digest('base64url'); }
    function readToken(t) {
        if (typeof t !== 'string' || t.indexOf('.') < 0) return null;
        const [b, s] = t.split('.'), ok = crypto.createHmac('sha256', secret()).update(b).digest('base64url');
        if (s.length !== ok.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(ok))) return null;
        try { const o = JSON.parse(Buffer.from(b, 'base64url').toString()); return (now() - o.t < 24 * 3600e3) ? o : null; } catch (e) { return null; }
    }

    /* ---------- in-memory campaign cache + metering buffer ---------- */
    let live = [], liveAt = 0;
    const buf = new Map();            // cid -> {impr,clk,enq,spend,pl:{}}
    const seen = new Map();           // dedupe key -> expiry
    const rate = new Map();           // ip -> [count, windowStart]
    async function loadLive(force) {
        if (!force && now() - liveAt < 20e3) return live;
        const t = now(), q = await col('adCampaigns').where('status', '==', 'approved').get();
        live = q.docs.map(d => Object.assign({ id: d.id }, d.data())).filter(c => !c.paused && c.startAt <= t && c.endAt > t);
        liveAt = t; return live;
    }
    function pending(cid) { return buf.get(cid) || { impr: 0, clk: 0, enq: 0, spend: 0, pl: {} }; }
    function addBuf(cid, pl, k, spend, owner) {
        const b = buf.get(cid) || { impr: 0, clk: 0, enq: 0, spend: 0, pl: {} }; b.owner = owner || b.owner; b[k]++; b.spend += spend;
        const p = b.pl[pl] || (b.pl[pl] = { impr: 0, clk: 0, enq: 0, spend: 0 }); p[k]++; p.spend += spend; buf.set(cid, b);
    }
    async function flush() {
        const items = Array.from(buf.entries()); buf.clear();
        for (const [cid, b] of items) {
            try {
                await col('adCampaigns').doc(cid).update({ impressions: FV.increment(b.impr), clicks: FV.increment(b.clk), enquiries: FV.increment(b.enq), spentCents: FV.increment(Math.round(b.spend)), updatedAt: now() });
                const upd = { cid, owner: b.owner || '', day: dayKey(), impressions: FV.increment(b.impr), clicks: FV.increment(b.clk), enquiries: FV.increment(b.enq), spentCents: FV.increment(Math.round(b.spend)) };
                Object.keys(b.pl).forEach(p => { upd['pl_' + p + '_impr'] = FV.increment(b.pl[p].impr); upd['pl_' + p + '_clk'] = FV.increment(b.pl[p].clk); upd['pl_' + p + '_enq'] = FV.increment(b.pl[p].enq); upd['pl_' + p + '_spent'] = FV.increment(Math.round(b.pl[p].spend)); });
                await col('adStats').doc(cid + '_' + dayKey()).set(upd, { merge: true });
                try {
                    const cd = await col('adCampaigns').doc(cid).get(), c = cd.data() || {}, t = now();
                    if (!c.house && c.budgetCents && num(c.spentCents, 0) >= c.budgetCents * 0.8 && !c.budgetWarned) { await cd.ref.update({ budgetWarned: true }); notify(c.vendorId, { type: 'ads', title: '80% of ad budget used', body: hl(c) + ' has used 80% of its budget.', link: 'ads' }); }
                    if (b.enq > 0 && t - num(c.lastEnqNotifyAt, 0) >= 3600e3) { await cd.ref.update({ lastEnqNotifyAt: t }); notify(c.vendorId, { type: 'ads', title: 'New enquiry from your ad', body: hl(c) + ' got a new enquiry.', link: 'ads' }); }
                } catch (e) { /* notifications are best-effort */ }
            } catch (e) { console.error('ads flush failed', cid, e.message); const o = buf.get(cid); if (o) { o.owner = o.owner || b.owner; o.impr += b.impr; o.clk += b.clk; o.enq += b.enq; o.spend += b.spend; } else buf.set(cid, b); }
        }
    }
    async function sweep() {          // exhausted / ended / refund of unspent budget / fraud flag
        const t = now(), q = await col('adCampaigns').where('status', '==', 'approved').get();
        for (const d of q.docs) {
            const c = d.data(), spent = num(c.spentCents, 0);
            let st = null;
            if (!c.house && spent >= c.budgetCents) st = 'exhausted';
            else if (c.endAt <= t) st = 'ended';
            const flag = (c.impressions || 0) > 200 && (c.clicks || 0) / c.impressions > 0.25;
            if (flag && !c.fraudFlag) await d.ref.update({ fraudFlag: true });
            if (!st) continue;
            await d.ref.update({ status: st, endedAt: t });
            notify(c.vendorId, { type: 'ads', title: st === 'exhausted' ? 'Ad budget used up' : 'Ad campaign ended', body: hl(c) + (st === 'exhausted' ? ' has used its whole budget.' : ' has finished running.'), link: 'ads' });
            const left = c.house ? 0 : Math.max(0, c.budgetCents - spent);
            if (left > 0 && !c.settled) { await credit(c.ownerUid, left, 'Unspent budget · ' + (c.creative && c.creative.headline || d.id), d.id); await d.ref.update({ settled: true, settledCents: left }); }
        }
        live = (await loadLive(true));
        const exp = now(); seen.forEach((v, k) => { if (v < exp) seen.delete(k); }); rate.forEach((v, k) => { if (exp - v[1] > 60e3) rate.delete(k); });
    }
    const timers = [];
    if (!opts.noTimers) {
        timers.push(setInterval(() => flush().catch(() => {}), 5000)); timers.push(setInterval(() => sweep().catch(e => console.error('ads sweep', e.message)), 60000));
        timers.forEach(t => t.unref && t.unref());
        process.on('SIGTERM', () => { flush().catch(() => {}); });
    }

    /* ---------- wallet ---------- */
    async function credit(uid, cents, note, cid) {
        if (!uid || !(cents > 0)) return;
        await col('adWallets').doc(uid).set({ balanceCents: FV.increment(cents), updatedAt: now() }, { merge: true });
        await col('adWalletTx').add({ uid, cents, type: 'credit', note: str(note, 120), cid: cid || '', at: now() });
    }
    async function walletOf(uid) { const d = await col('adWallets').doc(uid).get(); return d.exists ? num(d.data().balanceCents, 0) : 0; }

    /* ---------- helpers ---------- */
    function elapsedFrac(c, t) { return Math.min(1, Math.max(0, (t - c.startAt) / Math.max(1, c.endAt - c.startAt))); }
    function matches(c, ctx, placement) {
        if (!(c.placements || []).includes(placement)) return false;
        const tg = c.targeting || {};
        if (tg.cc && ctx.cc && lc(tg.cc) !== lc(ctx.cc)) return false;
        if (tg.state && lc(tg.state) !== lc(ctx.state)) return false;
        if (tg.lga && lc(tg.lga) !== lc(ctx.lga)) return false;
        const base = placement.replace(/^svc_/, '');          // svc_category_top / svc_search follow the same rules as the shop's
        if (base === 'category_top') { const cats = (tg.categories || []).map(lc).concat(lc(c.category)); if (!ctx.cat || !cats.includes(lc(ctx.cat))) return false; }
        if (base === 'search') {
            const toks = lc(ctx.q).split(/[^a-z0-9]+/).filter(x => x.length > 1); if (!toks.length) return false;
            const kw = (c.keywords || []).join(' '); if (!toks.some(t => kw.indexOf(t) > -1)) return false;
        }
        return true;
    }
    function publicAd(c, placement) {
        return { cid: c.id, placement, kind: c.kind, surface: c.surface || 'marketplace', productId: c.productId || '', vendorId: c.vendorId, creative: c.creative, token: signToken({ c: c.id, p: placement, t: now(), n: crypto.randomBytes(6).toString('hex') }) };
    }
    const ipOf = req => String((req.headers['x-forwarded-for'] || req.ip || '')).split(',')[0].trim();
    function limited(req) { const ip = ipOf(req), r = rate.get(ip) || [0, now()]; if (now() - r[1] > 60e3) { r[0] = 0; r[1] = now(); } r[0]++; rate.set(ip, r); return r[0] > 120; }
    function viewerKey(req) { return req.uid || crypto.createHash('sha1').update(ipOf(req) + '|' + (req.headers['user-agent'] || '')).digest('hex').slice(0, 16); }
    async function audit(req, action, id, extra) { try { await col('adAudit').add({ by: req.uid, action, id: id || '', extra: extra || null, at: now() }); } catch (e) { /* non-fatal */ } }
    function shape(c) {
        const o = Object.assign({}, c); const t = now();
        o.live = c.status === 'approved' && !c.paused && c.startAt <= t && c.endAt > t;
        o.scheduled = c.status === 'approved' && c.startAt > t;
        o.ctr = c.impressions ? Math.round((c.clicks || 0) / c.impressions * 10000) / 100 : 0;
        return o;
    }

    /* =============================================================== PUBLIC =============================================================== */
    app.get('/ads/config', wrap(async (req, res) => { const p = await getPricing(), fx = await getFx(); res.json({ pricing: p, fx, ctas: CTAS }); }));

    app.get('/ads/serve', optionalAuth, wrap(async (req, res) => {
        if (limited(req)) return res.status(429).json({ ads: [] });
        const placement = str(req.query.placement, 30); if (!PLACEMENTS.includes(placement)) return res.json({ ads: [] });
        const ctx = { cc: str(req.query.cc, 3), state: str(req.query.state, 60), lga: str(req.query.lga, 60), cat: str(req.query.cat, 60), q: str(req.query.q, 80) };
        const n = Math.min(5, Math.max(1, parseInt(req.query.n, 10) || 1)), t = now();
        const pr = await getPricing(); if (!(pr.placements[placement] && pr.placements[placement].enabled)) return res.json({ ads: [] });
        const list = (await loadLive()).filter(c => {
            if (!matches(c, ctx, placement)) return false;
            if (c.house) return true;
            const spent = num(c.spentCents, 0) + pending(c.id).spend; if (spent >= c.budgetCents) return false;
            return spent <= c.budgetCents * Math.min(1, elapsedFrac(c, t) * 1.25 + 0.06);     // even pacing
        });
        list.forEach(c => { const sp = num(c.spentCents, 0) + pending(c.id).spend; c._s = (sp / Math.max(1, c.budgetCents * (elapsedFrac(c, t) + 0.05))) + Math.random() * 0.15; });
        list.sort((a, b) => a._s - b._s);                                              // least-delivered first (fair rotation)
        res.set('Cache-Control', 'no-store');
        res.json({ ads: list.slice(0, n).map(c => publicAd(c, placement)) });
    }));

    app.post('/ads/event', optionalAuth, wrap(async (req, res) => {
        if (limited(req)) return res.status(429).json({ ok: false });
        if (BOT_RE.test(req.headers['user-agent'] || '')) return res.json({ ok: true, counted: false });
        const b = req.body || {}, tk = readToken(b.token), type = b.type;
        if (!tk || !['impression', 'click', 'enquiry'].includes(type)) return res.json({ ok: true, counted: false });
        const c = (await loadLive()).find(x => x.id === tk.c) || (await col('adCampaigns').doc(tk.c).get().then(d => d.exists ? Object.assign({ id: d.id }, d.data()) : null));
        if (!c || c.ownerUid === req.uid) return res.json({ ok: true, counted: false });          // never count the advertiser themself
        const vk = viewerKey(req), pl = tk.p, t = now();
        let key, ttl;
        if (type === 'impression') { if (t - tk.t < 1000) return res.json({ ok: true, counted: false }); key = `i|${vk}|${c.id}|${pl}`; ttl = 30 * 60e3; }
        else if (type === 'click') { key = `c|${vk}|${tk.n}`; ttl = 24 * 3600e3; }
        else { key = `e|${vk}|${tk.n}`; ttl = 24 * 3600e3; }
        if ((seen.get(key) || 0) > t) return res.json({ ok: true, counted: false });
        seen.set(key, t + ttl);
        const pr = await getPricing(), pc = pr.placements[pl] || {}; let spend = 0;
        if (!c.house) {
            if (type === 'impression' && pc.model === 'cpm') spend = (pc.rateCents || 0) / 1000;
            if (type === 'click' && pc.model === 'cpc') spend = pc.rateCents || 0;
        }
        addBuf(c.id, pl, type === 'impression' ? 'impr' : type === 'click' ? 'clk' : 'enq', spend, c.ownerUid);
        if (!c.house && num(c.spentCents, 0) + pending(c.id).spend >= c.budgetCents) { liveAt = 0; flush().then(sweep).catch(() => {}); }
        res.json({ ok: true, counted: true });
    }));

    /* =============================================================== ADVERTISER =============================================================== */
    app.get('/ads/wallet', requireAuth, wrap(async (req, res) => {
        const tx = await col('adWalletTx').where('uid', '==', req.uid).limit(100).get();   // no orderBy: avoids a composite index
        res.json({ balanceCents: await walletOf(req.uid), tx: tx.docs.map(d => d.data()).sort((a, b) => b.at - a.at).slice(0, 30) });
    }));

    app.post('/ads/campaigns', requireAuth, wrap(async (req, res) => {
        const b = req.body || {}, pr = await getPricing(), uname = await usernameOf(req.uid);
        if (!uname) return res.status(403).json({ error: 'Account not linked to a username' });
        const placements = (Array.isArray(b.placements) ? b.placements : []).filter(p => PLACEMENTS.includes(p) && pr.placements[p].enabled);
        if (!placements.length) return res.status(400).json({ error: 'Choose at least one placement' });
        const days = Math.round(num(+b.days, 0)), budgetCents = Math.round(num(+b.budgetUsd, 0) * 100);
        if (days < pr.minDays || days > pr.maxDays) return res.status(400).json({ error: `Duration must be ${pr.minDays}–${pr.maxDays} days` });
        if (budgetCents < pr.minBudgetCents || budgetCents > pr.maxBudgetCents) return res.status(400).json({ error: `Budget must be ${money(pr.minBudgetCents)}–${money(pr.maxBudgetCents)}` });
        const svc = placements.some(isSvc);
        if (svc && placements.some(p => !isSvc(p))) return res.status(400).json({ error: 'Services and marketplace placements cannot be mixed in one ad' });
        const kind = svc ? (b.kind === 'service' ? 'service' : 'provider') : (b.kind === 'store' ? 'store' : 'product');
        if (kind === 'store' && placements.some(p => p === 'more_from' || p === 'search')) { /* store ads may use any placement, they open the store */ }
        if (kind === 'service' && !str(b.productId, 80)) return res.status(400).json({ error: 'Choose the service to promote' });
        let product = null;
        if (kind === 'product') {
            const d = await col('products').doc(str(b.productId, 80)).get();
            if (!d.exists || lc(d.data().vendorId) !== lc(uname)) return res.status(403).json({ error: 'This product is not yours' });
            product = d.data();
        }
        const startAt = Math.max(now() + 60e3, num(+b.startAt, 0) || now() + 60e3);
        const cr = b.creative || {}, base = product || {};
        const creative = {
            headline: str(cr.headline || base.name || uname, 60), sub: str(cr.sub || base.price || '', 60),
            imageUrl: /^https:\/\//.test(str(cr.imageUrl || base.image || '', 500)) ? str(cr.imageUrl || base.image, 500) : '',
            cta: CTAS.includes(cr.cta) ? cr.cta : (kind === 'provider' ? 'View provider' : kind === 'service' ? 'Book now' : kind === 'store' ? 'Visit store' : 'Send enquiry')
        };
        const tg = b.targeting || {};
        const targeting = { cc: str(tg.cc, 3).toUpperCase(), state: str(tg.state, 60), lga: str(tg.lga, 60), categories: (Array.isArray(tg.categories) ? tg.categories : []).slice(0, 8).map(x => str(x, 40)) };
        const extraKw = svc ? (Array.isArray(b.keywords) ? b.keywords : []).slice(0, 12).map(x => str(x, 40)).join(' ') : '';
        const keywords = lc([creative.headline, base.name, base.category, base.market, uname, str(b.category, 60), extraKw].join(' ')).split(/[^a-z0-9]+/).filter(x => x.length > 1).slice(0, 40);
        const ref = col('adCampaigns').doc();
        const doc = {
            ownerUid: req.uid, vendorId: uname, kind, surface: svc ? 'services' : 'marketplace', productId: (kind === 'product' || kind === 'service') ? str(b.productId, 80) : '', category: str(svc ? b.category : base.category, 60),
            objective: b.objective === 'visits' ? 'visits' : 'enquiries', placements, targeting, keywords, creative,
            budgetCents, days, startAt, endAt: startAt + days * 86400e3, status: 'pending_payment', paused: false,
            impressions: 0, clicks: 0, enquiries: 0, spentCents: 0, createdAt: now(), updatedAt: now()
        };
        await ref.set(doc); res.json({ id: ref.id, campaign: shape(Object.assign({ id: ref.id }, doc)) });
    }));

    app.get('/ads/my', requireAuth, wrap(async (req, res) => {
        const q = await col('adCampaigns').where('ownerUid', '==', req.uid).limit(100).get();
        const list = q.docs.map(d => { const c = Object.assign({ id: d.id }, d.data()), p = pending(d.id); c.impressions += p.impr; c.clicks += p.clk; c.enquiries += p.enq; c.spentCents = Math.round(num(c.spentCents, 0) + p.spend); return shape(c); }).sort((a, b) => b.createdAt - a.createdAt);
        const tot = list.reduce((a, c) => ({ impressions: a.impressions + c.impressions, clicks: a.clicks + c.clicks, enquiries: a.enquiries + c.enquiries, spentCents: a.spentCents + c.spentCents }), { impressions: 0, clicks: 0, enquiries: 0, spentCents: 0 });
        const since = dayKey(now() - 6 * 86400e3), sd = await col('adStats').where('owner', '==', req.uid).limit(400).get(), series = {};
        sd.docs.forEach(d => { const x = d.data(); if (x.day >= since) { const o = series[x.day] || (series[x.day] = { day: x.day, impressions: 0, clicks: 0 }); o.impressions += x.impressions || 0; o.clicks += x.clicks || 0; } });
        res.json({ series: Object.values(series).sort((a, b) => (a.day < b.day ? -1 : 1)), campaigns: list, totals: Object.assign(tot, { ctr: tot.impressions ? Math.round(tot.clicks / tot.impressions * 10000) / 100 : 0 }), balanceCents: await walletOf(req.uid) });
    }));

    async function ownedCampaign(req, res) {
        const d = await col('adCampaigns').doc(str(req.params.id, 80)).get();
        if (!d.exists) { res.status(404).json({ error: 'Not found' }); return null; }
        const c = Object.assign({ id: d.id }, d.data());
        if (c.ownerUid !== req.uid && !adminUids.includes(req.uid)) { res.status(403).json({ error: 'Not yours' }); return null; }
        return c;
    }
    app.get('/ads/campaign/:id', requireAuth, wrap(async (req, res) => {
        const c = await ownedCampaign(req, res); if (!c) return;
        const st = await col('adStats').where('cid', '==', c.id).limit(60).get();
        const days = st.docs.map(d => d.data()).sort((a, b) => (a.day < b.day ? -1 : 1));
        const byPl = {}; PLACEMENTS.forEach(p => { byPl[p] = { impressions: 0, clicks: 0, enquiries: 0, spentCents: 0 }; });
        days.forEach(d => PLACEMENTS.forEach(p => { byPl[p].impressions += d['pl_' + p + '_impr'] || 0; byPl[p].clicks += d['pl_' + p + '_clk'] || 0; byPl[p].enquiries += d['pl_' + p + '_enq'] || 0; byPl[p].spentCents += d['pl_' + p + '_spent'] || 0; }));
        res.json({ campaign: shape(c), days: days.map(d => ({ day: d.day, impressions: d.impressions || 0, clicks: d.clicks || 0, enquiries: d.enquiries || 0, spentCents: d.spentCents || 0 })), byPlacement: byPl });
    }));
    app.post('/ads/campaign/:id/pause', requireAuth, wrap(async (req, res) => {
        const c = await ownedCampaign(req, res); if (!c) return;
        if (c.status !== 'approved') return res.status(400).json({ error: 'Only approved ads can be paused' });
        await col('adCampaigns').doc(c.id).update({ paused: true, updatedAt: now() }); liveAt = 0; res.json({ ok: true });
    }));
    app.post('/ads/campaign/:id/resume', requireAuth, wrap(async (req, res) => {
        const c = await ownedCampaign(req, res); if (!c) return;
        if (c.status !== 'approved') return res.status(400).json({ error: 'Only approved ads can be resumed' });
        if (c.pausedByAdmin && !adminUids.includes(req.uid)) return res.status(403).json({ error: 'Paused by admin' });
        await col('adCampaigns').doc(c.id).update({ paused: false, updatedAt: now() }); liveAt = 0; res.json({ ok: true });
    }));
    app.post('/ads/campaign/:id/cancel', requireAuth, wrap(async (req, res) => {          // unpaid draft only
        const c = await ownedCampaign(req, res); if (!c) return;
        if (c.status !== 'pending_payment') return res.status(400).json({ error: 'Only unpaid ads can be cancelled' });
        await col('adCampaigns').doc(c.id).update({ status: 'cancelled', updatedAt: now() }); res.json({ ok: true });
    }));

    /* =============================================================== PAYMENTS =============================================================== */
    async function markPaid(ref, info) {                      // idempotent
        const r = await markPaidTx(ref, info);
        if (!r.already) (async () => { const pd = (await col('adPayments').doc(ref).get()).data() || {}; const to = r.campaignId ? ((await col('adCampaigns').doc(r.campaignId).get()).data() || {}).vendorId : await usernameOf(pd.uid); notify(to, { type: 'payment', title: 'Payment confirmed', body: (pd.type === 'topup' ? 'Ad credit added: ' : 'Your ad is now in review. Paid: ') + '₦' + Math.round((pd.amountCents || 0) / 100).toLocaleString(), link: 'ads' }); })().catch(() => {});
        return r;
    }
    async function markPaidTx(ref, info) {
        const pRef = col('adPayments').doc(ref);
        return fs().runTransaction(async tx => {
            const p = await tx.get(pRef); if (!p.exists) throw new Error('unknown payment');
            const pd = p.data(); if (pd.status === 'paid') return { already: true, campaignId: pd.campaignId };
            if (pd.type === 'topup') {
                tx.update(pRef, { status: 'paid', paidAt: now(), providerTxId: info && info.id ? String(info.id) : '' });
                tx.set(col('adWallets').doc(pd.uid), { balanceCents: FV.increment(pd.amountCents), updatedAt: now() }, { merge: true });
                tx.set(col('adWalletTx').doc(), { uid: pd.uid, cents: pd.amountCents, type: 'credit', note: 'Top-up · ' + pd.provider, cid: '', at: now() });
                return { already: false, campaignId: '' };
            }
            const cRef = col('adCampaigns').doc(pd.campaignId), c = await tx.get(cRef); if (!c.exists) throw new Error('campaign missing');
            tx.update(pRef, { status: 'paid', paidAt: now(), provider: pd.provider, providerTxId: info && info.id ? String(info.id) : '' });
            if (c.data().status === 'pending_payment') tx.update(cRef, { status: 'in_review', paidCents: pd.amountCents, payRef: ref, paidAt: now(), updatedAt: now() });
            return { already: false, campaignId: pd.campaignId };
        });
    }
    async function paystackVerify(ref, expectedMinor, cur) {
        if (!env.PAYSTACK_SECRET_KEY) throw new Error('PAYSTACK_SECRET_KEY missing');
        const r = await fetch('https://api.paystack.co/transaction/verify/' + encodeURIComponent(ref), { headers: { Authorization: 'Bearer ' + env.PAYSTACK_SECRET_KEY } });
        const j = await r.json(); const d = j && j.data;
        return !!(j && j.status === true && d && d.status === 'success' && d.reference === ref && d.currency === cur && Number(d.amount) === expectedMinor);
    }
    async function flwVerify(txId, ref, expectedMinor, cur) {
        if (!env.FLW_SECRET_KEY) throw new Error('FLW_SECRET_KEY missing');
        const r = await fetch('https://api.flutterwave.com/v3/transactions/' + encodeURIComponent(txId) + '/verify', { headers: { Authorization: 'Bearer ' + env.FLW_SECRET_KEY } });
        const j = await r.json(); const d = j && j.data;
        return !!(j && j.status === 'success' && d && d.status === 'successful' && d.tx_ref === ref && d.currency === cur && Number(d.amount) >= expectedMinor / 100);
    }

    app.post('/ads/checkout', requireAuth, wrap(async (req, res) => {
        const b = req.body || {}, provider = b.provider;
        const cd = await col('adCampaigns').doc(str(b.campaignId, 80)).get();
        if (!cd.exists) return res.status(404).json({ error: 'Not found' });
        const c = cd.data(); if (c.ownerUid !== req.uid) return res.status(403).json({ error: 'Not yours' });
        if (c.status !== 'pending_payment') return res.status(400).json({ error: 'Already paid or closed' });
        const amountCents = c.budgetCents;                                         // amount always comes from the server, never the browser
        const ref = 'ADS_' + cd.id + '_' + now().toString(36);
        if (provider === 'credit') {
            const ok = await fs().runTransaction(async tx => {
                const wr = col('adWallets').doc(req.uid), w = await tx.get(wr), bal = w.exists ? num(w.data().balanceCents, 0) : 0;
                if (bal < amountCents) return false;
                tx.set(wr, { balanceCents: bal - amountCents, updatedAt: now() }, { merge: true });
                tx.set(col('adWalletTx').doc(), { uid: req.uid, cents: -amountCents, type: 'debit', note: 'Ad payment · ' + (c.creative && c.creative.headline || ''), cid: cd.id, at: now() });
                tx.set(col('adPayments').doc(ref), { campaignId: cd.id, uid: req.uid, provider: 'credit', amountCents, status: 'initiated', createdAt: now() });
                return true;
            });
            if (!ok) return res.status(400).json({ error: 'Not enough ad credit' });
            await markPaid(ref, { id: 'credit' }); return res.json({ paid: true, ref });
        }
        if (provider !== 'paystack' && provider !== 'flutterwave') return res.status(400).json({ error: 'Choose Paystack or Flutterwave' });
        const ch = await chargeFor(amountCents, b.currency); if (!ch) return res.status(400).json({ error: 'Currency not supported' });
        await col('adPayments').doc(ref).set({ campaignId: cd.id, uid: req.uid, provider, amountCents, chargeCurrency: ch.currency, chargeMinor: ch.minor, status: 'initiated', createdAt: now() });
        const g = await initGateway(req.uid, c.vendorId, provider, ref, ch, { campaignId: cd.id, surface: c.surface });
        res.status(g.code || 200).json(g.body);
    }));

    async function initGateway(uid, uname, provider, ref, ch, meta) {
        let email = '', name = uname;
        try { const u = await admin.auth().getUser(uid); email = u.email || ''; name = u.displayName || name; } catch (e) { /* fallback */ }
        if (!email) email = (uname || 'user') + '@ads.invalid.local';
        const home = (meta && meta.surface === 'services') ? (env.SERVICES_URL || 'https://rayhaani.github.io/Oryzon/services.html') : (env.SHOP_URL || 'https://rayhaani.github.io/Oryzon/shop.html');
        const back = home + '?adpay=' + encodeURIComponent(ref);
        if (provider === 'paystack') {
            if (!env.PAYSTACK_SECRET_KEY) return { code: 503, body: { error: 'Paystack is not configured yet' } };
            const r = await fetch('https://api.paystack.co/transaction/initialize', { method: 'POST', headers: { Authorization: 'Bearer ' + env.PAYSTACK_SECRET_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ email, amount: ch.minor, currency: ch.currency, reference: ref, callback_url: back, metadata: Object.assign({ uid }, meta) }) });
            const j = await r.json(); if (!j.status || !j.data) return { code: 502, body: { error: 'Paystack error' } };
            return { body: { url: j.data.authorization_url, ref } };
        }
        if (!env.FLW_SECRET_KEY) return { code: 503, body: { error: 'Flutterwave is not configured yet' } };
        const r = await fetch('https://api.flutterwave.com/v3/payments', { method: 'POST', headers: { Authorization: 'Bearer ' + env.FLW_SECRET_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ tx_ref: ref, amount: ch.minor / 100, currency: ch.currency, redirect_url: back, customer: { email, name }, meta: Object.assign({ uid }, meta) }) });
        const j = await r.json(); if (!j.data || !j.data.link) return { code: 502, body: { error: 'Flutterwave error' } };
        return { body: { url: j.data.link, ref } };
    }

    app.post('/ads/topup', requireAuth, wrap(async (req, res) => {       // add Ad credit via gateway
        const b = req.body || {}, provider = b.provider, cents = Math.round(num(+b.amountUsd, 0) * 100), pr = await getPricing();
        if (provider !== 'paystack' && provider !== 'flutterwave') return res.status(400).json({ error: 'Choose Paystack or Flutterwave' });
        if (cents < pr.minBudgetCents || cents > pr.maxBudgetCents) return res.status(400).json({ error: `Amount must be ${money(pr.minBudgetCents)}–${money(pr.maxBudgetCents)}` });
        const ref = 'TOP_' + req.uid.slice(0, 8) + '_' + now().toString(36);
        const ch = await chargeFor(cents, b.currency); if (!ch) return res.status(400).json({ error: 'Currency not supported' });
        await col('adPayments').doc(ref).set({ type: 'topup', campaignId: '', uid: req.uid, provider, amountCents: cents, chargeCurrency: ch.currency, chargeMinor: ch.minor, status: 'initiated', createdAt: now() });
        const g = await initGateway(req.uid, await usernameOf(req.uid), provider, ref, ch, { type: 'topup', surface: (req.body || {}).surface === 'services' ? 'services' : 'marketplace' });
        res.status(g.code || 200).json(g.body);
    }));

    app.get('/ads/verify', requireAuth, wrap(async (req, res) => {            // called when the browser comes back from the gateway
        const ref = str(req.query.ref, 120), pd = await col('adPayments').doc(ref).get();
        if (!pd.exists || pd.data().uid !== req.uid) return res.status(404).json({ error: 'Not found' });
        const p = pd.data(); if (p.status === 'paid') return res.json({ paid: true, campaignId: p.campaignId });
        let ok = false, info = null;
        if (p.provider === 'paystack') ok = await paystackVerify(ref, p.chargeMinor, p.chargeCurrency);
        else if (p.provider === 'flutterwave') { const id = str(req.query.transaction_id, 40); if (id) { ok = await flwVerify(id, ref, p.chargeMinor, p.chargeCurrency); info = { id }; } }
        if (!ok) return res.json({ paid: false });
        const r = await markPaid(ref, info); res.json({ paid: true, campaignId: r.campaignId });
    }));

    app.post('/ads/webhook/paystack', wrap(async (req, res) => {
        const sig = req.headers['x-paystack-signature'], raw = req.rawBody;
        if (!env.PAYSTACK_SECRET_KEY || !raw || !sig) return res.sendStatus(401);
        const h = crypto.createHmac('sha512', env.PAYSTACK_SECRET_KEY).update(raw).digest('hex');
        if (h.length !== String(sig).length || !crypto.timingSafeEqual(Buffer.from(h), Buffer.from(String(sig)))) return res.sendStatus(401);
        res.sendStatus(200);
        const ev = req.body || {}; if (ev.event !== 'charge.success' || !ev.data || !ev.data.reference) return;
        const ref = ev.data.reference, pd = await col('adPayments').doc(ref).get(); if (!pd.exists) return;
        if (await paystackVerify(ref, pd.data().chargeMinor, pd.data().chargeCurrency)) await markPaid(ref, { id: ev.data.id });
    }));
    app.post('/ads/webhook/flutterwave', wrap(async (req, res) => {
        const h = req.headers['verif-hash'];
        if (!env.FLW_SECRET_HASH || !h || String(h) !== env.FLW_SECRET_HASH) return res.sendStatus(401);
        res.sendStatus(200);
        const ev = req.body || {}, d = ev.data; if (ev.event !== 'charge.completed' || !d || !d.tx_ref || !d.id) return;
        const pd = await col('adPayments').doc(d.tx_ref).get(); if (!pd.exists) return;
        if (await flwVerify(d.id, d.tx_ref, pd.data().chargeMinor, pd.data().chargeCurrency)) await markPaid(d.tx_ref, { id: d.id });
    }));

    /* =============================================================== ADMIN =============================================================== */
    app.get('/ads/admin/campaigns', requireAuth, requireAdmin, wrap(async (req, res) => {
        const st = str(req.query.status, 20); let q = col('adCampaigns');
        if (st === 'live') q = q.where('status', '==', 'approved'); else if (st) q = q.where('status', '==', st);
        const r = await (st ? q.limit(200) : q.orderBy('createdAt', 'desc').limit(100)).get();      // status filter + orderBy would need a composite index → sort in code
        let list = r.docs.map(d => shape(Object.assign({ id: d.id }, d.data()))).sort((a, b) => b.createdAt - a.createdAt);
        if (st === 'live') list = list.filter(c => c.live);
        const counts = {}; for (const s of ['in_review', 'approved', 'rejected', 'ended', 'exhausted', 'pending_payment']) counts[s] = (await col('adCampaigns').where('status', '==', s).get()).size;
        res.json({ campaigns: list, counts });
    }));
    app.post('/ads/admin/campaign/:id/approve', requireAuth, requireAdmin, wrap(async (req, res) => {
        const ref = col('adCampaigns').doc(str(req.params.id, 80)), d = await ref.get();
        if (!d.exists || d.data().status !== 'in_review') return res.status(400).json({ error: 'Not in review' });
        await ref.update({ status: 'approved', reviewedBy: req.uid, reviewedAt: now(), updatedAt: now() }); liveAt = 0; await audit(req, 'approve', d.id); notify(d.data().vendorId, { type: 'ads', title: 'Your ad was approved', body: hl(d.data()) + ' is now live.', link: 'ads' }); res.json({ ok: true });
    }));
    app.post('/ads/admin/campaign/:id/reject', requireAuth, requireAdmin, wrap(async (req, res) => {
        const reason = str((req.body || {}).reason, 300); if (!reason) return res.status(400).json({ error: 'Give a reason' });
        const ref = col('adCampaigns').doc(str(req.params.id, 80)), d = await ref.get();
        if (!d.exists || !['in_review', 'approved'].includes(d.data().status)) return res.status(400).json({ error: 'Cannot reject' });
        const c = d.data(), left = c.house ? 0 : Math.max(0, num(c.paidCents, 0) - num(c.spentCents, 0));
        await ref.update({ status: 'rejected', rejectReason: reason, reviewedBy: req.uid, reviewedAt: now(), settled: true, settledCents: left, updatedAt: now() });
        if (left > 0) await credit(c.ownerUid, left, 'Refund · ad rejected', d.id);
        notify(c.vendorId, { type: 'ads', title: 'Your ad was rejected', body: hl(c) + ': ' + reason + (left > 0 ? ' · ' + money(left) + ' refunded to Ad credit.' : ''), link: 'ads' });
        liveAt = 0; await audit(req, 'reject', d.id, { reason }); res.json({ ok: true, refundedCents: left });
    }));
    app.post('/ads/admin/campaign/:id/edit', requireAuth, requireAdmin, wrap(async (req, res) => {
        const b = req.body || {}, cr = b.creative || {}, u = { updatedAt: now() };
        if (cr.headline != null) u['creative.headline'] = str(cr.headline, 60);
        if (cr.sub != null) u['creative.sub'] = str(cr.sub, 60);
        if (cr.cta != null && CTAS.includes(cr.cta)) u['creative.cta'] = cr.cta;
        if (cr.imageUrl != null && /^https:\/\//.test(cr.imageUrl)) u['creative.imageUrl'] = str(cr.imageUrl, 500);
        await col('adCampaigns').doc(str(req.params.id, 80)).update(u); liveAt = 0; await audit(req, 'edit', req.params.id); res.json({ ok: true });
    }));
    app.post('/ads/admin/campaign/:id/pause', requireAuth, requireAdmin, wrap(async (req, res) => {
        await col('adCampaigns').doc(str(req.params.id, 80)).update({ paused: true, pausedByAdmin: true, updatedAt: now() }); liveAt = 0; await audit(req, 'pause', req.params.id); res.json({ ok: true });
    }));
    app.post('/ads/admin/campaign/:id/unpause', requireAuth, requireAdmin, wrap(async (req, res) => {
        await col('adCampaigns').doc(str(req.params.id, 80)).update({ paused: false, pausedByAdmin: false, updatedAt: now() }); liveAt = 0; await audit(req, 'unpause', req.params.id); res.json({ ok: true });
    }));
    app.post('/ads/admin/house', requireAuth, requireAdmin, wrap(async (req, res) => {     // free ad created by admin (platform promo / partner)
        const b = req.body || {}, days = Math.min(90, Math.max(1, Math.round(num(+b.days, 7)))), startAt = Math.max(now(), num(+b.startAt, 0) || now());
        const placements = (Array.isArray(b.placements) ? b.placements : []).filter(p => PLACEMENTS.includes(p)); if (!placements.length) return res.status(400).json({ error: 'Choose placements' });
        const cr = b.creative || {}, tg = b.targeting || {}, vendorId = lc(b.vendorId || '');
        const creative = { headline: str(cr.headline, 60), sub: str(cr.sub, 60), imageUrl: /^https:\/\//.test(str(cr.imageUrl, 500)) ? str(cr.imageUrl, 500) : '', cta: CTAS.includes(cr.cta) ? cr.cta : 'Visit store' };
        if (!creative.headline) return res.status(400).json({ error: 'Headline required' });
        const doc = { ownerUid: req.uid, house: true, vendorId, kind: ['product', 'service', 'provider'].includes(b.kind) ? b.kind : 'store', surface: (Array.isArray(b.placements) ? b.placements : []).some(isSvc) ? 'services' : 'marketplace', productId: str(b.productId, 80), category: str(b.category, 60), objective: 'visits', placements,
            targeting: { cc: str(tg.cc, 3).toUpperCase(), state: str(tg.state, 60), lga: str(tg.lga, 60), categories: (Array.isArray(tg.categories) ? tg.categories : []).slice(0, 8).map(x => str(x, 40)) },
            keywords: lc(creative.headline + ' ' + (b.keywords || '')).split(/[^a-z0-9]+/).filter(x => x.length > 1).slice(0, 40), creative,
            budgetCents: 0, days, startAt, endAt: startAt + days * 86400e3, status: 'approved', paused: false, impressions: 0, clicks: 0, enquiries: 0, spentCents: 0, createdAt: now(), updatedAt: now(), reviewedBy: req.uid };
        const ref = await col('adCampaigns').add(doc); liveAt = 0; await audit(req, 'house', ref.id); res.json({ id: ref.id });
    }));
    app.get('/ads/admin/revenue', requireAuth, requireAdmin, wrap(async (req, res) => {
        const days = Math.min(90, Math.max(1, parseInt(req.query.days, 10) || 30)), since = now() - days * 86400e3;
        const pays = { docs: (await col('adPayments').where('paidAt', '>=', since).get()).docs.filter(d => d.data().status === 'paid') };
        const by = {}; let paid = 0; pays.docs.forEach(d => { const p = d.data(); paid += p.amountCents; if (p.provider === 'credit') return; const k = dayKey(p.paidAt); by[k] = (by[k] || 0) + p.amountCents; });
        const st = await col('adStats').where('day', '>=', dayKey(since)).get(); let spent = 0, impr = 0, clk = 0, enq = 0; const spBy = {};
        st.docs.forEach(d => { const s = d.data(); spent += s.spentCents || 0; impr += s.impressions || 0; clk += s.clicks || 0; enq += s.enquiries || 0; spBy[s.day] = (spBy[s.day] || 0) + (s.spentCents || 0); });
        const top = {}; const cs = await col('adCampaigns').where('paidAt', '>=', since).get(); cs.docs.forEach(d => { const c = d.data(); top[c.vendorId] = (top[c.vendorId] || 0) + num(c.paidCents, 0); });
        const live = (await loadLive(true)).length;
        res.json({ days, cashInCents: Object.values(by).reduce((a, b) => a + b, 0), allPaidCents: paid, earnedCents: spent, impressions: impr, clicks: clk, enquiries: enq, ctr: impr ? Math.round(clk / impr * 10000) / 100 : 0, liveAds: live,
            cashByDay: by, earnedByDay: spBy, topAdvertisers: Object.entries(top).sort((a, b) => b[1] - a[1]).slice(0, 8).map(([vendorId, cents]) => ({ vendorId, cents })) });
    }));
    app.post('/ads/admin/fx', requireAuth, requireAdmin, wrap(async (req, res) => {      // { rates: { NGN: 1600, GHS: 15, ... } } units per 1 USD
        const r = (req.body || {}).rates || {}, cur = await getFx(), next = Object.assign({}, cur);
        Object.keys(r).forEach(k => { const c = String(k).toUpperCase().slice(0, 3), v = Number(r[k]); if (/^[A-Z]{3}$/.test(c) && v > 0 && v < 1e7 && c !== 'USD') next[c] = v; });
        next.USD = 1; await col('adConfig').doc('fx').set({ rates: next, updatedAt: now() }); fxCache = null; await audit(req, 'fx', 'fx', r); res.json({ fx: next });
    }));
    app.post('/ads/admin/pricing', requireAuth, requireAdmin, wrap(async (req, res) => {
        const b = req.body || {}, cur = await getPricing(), next = JSON.parse(JSON.stringify(cur));
        ['minBudgetCents', 'maxBudgetCents', 'minDays', 'maxDays'].forEach(k => { if (typeof b[k] === 'number' && b[k] > 0) next[k] = Math.round(b[k]); });
        PLACEMENTS.forEach(p => { const x = (b.placements || {})[p]; if (!x) return; if (typeof x.rateCents === 'number' && x.rateCents > 0) next.placements[p].rateCents = Math.round(x.rateCents); if (typeof x.enabled === 'boolean') next.placements[p].enabled = x.enabled; });
        await col('adConfig').doc('pricing').set(next); pricingCache = null; await audit(req, 'pricing', 'pricing', b); res.json({ pricing: next });
    }));

    return { flush, sweep, _t: { signToken, readToken, matches, markPaid, getPricing } };
};
