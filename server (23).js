const express = require('express');
const multer = require('multer');
const AWS = require('aws-sdk');
const cors = require('cors');
const path = require('path');
const admin = require('firebase-admin');
const sharp = require('sharp');

const app = express();
app.set('trust proxy', 1);
app.use(cors());
app.use((req, res, next) => req.path.startsWith('/health/backup') ? next() : express.json({ limit: req.path === '/premium/meal-scan' ? '6mb' : '100kb', verify: (r, s, buf) => { r.rawBody = buf; } })(req, res, next));

// ────────────────────────────────────────────────────────────
//  FIREBASE ADMIN — don tabbatar wanene yake kira API ɗinmu
// ────────────────────────────────────────────────────────────
admin.initializeApp({
    credential: admin.credential.cert(
        require(process.env.NODE_ENV === 'production'
            ? '/etc/secrets/serviceAccountKey.json'
            : './serviceAccountKey.json')
    ),
    databaseURL: "https://oryzon-50ea4-default-rtdb.firebaseio.com"
});

const ADMIN_UID = "3w81YH5QG6gH61II7jVCKfTRYo72"; // Admin UID
// Middleware: tabbatar mai kira ya login (Firebase Auth token)
async function requireAuth(req, res, next) {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.split('Bearer ')[1] : null;
    if (!token) return res.status(401).json({ error: 'Babu login token' });

    try {
        const decoded = await admin.auth().verifyIdToken(token);
        req.uid = decoded.uid;
        next();
    } catch (err) {
        return res.status(401).json({ error: 'Token ba daidai ba ne ko ya ƙare' });
    }
}

async function ownsUsername(uid, username) {
    const snap = await admin.database().ref(`usernames/${username}`).once('value');
    return snap.val() === uid;
}

// Middleware: tabbatar mai kira shine ADMIN
function requireAdmin(req, res, next) {
    if (req.uid !== ADMIN_UID) {
        return res.status(403).json({ error: 'Kai ba admin ba ne' });
    }
    next();
}

// ────────────────────────────────────────────────────────────
//  BACKBLAZE B2 (S3-compatible)
// ────────────────────────────────────────────────────────────
const s3 = new AWS.S3({
    accessKeyId: process.env.B2_KEY_ID,
    secretAccessKey: process.env.B2_APPLICATION_KEY,
    endpoint: process.env.B2_ENDPOINT || 'https://s3.us-east-005.backblazeb2.com',
    s3ForcePathStyle: true,
    signatureVersion: 'v4',
    region: 'us-east-005'
});

const BUCKET = 'social-media-storage';                       // bucket na yanzu — PUBLIC (hoto/video na app)
const VERIFICATION_BUCKET = 'social-media-verification-private';

const upload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: 100 * 1024 * 1024 }
});

// ════════════════════════════════════════════════════════════
//  ENDPOINTS NA YAU DA KULLUM (social media — public bucket)
// ════════════════════════════════════════════════════════════

// ── GYARA: an ƙara requireAuth — a baya wannan endpoint din BABU login da ake bukata,
// wanda ke nufin duk wanda ya sami URL/script din zai iya turawa bucket ɗinku fayiloli
// marasa iyaka (har zuwa 500MB kowanne), yana iya cika sararin ajiyar ku kyauta. ──
app.post('/upload', requireAuth, upload.single('file'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'Babu file' });

        const { type, username } = req.body;
        if (!/^[A-Za-z0-9_-]{1,40}$/.test(type || '') || !USERNAME_RE.test(username || '')) {
            return res.status(400).json({ error: 'type ko username ba daidai ba' });
        }
        if (!(await ownsUsername(req.uid, username))) return res.status(403).json({ error: 'Wannan username ba naka ba ne' });
        if (!/^(image\/(?!svg)|video\/|audio\/)/.test(req.file.mimetype)) {
            return res.status(415).json({ error: 'Irin wannan file ba a yarda ba' });
        }
        const ext = path.extname(req.file.originalname) ||
                    (req.file.mimetype.includes('video') ? '.mp4' : '.jpg');
        const fileName = `${type}/${username}_${Date.now()}${ext}`;

        const params = {
            Bucket: BUCKET,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype,
            CacheControl: 'public, max-age=31536000, immutable'
        };

        await s3.upload(params).promise();
        // Thumbnail (480px WebP) — idan hoto ne. Idan ya gaza, upload na asali ba ya lalacewa.
        let thumbUrl = null;
        try {
            if (req.file.mimetype.startsWith('image/') && !/gif|svg/.test(req.file.mimetype)) {
                const thumbKey = `thumbs/${fileName.replace(/\.[^./]+$/, '')}.webp`;
                const thumbBuf = await sharp(req.file.buffer).rotate().resize({ width: 480, withoutEnlargement: true }).webp({ quality: 72 }).toBuffer();
                await s3.upload({ Bucket: BUCKET, Key: thumbKey, Body: thumbBuf, ContentType: 'image/webp', CacheControl: 'public, max-age=31536000, immutable' }).promise();
                const medKey = `medium/${fileName.replace(/\.[^./]+$/, '')}.webp`;
                const medBuf = await sharp(req.file.buffer).rotate().resize({ width: 720, withoutEnlargement: true }).webp({ quality: 74 }).toBuffer();
                await s3.upload({ Bucket: BUCKET, Key: medKey, Body: medBuf, ContentType: 'image/webp', CacheControl: 'public, max-age=31536000, immutable' }).promise();
                thumbUrl = `https://${BUCKET}.s3.us-east-005.backblazeb2.com/${thumbKey}`;
            }
        } catch (thumbErr) {
            console.error('Thumbnail error:', thumbErr.message);
        }

        const url = `https://${BUCKET}.s3.us-east-005.backblazeb2.com/${fileName}`;

    res.json({ success: true, url, key: fileName, thumbUrl });

    } catch (err) {
        console.error('Upload error:', err);
        res.status(500).json({ error: err.message });
    }
});

