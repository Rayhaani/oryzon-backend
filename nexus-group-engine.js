// ============================================================
// Access-schedule engine — pure functions, no DOM, no Firebase.
// The same file runs in the app (inlined) and on the server (require).
// Every time is read in the GROUP's own IANA time zone (sched.tz).
// ============================================================
const GS_DAY = 86400000;
const gsFmt = {};
function gsValidTz(tz) { try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return tz; } catch (e) { return 'UTC'; } }
function gsParts(ms, tz) {
    tz = gsValidTz(tz || 'UTC');
    const f = gsFmt[tz] || (gsFmt[tz] = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' }));
    const o = {};
    f.formatToParts(new Date(ms)).forEach(p => { if (p.type !== 'literal') o[p.type] = +p.value; });
    const wd = (new Date(Date.UTC(o.year, o.month - 1, o.day)).getUTCDay() + 6) % 7; // 0 = Monday
    return { y: o.year, m: o.month, d: o.day, h: o.hour % 24, mi: o.minute, wd };
}
// local wall-clock time in tz -> epoch ms
function gsZoned(y, m, d, h, mi, tz) {
    const want = Date.UTC(y, m - 1, d, h, mi);
    let g = want;
    for (let i = 0; i < 3; i++) { const p = gsParts(g, tz); g += want - Date.UTC(p.y, p.m - 1, p.d, p.h, p.mi); }
    return g;
}
function gsMin(hhmm) { const a = String(hhmm || '0:0').split(':'); return (+a[0] || 0) * 60 + (+a[1] || 0); }
function gsPad(n) { return String(n).padStart(2, '0'); }
function gsDateKey(ms, tz) { const p = gsParts(ms, tz); return p.y + '-' + gsPad(p.m) + '-' + gsPad(p.d); }
// midnight (in tz) of the day that contains ms, plus n days
function gsDayStart(ms, tz, n) { const p = gsParts(ms, tz); const t = new Date(Date.UTC(p.y, p.m - 1, p.d + (n || 0))); return gsZoned(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), 0, 0, tz); }
function gsAt(ms, tz, n, hhmm) { const p = gsParts(ms, tz); const t = new Date(Date.UTC(p.y, p.m - 1, p.d + (n || 0))); const mm = gsMin(hhmm); return gsZoned(t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate(), Math.floor(mm / 60), mm % 60, tz); }
function gsIsoWeek(ms, tz) { const p = gsParts(ms, tz); const d = new Date(Date.UTC(p.y, p.m - 1, p.d)); const n = (d.getUTCDay() + 6) % 7; d.setUTCDate(d.getUTCDate() - n + 3); const f = new Date(Date.UTC(d.getUTCFullYear(), 0, 4)); return 1 + Math.round(((d - f) / GS_DAY - 3 + ((f.getUTCDay() + 6) % 7)) / 7); }

// ---------- quiet hours ----------
function gsQuietSchedules(q) { return (q && q.sch) || []; }
// is `ms` inside a closed stretch of one schedule?
function gsSchClosed(s, ms, tz) {
    if (!s || !s.on) return null;
    const p = gsParts(ms, tz), nowM = p.h * 60 + p.mi, a = gsMin(s.from), b = gsMin(s.to), days = s.days || [0, 1, 2, 3, 4, 5, 6];
    const open = s.type === 'open';
    if (open) { // chat is open only inside the window, on the chosen days
        if (!days.includes(p.wd)) return null;
        const inside = a < b ? (nowM >= a && nowM < b) : (nowM >= a || nowM < b);
        return inside ? null : s;
    }
    if (a < b) return (days.includes(p.wd) && nowM >= a && nowM < b) ? s : null;
    if (nowM >= a) return days.includes(p.wd) ? s : null;                 // evening part belongs to today
    if (nowM < b) return days.includes((p.wd + 6) % 7) ? s : null;        // morning part belongs to yesterday
    return null;
}
function gsQuietNow(q, ms, tz) {
    if (!q || !q.on) return null;
    if (q.holidays && (q.holidayList || []).includes(gsDateKey(ms, tz))) return null;
    for (const s of gsQuietSchedules(q)) { const c = gsSchClosed(s, ms, tz); if (c) return c; }
    return null;
}
// when does chat open again (scan minute by minute, at most 8 days)
function gsReopenAt(q, ms, tz) {
    let t = Math.floor(ms / 60000) * 60000 + 60000;
    for (let i = 0; i < 8 * 1440; i++, t += 60000) if (!gsQuietNow(q, t, tz)) return t;
    return 0;
}

