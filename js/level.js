/* Тест рівня. Оцінка: наскільки ймовірні такі відповіді для людини певного рівня (модель Раша з поправкою на вгадування) */
'use strict';
const SKILL = {g: 'Граматика', v: 'Слова', r: 'Читання', l: 'Слухання', w: 'Письмо'};
const SKW = {g: .28, v: .24, r: .2, l: .14, w: .14};
const bOf = l => LV.indexOf(l) + 1.5;
function theta(obs) { // obs: [{b, ok, c}]
  if (!obs.length) return null;
  let best = 1, top = -1e9;
  for (let t = 0.6; t <= 6.01; t += 0.05) {
    let s = -Math.pow(t - 3, 2) / (2 * 2.2);
    for (const o of obs) { const p = o.c + (1 - o.c) / (1 + Math.exp(-1.8 * (t - o.b))); s += Math.log(o.ok ? p : 1 - p); }
    if (s > top) { top = s; best = t; }
  }
  return Math.round(best * 100) / 100;
}
const bandOf = t => { const x = Math.min(5.4, Math.max(1, t)), i = Math.min(4, Math.floor(x) - 1); return LV[i] + (i < 4 && x - Math.floor(x) >= 0.55 ? '+' : ''); };

const TG = parseLines(DATA.testGrammar).map((p, i) => ({key: 'g' + i, sec: 'g', l: p[0], t: p[1], s: p[2], a: p[3], o: p.slice(3)}));
const TV = parseLines(DATA.testVocab).map((p, i) => ({key: 'v' + i, sec: 'v', l: p[0], s: p[1], a: p[2], o: p.slice(2)}));
const TR = DATA.testReading.flatMap((r, ri) => r.q.map((q, qi) => ({key: `r${ri}-${qi}`, sec: 'r', l: r.l, r, ...(() => { const x = splitQ(q); return {s: x.q, a: x.a, o: x.o}; })()})));
const TL = DATA.testListening.map((x, i) => ({key: 'l' + i, sec: 'l', l: x.l, say: x.say, s: x.q, a: x.o[0], o: x.o}));
const TW = DATA.testWriting.map((x, i) => ({key: 'w' + i, sec: 'w', ...x}));
const TESTQ = [...TG, ...TV, ...TR, ...TL, ...TW, {key: 'essay', sec: 'w', essay: 1}];
const SECS = ['g', 'v', 'r', 'l', 'w'];
const QKEY = Object.fromEntries(TESTQ.map(q => [q.key, q]));

/* новий набір питань: випадковий, спершу те, чого людина ще не бачила, і якомога різніші теми */
function testSet(used = {}) {
  const out = [], n = k => used[k] || 0;
  for (const sec of SECS) LV.forEach((l, li) => {
    let need = DATA.testBase[sec][li]; if (!need) return;
    const pool = shuffle(TESTQ.filter(q => q.sec === sec && q.l === l && !q.essay));
    if (sec === 'r') { // цілий текст з усіма запитаннями
      const ts = [...new Set(pool.map(q => q.r))].sort((a, b) => n('r' + TRI(a)) - n('r' + TRI(b))).slice(0, need);
      for (const t of ts) out.push(...TR.filter(q => q.r === t).map(q => q.key)); return;
    }
    const top = {};
    while (need-- > 0 && pool.length) {
      pool.sort((a, b) => n(a.key) - n(b.key) || (top[a.t] || 0) - (top[b.t] || 0));
      const q = pool.shift(); top[q.t] = (top[q.t] || 0) + 1; out.push(q.key);
    }
  });
  const es = shuffle(DATA.testEssays.map((_, i) => i)).sort((a, b) => n('e' + a) - n('e' + b))[0];
  return {set: [...out, 'essay'], es};
}
const TRI = r => DATA.testReading.indexOf(r);
const usedQ = p => p.usedQ || (p.usedQ = Object.fromEntries(Object.keys(p.last?.ans || {}).flatMap(k => k === 'essay' ? [['e0', 1]] : k[0] === 'r' ? [[k, 1], [k.split('-')[0], 1]] : [[k, 1]])));
function newDraft(p) {
  const u = usedQ(p), t = testSet(u);
  for (const k of new Set([...t.set.filter(k => k !== 'essay').flatMap(k => k[0] === 'r' ? [k, k.split('-')[0]] : [k]), 'e' + t.es])) u[k] = (u[k] || 0) + 1;
  return {day: dayKey(), ans: {}, skip: {}, seen: {}, ...t};
}
/* питання цього тесту; у незакінченого старого тесту набору ще немає, тоді це перший набір */
const draftQs = d => (Array.isArray(d.set) ? d.set.map(k => QKEY[k]).filter(Boolean) : TESTQ.filter(q => q.essay || +q.key.slice(1).split('-')[0] < {g: 29, v: 22, r: 4, l: 7, w: 8}[q.sec]));