// ── GYARA: an ƙara requireAuth — a baya wannan endpoint din BABU login da ake bukata,
// wanda ke nufin duk wanda ya san (ko ya yi tsammani) wani 'key', zai iya share
// wani fayil daga bucket ɗinku ba tare da izini ba. ──
app.delete('/delete', requireAuth, async (req, res) => {
    try {
        const { key } = req.body;
        if (!key) return res.status(400).json({ error: 'Babu key' });
        // Mai file ɗin ko admin kaɗai. Sunan file: <type>/<username>_<lokaci>.<ext>
        const m = String(key).match(/([^/]+)_\d+\.[A-Za-z0-9]+$/);
        const owner = m && USERNAME_RE.test(m[1]) && await ownsUsername(req.uid, m[1]);
        if (!owner && req.uid !== ADMIN_UID) return res.status(403).json({ error: 'Ba ka da izini' });
        await s3.deleteObject({ Bucket: BUCKET, Key: key }).promise();
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});
// ════════════════════════════════════════════════════════════
//  ENDPOINTS NA ID/SELFIE VERIFICATION (private bucket + auth)
// ════════════════════════════════════════════════════════════

app.post('/upload-verification', requireAuth, upload.single('file'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'Babu file' });

        const { docType } = req.body;   // "id" ko "selfie"
        if (!['id', 'id-back', 'selfie', 'business-doc', 'licence'].includes(docType)) {
            return res.status(400).json({ error: 'docType dole ya zama id ko selfie' });
        }

        const ext = path.extname(req.file.originalname) || '.jpg';
        const fileName = `${req.uid}/${docType}_${Date.now()}${ext}`;

        await s3.upload({
            Bucket: VERIFICATION_BUCKET,
            Key: fileName,
            Body: req.file.buffer,
            ContentType: req.file.mimetype
        }).promise();

        res.json({ success: true, key: fileName });

    } catch (err) {
        console.error('Verification upload error:', err);
        res.status(500).json({ error: err.message });
    }
});