// ---------- presentations + moments (a "session" = one person may post between from and to) ----------
function gsMomentHits(m, dayMs, tz) {
    const p = gsParts(dayMs, tz), dk = p.y + '-' + gsPad(p.m) + '-' + gsPad(p.d);
    const b = String(m.date || '').split('-').map(Number);
    if (b.length < 3 || !b[0]) return false;
    if (m.repeat === 'weekly') { const base = gsParts(gsZoned(b[0], b[1], b[2], 12, 0, tz), tz).wd; return p.wd === base && dk >= m.date; }
    if (m.repeat === 'monthly') return p.d === b[2] && dk >= m.date;
    if (m.repeat === 'yearly') return p.d === b[2] && p.m === b[1] && dk >= m.date;
    return dk === m.date;
}
function gsSessionsOnDay(S, dayMs, tz) {
    const out = [], p = gsParts(dayMs, tz), dk = p.y + '-' + gsPad(p.m) + '-' + gsPad(p.d);
    const pres = S && S.pres;
    if (pres && pres.on) (pres.slots || []).forEach(sl => {
        if (!(sl.days || []).includes(p.wd)) return;
        const ext = ((pres.ext || {})[sl.id + '|' + dk] || 0) * 60000;
        const key = sl.id + '|' + dk;
        if (sl.once && sl.once !== dk) return;
        if ((pres.skipped || {})[key] || (pres.ended || {})[key]) return;
        out.push({ key, kind: 'slot', id: sl.id, user: (pres.over || {})[key] || sl.user, from: gsAt(dayMs, tz, 0, sl.from), to: gsAt(dayMs, tz, 0, sl.to) + ext, title: '' });
    });
    const mom = S && S.mom;
    if (mom && mom.on) (mom.list || []).forEach(m => {
        if (!gsMomentHits(m, dayMs, tz)) return;
        const ext = ((mom.ext || {})[m.id + '|' + dk] || 0) * 60000;
        const key = m.id + '|' + dk;
        if ((mom.skipped || {})[key] || (mom.ended || {})[key]) return;
        out.push({ key, kind: 'moment', id: m.id, user: (mom.over || {})[key] || m.user, from: gsAt(dayMs, tz, 0, m.from || '09:00'), to: gsAt(dayMs, tz, 0, m.to || '10:00') + ext, title: m.title || '' });
    });
    return out.sort((a, b) => a.from - b.from);
}
function gsSessionNow(S, ms, tz) {
    for (const off of [-1, 0]) { // yesterday's session may run past midnight
        const list = gsSessionsOnDay(S, gsDayStart(ms, tz, off) + 3600000, tz);
        const hit = list.find(x => ms >= x.from && ms < x.to);
        if (hit) return hit;
    }
    return null;
}
function gsSessionsNext(S, ms, tz, n, days) {
    const out = [];
    for (let i = 0; i < (days || 370) && out.length < n; i++) {
        gsSessionsOnDay(S, gsDayStart(ms, tz, i) + 3600000, tz).forEach(x => { if (x.from > ms && out.length < n) out.push(x); });
    }
    return out;
}

