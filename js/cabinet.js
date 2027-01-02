/* Кабінет: журнал усього пройденого, історія, докладні результати, зміна рівня */
'use strict';
/* ---------- журнал ----------
   Окремо від профілю: {s: позначка хмари, v: [записи]}. Запис: i — ключ, k — вид, t — час, d — день, n — назва або ключ матеріалу,
   g/b — правильно/неправильно, m — хвилини, p — не закінчено, o — перенесено з давнішого прогресу, x — подробиці, u — ще не в хмарі */
const LKEY = 'english-app-log-';
const KINDS = {lesson: ['Заняття', '--b'], test: ['Тест рівня', '--gold'], gram: ['Граматика', '--g'], read: ['Читання', '--r1'], listen: ['Слухання', '--l'], write: ['Письмо', '--w'], talk: ['Розмова', '--l'], repeat: ['Повторюй уголос', '--l'], errors: ['Мої помилки', '--g'], deep: ['Поглиблене вивчення', '--v'], mytext: ['Свій текст', '--r1'], game: ['Гра', '--w'], level: ['Рівень', '--gold']};
const HF = {all: ['Усе'], study: ['Заняття', 'lesson', 'deep', 'errors'], test: ['Рівень', 'test', 'level'], gram: ['Граматика', 'gram'], text: ['Тексти', 'read', 'listen', 'write', 'mytext'], talk: ['Розмови', 'talk', 'repeat'], game: ['Ігри', 'game']};
const Log = {
  raw: {}, mem: {},
  box(id) {
    let s = null; try { s = localStorage.getItem(LKEY + id); } catch (_) {}
    if (this.mem[id] && (s === null || s === this.raw[id])) return this.mem[id];
    let b = null; try { b = JSON.parse(s); } catch (_) {}
    if (!b || !Array.isArray(b.v)) b = {s: 0, v: []};
    this.raw[id] = s; return this.mem[id] = b;
  },
  put(id, b) {
    b.v.sort((x, y) => x.t - y.t); let s = JSON.stringify(b);
    for (const e of b.v) { if (s.length < 15e5) break; if (e.x && !e.u) { delete e.x; s = JSON.stringify(b); } } // дуже довга історія: найдавніші записи лишаються без подробиць
    this.mem[id] = b; try { localStorage.setItem(LKEY + id, s); this.raw[id] = s; } catch (_) { this.raw[id] = null; }
  },
  list(p = P()) { this.old(p); return this.box(p.id).v; },
  add(k, o) {
    const p = P(); if (!p) return null; this.old(p); const t = Date.now(), b = this.box(p.id), e = {i: t.toString(36) + Math.random().toString(36).slice(2, 6), k, t, d: dayKey(), u: 1, ...o};
    b.v.push(e); this.put(p.id, b); Store.save(); return e.i;
  },
  edit(i, x) { const p = P(), b = p && this.box(p.id), e = b && b.v.find(y => y.i === i); if (!e) return; e.x = {...e.x, ...x}; e.u = 1; this.put(p.id, b); Store.save(); },
  clean(e) { // з файлу або хмари: лише зрозуміле
    if (!e || !/^[\w-]{1,80}$/.test(e.i) || !KINDS[e.k] || !/^\d{4}-\d\d-\d\d$/.test(e.d)) return null;
    const r = {i: e.i, k: e.k, t: +e.t || 0, d: e.d}; for (const k of ['g', 'b', 'm']) if (+e[k]) r[k] = +e[k]; for (const k of ['p', 'o']) if (e[k]) r[k] = 1;
    if (e.n != null) r.n = String(e.n).slice(0, 120); if (e.x && typeof e.x === 'object' && !Array.isArray(e.x)) r.x = e.x; return r;
  },
  merge(id, list, mark) { // дописати чужі записи; свої ще не надіслані правки важливіші
    const b = this.box(id), m = new Map(b.v.map(e => [e.i, e])); let n = 0;
    for (const y of list) { const e = this.clean(y); if (!e) continue; const h = m.get(e.i); if (h && (h.u || mark)) continue; if (!h || JSON.stringify(this.clean(h)) !== JSON.stringify(e)) n++; if (mark) e.u = 1; m.set(e.i, e); }
    if (n) { b.v = [...m.values()]; this.put(id, b); } return n;
  },
  unsent(id) { const b = this.box(id); b.s = 0; b.v.forEach(e => e.u = 1); this.put(id, b); },
  move(a, z) { this.merge(z, this.box(a).v, 1); this.drop(a); },
  drop(id) { delete this.mem[id]; delete this.raw[id]; try { localStorage.removeItem(LKEY + id); } catch (_) {} },
  old(p) { // те, що пройдено до появи журналу
    if (!p || p.logged) return; p.logged = 1; const v = [], at = d => new Date(d + 'T00:01').getTime(), put = (i, k, d, o) => /^\d{4}-\d\d-\d\d$/.test(d) && v.push({i: 'o-' + i, k, t: at(d), d, o: 1, u: 1, ...o});
    p.tests.forEach((t, i) => put('test' + i + '-' + t.day, 'test', t.day, {x: {level: t.level, th: t.th, all: t.all, ...(i === p.tests.length - 1 && p.last ? p.last : {})}}));
    for (const k in p.done) { const talk = k.slice(0, 2) === 't-', kind = talk ? 'talk' : DATA.reading.some(r => r.id === k) ? 'read' : DATA.listening.some(r => r.id === k) ? 'listen' : ''; if (kind) put('done-' + k, kind, p.done[k], {n: talk ? k.slice(2) : k}); }
    for (const d in p.days) for (let i = 0; i < Math.min(5, p.days[d].lesson || 0); i++) put('les' + i + '-' + d, 'lesson', d, i ? {} : {m: p.days[d].mins || 0});
    for (const k in p.gram) if (GRID[k] && p.gram[k].last) put('gram-' + k, 'gram', p.gram[k].last, {n: k, x: {score: p.gram[k].score}});
    if (v.length) this.merge(p.id, v, 1); p.at = Math.max(Date.now(), (p.at || 0) + 1); Store.write();
  }
};
function logSession(s, part) { // кінець будь-якої вправи; part — вийшли раніше
  if (!s || !s.log || s.saved) return; const n = s.good + s.bad, echo = s.log[0] === 'repeat'; if (!n && !(echo && s.i)) return; s.saved = 1;
  const x = {}; if (s.wrong.length) x.wrong = s.wrong.slice(0, 40); if (s.sents.length) x.sents = s.sents; if (s.seen.length) x.seen = s.seen; if (s.text) x.text = s.text; if (echo) x.cnt = s.i;
  Log.add(s.log[0], {n: s.log[1], g: s.good, b: s.bad, m: Math.max(1, Math.round((Date.now() - s.t0) / 6e4)), ...(part ? {p: 1} : {}), ...(Object.keys(x).length ? {x} : {})});
}
function logTalk(c, part) {
  if (!c || !c.log || c.saved || !c.log.some(m => m.me)) return null; c.saved = 1;
  return Log.add('talk', {n: c.d.id, m: Math.max(1, Math.round((Date.now() - c.t0) / 6e4)), ...(part ? {p: 1} : {}), x: {log: c.log.map(m => [m.me ? 1 : 0, m.t.slice(0, 1500)]), hints: c.hints || 0, ...(c.voice ? {call: 1} : {})}});
}
function logGame(g, part, res, miss) {
  if (!g || g.saved || !(g.ok + g.no)) return; g.saved = 1;
  const x = {}; if (res) x.res = res; if (miss && miss.length) x.miss = miss.slice(0, 30);
  Log.add('game', {n: g.id, g: g.ok, b: g.no, m: Math.max(1, Math.round((Date.now() - g.t0) / 6e4)), ...(part ? {p: 1} : {}), ...(Object.keys(x).length ? {x} : {})});
}