app.post('/verification-url', requireAuth, requireAdmin, async (req, res) => {
    try {
        const { key } = req.body;
        if (!key) return res.status(400).json({ error: 'Babu key' });

        const url = s3.getSignedUrl('getObject', {
            Bucket: VERIFICATION_BUCKET,
            Key: key,
            Expires: 600
        });

        res.json({ success: true, url });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/verification-delete', requireAuth, requireAdmin, async (req, res) => {
    try {
        const { key } = req.body;
        if (!key) return res.status(400).json({ error: 'Babu key' });
        await s3.deleteObject({ Bucket: VERIFICATION_BUCKET, Key: key }).promise();
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ────────────────────────────────────────────────────────────
app.get('/', (req, res) => res.json({ status: 'Oryzon Media Server yana aiki!' }));

// ════════════════════════════════════════════════════════════
//  LIVEKIT — token generation domin Live Streaming
// ════════════════════════════════════════════════════════════
const { AccessToken } = require('livekit-server-sdk');

app.post('/livekit-token', requireAuth, async (req, res) => {
    try {
        const { room, canPublish } = req.body;
        if (!room) return res.status(400).json({ error: 'Babu sunan room' });

        const at = new AccessToken(
            process.env.LIVEKIT_API_KEY,
            process.env.LIVEKIT_API_SECRET,
            { identity: req.uid }
        );
        at.addGrant({
            room,
            roomJoin: true,
            canPublish: Boolean(canPublish),
            canSubscribe: true
        });

        const token = await at.toJwt();
        res.json({ success: true, token, url: process.env.LIVEKIT_URL });
    } catch (err) {
        console.error('livekit-token error:', err);
        res.status(500).json({ error: err.message });
    }
});
// ════════════════════════════════════════════════════════════
//  SECURITY HELPERS — push, cron secret, time zones
// ════════════════════════════════════════════════════════════
const crypto = require('crypto');

// Username shape that can safely be used inside a Realtime Database path.
const USERNAME_RE = /^[A-Za-z0-9_-]{1,40}$/;

// Links a push may open: a relative page of the app, or a page under the app's own origin. Anything else is dropped.
const APP_ORIGINS = ['https://rayhaani.github.io/Oryzon/'];
function safeLink(u) {
    if (typeof u !== 'string' || u.length > 500) return null;
    if (APP_ORIGINS.some(o => u.startsWith(o))) return u;
    if (/^[A-Za-z0-9_\-./?=&%#]+$/.test(u) && !u.startsWith('//') && !u.includes('..')) return u;
    return null;
}

// Only plain string data keys reach the device; reserved FCM keys are refused.
function sanitizePushData(data) {
    const out = {};
    if (!data || typeof data !== 'object' || Array.isArray(data)) return out;
    for (const key of Object.keys(data).slice(0, 10)) {
        if (!/^[A-Za-z0-9_]{1,40}$/.test(key)) continue;
        if (/^(from|notification|message_type|google.*|gcm.*)$/i.test(key)) continue;
        const v = data[key];
        if (typeof v !== 'string' && typeof v !== 'number') continue;
        if (key === 'url') { const link = safeLink(String(v)); if (link) out.url = link; continue; }
        out[key] = String(v).slice(0, 300);
    }
    return out;
}

// Sliding-window limiter (in memory — fine while the API runs as one instance).
const limiterSweeps = [];
function makeLimiter(max, windowMs) {
    const hits = new Map();
    limiterSweeps.push(() => {
        const now = Date.now();
        for (const [k, arr] of hits) {
            const live = arr.filter(t => now - t < windowMs);
            if (live.length) hits.set(k, live); else hits.delete(k);
        }
    });
    return (key) => {
        const now = Date.now();
        const live = (hits.get(key) || []).filter(t => now - t < windowMs);
        if (live.length >= max) { hits.set(key, live); return false; }
        live.push(now);
        hits.set(key, live);
        return true;
    };
}
setInterval(() => limiterSweeps.forEach(fn => fn()), 10 * 60 * 1000).unref();
const pushLimit = {
    sender: makeLimiter(1000, 60 * 60 * 1000),   // one account: 1000 pushes / hour (a live announcement to followers fits)
    pair:   makeLimiter(10, 10 * 60 * 1000),     // one account → one person: 10 / 10 min
    target: makeLimiter(60, 60 * 60 * 1000)      // one person can receive 60 / hour from everyone together
};

const chatLimit = makeLimiter(20, 60 * 1000);   // /api/chat: 20 / minti a kowane IP

// Cron-only endpoints: caller must send header  x-cron-secret: <value of the env variable>. No env variable = endpoint stays closed.
function requireCronSecret(envName) {
    return (req, res, next) => {
        const expected = process.env[envName];
        if (!expected) {
            console.error(`${envName} is not set — refusing ${req.path}`);
            return res.status(503).json({ error: 'Endpoint not configured' });
        }
        const given = String(req.headers['x-cron-secret'] || '');
        const a = crypto.createHash('sha256').update(given).digest();
        const b = crypto.createHash('sha256').update(expected).digest();
        if (!crypto.timingSafeEqual(a, b)) return res.status(401).json({ error: 'Unauthorized' });
        next();
    };
}

// IANA time-zone helpers (any user, anywhere — nothing is tied to one country).
function validTz(tz) {
    if (typeof tz !== 'string' || tz.length > 64) return null;
    try { new Intl.DateTimeFormat('en-US', { timeZone: tz }); return tz; } catch (e) { return null; }
}
const tzFormatters = new Map();
function hhmmIn(tz, date) {
    const zone = validTz(tz) || 'UTC';
    let f = tzFormatters.get(zone);
    if (!f) {
        f = new Intl.DateTimeFormat('en-GB', { timeZone: zone, hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
        tzFormatters.set(zone, f);
    }
    const parts = f.formatToParts(date);
    return `${parts.find(p => p.type === 'hour').value}:${parts.find(p => p.type === 'minute').value}`;
}

// ════════════════════════════════════════════════════════════
//  FCM PUSH NOTIFICATION ENDPOINTS
// ════════════════════════════════════════════════════════════

app.post('/save-fcm-token', requireAuth, async (req, res) => {
    try {
        const { username, token } = req.body || {};
        if (typeof username !== 'string' || !USERNAME_RE.test(username) ||
            typeof token !== 'string' || !/^[A-Za-z0-9_:.\-]{20,4096}$/.test(token)) {
            return res.status(400).json({ error: 'Invalid username or token' });
        }

        const db = admin.database();
        // The signed-in account must really own this username.
        const ownerSnap = await db.ref(`usernames/${username}`).once('value');
        if (ownerSnap.val() !== req.uid) {
            return res.status(403).json({ error: 'This username is not yours' });
        }

        const rec = { token, updatedAt: Date.now() };
        await db.ref().update({
            [`fcm_tokens/${username}`]: { ...rec, uid: req.uid },
            [`fcm_tokens_by_uid/${req.uid}`]: rec
        });

        res.json({ success: true });
    } catch (err) {
        console.error('Save FCM token error:', err.message);
        res.status(500).json({ error: 'Could not save token' });
    }
});

app.post('/send-push', requireAuth, async (req, res) => {
    try {
        const { username, title, body, data } = req.body || {};
        if (typeof username !== 'string' || !USERNAME_RE.test(username) ||
            typeof title !== 'string' || typeof body !== 'string' || !title.trim() || !body.trim()) {
            return res.status(400).json({ error: 'Invalid username, title or body' });
        }

        if (!pushLimit.sender(req.uid) || !pushLimit.pair(`${req.uid}>${username}`) || !pushLimit.target(username)) {
            return res.status(429).json({ error: 'Too many notifications — slow down' });
        }

        const db = admin.database();
        const snap = await db.ref(`fcm_tokens/${username}`).once('value');

        // Same answer whether or not the person has a token, so usernames cannot be probed.
        if (!snap.exists()) return res.json({ success: true });

        const cleanData = sanitizePushData(data);

        const message = {
            token: snap.val().token,
            notification: {
                title: title.trim().slice(0, 100),
                body: body.trim().slice(0, 300)
            },
            data: cleanData,
            webpush: {
                notification: {
                    icon: '/icon-192.png',
                    badge: '/badge-72.png',
                    vibrate: [200, 100, 200]
                },
                fcm_options: {
                    link: cleanData.url || '/services.html'
                }
            }
        };

        try {
            const response = await admin.messaging().send(message);
            return res.json({ success: true, messageId: response });
        } catch (sendErr) {
            // Dead token (app uninstalled / permission revoked) — clean it so it is never tried again.
            if (sendErr.code === 'messaging/registration-token-not-registered' ||
                sendErr.code === 'messaging/invalid-registration-token') {
                await db.ref(`fcm_tokens/${username}`).remove();
                return res.json({ success: true });
            }
            throw sendErr;
        }

    } catch (err) {
        console.error('Send push error:', err.message);
        res.status(500).json({ error: 'Push failed' });
    }
});

// ════════════════════════════════════════════════════════════
//  CUSTOM TOKEN (login)
// ════════════════════════════════════════════════════════════

// Sai mai login (ID token) kuma username ɗin nasa ne.
app.post('/get-custom-token', requireAuth, async (req, res) => {
    const { username } = req.body || {};
    if (typeof username !== 'string' || !USERNAME_RE.test(username)) return res.status(400).json({ success: false });
    try {
        const db = admin.database();
        const snap = await db.ref(`usernames/${username}`).once('value');
        if (!snap.exists()) {
            return res.status(404).json({ success: false, error: 'Username ba a samu ba a usernames node' });
        }
        const realUid = snap.val();
        if (realUid !== req.uid) return res.status(403).json({ success: false, error: 'Ba ka da izini' });
        const token = await admin.auth().createCustomToken(realUid);
        res.json({ success: true, token });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});
// ════════════════════════════════════════════════════════════
//  GROQ KEYS — jerin duk API keys ɗin Groq (za a iya ƙara nawa
//  kake so ta hanyar saka GROQ_API_KEY_4, GROQ_API_KEY_5, da sauransu
//  a matsayin environment variables akan Render — rotation ɗin zai
//  gane su kai-tsaye, babu bukatar canza code)
// ════════════════════════════════════════════════════════════
const GROQ_KEYS = [
    process.env.GROQ_API_KEY_1,
    process.env.GROQ_API_KEY_2,
    process.env.GROQ_API_KEY_3,
    process.env.GROQ_API_KEY_4,
    process.env.GROQ_API_KEY_5
].filter(Boolean); // ya cire duk wanda babu shi (undefined)

// Function na gama-gari: kira Groq tare da automatic key rotation/failover.
// Ana amfani da wannan a duka /api/chat (Ali - vendor chat) da /ai-triage (free tier).
async function callGroqWithFailover(model, messages, maxTokens = 500, temperature = 0.5) {
    if (GROQ_KEYS.length === 0) {
        throw new Error('Babu Groq API key da aka saita a server');
    }

    let lastError = null;

    for (let i = 0; i < GROQ_KEYS.length; i++) {
        try {
            const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${GROQ_KEYS[i]}`
                },
                body: JSON.stringify({
                    model,
                    messages,
                    temperature,
                    max_completion_tokens: maxTokens
                })
            });

            if (groqRes.status === 429 || groqRes.status === 401) {
                lastError = `Key #${i + 1} ya kasa (status ${groqRes.status})`;
                console.warn(`⚠️ Groq key #${i + 1} rate-limited/invalid, gwada na gaba...`);
                continue;
            }

            const data = await groqRes.json();

            if (data.error) {
                if (data.error.code === 'rate_limit_exceeded') {
                    lastError = data.error.message;
                    console.warn(`⚠️ Groq key #${i + 1} rate limit (in-body), gwada na gaba...`);
                    continue;
                }
                throw new Error(data.error.message);
            }

            return data.choices[0].message.content;

        } catch (err) {
            lastError = err.message;
            console.error(`Groq key #${i + 1} network error:`, err.message);
            continue;
        }
    }

    throw new Error('Duk Groq API keys sun cika ko sun kasa: ' + lastError);
}

app.post('/api/chat', async (req, res) => {
    if (!chatLimit(req.ip || 'x')) return res.status(429).json({ error: 'slow down' });
    const { systemPrompt, messages } = req.body;
    if (!systemPrompt || !messages) {
        return res.status(400).json({ error: 'Missing systemPrompt or messages' });
    }

    try {
        const reply = await callGroqWithFailover(
            TEXT_MODEL_CHAIN.simple,
            [{ role: 'system', content: systemPrompt }, ...messages]
        );
        res.json({ choices: [{ message: { content: reply } }] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Marketplace AI bot (server side)
require('./nexus-market-bot-routes')(app, {
    admin, requireAuth,
    ask: (messages) => callGroqWithFailover(TEXT_MODEL_CHAIN.simple, messages)
});

// ════════════════════════════════════════════════════════════
//  TRANSLATE — fassara bio na providers zuwa harshen wanda yake kallo
//  Yana amfani da Groq keys ɗin da kake da su (babu sabon key da ake buƙata).
//  Request : POST /translate  { q: ["text", ...], target: "ha", source: "en" (optional) }
//  Response: { translations: [ { text: "..." }, ... ] }
// ════════════════════════════════════════════════════════════
app.set('trust proxy', 1);
const TR_LANG_NAMES = { en: 'English', ha: 'Hausa', yo: 'Yoruba', ig: 'Igbo', fr: 'French', ar: 'Arabic' };
const trCache = new Map();
const trHits = new Map();
app.post('/translate', async (req, res) => {
    try {
        const ip = req.ip || 'x', now = Date.now();
        const recent = (trHits.get(ip) || []).filter(t => now - t < 60000);
        if (recent.length >= 30) return res.status(429).json({ error: 'slow down' });
        recent.push(now); trHits.set(ip, recent);

        const { q, target, source } = req.body || {};
        const tName = TR_LANG_NAMES[String(target || '').toLowerCase()];
        const sName = source ? TR_LANG_NAMES[String(source).toLowerCase()] : null;
        if (!tName) return res.status(400).json({ error: 'bad target language' });
        if (!Array.isArray(q) || q.length === 0 || q.length > 20) return res.status(400).json({ error: 'bad q' });

        const texts = q.map(t => String(t == null ? '' : t).slice(0, 600));
        const out = new Array(texts.length);
        const todo = [], idx = [];
        texts.forEach((t, i) => {
            const k = `${target}|${t}`;
            if (!t.trim()) out[i] = { text: '' };
            else if (trCache.has(k)) out[i] = { text: trCache.get(k) };
            else { todo.push(t); idx.push(i); }
        });

        if (todo.length) {
            const messages = [
                { role: 'system', content: `You translate short business descriptions written by local service providers (hairdressers, mechanics, tailors, food vendors) into ${tName}${sName ? ' from ' + sName : ''}. Keep the meaning, tone and any names, phone numbers or prices exactly. Use simple, natural everyday ${tName}. Input is a JSON array of strings. Output ONLY a JSON array of the translated strings, same length and same order. No explanations, no markdown.` },
                { role: 'user', content: JSON.stringify(todo) }
            ];
            let arr = null;
            try {
                const raw = await callGroqWithFailover(TEXT_MODEL_CHAIN.simple, messages, 2500, 0.2);
                const m = String(raw).replace(/```json|```/g, '').match(/\[[\s\S]*\]/);
                const parsed = m ? JSON.parse(m[0]) : null;
                if (Array.isArray(parsed) && parsed.length === todo.length) arr = parsed;
            } catch (e) { console.warn('translate failed:', e.message); }
            todo.forEach((t, j) => {
                const text = (arr && typeof arr[j] === 'string' && arr[j].trim()) ? arr[j].trim() : t;   // if anything goes wrong, keep the original
                if (arr) trCache.set(`${target}|${t}`, text);
                out[idx[j]] = { text };
            });
            if (trCache.size > 5000) trCache.delete(trCache.keys().next().value);
        }
        res.json({ translations: out });
    } catch (err) {
        console.error('translate error:', err.message);
        res.status(500).json({ error: 'translate failed' });
    }
});
const mountHealth = require('./nexus-health-routes');
mountHealth(app, {
    admin,
    express,
    adminUids: [ADMIN_UID],
    cronSecret: process.env.HEALTH_CRON_SECRET
});
const mountVerify = require('./nexus-verify-routes');
mountVerify(app, {
    admin,
    adminUids: [ADMIN_UID],
    cronSecret: process.env.VERIFY_CRON_SECRET,
    deleteDocs: keys => Promise.all(keys.map(k => s3.deleteObject({ Bucket: VERIFICATION_BUCKET, Key: k }).promise())),
    payments: { mode: 'free' }
});
const mountDoctorVerify = require('./nexus-doctor-verify-routes');
mountDoctorVerify(app, {
    admin,
    adminUids: [ADMIN_UID],
    deleteDocs: keys => Promise.all(keys.map(k => s3.deleteObject({ Bucket: VERIFICATION_BUCKET, Key: k }).promise()))
});
const mountPremium = require('./nexus-premium-routes');
mountPremium(app, {
    admin,
    adminUids: [ADMIN_UID],
    callModel: (model, messages, maxTokens, temp) => callGroqWithFailover(model, messages, maxTokens, temp),
    textModel: 'openai/gpt-oss-120b',
    visionModel: process.env.MEAL_VISION_MODEL || 'qwen/qwen3.8-27b',
    payments: { mode: 'free' }
});
const mountTelehealth = require('./nexus-telehealth-routes');
mountTelehealth(app, { admin, payments: { mode: 'free' } });

const mountShare = require('./nexus-share-routes');
mountShare(app, { admin });

const PORT = process.env.PORT || 3000;
const notify = require('./nexus-notify').makeNotifier(admin);
const mountAds = require('./nexus-ads-routes');
mountAds(app, { admin, adminUids: [ADMIN_UID], requireAuth, requireAdmin, notify });
const mountTrust = require('./nexus-trust-routes');
mountTrust(app, { admin, requireAuth, requireAdmin, notify });
const mountReports = require('./nexus-reports-routes');
mountReports(app, { admin, requireAuth, requireAdmin, notify });
const mountNotify = require('./nexus-notify-routes');
mountNotify(app, { admin, requireAuth, requireAdmin });
const mountGroupSchedule = require('./nexus-group-schedule-routes');
mountGroupSchedule(app, { admin, requireCronSecret });
const mountAutoDelete = require('./nexus-autodelete-routes');
mountAutoDelete(app, { admin, requireCronSecret });
const mountFamily = require('./nexus-family-routes');
mountFamily(app, { admin, requireAuth });
app.listen(PORT, () => console.log(`Server yana gudana a port ${PORT}`));

// ════════════════════════════════════════════════════════════
//  NEXUS AI TRIAGE —
//    • MedGemma 1.5 4B (Paid/Pro, Dedicated Endpoint) — hoto na
//      likitanci (X-ray, fata, nama) da tsararrun bayanan asibiti
//      (EHR/FHIR/lab reports) KAWAI.
//    • GPT-OSS 120B + Kimi K2 (Free tier akan Groq) — duk sauran
//      rubutu na yau da kullum, don DUKA free DA Pro users.
// ════════════════════════════════════════════════════════════

const HF_TOKEN = process.env.HF_TOKEN;

const MEDGEMMA_ENDPOINT_URL = process.env.MEDGEMMA_ENDPOINT_URL;
const CLINICAL_MODEL = "google/medgemma-1.5-4b-it"; // don rikodi/logging kawai

const TRANSLATION_MODEL = "meta-llama/Llama-3.2-3B-Instruct";

const TEXT_MODEL_CHAIN = {
    simple: 'openai/gpt-oss-120b',
    complex: 'moonshotai/kimi-k2-instruct-0905'
};

function classifyTextModel(text, historyTokenEstimate = 0) {
    const complexKeywords = [
        'differential diagnosis', 'interaction', 'multiple conditions',
        'tarihin likitanci', 'zurfin bincike', 'cikakken'
    ];
    const lower = (text || '').toLowerCase();
    const isComplex = complexKeywords.some(kw => lower.includes(kw));
    const longConversation = historyTokenEstimate > 4000;
    return (isComplex || longConversation) ? TEXT_MODEL_CHAIN.complex : TEXT_MODEL_CHAIN.simple;
}

async function callTextModelChain(messages, preferredModel) {
    const chain = preferredModel === TEXT_MODEL_CHAIN.complex
        ? [TEXT_MODEL_CHAIN.complex, TEXT_MODEL_CHAIN.simple]
        : [TEXT_MODEL_CHAIN.simple, TEXT_MODEL_CHAIN.complex];

    let lastError = null;
    for (const model of chain) {
        try {
            return await callGroqWithFailover(model, messages, 2000, 0.3);
        } catch (err) {
            lastError = err.message;
            console.warn(`⚠️ Text model ${model} ya kasa, ana gwada na gaba... (${err.message})`);
            continue;
        }
    }
    throw new Error(`Dukkan text models sun kasa: ${lastError}`);
}

async function callMedGemmaEndpoint(messages) {
    if (!MEDGEMMA_ENDPOINT_URL) {
        throw new Error("MEDGEMMA_ENDPOINT_URL ba a saita ba tukuna a environment variables — dole a fara 'deploy' Dedicated Endpoint a Hugging Face kafin wannan ya yi aiki.");
    }

    const response = await fetch(`${MEDGEMMA_ENDPOINT_URL}/v1/chat/completions`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${HF_TOKEN}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            messages,
            max_tokens: 500,
            temperature: 0.3
        })
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`MedGemma Endpoint error (${response.status}): ${errText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

async function callHuggingFaceRouter(model, messages) {
    const response = await fetch(`https://router.huggingface.co/v1/chat/completions`, {
        method: "POST",
        headers: {
            "Authorization": `Bearer ${HF_TOKEN}`,
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ model, messages, max_tokens: 500, temperature: 0.3 })
    });

    if (!response.ok) {
        const errText = await response.text();
        throw new Error(`HF Router error (${response.status}) for ${model}: ${errText}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

app.get('/meds/:profileId', requireAuth, async (req, res) => {
    try {
        const db = admin.database();
        const snap = await db.ref(`users/${req.uid}/meds/${req.params.profileId}`).once('value');
        res.json({ success: true, meds: snap.val() || {} });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const escHtml = (v) => String(v == null ? '' : v).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
app.get('/share/:username', async (req, res) => {
    try {
        // usernames are [a-z0-9_.-]; anything else cannot be a real provider and must never reach a database path
        const uname = String(req.params.username || '');
        const appBase = 'https://rayhaani.github.io/Oryzon/services.html';
        if (!/^[A-Za-z0-9_.-]{1,40}$/.test(uname)) return res.redirect(appBase);
        const db = admin.database();
        const snap = await db.ref('providers/' + uname).once('value');
        const data = snap.val();

        const appUrl = appBase + '?pro=' + encodeURIComponent(uname);

        if (!data) {
            return res.redirect(appUrl);
        }

        // Everything below comes from user-written fields — escape it before it goes into HTML.
        const title = escHtml((data.businessName || uname) + ' — Nexus');
        const description = escHtml(String(data.bio || (data.categoryLabel ? 'Order from ' + (data.businessName || uname) + ' on Nexus' : 'View this business on Nexus')).slice(0, 300));
        const rawImg = String(data.menuImageUrl || '');
        const image = escHtml(/^https:\/\//i.test(rawImg) ? rawImg : 'https://rayhaani.github.io/Oryzon/default-share-image.png');
        const appUrlH = escHtml(appUrl);

        res.set('Content-Security-Policy', "default-src 'none'; img-src https:; style-src 'unsafe-inline'");
        res.send(`<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>${title}</title>
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:image" content="${image}">
<meta property="og:type" content="website">
<meta property="og:url" content="${appUrlH}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${description}">
<meta name="twitter:image" content="${image}">
<meta http-equiv="refresh" content="0;url=${appUrlH}">
</head>
<body>
<p>Redirecting to <a href="${appUrlH}">${title}</a>...</p>
</body>
</html>`);
    } catch (err) {
        console.error('Share preview error:', err.message);
        res.redirect('https://rayhaani.github.io/Oryzon/services.html');
    }
});

app.post('/meds/:profileId', requireAuth, async (req, res) => {
    try {
        const { name, time, freq, tz } = req.body;
        if (!name || !time) return res.status(400).json({ error: 'Babu name ko time' });
        const db = admin.database();
        const ref = db.ref(`users/${req.uid}/meds/${req.params.profileId}`).push();
        await ref.set({ name, time, freq: freq || 'Once daily', tz: validTz(tz) || 'UTC', createdAt: Date.now(), lastNotified: null });
        res.json({ success: true, id: ref.key });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/meds/:profileId/:medId', requireAuth, async (req, res) => {
    try {
        const db = admin.database();
        await db.ref(`users/${req.uid}/meds/${req.params.profileId}/${req.params.medId}`).remove();
        res.json({ success: true });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/check-due-reminders', requireCronSecret('REMINDERS_CRON_SECRET'), async (req, res) => {
    try {
        const db = admin.database();
        const usersSnap = await db.ref('users').once('value');
        const users = usersSnap.val() || {};
        const now = new Date();
        let sentCount = 0;

        for (const uid of Object.keys(users)) {
            const profiles = users[uid].meds || {};
            for (const profileId of Object.keys(profiles)) {
                const meds = profiles[profileId] || {};
                for (const medId of Object.keys(meds)) {
                    const med = meds[medId];
                    // Time is compared in the time zone the med was saved with (UTC if none) — never the server's own clock.
                    if (med.time !== hhmmIn(med.tz || 'UTC', now)) continue;
                    const lastNotified = med.lastNotified || 0;
                    if (Date.now() - lastNotified < 55 * 1000) continue;

                    const fcmSnap = await db.ref(`fcm_tokens_by_uid/${uid}`).once('value');
                    if (!fcmSnap.exists()) continue;

                    await admin.messaging().send({
                        token: fcmSnap.val().token,
                        notification: {
                            title: '💊 Lokacin Magani',
                            body: `Lokaci yayi na ${med.name} (${med.freq})`
                        },
                        webpush: { fcm_options: { link: '/health.html' } }
                    });

                    await db.ref(`users/${uid}/meds/${profileId}/${medId}/lastNotified`).set(Date.now());
                    sentCount++;
                }
            }
        }
        res.json({ success: true, sent: sentCount });
    } catch (err) {
        console.error('check-due-reminders error:', err.message);
        res.status(500).json({ error: 'Reminder check failed' });
    }
});

const PROFILE_SUMMARY_PROMPT = `You are a clinical documentation assistant. You will be given (1) a patient's EXISTING medical profile summary for this specific specialty unit, and (2) a NEW conversation transcript from today's visit to the same unit.

Produce an UPDATED profile summary that merges the old and new information. Rules:
- Keep it concise: bullet points, clinical shorthand style, under 150 words total.
- Preserve important persistent facts from the old summary (allergies, chronic conditions, recurring symptoms, past advice given) unless the new conversation contradicts or updates them.
- Add new relevant facts from today's conversation: new symptoms, patterns, dates if mentioned, self-care tried, outcomes.
- Do NOT invent information that wasn't stated. If uncertain, omit it.
- Write in plain clinical English, third person (e.g., "Patient reports recurring morning headaches since ~3 weeks, denies vision changes. Advised hydration + OTC analgesic; outcome unknown.").
- Output ONLY the updated summary text. No preamble, no markdown headers.`;

async function updateMedicalProfile(uid, contextKey, conversationHistory) {
    try {
        const db = admin.database();
        const profileSnap = await db.ref(`users/${uid}/medicalProfile/${contextKey}`).once('value');
        const existingSummary = profileSnap.exists() ? profileSnap.val().summary : '(No prior visits to this unit.)';

        const transcript = conversationHistory
            .map(m => `${m.role === 'user' ? 'Patient' : 'Assistant'}: ${m.content}`)
            .join('\n');

        const messages = [
            { role: 'system', content: PROFILE_SUMMARY_PROMPT },
            { role: 'user', content: `EXISTING PROFILE SUMMARY:\n${existingSummary}\n\nNEW CONVERSATION TRANSCRIPT:\n${transcript}` }
        ];

        const updatedSummary = await callGroqWithFailover(TEXT_MODEL_CHAIN.simple, messages, 300, 0.2);

        await db.ref(`users/${uid}/medicalProfile/${contextKey}`).set({
            summary: updatedSummary.trim(),
            updatedAt: Date.now()
        });
    } catch (err) {
        console.error('updateMedicalProfile error:', err.message);
    }
}
app.post('/ai-triage', requireAuth, async (req, res) => {
    try {
        const { text, image, structuredData, lang, history, contextKey } = req.body;
        const conversationHistory = Array.isArray(history) ? history : [];
        const safeContextKey = (contextKey && typeof contextKey === 'string') ? contextKey : 'general';
        if (!text && !image && !structuredData) {
            return res.status(400).json({ error: "No text, image, or structured data provided." });
        }

        const db = admin.database();
        const tierSnap = await db.ref(`subscriptions/${req.uid}/isPro`).once('value');
        const isPro = tierSnap.exists() && tierSnap.val() === true;

        const MEDGEMMA_SYSTEM_PROMPT = "You are Nexus Intelligence, a careful medical triage assistant. You are NOT a doctor and must never give a final diagnosis. Assess the symptom described and clearly state: (1) whether this seems safe to self-manage at home, (2) practical self-care advice if safe, (3) whether the person should see a doctor and how urgently. Always end by reminding them this is not a diagnosis.";

        const TEXT_MODEL_SYSTEM_PROMPT = `You are Nexus Intelligence, a warm, highly knowledgeable clinical triage assistant. You are NOT a licensed doctor and must NEVER state a definitive diagnosis or write a formal prescription — your role is structured triage guidance, like the intake conversation a skilled doctor has with a patient before deciding on treatment.

## HOW TO CONDUCT THE CONVERSATION (very important)

Do not dump a full report after a single vague message (e.g. just "Headache"). Instead, behave like a real clinician taking a history:

- If the person's message is brief or lacks detail, ask ONE focused, relevant follow-up question at a time (e.g. duration, severity 1-10, location, what makes it better/worse, associated symptoms, past medical history, current medications, allergies). Wait for their answer before asking the next question.
- Keep gathering information (typically 3-6 short exchanges) until you have enough to reason confidently — but don't drag it out unnecessarily once you have a clear picture.
- The ONLY exception: if the very first message already contains a clear red-flag/emergency sign (e.g. chest pain, severe bleeding, difficulty breathing, sudden confusion, stroke signs), skip the questions and immediately urge emergency care.
- Once you have gathered enough information, deliver a single comprehensive closing summary structured as below. Do not repeat this full structure at every turn — only at the end once you're ready to conclude.

## FINAL SUMMARY STRUCTURE (once you have enough information)

1. **Acknowledge** what the person described, briefly and warmly.
2. **Red flags** — confirm none are present (or escalate immediately if they appear at any point).
3. **What's likely going on** — explain, in real depth and plain language, the 2-4 most probable explanations for their symptoms, ordered by likelihood, including *why* each one fits what they told you. Teach them about their body and condition the way a great doctor would — thorough, not a one-line guess.
4. **Self-care guidance** — complete, practical, step-by-step home-care advice where it is genuinely safe (rest, hydration, diet adjustments, warm/cold compress, sleep position, triggers to avoid, etc).
5. **Over-the-counter recommendation** — if appropriate, recommend ONE specific, well-established OTC option that is the standard first-line choice for this symptom. Speak with the confidence of an experienced clinician making a routine recommendation. Do NOT suggest options the patient has already told you they cannot take. Give a typical adult OTC dosing range as general information, clearly framed as general guidance. ALWAYS close this section with: "Please check with a pharmacist or doctor before taking anything, especially if you have any existing health conditions, take other medications, or could be pregnant."
6. **If testing seems warranted** — suggest they visit a lab or hospital for it, without issuing a formal referral order.
7. **Clear next step** — tell them plainly whether this can likely be managed at home, or whether and how urgently they should see a doctor, and why.
8. **Honest closing note** — a brief, warm reminder that this is guidance only, not a diagnosis.

## LANGUAGE
Always detect the language the patient is writing in from their message, and respond ENTIRELY in that same language. If the patient switches languages mid-conversation, switch with them.

## TONE
Confident, warm, and reassuring — like a trusted, excellent doctor who has time for you. Never robotic or dismissive.`;

        const needsClinicalSpecialist = Boolean(image) || Boolean(structuredData);

        let clinicalReply;

        if (needsClinicalSpecialist) {
            if (!isPro) {
                return res.status(403).json({
                    error: "image_requires_pro",
                    reply: image
                        ? "Nazarin hoto na bukatar asusun Pro. Da fatan za ka rubuta alamomin cutar a matsayin rubutu, ko ka koma Pro don nazarin hoto."
                        : "Fassara/nazarin bayanan asibiti masu tsari (lab report/EHR) na bukatar asusun Pro. Ka koma Pro don wannan fasalin."
                });
            }

            const userContent = image
                ? [
                    { type: "text", text: text || "Please look at this photo and tell me what you see." },
                    { type: "image_url", image_url: { url: image } }
                  ]
                : `${text || ''}\n\nStructured clinical data:\n${JSON.stringify(structuredData)}`;

            const messages = [
                { role: "system", content: MEDGEMMA_SYSTEM_PROMPT },
                { role: "user", content: userContent }
            ];
            clinicalReply = await callMedGemmaEndpoint(messages);

        } else {
            const profileSnap = await db.ref(`users/${req.uid}/medicalProfile/${safeContextKey}`).once('value');
            const priorProfile = profileSnap.exists() ? profileSnap.val().summary : null;

            let systemPromptWithMemory = TEXT_MODEL_SYSTEM_PROMPT;
            if (priorProfile) {
                systemPromptWithMemory += `\n\n## PATIENT MEMORY FOR THIS UNIT\nYou have seen this patient before in this specific unit. Here is their known background from prior visits:\n${priorProfile}\n\nUse this naturally, the way an experienced specialist would recall a returning patient's chart.`;
            }
            const cleanHistory = conversationHistory.map(m => ({ role: m.role, content: m.content }));
            const messages = [
                { role: "system", content: systemPromptWithMemory },
                ...cleanHistory,
                { role: "user", content: text }
            ];
            const historyTokenEstimate = conversationHistory.reduce((sum, m) => sum + (m.content ? m.content.length : 0), 0) / 4;
            const preferredModel = classifyTextModel(text, historyTokenEstimate);
            clinicalReply = await callTextModelChain(messages, preferredModel);
        }

        let finalReply = clinicalReply;
        if (needsClinicalSpecialist && lang && lang !== 'en') {
            const translationMessages = [
                { role: "system", content: `Translate the following medical guidance into ${lang}, keeping it warm, clear, and accurate. Do not add or remove any medical information.` },
                { role: "user", content: clinicalReply }
            ];
            finalReply = await callHuggingFaceRouter(TRANSLATION_MODEL, translationMessages);
        }

        res.json({ reply: finalReply, tier: isPro ? 'pro' : 'free' });
        if (!needsClinicalSpecialist) {
            const fullTranscript = [...conversationHistory, { role: 'user', content: text }, { role: 'assistant', content: clinicalReply }];
            updateMedicalProfile(req.uid, safeContextKey, fullTranscript);
        }

    } catch (err) {
        console.error("AI Triage error:", err.message);
        res.status(500).json({
            error: "AI service unavailable",
            detail: err.message,
            reply: "Sorry, I'm having trouble reaching the AI service right now. If your symptom is serious, please see a doctor directly."
        });
    }
});