// ---------- rotation: { on, cur, until, queue:[usernames after cur], days, repeat, random, remind } ----------
function gsRotAt(r, ms) {
    if (!r || !r.on || !r.cur) return null;
    let cur = r.cur, until = +r.until || 0, q = (r.queue || []).slice(), g = 0;
    const per = (r.days || 7) * GS_DAY;
    while (until && ms >= until && g++ < 800) {
        if (!q.length) { if (!r.repeat) return { ended: true, cur: null, until, queue: [] }; q.push(cur); }
        const nx = q.shift(); if (r.repeat) q.push(cur); cur = nx; until += per;
    }
    return { cur, until, queue: q, ended: false };
}
function gsRotPlan(r, ms, n) {
    const s = gsRotAt(r, ms); if (!s || s.ended) return [];
    const out = [{ user: s.cur, until: s.until }];
    let q = s.queue.slice(), cur = s.cur, until = s.until; const per = (r.days || 7) * GS_DAY;
    for (let i = 1; i < n; i++) {
        if (!q.length) { if (!r.repeat) break; q.push(cur); }
        const nx = q.shift(); if (r.repeat) q.push(cur); cur = nx; until += per; out.push({ user: cur, until });
    }
    return out;
}

// ---------- vendor ads: { on, def, v:[{user, p:[7]}], used:{ 'YYYY-MM-DD': { user: n } } } ----------
function gsVenP(V, v) { const d = V && V.def != null ? +V.def : 2; return v.p || [d, d, d, d, d, 0, 0]; }
function gsVenQuota(V, user, ms, tz) {
    if (!V || !V.on) return null;
    const v = (V.v || []).find(x => x.user === user); if (!v) return null;
    const p = gsParts(ms, tz), allowed = +(gsVenP(V, v)[p.wd] || 0);
    const used = +((((V.used || {})[gsDateKey(ms, tz)]) || {})[user] || 0);
    return { allowed, used, left: Math.max(0, allowed - used) };
}
function gsVenTotals(V) {
    const v = (V && V.v) || [], days = [0, 1, 2, 3, 4, 5, 6].map(d => v.reduce((a, x) => a + (+(gsVenP(V, x)[d]) || 0), 0));
    return { vendors: v.filter(x => gsVenP(V, x).some(n => +n > 0)).length, days, max: Math.max(0, ...days) };
}
function gsVenOpenNow(V, ms, tz) {
    if (!V || !V.on) return [];
    return (V.v || []).map(x => Object.assign({ user: x.user }, gsVenQuota(V, x.user, ms, tz))).filter(x => x.allowed > 0 && x.left > 0);
}

// ---------- the one answer the app and the server both use ----------
// returns { block, allow, info }
//   block: null | { type:'quiet'|'pres'|'rot'|'ven', ... }   (this person cannot post now)
//   allow: true when a schedule names this person for this moment (overrides a closed/selected base)
//   info : something to show in the bar even when posting is allowed (presenter is live, vendor quota)
function gsDecide(S, user, staff, ms, tz) {
    const res = { block: null, allow: false, info: null };
    if (!S) return res;
    const q = S.quiet && S.quiet.on ? gsQuietNow(S.quiet, ms, tz) : null;
    if (q && !(staff && S.quiet.admins !== false)) { res.block = { type: 'quiet', until: gsReopenAt(S.quiet, ms, tz), name: q.name || '', show: S.quiet.show || 'read' }; return res; }
    if (staff) return res;
    const now = gsSessionNow(S, ms, tz), gated = (S.pres && S.pres.on) || (S.mom && S.mom.on);
    if (gated) {
        if (now && now.user === user) { res.allow = true; res.info = { type: 'live', until: now.to, kind: now.kind }; }
        else if (now) { res.block = { type: 'pres', mode: 'other', user: now.user, until: now.to }; return res; }
        else {
            // only block when this group really uses sessions as its way of opening (a presentation schedule with slots)
            const hasAny = ((S.pres && S.pres.on && (S.pres.slots || []).length) || (S.mom && S.mom.on && (S.mom.list || []).length));
            if (hasAny) { const nx = gsSessionsNext(S, ms, tz, 1, 14)[0]; res.block = { type: 'pres', mode: 'next', user: nx ? nx.user : '', start: nx ? nx.from : 0 }; return res; }
        }
    }
    const rot = S.rot && S.rot.on ? gsRotAt(S.rot, ms) : null;
    if (rot && !rot.ended) {
        if (rot.cur === user) { res.allow = true; res.info = res.info || { type: 'turn', until: rot.until }; }
        else { res.block = { type: 'rot', user: rot.cur, until: rot.until }; return res; }
    }
    const vq = gsVenQuota(S.ven, user, ms, tz);
    if (vq) {
        if (vq.left > 0) res.info = res.info || { type: 'ven', left: vq.left, allowed: vq.allowed };
        else { res.block = { type: 'ven', allowed: vq.allowed, used: vq.used }; return res; }
    }
    return res;
}

