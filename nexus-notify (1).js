/* nexus-notify.js — writes in-app notifications to Firestore `mkNotifs` (server only; keep the collection closed in rules). */
exports.makeNotifier = function makeNotifier(admin) {
    const str = (v, m) => String(v == null ? '' : v).slice(0, m);
    return async function notify(to, o) {
        to = String(to || '').toLowerCase().trim(); if (!to || !o) return null;
        const r = await admin.firestore().collection('mkNotifs').add({ to, type: str(o.type, 30) || 'info', title: str(o.title, 100), body: str(o.body, 300), link: str(o.link, 80), ts: Date.now(), read: false });
        return r.id;
    };
};
