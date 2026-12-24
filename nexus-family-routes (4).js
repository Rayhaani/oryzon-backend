// ════════════════════════════════════════════════════════════
//  FAMILY GROUP — every write that moves money, votes or trust
//  happens HERE, with the Admin SDK. Firestore rules make all fam* collections read-only for clients.
//
//  In server.js (next to the other mountXxx lines):
//      const mountFamily = require('./nexus-family-routes');
//      mountFamily(app, { admin, requireAuth });
// ════════════════════════════════════════════════════════════
module.exports = function mountFamily(app, { admin, requireAuth }) {
    const fsx = () => admin.firestore();
    const FV = admin.firestore.FieldValue;
    const SILENT_DAYS = 7, DAY = 86400000;
    const CYCLES = ['daily', 'weekly', 'biweekly', 'monthly'];
    const CURRENCIES = ['USD', 'EUR', 'GBP'];   // base currency of the fund is USD
    const SLUG_RE = /^[A-Za-z0-9_-]{1,80}$/, USER_RE = /^[A-Za-z0-9_.-]{1,40}$/;
    const FAM_ANCHOR = '2024-01-01';

    class HttpErr extends Error { constructor(status, msg) { super(msg); this.status = status; } }
    const bad = (m) => new HttpErr(400, m), forbid = (m) => new HttpErr(403, m), conflict = (m) => new HttpErr(409, m);
    const route = (fn) => async (req, res) => {
        try { const out = await fn(req); res.json(Object.assign({ success: true }, out || {})); }
        catch (e) {
            if (e instanceof HttpErr) return res.status(e.status).json({ error: e.message });
            console.error('family route error:', req.path, e && e.message); res.status(500).json({ error: 'Something went wrong' });
        }
    };

    // ---------- identity & group ----------
    async function whoAmI(req) {
        const snap = await fsx().doc('uidMap/' + req.uid).get();
        const u = snap.exists && snap.data().username;
        if (!u || !USER_RE.test(u)) throw forbid('Sign in again');
        const ud = await fsx().doc('users/' + u).get();
        if (!ud.exists || ud.data().uid !== req.uid) throw forbid('Sign in again');
        return u;
    }
    async function loadGroup(slug, me) {
        if (typeof slug !== 'string' || !SLUG_RE.test(slug)) throw bad('Bad group');
        const ref = fsx().doc('groups/' + slug), snap = await ref.get();
        if (!snap.exists) throw new HttpErr(404, 'Group not found');
        const g = snap.data();
        if (g.type !== 'family') throw bad('This is not a Family group');
        const m = await fsx().doc(`groups/${slug}/members/${me}`).get();
        if (!m.exists) throw forbid('Only members can do this');
        return { ref, g, slug, me };
    }
    const elders = g => Array.isArray(g.elders) ? g.elders : [];
    async function mustBeMember(slug, u) {
        if (typeof u !== 'string' || !USER_RE.test(u)) throw bad('Bad member');
        const m = await fsx().doc(`groups/${slug}/members/${u}`).get();
        if (!m.exists) throw bad('That person is not a member');
    }

    // ---------- calendar (same maths as the app) ----------
    function validTz(tz) { try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return tz; } catch (e) { return null; } }
    const tzOf = g => validTz(g.famTz) || validTz(g.sched && g.sched.tz) || 'UTC';
    function todayKey(ms, tz) {
        const p = new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(ms || Date.now()));
        return p;   // YYYY-MM-DD
    }
    const k2d = k => { const p = k.split('-').map(Number); return new Date(Date.UTC(p[0], p[1] - 1, p[2])); };
    const d2k = d => d.toISOString().slice(0, 10);
    const addDays = (k, n) => { const d = k2d(k); d.setUTCDate(d.getUTCDate() + n); return d2k(d); };
    const dayDiff = (a, b) => Math.round((k2d(b) - k2d(a)) / DAY);
    const monday = k => addDays(k, -((k2d(k).getUTCDay() + 6) % 7));
    function periodOf(cycle, key) {
        let start, end, id;
        if (cycle === 'daily') { start = end = key; id = 'd' + key; }
        else if (cycle === 'weekly') { start = monday(key); end = addDays(start, 6); id = 'w' + start; }
        else if (cycle === 'biweekly') { const n = Math.floor(dayDiff(FAM_ANCHOR, key) / 14); start = addDays(FAM_ANCHOR, n * 14); end = addDays(start, 13); id = 'b' + start; }
        else { const p = key.split('-'); start = p[0] + '-' + p[1] + '-01'; const d = k2d(start); d.setUTCMonth(d.getUTCMonth() + 1); d.setUTCDate(0); end = d2k(d); id = 'm' + p[0] + '-' + p[1]; }
        return { id, start, end, next: addDays(end, 1), cycle };
    }
    function cycleNow(g) {
        const tk = todayKey(Date.now(), tzOf(g)), base = g.famCycle || { cycle: 'monthly', amount: 10 }, nx = g.famCycleNext;
        if (nx && nx.effectiveKey && tk >= nx.effectiveKey) return { cycle: nx.cycle, amount: nx.amount };
        return { cycle: base.cycle || 'monthly', amount: base.amount || 10 };
    }
    const curPeriod = g => periodOf(cycleNow(g).cycle, todayKey(Date.now(), tzOf(g)));

    // ---------- voting rules (identical to the app: a silent elder is skipped after 7 days) ----------
    function effective(rec) {
        const E = Array.isArray(rec.elders) ? rec.elders : [], votes = rec.votes || {}, age = (Date.now() - (rec.createdMs || Date.now())) / DAY;
        const skipped = E.filter(e => !votes[e] && age >= SILENT_DAYS), active = E.filter(e => !skipped.includes(e));
        const rejected = E.some(e => votes[e] && votes[e].v === 'reject');
        const yes = active.filter(e => votes[e] && votes[e].v === 'approve').length;
        let state = rec.status || 'open';
        if (state === 'open') { if (rejected) state = 'rejected'; else if (active.length && yes === active.length) state = 'approved'; }
        return state;
    }

    // ---------- push (best effort) ----------
    async function push(users, title, body) {
        try {
            const db = admin.database();
            await Promise.all([...new Set(users)].filter(u => USER_RE.test(u || '')).slice(0, 50).map(async u => {
                try {
                    const s = await db.ref('fcm_tokens/' + u).once('value'); if (!s.exists()) return;
                    await admin.messaging().send({ token: s.val().token, notification: { title: String(title).slice(0, 100), body: String(body).slice(0, 300) } });
                } catch (e) { /* dead token etc. */ }
            }));
        } catch (e) {}
    }
    const money = n => '$' + Number(n).toLocaleString('en-US');
    const intIn = (v, min, max) => { const n = Number(v); return Number.isInteger(n) && n >= min && n <= max ? n : null; };

    // ---------- ledger write (shared by app contribution and treasurer cash) ----------
    async function recordIn(ctx, { forUser, extra, method, source, currency, payAmount, rate, label }) {
        const { g, slug, me } = ctx, cyc = cycleNow(g), per = curPeriod(g), amount = cyc.amount + extra;
        const lref = fsx().doc(`groups/${slug}/famLedger/in_${per.id}_${forUser}`), sref = fsx().doc(`groups/${slug}/famFund/summary`);
        const code = 'FAM-' + per.start.replace(/\D/g, '').slice(2, 6) + '-' + String(Math.floor(Math.random() * 90000) + 10000);
        const doc = { type: 'in', for: forUser, by: me, amount, base: cyc.amount, extra, currency, payAmount, rate, method, period: per.id, periodLabel: label, cycle: cyc.cycle, until: per.next, source, ref: code, status: 'recorded', gatewayRef: null, ts: FV.serverTimestamp(), tsMs: Date.now() };
        await fsx().runTransaction(async tx => {
            const ex = await tx.get(lref); if (ex.exists) throw conflict('covered');
            tx.set(lref, doc);
            tx.set(sref, { balance: FV.increment(amount), inTotal: FV.increment(amount), ['col_' + per.id]: FV.increment(amount), ['cnt_' + per.id]: FV.increment(1) }, { merge: true });
        });
        return Object.assign({ id: 'in_' + per.id + '_' + forUser }, doc, { ts: null });
    }

    // POST /fam/contribute  { slug, forUser, extra, currency, payAmount, rate, label, method }
    app.post('/fam/contribute', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        const forUser = b.forUser || me; await mustBeMember(ctx.slug, forUser);
        const extra = b.extra == null ? 0 : intIn(b.extra, 0, 10000000); if (extra == null) throw bad('Bad extra amount');
        const currency = CURRENCIES.includes(b.currency) ? b.currency : 'USD';
        const method = ['card', 'bank', 'mobile', 'wallet'].includes(b.method) ? b.method : 'card';
        // PAYMENT GATEWAY HOOK: when Paystack/Flutterwave is connected, verify the payment HERE before recording.
        // Until then the contribution is recorded as "recorded" (no money has moved through the app).
        const entry = await recordIn(ctx, { forUser, extra, method, source: 'app', currency, payAmount: Number(b.payAmount) || 0, rate: Number(b.rate) || 1, label: String(b.label || '').slice(0, 60) });
        return { entry };
    }));

    // POST /fam/cash  { slug, forUser, amount, label }   (treasurer only)
    app.post('/fam/cash', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        if (ctx.g.treasurer !== me) throw forbid('Only the treasurer can record cash');
        await mustBeMember(ctx.slug, b.forUser);
        const amount = intIn(b.amount, 1, 1000000000), base = cycleNow(ctx.g).amount;
        if (amount == null || amount < base) throw bad('The amount is below the contribution');
        const entry = await recordIn(ctx, { forUser: b.forUser, extra: amount - base, method: 'cash', source: 'cash', currency: 'USD', payAmount: amount, rate: 1, label: String(b.label || '').slice(0, 60) });
        return { entry };
    }));

    // ---------- aid ----------
    async function findAid(slug, id) {
        if (typeof id !== 'string' || !/^[A-Za-z0-9]{1,40}$/.test(id)) throw bad('Bad request id');
        for (const col of ['famAid', 'famAidElders']) {
            const ref = fsx().doc(`groups/${slug}/${col}/${id}`), s = await ref.get();
            if (s.exists) return { ref, a: s.data(), id };
        }
        throw new HttpErr(404, 'Request not found');
    }
    app.post('/fam/aid/submit', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        const target = b.forUser || me; await mustBeMember(ctx.slug, target);
        const amount = intIn(b.amount, 1, 1000000000), story = String(b.story || '').trim();
        const cat = ['Health', 'Education', 'Wedding', 'Business', 'Other'].includes(b.category) ? b.category : 'Other';
        if (amount == null) throw bad('Enter an amount'); if (story.length < 10 || story.length > 500) throw bad('Tell the elders the story (10-500 characters)');
        const proof = (Array.isArray(b.proof) ? b.proof : []).slice(0, 8).filter(p => p && typeof p.url === 'string' && /^https:\/\//.test(p.url)).map(p => ({ name: String(p.name || 'file').slice(0, 40), url: p.url.slice(0, 600), kind: p.kind === 'pdf' ? 'pdf' : 'image' }));
        const E = elders(ctx.g).filter(e => e !== me && e !== target); if (!E.length) throw bad('No elders are available to review this');
        const audience = b.audience === 'family' ? 'family' : 'elders';
        const tu = await fsx().doc('users/' + target).get();
        const ref = fsx().collection(`groups/${ctx.slug}/${audience === 'family' ? 'famAid' : 'famAidElders'}`).doc();
        await ref.set({ for: target, forUid: tu.exists ? tu.data().uid || null : null, requester: me, requesterUid: req.uid, category: cat, amount, story, proof, audience, elders: E, status: 'open', votes: {}, createdAt: FV.serverTimestamp(), createdMs: Date.now() });
        push(E, ctx.g.name || 'Family fund', `${target === me ? me : target} needs ${money(amount)} (${cat})`);
        return { id: ref.id };
    }));
    app.post('/fam/aid/vote', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        if (!['approve', 'reject'].includes(b.v)) throw bad('Bad vote');
        const { ref, a } = await findAid(ctx.slug, b.id);
        if (!(a.elders || []).includes(me)) throw forbid('Only the elders on this request can vote');
        let finalState = null, rec = null;
        await fsx().runTransaction(async tx => {
            const s = await tx.get(ref); rec = s.data();
            if ((rec.status || 'open') !== 'open') throw conflict('This request is already closed');
            if ((rec.votes || {})[me]) throw conflict('You already voted');
            rec.votes = Object.assign({}, rec.votes, { [me]: { v: b.v, ts: Date.now() } });
            const st = effective(rec); const upd = { ['votes.' + me]: { v: b.v, ts: Date.now() } };
            if (st === 'approved' || st === 'rejected') { upd.status = st; finalState = st; }
            tx.update(ref, upd);
        });
        if (finalState) push([rec.requester, ctx.g.treasurer].filter(Boolean), ctx.g.name || 'Family fund', finalState === 'approved' ? `Aid of ${money(rec.amount)} was approved` : 'An aid request was declined');
        return { status: finalState || 'open' };
    }));
    app.post('/fam/aid/withdraw', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me), { ref, a } = await findAid(ctx.slug, b.id);
        if (a.requester !== me) throw forbid('Only the person who asked can withdraw'); if ((a.status || 'open') !== 'open') throw conflict('This request is already closed');
        await ref.update({ status: 'withdrawn' }); return {};
    }));
    app.post('/fam/aid/proof', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me), { ref, a } = await findAid(ctx.slug, b.id), p = b.item || {};
        if (a.requester !== me) throw forbid('Only the person who asked can add proof'); if ((a.status || 'open') !== 'open') throw conflict('This request is already closed');
        if (typeof p.url !== 'string' || !/^https:\/\//.test(p.url) || (a.proof || []).length >= 8) throw bad('Cannot add this file');
        await ref.update({ proof: FV.arrayUnion({ name: String(p.name || 'file').slice(0, 40), url: p.url.slice(0, 600), kind: p.kind === 'pdf' ? 'pdf' : 'image' }) }); return {};
    }));
    app.post('/fam/aid/release', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        if (ctx.g.treasurer !== me) throw forbid('Only the treasurer can release money');
        const { ref, a, id } = await findAid(ctx.slug, b.id);
        if (me === a.for || me === a.requester) throw forbid('You cannot release money to yourself');
        const lref = fsx().doc(`groups/${ctx.slug}/famLedger/out_${id}`), sref = fsx().doc(`groups/${ctx.slug}/famFund/summary`);
        let entry;
        await fsx().runTransaction(async tx => {
            const [as, ls, ss] = await Promise.all([tx.get(ref), tx.get(lref), tx.get(sref)]);
            const rec = as.data();
            if (ls.exists || rec.status === 'disbursed') throw conflict('Already released');
            if (rec.status === 'withdrawn' || effective(rec) !== 'approved') throw conflict('This request is not approved');
            if ((ss.exists ? ss.data().balance || 0 : 0) < rec.amount) throw conflict('The fund balance is too low');
            entry = { type: 'out', for: rec.for, by: me, amount: rec.amount, category: rec.category || 'Aid', aidId: id, currency: 'USD', method: 'fund', period: null, source: 'app', ref: 'AID-' + String(Math.floor(Math.random() * 900000) + 100000), status: 'recorded', ts: FV.serverTimestamp(), tsMs: Date.now() };
            tx.set(lref, entry);
            tx.set(sref, { balance: FV.increment(-rec.amount), aidOut: FV.increment(rec.amount) }, { merge: true });
            tx.update(ref, { status: 'disbursed', disbursedMs: Date.now(), disbursedBy: me });
            b._amount = rec.amount; b._for = rec.for; b._req = rec.requester;
        });
        push([b._for, b._req], ctx.g.name || 'Family fund', `${money(b._amount)} has been released`);
        return { entry: Object.assign({ id: 'out_' + id }, entry, { ts: null }) };
    }));

    // ---------- contribution cycle ----------
    async function finishProp(ctx, ref, prop) {
        const st = effective(prop); if (st !== 'approved' && st !== 'rejected') return null;
        await fsx().runTransaction(async tx => {
            const s = await tx.get(ref); if (!s.exists || s.data().status !== 'open') return;
            tx.update(ref, { status: st });
            if (st === 'approved') {
                const g = (await tx.get(ctx.ref)).data(), tz = tzOf(g), eff = periodOf(cycleNow(g).cycle, todayKey(Date.now(), tz)).next;
                tx.update(ctx.ref, { famCycleNext: { cycle: prop.cycle, amount: prop.amount, effectiveKey: eff, propId: ref.id } });
            }
        });
        return st;
    }
    app.post('/fam/cycle/propose', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        if (!elders(ctx.g).includes(me)) throw forbid('Only elders can change the cycle');
        const amount = intIn(b.amount, 1, 1000000000); if (amount == null || !CYCLES.includes(b.cycle)) throw bad('Bad cycle');
        const nx = ctx.g.famCycleNext; if (nx && nx.effectiveKey && todayKey(Date.now(), tzOf(ctx.g)) < nx.effectiveKey) throw conflict('A change has already been approved');
        const open = await fsx().collection(`groups/${ctx.slug}/famCycleProps`).where('status', '==', 'open').limit(1).get();
        if (!open.empty) throw conflict('A change is already being voted on');
        const ref = fsx().collection(`groups/${ctx.slug}/famCycleProps`).doc();
        const prop = { cycle: b.cycle, amount, proposer: me, elders: elders(ctx.g), votes: { [me]: { v: 'approve', ts: Date.now() } }, status: 'open', createdAt: FV.serverTimestamp(), createdMs: Date.now() };
        await ref.set(prop);
        push(prop.elders.filter(e => e !== me), ctx.g.name || 'Family fund', `${me} proposed ${b.cycle} · ${money(amount)}`);
        const st = await finishProp(ctx, ref, prop);
        return { id: ref.id, status: st || 'open' };
    }));
    async function loadProp(ctx, id) {
        if (typeof id !== 'string' || !/^[A-Za-z0-9]{1,40}$/.test(id)) throw bad('Bad id');
        const ref = fsx().doc(`groups/${ctx.slug}/famCycleProps/${id}`), s = await ref.get(); if (!s.exists) throw new HttpErr(404, 'Not found'); return { ref, prop: s.data() };
    }
    app.post('/fam/cycle/vote', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me), { ref, prop } = await loadProp(ctx, b.id);
        if (!['approve', 'reject'].includes(b.v)) throw bad('Bad vote');
        if (!(prop.elders || []).includes(me)) throw forbid('Only elders vote on this');
        if (prop.status !== 'open') throw conflict('Voting is closed'); if ((prop.votes || {})[me]) throw conflict('You already voted');
        await ref.update({ ['votes.' + me]: { v: b.v, ts: Date.now() } });
        prop.votes = Object.assign({}, prop.votes, { [me]: { v: b.v } });
        const st = await finishProp(ctx, ref, prop);
        if (st) push([...elders(ctx.g), prop.proposer], ctx.g.name || 'Family fund', st === 'approved' ? `The contribution cycle changes to ${prop.cycle} · ${money(prop.amount)}` : 'A cycle change was declined');
        return { status: st || 'open' };
    }));
    // anyone who is an elder can ask the server to settle a vote that was decided by the 7-day skip
    app.post('/fam/cycle/settle', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me), { ref, prop } = await loadProp(ctx, b.id);
        if (!(prop.elders || []).includes(me)) throw forbid('Only elders can do this');
        if (prop.status !== 'open') return { status: prop.status };
        const st = await finishProp(ctx, ref, prop); return { status: st || 'open' };
    }));

    // ---------- trust: vouches -> verified ----------
    app.post('/fam/vouch/ask', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        if (b.by === me) throw bad('You cannot vouch for yourself'); await mustBeMember(ctx.slug, b.by);
        const ref = fsx().doc(`groups/${ctx.slug}/famVouchReqs/${me}_${b.by}`), s = await ref.get();
        if (s.exists) throw conflict('Already asked');
        await ref.set({ for: me, by: b.by, status: 'pending', ts: FV.serverTimestamp() });
        push([b.by], ctx.g.name || 'Family fund', `${me} asks you to vouch for them`);
        return {};
    }));
    app.post('/fam/vouch/answer', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        if (typeof b.id !== 'string' || !b.id.endsWith('_' + me) || b.id.length > 90) throw forbid('This is not your request');
        const ref = fsx().doc(`groups/${ctx.slug}/famVouchReqs/${b.id}`), s = await ref.get();
        if (!s.exists || s.data().by !== me) throw forbid('This is not your request'); if (s.data().status !== 'pending') throw conflict('Already answered');
        const forUser = s.data().for;
        await ref.update({ status: b.yes ? 'vouched' : 'declined', at: FV.serverTimestamp() });
        let verified = false;
        if (b.yes) {
            const q = await fsx().collection(`groups/${ctx.slug}/famVouchReqs`).where('for', '==', forUser).get();
            const n = q.docs.filter(d => d.data().status === 'vouched').length;
            if (n >= 2) { await fsx().doc(`groups/${ctx.slug}/members/${forUser}`).set({ famVerified: true, famVerifiedAt: FV.serverTimestamp() }, { merge: true }); verified = true; push([forUser], ctx.g.name || 'Family fund', 'You are now a verified family member'); }
        }
        return { verified };
    }));

    // ---------- treasurer reminders ----------
    app.post('/fam/remind', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        if (ctx.g.treasurer !== me) throw forbid('Only the treasurer can send reminders');
        const per = curPeriod(ctx.g), users = (Array.isArray(b.users) ? b.users : []).filter(u => typeof u === 'string' && USER_RE.test(u)).slice(0, 50), sent = [];
        for (const u of users) {
            const gave = await fsx().doc(`groups/${ctx.slug}/famLedger/in_${per.id}_${u}`).get(); if (gave.exists) continue;
            const rref = fsx().doc(`groups/${ctx.slug}/famReminders/${per.id}_${u}`), r = await rref.get();
            if (r.exists && Date.now() - (r.data().tsMs || 0) < 12 * 3600e3) continue;   // at most one reminder per 12 hours
            const m = await fsx().doc(`groups/${ctx.slug}/members/${u}`).get(); if (!m.exists) continue;
            await rref.set({ to: u, by: me, period: per.id, ts: FV.serverTimestamp(), tsMs: Date.now() }); sent.push(u);
        }
        push(sent, ctx.g.name || 'Family fund', `Friendly reminder: your ${cycleNow(ctx.g).cycle} contribution is due ${per.next}`);
        return { sent: sent.length };
    }));

    // ---------- family key: a relative hands a key (QR or code) to a newcomer; it counts as that relative's vouch ----------
    const KEY_TTL = 24 * 3600e3, KEY_RE = /^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{2}$/;
    app.post('/fam/key/create', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req), ctx = await loadGroup(b.slug, me);
        const open = await fsx().collection(`groups/${ctx.slug}/famKeys`).where('by', '==', me).where('used', '==', false).get();
        if (open.docs.filter(d => d.data().exp > Date.now()).length >= 5) throw conflict('You already have 5 open keys');
        const al = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789', rnd = n => Array.from(require('crypto').randomBytes(n)).map(x => al[x % al.length]).join('');
        const key = rnd(4) + '-' + rnd(4) + '-' + rnd(2), exp = Date.now() + KEY_TTL;
        await fsx().doc(`groups/${ctx.slug}/famKeys/${key}`).set({ by: me, exp, used: false, createdAt: FV.serverTimestamp() });
        return { key, expiresAt: exp };
    }));
    app.post('/fam/key/redeem', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req);
        if (typeof b.slug !== 'string' || !SLUG_RE.test(b.slug)) throw bad('Bad group');
        const key = String(b.key || '').toUpperCase().trim();
        if (!KEY_RE.test(key)) throw bad('That key does not look right');
        const g = await fsx().doc('groups/' + b.slug).get();
        if (!g.exists || g.data().type !== 'family') throw new HttpErr(404, 'Group not found');
        const kref = fsx().doc(`groups/${b.slug}/famKeys/${key}`);
        await fsx().runTransaction(async tx => {
            const k = await tx.get(kref); if (!k.exists) throw bad('That key does not exist');
            const kd = k.data();
            if (kd.used) throw conflict('That key was already used');
            if (kd.exp < Date.now()) throw conflict('That key has expired');
            if (kd.by === me) throw bad('You cannot use your own key');
            const mem = await tx.get(fsx().doc(`groups/${b.slug}/members/${kd.by}`));
            if (!mem.exists) throw conflict('The person who made this key is no longer in the group');
            const rref = fsx().doc(`groups/${b.slug}/joinRequests/${me}`), r = await tx.get(rref);
            if (!r.exists || r.data().status !== 'pending') throw conflict('Send your join request first');
            tx.update(rref, new admin.firestore.FieldPath('vouches', kd.by), true, 'viaKey', true, 'keyBy', kd.by);
            tx.update(kref, { used: true, usedBy: me, usedAt: FV.serverTimestamp() });
        });
        return {};
    }));
    // check a key without using it (lets the join screen say "Key accepted" before the request is sent)
    app.post('/fam/key/check', requireAuth, route(async req => {
        const b = req.body || {}, me = await whoAmI(req);
        if (typeof b.slug !== 'string' || !SLUG_RE.test(b.slug)) throw bad('Bad group');
        const key = String(b.key || '').toUpperCase().trim();
        if (!KEY_RE.test(key)) throw bad('That key does not look right');
        const g = await fsx().doc('groups/' + b.slug).get();
        if (!g.exists || g.data().type !== 'family') throw new HttpErr(404, 'Group not found');
        const k = await fsx().doc(`groups/${b.slug}/famKeys/${key}`).get();
        if (!k.exists) throw bad('That key does not exist');
        const kd = k.data();
        if (kd.used) throw conflict('That key was already used');
        if (kd.exp < Date.now()) throw conflict('That key has expired');
        if (kd.by === me) throw bad('You cannot use your own key');
        const mem = await fsx().doc(`groups/${b.slug}/members/${kd.by}`).get();
        if (!mem.exists) throw conflict('The person who made this key is no longer in the group');
        return { by: kd.by };
    }));
    // Who is in this family? Only for someone holding a valid invite link, and only what the "Find my parent" screen needs.
    // (Clients can no longer read the members collection of a family group unless they are members.)
    app.post('/fam/preview', requireAuth, route(async req => {
        const b = req.body || {}; await whoAmI(req);
        if (typeof b.slug !== 'string' || !SLUG_RE.test(b.slug)) throw bad('Bad group');
        const code = String(b.invite || '');
        if (!/^[A-Za-z0-9_-]{4,64}$/.test(code)) throw forbid('Invite required');
        const g = await fsx().doc('groups/' + b.slug).get();
        if (!g.exists || g.data().type !== 'family') throw new HttpErr(404, 'Group not found');
        const iv = await fsx().doc(`groups/${b.slug}/invites/${code}`).get();
        if (!iv.exists || iv.data().active === false) throw forbid('This invite is no longer active');
        const snap = await fsx().collection(`groups/${b.slug}/members`).limit(500).get();
        const members = {};
        snap.docs.forEach(d => { const x = d.data() || {}; members[d.id] = { fam: x.fam || {}, famVerified: !!x.famVerified }; });
        return { members };
    }));
};