// ---------- reminders (the server calls this every minute) ----------
// returns [{ key, user, title, body, at }] for events whose time falls in (from, to]
function gsDueReminders(S, tab, from, to, tz) {
    const out = [], R = (S && S.rem) || {};
    if (!R.on) return out;
    const before = (+R.before || 10) * 60000, label = tab === 'feed' ? 'Feed' : 'Chat';
    const push = (key, user, at, title, body) => { if (user && at > from && at <= to) out.push({ key: tab + '|' + key, user, at, title, body }); };
    for (let i = -1; i <= 1; i++) {
        gsSessionsOnDay(S, gsDayStart(to, tz, i) + 3600000, tz).forEach(x => {
            if (R.start !== false) push('pre|' + x.key, x.user, x.from - before, 'Your slot starts in ' + Math.round(before / 60000) + ' min', label + ' · ' + gsPad(gsParts(x.from, tz).h) + ':' + gsPad(gsParts(x.from, tz).mi));
            if (R.open !== false) push('open|' + x.key, x.user, x.from, label + ' is open for you', 'Closes at ' + gsPad(gsParts(x.to, tz).h) + ':' + gsPad(gsParts(x.to, tz).mi));
            if (R.close !== false) push('close|' + x.key, x.user, x.to - 5 * 60000, '5 minutes left', 'Wrap up your last post');
        });
    }
    const rot = S.rot && S.rot.on ? gsRotAt(S.rot, to) : null;
    if (rot && !rot.ended && rot.queue.length) {
        const rb = (+S.rot.remind || 60) * 60000;
        push('rot|' + rot.until, rot.queue[0], rot.until - rb, 'Your turn is coming', label + ' · opens for you soon');
    }
    return out;
}
// rotation write-back for the server: returns the new stored fields when a turn has ended
function gsRotAdvance(r, ms, shuffle) {
    if (!r || !r.on || !r.cur || !r.until || ms < r.until) return null;
    const s = gsRotAt(r, ms); if (!s) return null;
    if (s.ended) return { on: false, cur: '', queue: [], until: 0 };
    let queue = s.queue;
    if (r.random && shuffle) queue = shuffle(queue.slice());
    return { cur: s.cur, until: s.until, queue };
}
// the open/closed picture of one tab, for server rules:  { mode:'open'|'closed'|'only', users:[...] }
function gsLive(S, tab, members, ms, tz) {
    const closedAll = gsDecide(S, '\u0000nobody', false, ms, tz);
    const q = S && S.quiet && S.quiet.on ? gsQuietNow(S.quiet, ms, tz) : null;
    if (q) return { mode: 'closed', users: [] };
    const sess = gsSessionNow(S, ms, tz);
    const rot = S && S.rot && S.rot.on ? gsRotAt(S.rot, ms) : null;
    if ((S && ((S.pres && S.pres.on && (S.pres.slots || []).length) || (S.mom && S.mom.on && (S.mom.list || []).length)))) return sess ? { mode: 'only', users: [sess.user] } : { mode: 'closed', users: [] };
    if (rot && !rot.ended) return { mode: 'only', users: [rot.cur] };
    return { mode: 'open', users: [] };
}
if (typeof module !== 'undefined') module.exports = { gsParts, gsZoned, gsMin, gsPad, gsDateKey, gsDayStart, gsAt, gsIsoWeek, gsValidTz, gsSchClosed, gsQuietNow, gsReopenAt, gsSessionsOnDay, gsSessionNow, gsSessionsNext, gsRotAt, gsRotPlan, gsRotAdvance, gsVenP, gsVenQuota, gsVenTotals, gsVenOpenNow, gsDecide, gsDueReminders, gsLive, gsMomentHits };
