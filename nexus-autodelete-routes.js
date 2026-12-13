// Auto-delete messages — server side (call from cron-job.org every 5 minutes).
//   POST /cron/auto-delete     header:  x-cron-secret: <value of AUTODELETE_CRON_SECRET>
// Groups   : deletes groups/{id}/messages older than autoDeleteSeconds
// Channels : deletes channels/{id}/posts  older than autoDeleteSeconds
// Pages never auto-delete. autoDeleteSeconds = 0 / missing = off.
const ALLOWED = [86400, 604800, 2592000, 7776000];   // 24h, 7d, 30d, 90d (same steps as the slider)
const KINDS = [
    { col: 'groups',   sub: 'messages' },
    { col: 'channels', sub: 'posts' }
];
const BATCH = 400, MAX_PER_RUN = 5000;

async function purge(firestore, col, sub, now) {
    const out = { rooms: 0, deleted: 0 };
    const snap = await firestore.collection(col).where('autoDeleteSeconds', '>', 0).get();
    for (const room of snap.docs) {
        const secs = Number(room.data().autoDeleteSeconds);
        if (!ALLOWED.includes(secs)) continue;
        out.rooms++;
        const cutoff = new Date(now - secs * 1000);
        while (out.deleted < MAX_PER_RUN) {
            const q = await room.ref.collection(sub).where('timestamp', '<', cutoff).limit(BATCH).get();
            if (q.empty) break;
            const b = firestore.batch();
            q.docs.forEach(d => b.delete(d.ref));
            await b.commit();
            out.deleted += q.size;
            if (q.size < BATCH) break;
        }
    }
    return out;
}

async function runTick(deps, now) {
    const res = {};
    for (const k of KINDS) {
        try { res[k.col] = await purge(deps.firestore, k.col, k.sub, now); }
        catch (e) { console.error('auto-delete ' + k.col + ' failed:', e && e.message); res[k.col] = { error: true }; }
    }
    return res;
}

module.exports = function mountAutoDelete(app, { admin, requireCronSecret }) {
    app.post('/cron/auto-delete', requireCronSecret('AUTODELETE_CRON_SECRET'), async (req, res) => {
        try { res.json({ ok: true, ...(await runTick({ firestore: admin.firestore() }, Date.now())) }); }
        catch (e) { console.error(e); res.status(500).json({ error: 'failed' }); }
    });
};
module.exports.runTick = runTick;
