/* Синхронізація прогресу між пристроями: вхід через Google, дані у Firestore. Працює, лише якщо заповнено data/cloud.js */
'use strict';
const CKEY = 'english-app-cloud', FBV = window.OLDJS ? '10.14.1' : '13.5.1', FB = `https://www.gstatic.com/firebasejs/${FBV}/firebase-`; // нова версія не працює на старих iPhone
/* зв'язок із Firebase; у перевірках підмінюється */
let CloudApi = {
  async init(onUser) {
    const [a, u, f, k] = await Promise.all(['app', 'auth', 'firestore-lite', 'app-check'].map(x => x === 'app-check' && !DATA.cloud.captcha ? null : import(FB + x + '.js')));
    const app = a.initializeApp(DATA.cloud), check = k && k.initializeAppCheck(app, {provider: new k.ReCaptchaEnterpriseProvider(DATA.cloud.captcha), isTokenAutoRefreshEnabled: true});
    const auth = u.getAuth(app), db = f.getFirestore(app); auth.languageCode = 'uk';
    const col = (uid, id) => f.collection(db, 'users', uid, 'profiles', id, 'log'), doc = (uid, id) => f.doc(db, 'users', uid, 'profiles', id);
    const many = async (l, fn) => { for (let i = 0; i < l.length; i += 200) { const w = f.writeBatch(db); l.slice(i, i + 200).forEach(x => fn(w, x)); await w.commit(); } };
    Object.assign(this, {
      async login() { const g = new u.GoogleAuthProvider(); g.setCustomParameters({prompt: 'select_account'}); return (await u.signInWithPopup(auth, g)).user; },
      logout: () => u.signOut(auth),
      async list(uid) { return (await f.getDocs(f.collection(db, 'users', uid, 'profiles'))).docs.map(d => ({id: d.id, ...d.data()})); },
      swap: (uid, id, fn) => f.runTransaction(db, async t => { const s = await t.get(doc(uid, id)), n = fn(s.exists() ? s.data() : null); if (n) t.set(doc(uid, id), n); return n; }),
      async del(uid, id) { const s = await f.getDocs(col(uid, id)); await many(s.docs, (w, d) => w.delete(d.ref)); await f.deleteDoc(doc(uid, id)); },
      logPut: (uid, id, l) => many(l, (w, x) => w.set(f.doc(col(uid, id), x.id), {data: x.data, s: f.serverTimestamp()})),
      async logGet(uid, id, from) { return (await f.getDocs(f.query(col(uid, id), f.where('s', '>', f.Timestamp.fromMillis(from)), f.orderBy('s')))).docs.map(d => ({id: d.id, data: d.data().data, s: d.data().s.toMillis()})); },
      async aiHead() { return {'x-goog-api-key': DATA.cloud.apiKey, 'X-Firebase-AppCheck': (await k.getToken(check)).token}; }
    });
    await new Promise(ok => u.onAuthStateChanged(auth, x => { onUser(x); ok(); }));
  }
};
const unionBy = (a, b, key) => { const m = new Map(); for (const x of [...a, ...b]) m.set(key(x), x); return [...m.values()]; };
function mergeProfiles(a, b) { // обидва пристрої мали зміни: нічого не губимо
  const [n, o] = (a.at || 0) >= (b.at || 0) ? [a, b] : [b, a], r = {...o, ...n}, both = (k, f) => { const x = o[k] || {}, y = n[k] || {}, z = {...x, ...y}; for (const i in z) if (i in x && i in y) z[i] = f(x[i], y[i]); r[k] = z; };
  both('cards', (x, y) => { const c = x.ok + x.bad > y.ok + y.bad ? x : y; return {...c, deep: y.deep || 0}; });
  both('own', (x, y) => y); both('done', (x, y) => x > y ? x : y); both('drafts', (x, y) => y || x);
  both('gram', (x, y) => x.n > y.n ? x : y); both('errs', (x, y) => (x.at || 0) > (y.at || 0) ? x : y);
  both('days', (x, y) => { const z = {...x}; for (const k in y) z[k] = Math.max(z[k] || 0, y[k]); return z; });
  r.tests = unionBy(o.tests || [], n.tests || [], t => t.day + t.level + t.all).sort((x, y) => x.day < y.day ? -1 : x.day > y.day ? 1 : 0);
  r.texts = unionBy(o.texts || [], n.texts || [], t => t.id).slice(-20);
  if ((o.tests || []).length > (n.tests || []).length) for (const k of ['level', 'skills', 'theta', 'weak', 'last', 'draft']) r[k] = o[k];
  if (o.lvAt || n.lvAt) { const L = (o.lvAt || 0) > (n.lvAt || 0) ? o : n; r.level = L.level; r.lvOwn = L.lvOwn; r.lvAt = L.lvAt; } // рівень — той, що вибрано останнім
  return r;
}
const Cloud = {
  uid: null, name: '', state: '', ready: null, tm: 0,
  on: () => !!DATA.cloud,
  start() { // зайшли раніше — тихо під'єднуємось
    if (!this.on()) return; let u; try { u = localStorage.getItem(CKEY); } catch (_) {}
    if (u) this.lib().then(() => this.uid ? this.sync() : this.paint()).catch(() => this.paint('Зараз без зв’язку. Прогрес зберігається тут.'));
    addEventListener('online', () => this.soon(500)); document.addEventListener('visibilitychange', () => { document.hidden ? this.tm && this.sync() : this.soon(300); });
  },
  lib() { return this.ready = this.ready || CloudApi.init(u => { this.uid = u ? u.uid : null; this.name = u ? u.email || '' : ''; try { u ? localStorage.setItem(CKEY, u.uid) : localStorage.removeItem(CKEY); } catch (_) {} }).catch(e => { this.ready = null; throw e; }); },
  soon(ms = 4000) { if (!this.uid) return; clearTimeout(this.tm); this.tm = setTimeout(() => this.sync(), ms); },
  idle: () => !S && !C && !G && !document.body.classList.contains('focus') && !/^#\/(mytext|settings)/.test(location.hash) && $('#sheet').hidden,
  pack: p => { const {uid, base, ...x} = p; return {data: JSON.stringify(x), at: p.at || 1}; },
  open(r, id) { const p = cleanProfile(JSON.parse(r.data)); p.id = id; p.uid = this.uid; p.at = p.base = r.at; return p; },
  async sync() {
    clearTimeout(this.tm); this.tm = 0; if (!this.uid) return; if (this.busy) { this.again = 1; return; }
    this.busy = 1; this.paint('Оновлюю…'); let fresh = false, wait = false;
    try {
      const uid = this.uid, R = await this.api().list(uid), ids = new Set(R.map(r => r.id));
      for (const r of R) { const L = DB.profiles[r.id]; if (!L && !(DB.gone || {})[r.id]) { DB.profiles[r.id] = this.open(r, r.id); fresh = true; } }
      for (const id of Object.keys(DB.profiles)) {
        const L = DB.profiles[id]; if (L.uid !== uid) continue; Log.old(L);
        if (!ids.has(id) && L.base) { delete L.uid; delete L.base; Log.unsent(id); continue; } // видалено на іншому пристрої
        const r = R.find(x => x.id === id); if (r && r.at === L.base && L.at === L.base) continue;
        const at0 = L.at, out = {};
        await this.api().swap(uid, id, cur => { // усе в одній операції, щоб два пристрої не затерли одне одного
          out.p = null; if (!cur || cur.at === L.base) { out.at = L.at; return this.pack(L); }
          if (!this.idle()) { out.wait = 1; return null; }
          const m = this.open(cur, id); if (L.base && L.at === L.base) { out.p = m; return null; }
          out.p = {...mergeProfiles(L, m), id, uid}; out.p.at = Math.max(Date.now(), cur.at + 1); return this.pack(out.p);
        });
        if (out.wait) { wait = true; continue; }
        if (out.p) { if (DB.profiles[id].at !== at0 || !this.idle()) { wait = true; continue; } out.p.base = out.p.at; DB.profiles[id] = out.p; fresh = true; } else L.base = out.at;
      }
      for (const p of Object.values(DB.profiles)) if (p.uid === uid && await this.logs(uid, p.id)) fresh = true;
      Store.write(); this.paint('Усе збережено в базі.');
    } catch (e) { this.paint(this.why(e)); this.err = e; }
    this.busy = 0; if (fresh && this.idle()) { if (DB.cur && !DB.profiles[DB.cur]) DB.cur = null; route(); }
    if (this.again || wait) { this.again = 0; this.soon(wait ? 15000 : 1500); }
  },
  async logs(uid, id) { // журнал результатів: надіслати нове, забрати те, що з'явилося на інших пристроях
    const up = Log.box(id).v.filter(e => e.u).map(e => { const {u, ...x} = e; return {id: e.i, data: JSON.stringify(x)}; });
    if (up.length) { await this.api().logPut(uid, id, up); const b = Log.box(id), m = new Map(up.map(x => [x.id, x.data])); for (const e of b.v) { const {u, ...x} = e; if (u && m.get(e.i) === JSON.stringify(x)) delete e.u; } Log.put(id, b); }
    const R = await this.api().logGet(uid, id, Math.max(0, Log.box(id).s - 6e4)), L = [];
    for (const r of R) try { L.push({...JSON.parse(r.data), i: r.id}); } catch (_) {}
    const n = Log.merge(id, L), b = Log.box(id), s = R.length ? R[R.length - 1].s : 0; if (s > b.s) { b.s = s; Log.put(id, b); } return n;
  },
  async aiHead() { await this.lib(); return this.api().aiHead(); },
  api: () => CloudApi,
  why: e => /popup-closed|cancelled-popup/.test(e?.code) ? 'Вхід скасовано.' : /popup-blocked/.test(e?.code) ? 'Браузер заблокував вікно входу. Дозволь спливні вікна для цього сайту й натисни ще раз.' : /permission|unauthorized-domain/.test(e?.code) ? 'Хмара не дала доступу. Прогрес зберігається тут.' : 'Зараз без зв’язку. Прогрес зберігається тут.',
  paint(t) { if (t != null) this.state = t; const x = $('#cst'); if (x) x.textContent = this.state; },
  head() { // угорі кабінету
    if (!this.on()) return '';
    return this.uid && P().uid === this.uid ? `<p class="lead">Усі результати зберігаються в базі й доступні на кожному твоєму пристрої.</p>` : `<p class="lead">Увійди, і всі результати зберігатимуться в базі: відкриєш їх і на телефоні, і на комп’ютері.</p><p class="row"><button class="btn start" data-act="${this.uid ? 'cloud-link' : 'cloud-in'}">${this.uid ? 'Зберігати в базі' : 'Увійти через Google'}</button></p>`;
  },
  box() { // блок унизу кабінету
    if (!this.on()) return ''; if (!this.uid) this.lib().catch(() => {});
    const p = P();
    return `<h2>Мій вхід</h2>` + (this.uid ? `<p>Вхід: <b>${esc(this.name)}</b></p><p class="note" id="cst" role="status">${esc(this.state)}</p>${p && p.uid !== this.uid ? '<p>Цей профіль поки що лише на цьому пристрої.</p>' : ''}<p class="row">${p && p.uid !== this.uid ? '<button class="btn main" data-act="cloud-link">Зберігати його в базі</button>' : ''}<button class="btn ghost" data-act="cloud-out">Вийти з Google</button></p>`
      : `<p>Увійди через Google, і прогрес буде однаковий на телефоні й комп’ютері. У базу потраплять ім’я профілю, слова, результати, твої тексти й розмови з ботом. Бачиш їх лише ти, а ще власник застосунку може відкрити базу. Запис голосу й ключ ШІ туди не йдуть.</p><p class="note" id="cst" role="status">${esc(this.state)}</p><p class="row"><button class="btn main" data-act="cloud-in">Увійти через Google</button></p>`);
  },
  async login() {
    try { this.paint('Відкриваю вхід…'); await this.lib(); const u = await this.api().login(); this.uid = u.uid; this.name = u.email || ''; try { localStorage.setItem(CKEY, u.uid); } catch (_) {} } catch (e) { return this.paint(this.why(e)); }
    const cur = P(); let R = []; try { R = await this.api().list(this.uid); } catch (e) { return this.paint(this.why(e)); }
    this.state = ''; if (cur) Log.old(cur);
    if (!cur) { await this.sync(); const mine = Object.values(DB.profiles).filter(p => p.uid === this.uid).sort((a, b) => b.at - a.at)[0]; if (mine) { DB.cur = mine.id; Store.write(); location.hash = '#/today'; route(); } else { toast('Вхід виконано. Тепер створи профіль.'); welcome(); } return; }
    if (cur.uid === this.uid || R.some(r => r.id === cur.id) || !R.length) return this.link();
    const far = R.map(r => this.open(r, r.id)).sort((a, b) => b.at - a.at)[0];
    sheet(`<h2>У хмарі вже є прогрес</h2><p>Там «${esc(far.name)}», рівень ${far.level || 'ще не визначено'}. Тут «${esc(cur.name)}», рівень ${cur.level || 'ще не визначено'}.</p><div class="stack"><button class="btn main" id="cm">Об’єднати в один</button><button class="btn ghost" id="co">Відкрити той, що в хмарі</button><button class="btn ghost" id="cs">Це різні люди, зберігати обидва</button></div>`);
    const go = async id => { closeSheet(); DB.cur = id; Store.write(); location.hash = '#/today'; route(); await this.sync(); };
    $('#cm').onclick = () => { Log.old(far); Log.move(cur.id, far.id); const m = {...mergeProfiles(cur, far), id: far.id, uid: this.uid, name: far.name, base: far.base}; m.at = Date.now(); delete DB.profiles[cur.id]; DB.profiles[far.id] = m; go(far.id); };
    $('#co').onclick = () => { DB.profiles[far.id] = far; go(far.id); }; $('#cs').onclick = () => { closeSheet(); this.link(); };
  },
  async link() { const p = P(); if (!p) return; if (p.uid && p.uid !== this.uid) { delete p.base; Log.unsent(p.id); } p.uid = this.uid; if (!p.at) p.at = Date.now(); Store.write(); await this.sync(); if (this.idle() || /settings/.test(location.hash)) route(); toast(p.base ? 'Прогрес тепер зберігається в базі.' : this.state); },
  async logout() { await this.sync(); try { await this.api().logout(); } catch (_) {} this.uid = null; this.state = ''; try { localStorage.removeItem(CKEY); } catch (_) {} route(); toast('Прогрес лишився і тут, і в базі.'); },
  async drop(p) { Log.drop(p.id); (DB.gone = DB.gone || {})[p.id] = 1; if (this.uid && p.uid === this.uid) try { await this.api().del(this.uid, p.id); } catch (_) {} }
};