function testSkip(sec, ans, qs) { // складніше не питаємо, якщо вже кілька разів поспіль не вийшло
  const a = qs.filter(q => q.sec === sec && !q.essay && q.key in ans).map(q => ans[q.key].ok);
  const last = n => a.slice(-n);
  if (sec === 'g' || sec === 'v') return a.length >= 6 && last(5).filter(x => !x).length >= 4;
  if (sec === 'r') return a.length >= 5 && last(5).filter(x => !x).length >= 4;
  return a.length >= 3 && last(3).every(x => !x);
}
function testNext() {
  const d = P().draft, qs = draftQs(d);
  for (const q of qs) { if (q.key in d.ans || d.skip?.[q.sec]) continue; if (!q.essay && testSkip(q.sec, d.ans, qs)) continue; return q; }
  return null;
}
function startTest() {
  const p = P(); if (!p.draft || p.draft.day < addDays(dayKey(), -14)) { p.draft = newDraft(p); Store.save(); }
  document.body.classList.add('focus'); testStep();
}
function testStep() {
  const d = P().draft, q = testNext(); Voice.stop();
  if (!q) return finishTest();
  if (!d.seen[q.sec]) return secIntro(q.sec);
  const inSec = draftQs(d).filter(x => x.sec === q.sec), done = inSec.filter(x => x.key in d.ans).length, si = SECS.indexOf(q.sec);
  const pct = (si + done / inSec.length) * 20;
  app().innerHTML = `<section class="run testing"><header class="runbar"><button class="icon" data-act="quit-test" aria-label="Вийти, відповіді збережено">${ICON.close}</button><div class="bar"><i style="width:${pct}%"></i></div><span class="count">${SKILL[q.sec]}</span></header><div class="task" id="task"></div><footer class="foot" id="foot"></footer></section>`;
  window.scrollTo(0, 0);
  const box = $('#task'), foot = $('#foot');
  const save = (ok, v) => { d.ans[q.key] = {ok: ok ? 1 : 0, v}; Store.save(); testStep(); };
  if (q.essay) return essayStep(box, foot, save);
  if (q.sec === 'w') {
    box.innerHTML = `<h2 class="ask">Переклади англійською</h2><p class="uk big">${esc(q.uk)}</p><textarea class="field" id="in" rows="2" lang="en" autocapitalize="sentences" spellcheck="false" autocomplete="off" aria-label="Переклад англійською"></textarea>`;
    foot.innerHTML = '<button class="btn ghost" id="dk">Не знаю</button><button class="btn main" id="go" disabled>Далі</button>';
    const inp = $('#in'), go = () => { const v = inp.value.trim(); if (v) save(writeOk(q, v), v); };
    inp.oninput = () => $('#go').disabled = !inp.value.trim(); inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); go(); } };
    $('#go').onclick = go; $('#dk').onclick = () => save(0, ''); inp.focus({preventScroll: true}); return;
  }
  const o = shuffle(q.o); let sel = -1;
  const head = q.sec === 'g' ? `<h2 class="ask">Вибери правильний варіант</h2><p class="sent">${gapHtml(q.s)}</p>`
    : q.sec === 'v' ? `<h2 class="ask">Що означає це слово?</h2><div class="bigword">${esc(q.s)}</div>`
    : q.sec === 'r' ? `<h2 class="en rulename" lang="en">${esc(q.r.title)}</h2><article class="read">${en(q.r.text)}</article><h3 class="qh">${en(q.s)}</h3>`
    : `<h2 class="ask">${esc(q.s)}</h2><div class="row mid"><button class="btn round" id="pl">${ICON.sound} Слухати</button></div><p class="note" id="left">Можна прослухати двічі.</p>`;
  box.innerHTML = head + optList(o, x => q.sec === 'v' || q.sec === 'l' ? esc(x) : en(x));
  if (q.sec === 'l') { let n = 2; const pl = $('#pl'); pl.onclick = () => { if (!n) return; n--; Voice.say(q.say); $('#left').textContent = n ? 'Можна прослухати ще раз.' : 'Вибери відповідь.'; if (!n) pl.disabled = true; }; pl.focus({preventScroll: true}); }
  foot.innerHTML = '<button class="btn ghost" id="dk">Не знаю</button><button class="btn main" id="go" disabled>Далі</button>';
  box.querySelectorAll('.opt').forEach(b => b.onclick = () => { sel = +b.dataset.i; box.querySelectorAll('.opt').forEach(x => { x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b); }); $('#go').disabled = false; });
  $('#go').onclick = () => { if (sel >= 0) save(o[sel] === q.a, o[sel]); }; $('#dk').onclick = () => save(0, '');
}
const writeOk = (q, v) => { const n = norm(v), d = x => n.replace(/\b(i|you|he|she|it|we|they)'d\b/g, '$1 ' + x), all = [n, d('would'), d('had')]; return q.must.every(m => all.some(x => new RegExp('(^|\\b)' + m).test(x))); };
function secIntro(sec) {
  const t = {
    g: ['Граматика', 'Вибери слово, яке підходить. Питання поступово складнішають. Якщо не знаєш, так і натискай: випадкові вгадування лише зіпсують результат.', 'до 29 питань'],
    v: ['Слова', 'Вибери переклад. Підказок тут немає.', 'до 22 слів'],
    r: ['Читання', 'Чотири короткі тексти, від простого до складного. Переклад слів під час тесту вимкнено.', 'до 11 питань'],
    l: ['Слухання', 'Короткі розмови. Кожну можна прослухати двічі. Якщо зараз не можеш увімкнути звук, пропусти цей розділ.', '7 розмов'],
    w: ['Письмо', 'Переклади кілька речень, а тоді напиши короткий текст. Дрібні описки не страшні.', '8 речень і текст']
  }[sec];
  app().innerHTML = `<section class="run"><header class="runbar"><button class="icon" data-act="quit-test" aria-label="Вийти">${ICON.close}</button><div class="bar"><i style="width:${SECS.indexOf(sec) * 20}%"></i></div><span class="count">${SECS.indexOf(sec) + 1}/5</span></header>
    <div class="task"><p class="tag">${t[2]}</p><h1>${t[0]}</h1><p class="lead">${t[1]}</p></div><footer class="foot">${sec === 'l' || sec === 'w' ? '<button class="btn ghost" id="sk">Пропустити розділ</button>' : ''}<button class="btn main" id="go">Почати</button></footer></section>`;
  const d = P().draft; if (sec === 'l') Voice.preload(draftQs(d).filter(q => q.say).map(q => q.say)); $('#go').onclick = () => { d.seen[sec] = 1; Store.save(); testStep(); }; $('#go').focus({preventScroll: true});
  if ($('#sk')) $('#sk').onclick = () => { d.seen[sec] = 1; d.skip[sec] = 1; Store.save(); testStep(); };
}
function essayStep(box, foot, save) {
  const d = P().draft;
  box.innerHTML = `<h2 class="ask">Напиши короткий текст англійською</h2><p class="uk">${esc((DATA.testEssays[d.es || 0] || DATA.testEssay).uk)}</p><textarea class="field tall" id="in" rows="9" lang="en" spellcheck="false" aria-label="Твій текст" placeholder="Write in English…">${esc(d.essay || '')}</textarea><p class="note" id="cnt"></p>`;
  foot.innerHTML = '<button class="btn ghost" id="dk">Пропустити</button><button class="btn main" id="go">Показати результат</button>';
  const inp = $('#in'), f = () => { const n = (inp.value.match(/[A-Za-z][A-Za-z'’]*/g) || []).length; $('#cnt').textContent = `${plural(n, 'слово', 'слова', 'слів')}. Бажано 60–100, але напиши стільки, скільки виходить.`; d.essay = inp.value; Store.save(); };
  f(); inp.oninput = f;
  $('#dk').onclick = () => { d.essay = ''; save(0, ''); };
  $('#go').onclick = async () => {
    const v = inp.value.trim(); if (v.split(/\s+/).length < 8) { $('#cnt').textContent = 'Напиши хоча б два-три речення або натисни «Пропустити».'; return; }
    if (AI.on()) { $('#go').disabled = true; $('#go').textContent = 'Перевіряю…';
      try { const r = await AI.ask('You assess the CEFR level of a short English text by a Ukrainian learner. Judge grammar range, accuracy, vocabulary and coherence strictly. Reply ONLY with JSON {"level":"A1|A2|B1|B2|C1","summary":string,"errors":[{"was":string,"better":string,"why":string}]}. summary and why are in simple Ukrainian. At most 6 real errors.', [{me: 1, t: v}], true);
        if (LV.includes(r.level)) d.ai = {level: r.level, summary: String(r.summary || ''), errors: (r.errors || []).slice(0, 6)}; } catch (e) { toast(AI.why(e)); } }
    save(1, v);
  };
}
function essayObs(v) { // ознаки рівня в тексті, кожна як окреме «питання»
  const a = analyse(v); if (a.known < 0.6 || a.n < 12) return [{b: 1.5, ok: 0, c: 0}];
  return [
    {b: 1.5, ok: a.sents >= 3 && a.n >= 15, c: 0}, {b: 2.5, ok: a.n >= 35 && a.past && a.simple.length >= 1, c: 0},
    {b: 3.5, ok: a.n >= 55 && a.simple.length + a.rich.length >= 3 && a.per100 <= 6, c: 0},
    {b: 4.5, ok: a.n >= 75 && a.rich.length >= 2 && (a.perf || a.cond) && a.per100 <= 2.5, c: 0}
  ];
}
function finishTest() {
  const p = P(), d = p.draft, th = {}, weak = {};
  for (const s of SECS) {
    if (d.skip[s]) { th[s] = null; continue; }
    const obs = [];
    for (const q of TESTQ.filter(q => q.sec === s && !q.essay && q.key in d.ans)) {
      const ok = d.ans[q.key].ok; obs.push({b: bOf(q.l), ok, c: s === 'w' ? 0 : s === 'r' || s === 'l' ? .28 : .2});
      if (!ok && q.t) weak[q.t] = (weak[q.t] || 0) + 1;
    }
    if (s === 'w' && d.ans.essay?.v) { obs.push(...essayObs(d.ans.essay.v)); if (d.ai) for (const k of [-.5, .5]) obs.push({b: bOf(d.ai.level) + k, ok: k < 0, c: 0}, {b: bOf(d.ai.level) + k, ok: k < 0, c: 0}); }
    th[s] = theta(obs);
  }
  let sum = 0, wt = 0; for (const s of SECS) if (th[s] != null) { sum += th[s] * SKW[s]; wt += SKW[s]; }
  const all = wt ? sum / wt : 1;
  const level = bandOf(all), li = LV.indexOf(level.slice(0, 2));
  p.level = level; p.lvOwn = 0; p.lvAt = Date.now(); p.skills = th; p.theta = all;
  p.weak = GR.filter(g => weak[g.id] && LV.indexOf(g.l) <= li + 1).map(g => g.id);
  p.tests.push({day: dayKey(), level, all: Math.round(all * 100) / 100, th});
  p.last = {ans: d.ans, ai: d.ai || null, skip: d.skip}; Errs.all(); Errs.fromTest(p.last);
  p.draft = null; Store.save(); Log.add('test', {x: {level, all: Math.round(all * 100) / 100, th, ...p.last}});
  document.body.classList.remove('focus'); location.replace('#/level');
  if (location.hash === '#/level') route();
}
function ruler(th, all) { // лінійка рівня
  const x = t => Math.max(1, Math.min(99, (t - 1) * 20));
  return `<div class="ruler" role="img" aria-label="Рівень на шкалі від A1 до C1"><div class="scale">${LV.map((l, i) => `<span class="${Math.floor(all) - 1 === i || (i === 4 && all >= 5) ? 'on' : ''}">${l}</span>`).join('')}<i class="pin" style="left:${x(all)}%"></i></div></div>` +
    (th ? lines(th, 1) : '');
}
const SKC = {g: 'g', v: 'v', r: 'r1', l: 'l', w: 'w'};
const lines = (th, bare) => (bare ? '' : `<div class="ax" aria-hidden="true"><span></span><div>${LV.map(l => `<span>${l}</span>`).join('')}</div><span></span></div>`) + SECS.map(s => `<div class="ln" style="--c:var(--${SKC[s]})"><span>${SKILL[s]}</span>${th[s] == null ? '<span class="muted">не перевірено</span>' : `<div><u style="width:${Math.max(3, Math.min(100, (th[s] - 1) * 20))}%"></u></div><b>${bandOf(th[s])}</b>`}</div>`).join('');
const CAN = {A1: 'Розумієш прості фрази про себе, дім і покупки.', A2: 'Даєш собі раду в простих щоденних ситуаціях і можеш розповісти про минуле.', B1: 'Розумієш головне в розмовах і текстах на знайомі теми, можеш пояснити свою думку.', B2: 'Вільно стежиш за складнішими текстами й розмовами, можеш сперечатися й обґрунтовувати.', C1: 'Розумієш складні тексти й натяки, точно добираєш слова.'};
function levelScreen() {
  const p = P(); if (!p.skills) return location.replace('#/me');
  const lv = (p.tests[p.tests.length - 1] || p).level || p.level;
  const have = SECS.filter(s => p.skills[s] != null).sort((a, b) => p.skills[b] - p.skills[a]), top = have[0], low = have.slice(-1)[0];
  const spread = have.length > 1 ? p.skills[top] - p.skills[low] : 0;
  const q = grammarQueue().slice(0, 4), wrong = TW.filter(w => p.last && w.key in p.last.ans && !p.last.ans[w.key].ok);
  const ess = p.last?.ans.essay?.v, ea = ess && lint(ess);
  app().innerHTML = `<section>${band(`<p class="tag">Твій приблизний рівень</p><h1 class="level">${lv}</h1><p class="lead">${CAN[lv.slice(0, 2)]}</p><p class="row"><button class="btn small" data-act="set-level">Змінити рівень</button></p>${p.level !== lv ? `<p class="hint">Для занять вибрано рівень ${p.level}.</p>` : ""}`)}<div class="page">${ruler(p.skills, p.theta)}
    <p class="hint">Похибка — приблизно пів рівня. Це орієнтир для програми, а не офіційний іспит.</p>
    <h2>Що підтягнути</h2><p>${spread > 0.4 ? `Найсильніше зараз: <b>${SKILL[top].toLowerCase()}</b>. Найбільше уваги потребує <b>${SKILL[low].toLowerCase()}</b>.` : 'Усі навички приблизно на одному рівні, тож розвиватимемо їх разом.'}</p>
    ${p.weak.length ? `<ul class="plain">${p.weak.slice(0, 6).map(id => `<li><a href="#/gram/${id}">${GRID[id].name}</a> <span class="en muted" lang="en">${GRID[id].en}</span></li>`).join('')}</ul>` : ''}
    ${wrong.length ? `<details class="script"><summary>Речення, які не зійшлися зі зразком</summary>${wrong.map(w => `<p class="uk">${esc(w.uk)}</p>${p.last.ans[w.key].v ? `<p>Твоє: ${en(p.last.ans[w.key].v)}</p>` : ''}<p>Зразок: ${en(w.sample)}</p>`).join('<hr>')}<p class="hint">Іноді правильно можна сказати кількома способами, а тест знає не всі.</p></details>` : ''}
    ${ess ? `<details class="script"><summary>Розбір твого тексту</summary>${p.last.ai ? `<p>${esc(p.last.ai.summary)}</p>${errList(p.last.ai.errors)}` : ea.length ? `<ul class="errs">${ea.map(e => `<li><del lang="en">${esc(e.bit)}</del><p>${esc(e.msg)}</p></li>`).join('')}</ul>` : '<p>Типових помилок не видно.</p>'}</details>` : ''}
    <h2>Програма під тебе</h2><ul class="plain"><li>Нові слова рівня ${p.level.slice(0, 2)}, по ${p.set.news} на день, і трохи складніших</li><li>Граматика: ${q.map(g => g.name.toLowerCase()).join(', ')}</li><li>Щодня трохи слухання й одне своє речення</li></ul>
    <p class="row"><a class="btn main" href="#/today">До заняття</a><a class="btn ghost" href="#/errors">Мої помилки</a></p></div></section>`;
}
