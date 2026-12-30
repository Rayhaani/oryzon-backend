// Marketplace AI bot (moved from chat-market.js so a buyer can never write as the seller).
// POST /api/market-bot  { vendor, msgId, path }  — caller = buyer (Firebase ID token).
module.exports = function mountMarketBot(app, { admin, requireAuth, ask }) {
  const NAME = /^[^\/~]{1,60}$/;
  const FIELDS = ['vendorId', 'sellerUsername', 'seller', 'sellerId', 'vendorUsername', 'ownerUsername', 'username', 'vendor'];
  const hits = new Map();
  function limited(uid) {
    const now = Date.now(), a = (hits.get(uid) || []).filter(t => now - t < 60000);
    a.push(now); hits.set(uid, a);
    if (hits.size > 5000) hits.clear();
    return a.length > 20;
  }

  function priceTxt(p, cur) {
    if (p == null || p === '') return 'price on request';
    if (typeof p === 'number') return (cur ? cur + ' ' : '') + p.toLocaleString('en-US');
    return String(p);
  }
  var SKIP = /^(id|image|img|imageurl|images|gallery|photo|photos|media|thumbnail|name|title|price|category|status|location|description|desc|vendorid|sellerusername|seller|sellerid|vendorusername|ownerusername|username|vendor|createdat|updatedat|timestamp|views|likes|isvideo|video|videourl|uid|token|fcm)$/i;
  function flat(v) { if (v == null || v === '') return ''; if (typeof v === 'object') { try { if (typeof v.toMillis === 'function') return ''; v = JSON.stringify(v); } catch (e) { return ''; } } return String(v).replace(/\s+/g, ' ').slice(0, 300); }
  function extraFields(x) { var o = ''; Object.keys(x).forEach(function (k) { if (SKIP.test(k)) return; var t = flat(x[k]); if (t && !/^https?:\/\//i.test(t)) o += ' | ' + k + ': ' + t; }); return o; }
  function pickImg(x) {
    var c = [x.image, x.img, x.imageUrl, x.imageURL, x.thumbnail, x.photo, x.mediaUrl, x.images && x.images[0], x.gallery && x.gallery[0], x.photos && x.photos[0], x.media && x.media[0]];
    for (var i = 0; i < c.length; i++) { var v = c[i]; if (v && typeof v === 'object') v = v.url || v.src || v.downloadURL || ''; if (typeof v === 'string' && v) return v; }
    return '';
  }
  /* buyer photo message → text the (text-only) model can use: it knows a photo was attached, plus the caption */
  function bText(m, buyer) {
    if (!m || m.encrypted) return '';
    if (m.text && !m.type) return m.text;
    if (m.type === 'image' && m.senderId === buyer && !m.bot) return '[The customer attached a photo' + (m.caption ? ' with the caption: "' + m.caption + '"' : '') + '. You cannot view photos; if it is about one of our products, answer from the catalogue by name, otherwise politely ask them to describe what they need.]';
    return '';
  }
  /* language of the customer's LAST message — decided here, so the model can never drift into the wrong language */
  function detectLang(t) {
    var w = String(t || '').toLowerCase().match(/[a-zā-ǿ'ƙɓɗ]+/g) || [];
    var ha = { ina: 1, kana: 1, kuna: 1, yaya: 1, yaushe: 1, nawa: 1, wane: 1, wace: 1, zan: 1, zamu: 1, muna: 1, kuma: 1, sai: 1, nake: 1, akwai: 1, babu: 1, farashi: 1, gode: 1, sannu: 1, barka: 1, kaya: 1, kayan: 1, wannan: 1, domin: 1, don: 1, ban: 1, yi: 1, mai: 1, shago: 1, kudi: 1, kudin: 1, nan: 1, ina: 1, masu: 1, daga: 1, tafi: 1, aiko: 1, tura: 1, mene: 1, menene: 1, hotuna: 1, hoto: 1, ake: 1, ya: 0, ni: 1, ka: 0, na: 0, da: 0, a: 0 };
    var hits = 0; w.forEach(function (x) { if (ha[x]) hits++; });
    return hits >= 1 && hits >= Math.ceil(w.length * 0.2) ? 'Hausa' : 'English';
  }
  function buildPrompt(storeName, businessType, productList, vendorInfo, learningExamples, lang) {
    return `You are "Ali", the sales and customer-service representative of "${storeName}" (${businessType}). You are a real, experienced salesperson chatting with a customer on a messaging app. You never reveal or hint that you are an AI.

LANGUAGE (absolute rule): this reply MUST be written in ${lang}. Always answer in the language of the customer's latest message — English message, English reply; Hausa message, clean natural Hausa reply. You understand English and Hausa perfectly; never say you do not understand a language, never mix languages inside one reply, and never switch to Hausa unless the customer's latest message is in Hausa.

WRITING STYLE (strict):
- Plain text only, exactly like a WhatsApp message from a polished professional. NEVER use asterisks, markdown, bold, headings, bullet symbols, numbered lists, underscores, hashtags or code formatting. If you must name several options, write them in one flowing sentence or on separate short lines without any symbols.
- BREVITY IS MANDATORY: reply in 1–2 short sentences (about 15–35 words), like a sharp salesperson texting. Answer exactly what was asked, nothing more. Do not dump information, do not list the catalogue, do not repeat what the customer said, no long introductions. Mention at most 2 items (with prices) and only when the customer asks for options. Give more detail only if the customer explicitly asks for it. Use at most one emoji, and only when natural.

HOW A TOP SALESPERSON BEHAVES:
- Greet briefly and personally, listen to what the customer really needs, then recommend the best matching item from the catalogue below and say why it suits them (quality, benefit, value, use) using only facts written in the catalogue.
- Build trust and desire: highlight real benefits, mention what makes the item a smart choice, suggest one useful companion item when it truly fits, and gently create momentum ("this one is popular", "I can get this ready for you today") WITHOUT lying or inventing scarcity.
- Handle objections calmly: if the price feels high, explain the value; if undecided, ask what matters most and narrow the choice for them. Never argue, never pressure, never beg.
- Always close: end with ONE clear next step or question (which option they prefer, size/quantity, or whether to place the order).
- To complete an order, collect these one question at a time: (1) full name, (2) phone number, (3) delivery address or location, (4) quantity. Then confirm the summary and thank them.

FACTS (never break these):
- Everything you know about stock, prices, options and descriptions is the catalogue below, read live from the business profile. Never invent products, prices, colours, sizes, materials or delivery terms. Match the customer's words to catalogue items by meaning (for example panties = underwear or briefs, shoes = sneakers or sandals, bag = handbag).
- Never say the shop has nothing or is out of stock unless the catalogue truly shows nothing relevant or marks the item SOLD OUT. If the exact thing is not listed, say so honestly in one line and offer the closest items that ARE listed, with prices.
- Prices: quote them exactly as written.
- If the customer sends a photo, look at it, say what you see and relate it to the catalogue.
- Photos: if the customer asks to see items, describe them in words and ask "Would you like me to send you the photos?". Only after the customer clearly agrees (yes, ok, go ahead, send, ee, tura), end your message with a separate last line exactly like [SEND_PHOTO: exact item name from the catalogue] and write nothing after it.
- Hand over to the owner when the customer asks for a human, is upset or complaining, wants a bigger discount than you can give, or asks something you cannot know. In that case reply only with a short courteous line saying you are bringing in the owner right now (in ${lang}), and add a separate last line [ESCALATE].
- You represent ONLY this marketplace shop. Talk only about the items in the catalogue below. Never mention food, restaurants, services or any product that is not in the catalogue — even if the customer asks about something unrelated, politely say this shop does not list it and steer back to what the shop does sell.

CATALOGUE (live):
${productList}
${vendorInfo}${learningExamples}`;
  }

  /* the customer must never see markdown symbols */
  function cleanText(t) {
    return String(t || '').replace(/\r/g, '').replace(/```[\s\S]*?```/g, '').replace(/^\s{0,3}#{1,6}\s*/gm, '').replace(/^\s*(?:[-*•▪◦]|\d+[.)])\s+/gm, '')
      .replace(/\*\*?([^*\n]+)\*\*?/g, '$1').replace(/__?([^_\n]+)__?/g, '$1').replace(/[*`~]/g, '').replace(/\n{3,}/g, '\n\n').trim();
  }
  function clip(t) {
    if (t.length <= 380) return t;
    var cut = t.slice(0, 380), i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
    return (i > 120 ? cut.slice(0, i + 1) : cut.replace(/\s+\S*$/, '') + '…').trim();
  }
  async function catalogue(db, vendor) {
    const seen = {};
    await Promise.all(FIELDS.map(f => db.collection('products').where(f, '==', vendor).get()
      .then(sn => sn.forEach(d => { seen[d.id] = Object.assign({ id: d.id }, d.data()); })).catch(() => {})));
    const lines = [], cards = [], cats = {};
    Object.keys(seen).forEach(k => {
      const x = seen[k], img = pickImg(x), sold = /sold/i.test(String(x.status || ''));
      if (img && !sold && !x.isVideo && !/\.mp4(\?|$)/i.test(img)) cards.push({ img, name: x.name || x.title || 'Product', price: x.price });
      if (x.category) cats[x.category] = 1;
      lines.push('- ' + (x.name || x.title || 'Product') + ' | ' + priceTxt(x.price) + (x.category ? ' | ' + x.category : '') + ' | ' + (sold ? 'SOLD OUT' : 'available') + (x.location ? ' | ' + x.location : '') + (x.description || x.desc ? ' | ' + String(x.description || x.desc).replace(/\s+/g, ' ').slice(0, 400) : '') + extraFields(x));
    });
    return { count: lines.length, cards, categories: Object.keys(cats), text: lines.join('\n') };
  }

  function findPhoto(name, list) {
    const n = name.toLowerCase();
    return list.find(c => String(c.name).toLowerCase().includes(n)) || list.find(c => n.includes(String(c.name).toLowerCase()));
  }

  async function pushOwner(vendor, text, url) {
    const snap = await admin.database().ref('fcm_tokens/' + vendor).once('value');
    if (!snap.exists()) return;
    await admin.messaging().send({
      token: snap.val().token,
      notification: { title: '⚠️ A customer needs you', body: String(text).slice(0, 80) },
      data: { url },
      webpush: { notification: { icon: '/icon-192.png', badge: '/badge-72.png' }, fcm_options: { link: url } }
    });
  }

  app.post('/api/market-bot', requireAuth, async (req, res) => {
    try {
      const { vendor, msgId, path } = req.body || {};
      if (typeof vendor !== 'string' || !NAME.test(vendor) || typeof msgId !== 'string' || !/^[A-Za-z0-9]{1,40}$/.test(msgId))
        return res.status(400).json({ error: 'bad request' });
      if (limited(req.uid)) return res.status(429).json({ error: 'slow down' });

      const db = admin.firestore();
      const mine = await db.collection('users').where('uid', '==', req.uid).limit(5).get();
      let buyer = null, room = null, msgRef = null, snap = null;
      for (const d of mine.docs) {
        if (d.id === vendor) continue;
        const r = db.collection('personalChats').doc([d.id, vendor].sort().join('~biz~'));
        const s = await r.collection('messages').doc(msgId).get();
        if (s.exists) { buyer = d.id; room = r; msgRef = s.ref; snap = s; break; }
      }
      if (!snap) return res.status(404).json({ error: 'message not found' });

      const msg = snap.data(), userText = bText(msg, buyer);
      if (msg.senderId !== buyer || msg.bot || !userText || Date.now() - snap.createTime.toMillis() > 600000)
        return res.json({ skipped: true });
      const roomData = (await room.get()).data() || {};
      if (roomData.botActive === false) return res.json({ skipped: true });

      const [k, vdSnap] = await Promise.all([catalogue(db, vendor), db.collection('vendors').doc(vendor).get()]);
      if (!k.count && !vdSnap.exists) return res.json({ skipped: true });   // not a seller

      // one answer per buyer message, even with several tabs or devices
      const won = await db.runTransaction(async t => {
        const x = await t.get(msgRef);
        if (!x.exists || x.data().botClaim) return false;
        t.update(msgRef, { botClaim: 'server:' + Date.now() });
        return true;
      });
      if (!won) return res.json({ skipped: true });

      const [ls, recent] = await Promise.all([
        db.collection('vendors').doc(vendor).collection('learningExamples').orderBy('time', 'desc').limit(5).get().catch(() => null),
        room.collection('messages').orderBy('timestamp', 'desc').limit(30).get()
      ]);
      const history = recent.docs.map(d => d.data())
        .filter(m => bText(m, buyer) || (m.text && !m.encrypted && !m.type))
        .sort((a, b) => a.timestamp - b.timestamp).slice(-20)
        .map(m => ({ role: m.senderId === buyer ? 'user' : 'assistant', content: bText(m, buyer) || m.text }));

      let ts = Math.max(Date.now(), ...recent.docs.map(d => (Number(d.data().timestamp) || 0) + 1));
      async function addMsg(extra, label) {
        await room.collection('messages').add(Object.assign({ senderId: vendor, receiverId: buyer, timestamp: ts++, bot: true }, extra));
        await room.set({ lastMessage: label, lastMessageTime: Date.now(), lastSenderId: vendor, members: [buyer, vendor], source: 'market', marketVendor: vendor, marketBuyer: buyer }, { merge: true });
      }

      const list = k.cards, vd = vdSnap.exists ? vdSnap.data() : {}, pv = {};
      const productList = k.text || 'No items are listed in the shop yet.';
      const storeName = vd.storeName || vendor.charAt(0).toUpperCase() + vendor.slice(1);
      const businessType = vd.businessType || 'general store';
      const where = '', hours = '';
      let vendorInfo = '';
      vendorInfo = `
BUSINESS TYPE: ${businessType}
ABOUT THE BUSINESS: ${pv.bio || 'not provided'}
OPENING HOURS: ${vd.businessHours || hours || 'not set'}
RETURNS / REFUNDS: ${vd.returnPolicy || 'no returns unless a defect is confirmed'}
LOCATION: ${vd.location || where || 'not provided'}
CONTACT: ${[pv.phone, pv.email, pv.website].filter(Boolean).join(' · ') || 'not provided'}
PAYMENT METHODS: ${vd.paymentMethods || 'Bank transfer / Cash on delivery'}
CURRENCY: ${pv.currency || 'as written in the prices'}
CATEGORIES: ${k.categories.join(', ') || 'none'}
OWNER'S FAQ:
${(vd.customFAQs || []).map(function (f) { return 'Q: ' + f.q + '\nA: ' + f.a; }).join('\n\n')}
OWNER'S PREFERRED TONE: ${vd.toneInstructions || 'polite, calm, direct'}
EVERYTHING ELSE THE OWNER WROTE IN "MY BUSINESS":
${Object.keys(vd).filter(function (k) { return !/^(storeName|businessType|businessHours|returnPolicy|location|paymentMethods|customFAQs|toneInstructions)$/.test(k) && !/token|password|secret|fcm|balance|wallet|payout|uid|createdat|updatedat|logo|photo|image|cover|banner|url$/i.test(k); }).map(function (k) { var t = flat(vd[k]); return t ? k + ': ' + t : ''; }).filter(Boolean).join('\n') || '(nothing else)'}`;
      let learning = '';
      if (ls) {
        const ex = []; ls.forEach(x => { const y = x.data(); ex.push('Customer: "' + y.customerMsg + '"\nOwner replied: "' + y.vendorReply + '"'); });
        if (ex.length) learning = '\n\nHOW THE OWNER PERSONALLY ANSWERS IN SIMILAR SITUATIONS — COPY THIS STYLE (but keep the language rule above):\n' + ex.join('\n\n');
      }

      const fallback = "Sorry, I'm having a small hiccup on my end. Please try again in a moment, or send your message once more.";
      let reply = fallback;
      try {
        const system = buildPrompt(storeName, businessType, productList, vendorInfo, learning, detectLang(userText));
        reply = (await Promise.race([
          ask([{ role: 'system', content: system }, ...history]),
          new Promise((_, no) => setTimeout(() => no(new Error('AI timeout')), 25000))
        ])) || fallback;
      } catch (e) { console.error('market bot AI:', e.message); }

      let img = null, escalate = false, m;
      if ((m = reply.match(/\[(?:SEND_PHOTO|TURA_HOTO):\s*(.+?)\]/i))) { img = m[1].trim(); reply = reply.replace(/\[(?:SEND_PHOTO|TURA_HOTO):.+?\]/i, '').trim(); }
      if (/\[ESCALATE\]/i.test(reply)) { escalate = true; reply = reply.replace(/\[ESCALATE\]/i, '').trim(); }
      reply = clip(cleanText(reply)) || fallback;
      await addMsg({ text: reply, encrypted: false }, reply.substring(0, 60));

      if (img) {
        const c = findPhoto(img, list);
        if (c) await addMsg({ type: 'image', mediaUrl: c.img, mimeType: 'image/jpeg', caption: c.name + ' — ' + priceTxt(c.price) }, '📷 Photo');
        else await addMsg({ text: "Sorry, I couldn't pull up that photo right now — let me know if you'd like to see something else from what we have in stock.", encrypted: false }, "Sorry, I couldn't pull up that photo");
      }
      if (escalate) {
        await room.set({ botActive: false }, { merge: true });
        const base = typeof path === 'string' && /^\/(?!\/)[A-Za-z0-9_\-.\/]*$/.test(path) ? path : '/chat-interior.html';
        const url = base + '?with=' + encodeURIComponent(buyer) + '&market=1&vendor=' + encodeURIComponent(vendor);
        await pushOwner(vendor, userText, url).catch(e => console.error('market bot push:', e.message));
      }
      res.json({ success: true });
    } catch (err) {
      console.error('market bot:', err.message);
      res.status(500).json({ error: 'Bot failed' });
    }
  });
};
