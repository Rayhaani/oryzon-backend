// Group access schedule — server side (runs once a minute from cron-job.org).
//  • sends the reminders (push + optional "message from the group")
//  • moves the rotation to the next member when a turn ends
//  • approves "ask for more time" requests when the group has admin approval switched off
//  • skips a slot when nobody joined in time ("Skip slot if nobody joins in")
//  • writes opened / closed lines into the Live-session activity list
// The same engine file the app uses decides every time, so the screen and the server never disagree.
const E = require('./nexus-group-engine');

const TABS = ['feed', 'chat'];
const RULE_DEF = { finish: true, askMore: true, maxExt: 15, adminOk: false, skipAfter: 15 };
const first = n => String(n || '').trim().split(/\s+/)[0] || String(n || '');
const hm = (ms, tz) => { const p = E.gsParts(ms, tz); return E.gsPad(p.h) + ':' + E.gsPad(p.mi); };
const whichMap = key => (String(key || '').split('|')[0].charAt(0) === 'm') ? 'mom' : 'pres';
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const tsMs = t => (t && typeof t.toMillis === 'function') ? t.toMillis() : (typeof t === 'number' ? t : 0);

// deps: { firestore, rtdb, messaging, FieldPath, FieldValue }   (injected so the logic can be tested without Firebase)
async function runTick(deps, now) {
    const { firestore, rtdb, messaging, FieldPath, FieldValue } = deps;
    const out = { groups: 0, reminders: 0, advanced: 0, extended: 0, skipped: 0, logs: 0, messages: 0 };
    const snap = await firestore.collection('groups').where('schedOn', '==', true).get();
    const nameCache = {};
    const nameOf = async u => {
        if (nameCache[u]) return nameCache[u];
        try { const d = await firestore.collection('users').doc(u).get(); nameCache[u] = (d.exists && d.data().fullName) || u; } catch (e) { nameCache[u] = u; }
        return nameCache[u];
    };
    const push = async (user, title, body, groupId) => {
        try {
            const t = await rtdb.ref('fcm_tokens/' + user).once('value');
            if (!t.exists()) return false;
            await messaging.send({
                token: t.val().token,
                notification: { title: String(title).slice(0, 100), body: String(body).slice(0, 300) },
                data: { url: '/group.html?group=' + groupId, type: 'group_schedule' },
                webpush: { fcm_options: { link: '/group.html?group=' + groupId } }
            });
            return true;
        } catch (e) {
            if (e && (e.code === 'messaging/registration-token-not-registered' || e.code === 'messaging/invalid-registration-token')) { try { await rtdb.ref('fcm_tokens/' + user).remove(); } catch (x) {} }
            else console.error('group schedule push failed:', e && e.message);
            return false;
        }
    };
    const posted = async (groupId, tab, user, since) => {
        if (tab === 'chat') {
            const q = await firestore.collection('groups').doc(groupId).collection('messages').orderBy('timestamp', 'desc').limit(100).get();
            return q.docs.some(d => { const m = d.data(); return m.senderUsername === user && !m.sys && tsMs(m.timestamp) >= since; });
        }
        const q = await firestore.collection('posts').where('groupId', '==', groupId).where('username', '==', user).get();
        return q.docs.some(d => tsMs(d.data().timestamp) >= since);
    };

    for (const doc of snap.docs) {
        const g = doc.data(), id = doc.id, sch = g.sched || {};
        const tz = E.gsValidTz(sch.tz) ? sch.tz : 'UTC';
        out.groups++;
        const stRef = doc.ref.collection('schedState').doc('server');
        const st = (await stRef.get()).data() || {};
        const sent = Object.assign({}, st.sent || {});
        const from = Math.max(+st.last || now - 60000, now - 10 * 60000), to = now;
        const fields = [];                         // [pathArray, value]
        const set = (path, v) => fields.push([path, v]);
        const logs = {};                           // tab -> [{t,ic,x}]
        const addLog = (tab, ic, x) => { (logs[tab] = logs[tab] || []).push({ t: now, ic, x }); out.logs++; };
        const once = key => { if (sent[key]) return false; sent[key] = now; return true; };

        for (const tab of TABS) {
            const S = sch[tab]; if (!S) continue;
            const R = Object.assign({}, RULE_DEF, (S.pres && S.pres.rules) || {});

            // 1) rotation: a turn that has ended moves on (deterministic, so repeating is harmless)
            const adv = E.gsRotAdvance(S.rot, now, shuffle);
            if (adv) { Object.keys(adv).forEach(k => set(['sched', tab, 'rot', k], adv[k])); out.advanced++; }

            // 2) opened / closed lines + reminders
            const days = [-1, 0, 1];
            const seen = {};
            for (const i of days) E.gsSessionsOnDay(S, E.gsDayStart(to, tz, i) + 3600000, tz).forEach(x => { seen[x.key] = x; });
            for (const x of Object.values(seen)) {
                const nm = first(await nameOf(x.user)), label = tab === 'feed' ? 'Feed' : 'Chat';
                if (x.from > from && x.from <= to && once('log|open|' + tab + '|' + x.key)) addLog(tab, 'fa-lock-open', label + ' opened for ' + nm);
                if (x.to > from && x.to <= to && once('log|close|' + tab + '|' + x.key)) addLog(tab, 'fa-lock', label + ' closed for ' + nm);
                if (S.rem && S.rem.on && S.rem.msg && x.from > from && x.from <= to && once('msg|' + tab + '|' + x.key)) {
                    await doc.ref.collection('messages').add({ sys: true, senderUsername: 'group', text: nm + ' has the ' + label.toLowerCase() + ' now · closes at ' + hm(x.to, tz), timestamp: FieldValue.serverTimestamp() });
                    out.messages++;
                }
            }
            if (S.rem && S.rem.on && S.rem.push !== false) {
                for (const r of E.gsDueReminders(S, tab, from, to, tz)) {
                    if (!once('rem|' + r.key + '|' + r.user)) continue;
                    if (await push(r.user, r.title, r.body, id)) out.reminders++;
                }
            }

            // 3) "ask for more time": approved here when admins do not have to approve
            const sess = E.gsSessionNow(S, now, tz);
            const reqs = (await doc.ref.collection('schedReqs').get()).docs.filter(d => d.data().tab === tab && d.data().type === 'ext');
            for (const rd of reqs) {
                const r = rd.data();
                if (R.adminOk) continue;                                   // an admin decides on the Live session screen
                if (R.askMore === false || !sess || (r.user !== sess.user)) { await rd.ref.delete(); continue; }
                const w = whichMap(sess.key), cur = +(((S[w] || {}).ext || {})[sess.key]) || 0;
                const mins = Math.min(+r.mins || 15, +R.maxExt || 15);
                set(['sched', tab, w, 'ext', sess.key], cur + mins);
                addLog(tab, 'fa-plus', first(await nameOf(r.user)) + ' extended by ' + mins + ' min · automatic');
                await rd.ref.delete(); out.extended++;
            }

            // 4) nobody joined: skip the slot
            const cur2 = E.gsSessionNow(S, now, tz);
            const skipAt = cur2 ? cur2.from + R.skipAfter * 60000 : 0;   // judged at that minute only, never later
            if (cur2 && R.skipAfter > 0 && skipAt > from && skipAt <= to && !sent['skipchk|' + tab + '|' + cur2.key]) {
                if (!(await posted(id, tab, cur2.user, cur2.from))) {
                    sent['skipchk|' + tab + '|' + cur2.key] = now;
                    set(['sched', tab, whichMap(cur2.key), 'skipped', cur2.key], true);
                    addLog(tab, 'fa-ban', 'Skipped ' + first(await nameOf(cur2.user)) + '’s slot · nobody joined');
                    out.skipped++;
                } else sent['skipchk|' + tab + '|' + cur2.key] = now;
            }
        }

        // activity list (kept to the last 30 lines)
        TABS.forEach(tab => {
            if (!logs[tab]) return;
            const old = ((sch[tab] || {}).pres || {}).act || [];
            set(['sched', tab, 'pres', 'act'], old.concat(logs[tab]).slice(-30));
        });
        if (fields.length) {
            const args = []; fields.forEach(f => { args.push(new FieldPath(...f[0]), f[1]); });
            await doc.ref.update(...args);
        }
        Object.keys(sent).forEach(k => { if (now - sent[k] > 2 * 86400000) delete sent[k]; });
        await stRef.set({ last: now, sent });
    }
    return out;
}

module.exports = function mountGroupSchedule(app, { admin, requireCronSecret }) {
    const handler = async (req, res) => {
        try {
            const r = await runTick({
                firestore: admin.firestore(), rtdb: admin.database(), messaging: admin.messaging(),
                FieldPath: admin.firestore.FieldPath, FieldValue: admin.firestore.FieldValue
            }, Date.now());
            res.json(Object.assign({ success: true }, r));
        } catch (err) {
            console.error('group schedule tick error:', err && err.message);
            res.status(500).json({ error: 'Schedule tick failed' });
        }
    };
    app.post('/groups/schedule-tick', requireCronSecret('REMINDERS_CRON_SECRET'), handler);
    app.get('/groups/schedule-tick', requireCronSecret('REMINDERS_CRON_SECRET'), handler);
};
module.exports.runTick = runTick;
