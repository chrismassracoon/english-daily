// Перевірка синхронізації на двох «пристроях» без Firebase: вставити на сторінці після drive.js, тоді await syncTest()
window.syncTest = async () => {
  const srv = {}, log = [], ok = (n, x) => log.push((x ? 'добре: ' : 'ПОМИЛКА: ') + n), keep = JSON.stringify(DB), cp = x => JSON.parse(JSON.stringify(x)), old = CloudApi; let offline = false;
  const net = async () => { await zz(5); if (offline) throw Error('net'); };
  CloudApi = {async init(f) { f(null); }, async login() { return {uid: 'u1', email: 'test'}; }, async logout() {}, async list() { await net(); return Object.entries(srv).map(([id, d]) => ({id, ...cp(d)})); },
    async swap(u, id, fn) { await net(); const n = fn(srv[id] ? cp(srv[id]) : null); if (n) srv[id] = cp(n); return n; }, async del(u, id) { await net(); delete srv[id]; }};
  DATA.cloud = {test: 1}; Cloud.ready = null; Cloud.uid = null;
  const dev = {a: {v: 1, cur: null, profiles: {}}, b: {v: 1, cur: null, profiles: {}}}; let now = '';
  const use = async k => { clearTimeout(Cloud.tm); if (now) dev[now] = DB; DB = dev[k]; now = k; Cloud.busy = 0; location.hash = '#/today'; await zz(20); route(); };
  const settle = async () => { await Cloud.sync(); await zz(30); };
  await use('a'); Cloud.uid = null; const A = newProfile('Аня'); A.level = 'B1'; DB.profiles[A.id] = A; DB.cur = A.id; SRS.answer('recently', true); await Cloud.login(); await zz(50);
  await settle(); ok('перший пристрій записав профіль', srv[A.id] && P().base === P().at);
  await use('b'); await Cloud.login(); await zz(50); ok('другий пристрій отримав профіль', P()?.name === 'Аня' && P().cards.recently.ok === 1);
  SRS.answer('recently', true); logDay('lesson'); await settle(); await use('a'); await settle(); ok('зміни з другого прийшли на перший', P().cards.recently.ok === 2 && P().days[dayKey()].lesson === 1);
  offline = true; SRS.answer('admit', true); await settle(); ok('без мережі нічого не губиться', P().cards.admit.ok === 1 && P().base !== P().at); await use('b'); offline = false; SRS.answer('borrow', true); SRS.answer('recently', false); await settle();
  await use('a'); await settle(); ok('злиття двох пристроїв', P().cards.admit && P().cards.borrow && P().cards.recently.bad === 1 && JSON.parse(srv[A.id].data).cards.admit); await use('b'); await settle(); ok('другий бачить злите', P().cards.admit?.ok === 1);
  location.hash = '#/repeat'; await zz(50); const s0 = S; await use('b'); await use('a'); SRS.answer('admit', true); await settle(); await use('b'); location.hash = '#/repeat'; await zz(50); await settle(); ok('під час вправи профіль не підмінюється', S && P().cards.admit.ok === 1); S = null; location.hash = '#/today'; await zz(50); await settle(); ok('після вправи підтягується', P().cards.admit.ok === 2);
  // інший профіль на другому пристрої: об'єднання
  dev.c = {v: 1, cur: null, profiles: {}}; await use('c'); Cloud.uid = null; const B = newProfile('Аня2'); B.id = 'pzz1'; DB.profiles.pzz1 = B; DB.cur = 'pzz1'; B.level = 'A2'; SRS.answer('although', true); route(); Cloud.login(); await zz(80); ok('питає, що робити з двома прогресами', !!$('#cm')); $('#cm')?.click(); await zz(120);
  ok('об’єднано', Object.keys(DB.profiles).length === 1 && P().id === A.id && P().cards.although && P().cards.admit && JSON.parse(srv[A.id].data).cards.although);
  // видалення
  await Cloud.drop(P()); delete DB.profiles[A.id]; DB.cur = null; Store.write(); await settle(); ok('видалене не повертається', !DB.profiles[A.id] && !srv[A.id]); await use('a'); await settle(); ok('на іншому пристрої лишається локально', P() && !P().uid);
  clearTimeout(Cloud.tm); CloudApi = old; DATA.cloud = null; Cloud.uid = null; Cloud.ready = null; DB = JSON.parse(keep); Store.write(); localStorage.removeItem('english-app-cloud'); location.hash = '#/today'; route(); return log;
};