/* ---------- підписи ---------- */
const MON = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
const MON3 = ['Січ', 'Лют', 'Бер', 'Кві', 'Тра', 'Чер', 'Лип', 'Сер', 'Вер', 'Жов', 'Лис', 'Гру'], MONN = ['Січень', 'Лютий', 'Березень', 'Квітень', 'Травень', 'Червень', 'Липень', 'Серпень', 'Вересень', 'Жовтень', 'Листопад', 'Грудень'];
const dayName = d => { const n = diffDays(d, dayKey()), [y, m, x] = d.split('-').map(Number); return n === 0 ? 'Сьогодні' : n === 1 ? 'Учора' : x + ' ' + MON[m - 1] + (y === new Date().getFullYear() ? '' : ' ' + y); };
const clock = t => { const d = new Date(t); return d.getHours() + ':' + String(d.getMinutes()).padStart(2, '0'); };
function logName(e) {
  const r = {gram: () => /^mix-/.test(e.n) ? 'Мікс ' + e.n.slice(4) : GRID[e.n]?.name, read: () => DATA.reading.find(x => x.id === e.n)?.title, listen: () => DATA.listening.find(x => x.id === e.n)?.title, talk: () => e.n === 'free' ? 'Вільна розмова' : DATA.dialogs.find(x => x.id === e.n)?.name, game: () => GAMES.find(x => x[0] === e.n)?.[1], write: () => e.n, mytext: () => e.n, level: () => e.x?.to ? 'Вибрано рівень ' + e.x.to : ''}[e.k]?.();
  return r || KINDS[e.k][0];
}
function logRes(e) { // коротко праворуч
  const n = (e.g || 0) + (e.b || 0), x = e.x || {};
  if (e.k === 'test') return x.level || ''; if (e.k === 'level') return ''; if (e.k === 'write') return x.text?.v ? plural(words(x.text.v), 'слово', 'слова', 'слів') : '';
  if (e.k === 'talk') return x.log ? plural(x.log.filter(m => m[0]).length, 'репліка', 'репліки', 'реплік') : ''; if (e.k === 'repeat') return x.cnt ? plural(x.cnt, 'речення', 'речення', 'речень') : '';
  return n ? `${e.g || 0} з ${n}` : x.score != null ? (+x.score || 0) + '%' : '';
}
const words = v => (String(v).match(/[A-Za-z][A-Za-z'’]*/g) || []).length;
const isEn = e => e.k === 'read' || e.k === 'listen';
const logRow = e => { const nm = logName(e), kd = KINDS[e.k][0]; return `<li style="--c:var(${KINDS[e.k][1]})"><a href="#/result/${e.i}"><span class="nm"><b ${isEn(e) ? 'lang="en"' : ''}>${esc(nm)}</b><small>${[nm === kd ? '' : kd, e.o ? '' : clock(e.t), e.m ? e.m + ' хв' : '', e.p ? 'не до кінця' : ''].filter(Boolean).join(' · ')}</small></span><span>${esc(logRes(e))}</span></a></li>`; };
function logDays(list) { let d = '', h = ''; for (const e of list) { if (e.d !== d) { h += (d ? '</ol>' : '') + `<h3 class="hday">${dayName(e.d)}</h3><ol class="hist">`; d = e.d; } h += logRow(e); } return h + (d ? '</ol>' : ''); }

/* ---------- кабінет ---------- */
function calendar() { // п'ять останніх тижнів
  const D = P().days, t = dayKey(), wd = (new Date().getDay() + 6) % 7, from = addDays(t, -wd - 28); let h = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'].map(x => `<span>${x}</span>`).join('');
  for (let i = 0; i < 35; i++) { const k = addDays(from, i), x = D[k] || {}; h += `<i class="${x.lesson ? 'on' : Object.keys(x).length ? 'half' : ''}${k === t ? ' now' : ''}${k > t ? ' next' : ''}">${+k.slice(8)}</i>`; }
  const n = Object.keys(D).filter(k => k >= from && Object.keys(D[k]).length).length;
  return `<div class="cal" role="img" aria-label="За п’ять тижнів: ${plural(n, 'день', 'дні', 'днів')} із заняттями">${h}</div>`;
}
function levelChart(T) { // T: [{d, v, l, own}] — тести й рівень, вибраний вручну
  const W = 320, H = 168, x = i => 34 + i * (W - 54) / (T.length - 1), y = v => 146 - (Math.max(1, Math.min(6, v)) - 1) * 27, dm = d => d.slice(8) + '.' + d.slice(5, 7), z = T.length - 1;
  return `<svg class="lchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Рівень: ${T.map(t => dm(t.d) + ' ' + esc(t.l)).join(', ')}">${LV.map((l, i) => `<path class="gr" d="M34 ${y(i + 1)}H${W - 6}"/><text x="2" y="${y(i + 1.5) + 4}">${l}</text>`).join('')}<path class="ln1" d="M${T.map((t, i) => x(i).toFixed(1) + ' ' + y(t.v).toFixed(1)).join('L')}"/>${T.map((t, i) => `<circle class="${t.own ? '' : 'f'}" cx="${x(i).toFixed(1)}" cy="${y(t.v).toFixed(1)}" r="6"><title>${dm(t.d)}: ${esc(t.l)}${t.own ? ', вибрано вручну' : ', тест'}</title></circle>`).join('')}<text x="34" y="165">${dm(T[0].d)}</text><text x="${W - 6}" y="165" text-anchor="end">${dm(T[z].d)}</text></svg><p class="hint">Повні точки — тести, порожні — рівень, вибраний вручну.</p>`;
}
const levelPts = L => L.filter(e => e.x && (e.k === 'test' && e.x.level || e.k === 'level' && LV.includes(e.x.to))).map(e => e.k === 'test' ? {d: e.d, l: String(e.x.level), v: +e.x.all || bOf(String(e.x.level).slice(0, 2))} : {d: e.d, l: e.x.to, v: bOf(e.x.to), own: 1}).slice(-10);
let per = '7';
const hm = m => m < 60 ? m + ' хв' : Math.floor(m / 60) + ' год' + (m % 60 ? ' ' + m % 60 + ' хв' : '');
function statsBlock() {
  const p = P(), L = Log.list().filter(e => e.k !== 'level'), cs = Object.values(p.cards).filter(c => c.add), t = dayKey(), all = per === 'all', n = +per || 0;
  const first = [t, ...L.map(e => e.d), ...cs.map(c => c.add)].sort()[0], from = all ? first : addDays(t, 1 - n), B = [];
  if (all) { let [y, m] = first.split('-').map(Number); const k1 = t.slice(0, 7); for (;;) { const k = y + '-' + String(m).padStart(2, '0'); B.push({k, in: d => d.slice(0, 7) === k, s: MON3[m - 1], f: MONN[m - 1] + ' ' + y}); if (k >= k1) break; if (++m > 12) { m = 1; y++; } } B.splice(0, B.length - 12); }
  else for (let i = 0; i < n; i++) { const k = addDays(from, i); B.push({k, in: d => d === k, s: n === 7 ? ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'][new Date(k + 'T12:00').getDay()] : i % 7 === 1 || i === n - 1 ? +k.slice(8) : '', f: dayName(k)}); }
  const mins = f => L.filter(e => f(e.d)).reduce((a, e) => a + (e.m || 0), 0), news = f => cs.filter(c => f(c.add)).length, ins = d => d >= from, I = L.filter(e => ins(e.d)), g = I.reduce((a, e) => a + (e.g || 0), 0), b = I.reduce((a, e) => a + (e.b || 0), 0);
  const M = mins(ins), N = news(ins), got = cs.filter(c => c.got && ins(c.got)).length, pv = d => d < from && d >= addDays(from, -n), pm = all ? 0 : mins(pv), pn = all ? 0 : news(pv);
  const chart = (title, f, tot, fmt, col) => { const v = B.map(x => f(x.in)), top = Math.max(1, ...v); return `<div><h3 class="chh">${title}</h3><p class="chv" aria-live="polite">${tot}</p><div class="bars${B.length > 12 ? ' many' : ''}" style="--c:var(${col})">${B.map((x, i) => `<button class="${v[i] ? '' : 'nil'}" data-tip="${esc(x.f)}: ${fmt(v[i])}" aria-label="${esc(x.f)}: ${fmt(v[i])}"><i style="height:${v[i] ? Math.max(4, v[i] * 100 / top) : 0}%"></i><span>${x.s}</span></button>`).join('')}</div></div>`; };
  return `<div class="tabs" role="tablist">${[['7', 'Тиждень'], ['30', 'Місяць'], ['all', 'Увесь час']].map(([k, x]) => `<button role="tab" aria-selected="${k === per}" data-per="${k}">${x}</button>`).join('')}</div>
    <dl class="nums"><div><dt>нових слів</dt><dd>${N}</dd></div><div><dt>слів запам’яталося</dt><dd>${got}</dd></div><div><dt>${plural(I.length, 'вправа', 'вправи', 'вправ').replace(/^\d+ /, '')}</dt><dd>${I.length}</dd></div><div><dt>правильних відповідей</dt><dd>${g + b ? Math.round(g * 100 / (g + b)) + '%' : '—'}</dd></div></dl>
    <div class="two ch2">${chart('Час занять', mins, 'Разом ' + hm(M), hm, '--v')}${chart('Нові слова', news, 'Разом ' + plural(N, 'слово', 'слова', 'слів'), x => plural(x, 'слово', 'слова', 'слів'), '--r1')}</div>
    ${!all && (pm || pn) ? `<p class="hint">${n === 7 ? 'За попередній тиждень' : 'За попередній місяць'}: ${hm(pm)} і ${plural(pn, 'нове слово', 'нові слова', 'нових слів')}.</p>` : ''}`;
}
function drawStats() {
  const b = $('#stats'); if (!b) return; b.innerHTML = statsBlock();
  b.querySelectorAll('[data-per]').forEach(x => x.onclick = () => { per = x.dataset.per; drawStats(); });
  b.querySelectorAll('.bars').forEach(c => { const v = c.parentNode.querySelector('.chv'), tot = v.textContent, show = x => { c.querySelectorAll('.sel').forEach(y => y.classList.remove('sel')); if (x) x.classList.add('sel'); v.textContent = x ? x.dataset.tip : tot; }; c.querySelectorAll('button').forEach(x => { x.onclick = x.onmouseenter = x.onfocus = () => show(x); }); c.onmouseleave = () => show(null); });
}
function meScreen() {
  const p = P(), c = Object.values(p.cards), L = Log.list().slice().reverse(), G1 = GR.filter(g => p.gram[g.id]), pts = levelPts(Log.list());
  const by = l => { const w = WORDS.filter(x => x.l === l), k = w.filter(x => p.cards[x.id]).length, s = w.filter(x => (p.cards[x.id]?.s || 0) >= 4 || p.cards[x.id]?.known).length; return `<dt>${l}</dt><dd><i class="sk two"><i style="width:${k * 100 / w.length}%"></i><i class="full" style="width:${s * 100 / w.length}%"></i></i><b>${k} з ${w.length}</b></dd>`; };
  app().innerHTML = `<section>${band(`<div class="top"><h1>Кабінет</h1><button class="btn small" data-act="who">${esc(p.name)}</button></div>${Cloud.head()}`)}<div class="page">
    <div class="two"><div><h2>Мій рівень</h2><div class="mylv"><b>${p.level || '?'}</b><div><button class="btn small" data-act="set-level">Змінити рівень</button>${p.lvOwn ? '<p class="note">Вибрано вручну</p>' : ''}</div></div>
      ${p.skills ? (p.lvOwn ? `<p class="cap">За останнім тестом: ${esc(p.tests.length ? p.tests[p.tests.length - 1].level : bandOf(p.theta))}</p>` : '') + ruler(p.skills, p.theta) : ''}<p class="row">${p.skills ? '<a class="btn ghost" href="#/level">Докладний результат</a>' : ''}<button class="btn ghost" data-act="test">${p.draft ? 'Продовжити тест' : p.skills ? 'Пройти тест ще раз' : 'Пройти тест рівня'}</button></p>
      </div>
    <div><h2>Останні п’ять тижнів</h2>${calendar()}
      ${pts.length > 1 ? `<h2 class="mt">Як мінявся рівень</h2>${levelChart(pts)}` : ''}</div></div>
    <h2>Мій прогрес</h2><div id="stats"></div>
    <h2>Мої результати</h2>${L.length ? logDays(L.slice(0, 6)) + (L.length > 6 ? `<p class="row"><a class="btn ghost" href="#/history">Уся історія <span class="muted">${L.length}</span></a></p>` : '') : '<p class="muted">Тут з’являтиметься все, що ти проходиш: заняття, тести, розмови, тексти й ігри.</p>'}
    ${G1.length ? `<h2>Граматика</h2><ul class="plain gl">${G1.map(g => `<li><a href="#/gram/${g.id}">${g.name}</a><span class="muted">${g.l}</span><b class="${p.gram[g.id].score >= 75 ? 'good' : 'weak'}">${+p.gram[g.id].score || 0}%</b></li>`).join('')}</ul>` : ''}
    <h2>Слова за рівнями</h2><p>${plural(c.filter(x => !x.known).length, 'слово', 'слова', 'слів')} у роботі, міцно запам’яталися ${c.filter(x => x.s >= 4 && !x.known).length}.</p><dl class="skills">${LV.map(by).join('')}</dl><p class="hint">Світла смужка — слова, які вже траплялися. Темна — ті, що запам’яталися.</p>
    <h2>Далі в програмі</h2><ol class="plain num">${grammarQueue().filter(g => !(p.gram[g.id]?.s >= 2)).slice(0, 6).map(g => `<li><a href="#/gram/${g.id}">${g.name}</a> <span class="muted">${g.l}</span></li>`).join('')}</ol>
    ${Cloud.box()}<h2>Прогрес у файлі</h2><p>${p.uid && Cloud.uid ? 'Запасна копія, якщо хочеш мати її в себе.' : 'Прогрес живе в цьому браузері. Збережи його у файл, щоб перенести на телефон або не втратити.'}</p><p class="row"><button class="btn ghost" data-act="export">Зберегти у файл</button><button class="btn ghost" data-act="import">Відновити з файлу</button></p>
    <p class="row"><a class="btn ghost" href="#/settings">Налаштування</a></p></div></section>`;
  drawStats();
}
let hf = 'all', hn = 60;
function historyScreen() {
  const A = Log.list().slice().reverse(), of = k => k === 'all' ? A : A.filter(e => HF[k].indexOf(e.k, 1) > 0); if (!of(hf).length) hf = 'all'; const L = of(hf);
  app().innerHTML = `<section>${band('<h1>Уся історія</h1>')}<div class="page"><div class="tabs" role="tablist">${Object.keys(HF).filter(k => of(k).length).map(k => `<button role="tab" aria-selected="${k === hf}" data-h="${k}">${HF[k][0]} <i>${of(k).length}</i></button>`).join('')}</div>
    ${L.length ? logDays(L.slice(0, hn)) : '<p class="empty">Поки що порожньо. Пройди заняття, і воно з’явиться тут.</p>'}<p class="row">${L.length > hn ? '<button class="btn ghost" id="hm">Показати давніші</button>' : ''}<a class="btn ghost" href="#/me">До кабінету</a></p></div></section>`;
  app().querySelectorAll('[data-h]').forEach(b => b.onclick = () => { hf = b.dataset.h; hn = 60; historyScreen(); }); if ($('#hm')) $('#hm').onclick = () => { hn += 100; historyScreen(); };
}

/* ---------- один результат ---------- */
function essayBlock(v, ai) { // текст людини й розбір
  const e = ai ? [] : lint(v), b = ai ? '' : better(v);
  return `<div class="exbox"><p lang="en" class="pre">${esc(v)}</p></div>${ai ? `<p>${esc(ai.summary || '')}</p>${errList(ai.errors)}${ai.tip ? `<p class="why">${esc(ai.tip)}</p>` : ''}` : e.length ? `<ul class="errs">${e.map(x => `<li><del lang="en">${esc(x.bit)}</del><p>${esc(x.msg)}</p></li>`).join('')}</ul>${b ? `<p class="why">З виправленнями:</p><p>${en(b)}</p>` : ''}` : '<p class="muted">Типових помилок не видно.</p>'}`;
}
function testBlock(x) {
  const A = x.ans || {}, ks = Object.keys(A).filter(k => k !== 'essay' && QKEY[k]), bad = ks.filter(k => !A[k].ok), v = A.essay?.v;
  const row = k => { const q = QKEY[k], a = String(A[k].v || ''), ua = s => /[а-яіїєґ]/i.test(s) ? esc(s) : en(s); return `<li>${q.sec === 'w' ? `<p>${esc(q.uk)}</p>` : `<p>${ua(q.sec === 'g' ? q.s.replace('___', '…') : q.s)}</p>`}${a ? `<p class="why">Твоє: <span class="was">${ua(a)}</span></p>` : '<p class="why">Без відповіді</p>'}<p class="now2">${ua(q.sec === 'w' ? q.sample : q.a)}</p></li>`; };
  return (x.th ? lines(x.th) : '') + (ks.length ? `<dl class="nums">${SECS.filter(s => ks.some(k => QKEY[k].sec === s)).map(s => { const y = ks.filter(k => QKEY[k].sec === s); return `<div><dt>${SKILL[s].toLowerCase()}</dt><dd>${y.filter(k => A[k].ok).length}<small>/${y.length}</small></dd></div>`; }).join('')}</dl>` : '<p class="hint">Відповіді цього тесту не збереглися, лишився тільки результат.</p>')
    + (bad.length ? `<h2>Де були помилки</h2>${SECS.map(s => { const y = bad.filter(k => QKEY[k].sec === s); return y.length ? `<details class="script"><summary>${SKILL[s]}: ${y.length}</summary><ul class="elist">${y.map(row).join('')}</ul></details>` : ''; }).join('')}` : '') + (v ? `<h2>Твій текст</h2>${essayBlock(v, x.ai)}` : '');
}
function resultScreen(id) {
  const e = Log.list().find(y => y.i === id); if (!e) return location.replace('#/history');
  const x = e.x || {}, n = (e.g || 0) + (e.b || 0), arr = v => Array.isArray(v) ? v : [], nm = logName(e), kd = KINDS[e.k][0], seen = arr(x.seen).filter(w => wordOf(w));
  const again = {gram: (GRID[e.n] || /^mix-/.test(e.n)) && '#/gram/' + e.n, read: '#/read/' + e.n, listen: '#/listen/' + e.n, talk: '#/talk/' + e.n, game: '#/game/' + e.n, repeat: '#/repeat'}[e.k];
  const lead = e.k === 'test' ? 'Результат: ' + (x.level || '') : e.k === 'level' ? (x.from ? `Було ${x.from}, стало ${x.to}.` : '') : n && e.k !== 'write' ? `${e.g || 0} з ${plural(n, 'відповіді', 'відповідей', 'відповідей')} правильні.` : logRes(e);
  app().innerHTML = `<section>${band(`<p class="tag">${nm === kd ? '' : kd + ' · '}${dayName(e.d)}${e.o ? '' : ', ' + clock(e.t)}${e.m ? ' · ' + e.m + ' хв' : ''}${e.p ? ' · не до кінця' : ''}</p><h1 ${isEn(e) ? 'lang="en"' : ''}>${esc(nm)}</h1>${lead ? `<p class="lead">${esc(lead)}</p>` : ''}`)}<div class="page">
    ${e.k === 'test' ? testBlock(x) : ''}
    ${x.res ? `<p class="lead">${esc(x.res)}</p>` : ''}
    ${arr(x.wrong).length ? `<h2>Де були помилки</h2><ul class="elist">${arr(x.wrong).map(w => `<li>${w.q ? `<p>${/[а-яіїєґ]/i.test(w.q) ? esc(w.q) : en(w.q)}</p>` : ''}${w.v ? `<p class="why">Твоє: <span class="was">${esc(w.v)}</span></p>` : ''}<p class="now2">${/[а-яіїєґ]/i.test(w.a) ? esc(w.a) : en(w.a)}</p></li>`).join('')}</ul>` : n && !x.text && e.k !== 'test' && !e.b ? '<p>Без жодної помилки.</p>' : ''}
    ${arr(x.miss).filter(w => wordOf(w)).length ? `<h2>Тут було важче</h2>${wordRows(arr(x.miss))}` : ''}
    ${arr(x.sents).length ? `<h2>Твої речення</h2><ul class="elist">${arr(x.sents).map(s => `<li><p>${en(s[0] || '')}</p>${s[1] && s[1] !== s[0] ? `<p class="now2">${en(s[1])}</p>` : ''}</li>`).join('')}</ul>` : ''}
    ${x.text?.v ? `<h2>Твій текст</h2>${x.text.t && x.text.t !== nm ? `<p class="muted">${esc(x.text.t)}</p>` : ''}${essayBlock(String(x.text.v), x.text.ai)}` : ''}
    ${x.ai && e.k === 'talk' ? `<h2>Розбір</h2><p>${esc(x.ai.summary || '')}</p>${errList(x.ai.errors)}` : ''}
    ${arr(x.log).length ? `<h2>Розмова</h2><div class="tlog">${x.log.map(m => { const t = String(m[1] || ''), er = m[0] && !x.ai ? lint(t) : []; return `<div class="msg ${m[0] ? 'me' : 'bot'}">${en(t)}</div>${er.length ? `<p class="fixm">${better(t) ? `<b lang="en">${esc(better(t))}</b><br>` : ''}${er.map(z => esc(z.msg)).join(' ')}</p>` : ''}`; }).join('')}</div>` : ''}
    ${seen.length ? `<h2>Нові слова</h2>${wordRows(seen)}` : ''}
    ${e.o && e.k !== 'test' ? '<p class="hint">Це пройдено ще до появи кабінету, тому подробиць немає.</p>' : ''}
    <p class="row">${again ? `<a class="btn main" href="${esc(again)}">Пройти ще раз</a>` : ''}<a class="btn ghost" href="#/history">До історії</a></p></div></section>`;
}

/* ---------- рівень вручну ---------- */
const LVTXT = {A1: 'знаю окремі слова', A2: 'прості фрази', B1: 'середній', B2: 'вище середнього', C1: 'майже вільно'};
const lvButtons = cur => `<div class="lvpick">${LV.map(l => `<button class="btn ghost" data-lv="${l}" ${l === cur ? 'aria-current="true"' : ''}><b>${l}</b><span>${LVTXT[l]}</span></button>`).join('')}</div>`;
function setLevel(l) { // результати тестів не чіпаємо: міняється лише складність занять
  const p = P(), from = p.level; if (l === from && p.lvOwn) return; p.level = l; p.lvOwn = 1; p.lvAt = Date.now(); Store.save(); if (from && from !== l) Log.add('level', {x: {from, to: l}});
}
function levelSheet() {
  const p = P(), t = p.tests[p.tests.length - 1], back = t && p.level !== t.level;
  sheet(`<h2>Змінити рівень</h2><p>Від рівня залежать нові слова, граматика й тексти. Слова, які ти вже вчиш, і всі результати залишаться.</p>${lvButtons(p.level)}${back ? `<p class="row"><button class="btn main" id="lvb">Повернути рівень із тесту: ${esc(t.level)}</button></p>` : ''}<p class="row"><button class="btn ghost" data-act="close-sheet">Закрити</button></p>`);
  const done = l => { closeSheet(); toast(`Тепер заняття рівня ${l}.`); route(); };
  $('#sheet').querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { setLevel(b.dataset.lv); done(b.dataset.lv); });
  if ($('#lvb')) $('#lvb').onclick = () => { setLevel(t.level); P().lvOwn = 0; Store.save(); done(t.level); };
}
