/* Мої помилки, свій текст, повторюй уголос, речення з підсвіткою */
'use strict';
/* ---------- речення тексту такими, як їх видно на екрані ---------- */
const rawSents = t => (String(t).replace(/\b(Mr|Mrs|Ms|Dr)\. /g, '$1\u2024 ').match(/[^.!?…\n]*(?:\.(?=\S)[^.!?…\n]*)*(?:[.!?…]+["”’)]*|\n|$)\s*/g) || []).map(x => x.replace(/\u2024/g, '.').trim()).filter(x => /[A-Za-z0-9]/.test(x));
const sentHtml = (t, from = 0) => rawSents(t).map((x, i) => `<span class="sn" data-n="${i + from}">${en(x)}</span>`).join(' ');
function readAloud(list, btn, box) {
  const off = () => { btn.dataset.on = ''; btn.innerHTML = ICON.sound + ' Слухати'; box.querySelectorAll('.sn.on').forEach(x => x.classList.remove('on')); };
  if (btn.dataset.on) { Voice.stop(); return off(); }
  btn.dataset.on = 1; btn.textContent = 'Зупинити';
  Voice.say(list, {done: off, on: n => { box.querySelectorAll('.sn.on').forEach(x => x.classList.remove('on')); const s = box.querySelector(`.sn[data-n="${n}"]`); if (s) { s.classList.add('on'); const r = s.getBoundingClientRect(); if (r.bottom > innerHeight - 110 || r.top < 60) s.scrollIntoView({block: 'center', behavior: 'smooth'}); } }});
}

/* ---------- мої помилки ---------- */
const ESTEP = [1, 3, 7];   // після стількох днів перепитуємо; три правильні відповіді поспіль — виправлено
const errHash = s => { let h = 5381; for (const c of s.toLowerCase()) h = Math.imul(h, 33) ^ c.charCodeAt(0); return (h >>> 0).toString(36); };
const Errs = {
  all() { const p = P(); if (!p.errs) { p.errs = {}; if (p.last?.ans) this.fromTest(p.last); Store.save(); } return p.errs; },
  add(x) { // x: {t:'q',q,v} | {t:'g',g,s,v} | {t:'s',was,ok,why}
    const e = this.all(), id = x.t === 'q' ? 'q-' + x.q : x.t + '-' + errHash(x.t === 'g' ? x.g + x.s : x.was);
    if (x.t === 's' && (!x.was || !x.ok || x.was.length > 240 || norm(x.was) === norm(x.ok))) return;
    e[id] = {...x, n: 0, d: dayKey(), due: dayKey(), at: Date.now()};
    const keep = Object.entries(e); if (keep.length > 150) keep.sort((a, b) => (b[1].n >= 3) - (a[1].n >= 3) || (a[1].d < b[1].d ? -1 : 1)).slice(0, keep.length - 150).forEach(([k]) => delete e[k]);
    Store.save();
  },
  text(t) { for (const s of rawSents(t)) { const b = better(s); if (b) this.add({t: 's', was: s, ok: b, why: lint(s).map(x => x.msg).join(' ')}); } },
  ai(list) { for (const e of Array.isArray(list) ? list.slice(0, 6) : []) if (e && e.was && e.better) this.add({t: 's', was: String(e.was), ok: String(e.better), why: String(e.why || ''), f: 1}); },
  fromTest(last) { // запитання тесту, на які відповідь була неправильна
    for (const q of TESTQ) { const a = last.ans[q.key]; if (!a || a.ok || q.essay || !a.v || !['g', 'v', 'w'].includes(q.sec)) continue; this.add({t: 'q', q: q.key, v: a.v}); }
    if (last.ai?.errors) this.ai(last.ai.errors); else if (last.ans.essay?.v) this.text(last.ans.essay.v);
  },
  answer(id, good) { const e = this.all()[id]; if (!e) return; e.at = Date.now(); if (good) { e.n++; e.due = addDays(dayKey(), ESTEP[Math.min(e.n, 3) - 1]); } else { e.n = 0; e.due = addDays(dayKey(), 1); } Store.save(); },
  open() { return Object.entries(this.all()).filter(([id, e]) => e.n < 3 && this.view(e)); },
  due() { const d = dayKey(); return this.open().filter(([, e]) => e.due <= d); },
  view(e) { // що показати: було, як правильно, пояснення
    if (e.t === 's') return {was: e.was, ok: e.ok, why: esc(e.why)};
    if (e.t === 'g') { const g = GRID[e.g], q = g && g.q.find(x => x.s === e.s); if (!q) return null; const a = Array.isArray(q.a) ? q.a[0] : q.a; return {was: q.k === 'o' ? '' : e.v ? sayFull(q.s, e.v) : '', ok: q.k === 'o' ? q.s : sayFull(q.s, a), why: q.why || g.name, q}; }
    const q = TESTQ.find(x => x.key === e.q); if (!q) return null;
    if (q.sec === 'v') return {word: q.s, was: e.v, ok: q.a, q};
    if (q.sec === 'w') return {was: e.v, ok: q.sample, why: esc(q.uk), q};
    return {was: sayFull(q.s, e.v), ok: sayFull(q.s, q.a), why: q.t && GRID[q.t] ? GRID[q.t].name : '', q};
  },
  task([id, e]) {
    const v = this.view(e), onGrade = function (good) { if (!this.again) Errs.answer(id, good); };
    return e.t === 'g' ? {k: 'gram', g: e.g, q: v.q, onGrade, e: id} : {k: 'fix', e: id, x: e, v, onGrade};
  },
  tasks(n) { return shuffle(this.due()).slice(0, n).map(x => this.task(x)); }
};
TASK.fix = function (box, foot, t) {
  const v = t.v, q = v.q;
  if (q && q.sec !== 'w') {
    const o = shuffle(q.o);
    box.innerHTML = askTitle(q.sec === 'v' ? 'Що означає це слово?' : 'Вибери правильний варіант') + (q.sec === 'v' ? `<div class="bigword">${esc(q.s)} ${spk(q.s)}</div>` : `<p class="sent">${gapHtml(q.s)}</p>`) + optList(o, x => q.sec === 'v' ? esc(x) : x === '—' ? 'без артикля' : en(x));
    return choose(box, o, q.a, ok => grade(t, q.sec === 'v' ? {good: ok, right: q.s, why: `<b>${esc(q.s)}</b> — ${esc(q.a)}`} : {good: ok, right: v.ok, why: v.why}));
  }
  box.innerHTML = askTitle(q ? 'Переклади англійською' : 'Виправ помилку') + (q ? `<p class="uk big">${esc(q.uk)}</p>` : '') + `<textarea class="field" id="in" rows="3" lang="en" spellcheck="false" autocomplete="off" aria-label="Речення англійською">${q ? '' : esc(v.was)}</textarea>` + (q ? '' : '<p class="note">Це твоє речення. Зміни те, що в ньому не так.</p>');
  typed(box, foot, a => {
    if (same(a, v.ok) || (q && writeOk(q, a))) return {good: true, right: v.ok, why: q ? '' : v.why};
    if (!q && !t.x.f && !same(a, v.was) && !lint(a).length) return {good: 'soft', msg: 'Помилки вже немає. Порівняй зі зразком', right: v.ok, why: v.why};
    return {good: false, right: v.ok, why: q ? '' : v.why};
  }, t);
  if (!q) $('#go').disabled = false;
};
function errsScreen() {
  const open = Errs.open(), due = Errs.due(), done = Object.values(Errs.all()).filter(e => e.n >= 3).length;
  const row = ([id, e]) => { const v = Errs.view(e); return `<li>${v.word ? `<p>${en(v.word)} ${spk(v.word)}</p>` : ''}${v.was ? `<p><span class="was" ${v.word ? '' : 'lang="en"'}>${esc(v.was)}</span></p>` : ''}<p class="now2">${v.word ? esc(v.ok) : en(v.ok) + ' ' + spk(v.ok)}</p>${v.why ? `<p class="why">${v.why}</p>` : ''}<p class="tag"><span class="steps" role="img" aria-label="${e.n} з 3">${[0, 1, 2].map(i => `<i class="${i < e.n ? 'f' : ''}"></i>`).join('')}</span>${e.due <= dayKey() ? 'можна повторити' : when({due: e.due})}</p></li>`; };
  app().innerHTML = `<section>${band(`<h1>Мої помилки</h1><p class="lead">${open.length ? 'Сюди потрапляє все, де була помилка: з тесту, вправ, твоїх речень і розмов. Три правильні відповіді в різні дні, і помилку виправлено.' : 'Поки що тут порожньо. Помилки з тесту, вправ і розмов збиратимуться самі.'}</p>${due.length ? `<p class="row"><button class="btn start" id="eg">Повторити ${Math.min(due.length, 12)}</button></p>` : open.length ? '<p class="row">На сьогодні все повторено.</p>' : ''}`)}
    <div class="page">${done ? `<p class="lead good">Уже виправлено: ${done}</p>` : ''}${open.length ? `<ul class="elist">${open.sort((a, b) => a[1].due < b[1].due ? -1 : 1).slice(0, 60).map(row).join('')}</ul>` : '<p class="row"><a class="btn main" href="#/today">На головну</a></p>'}</div></section>`;
  if ($('#eg')) $('#eg').onclick = () => runSession({log: ['errors'], tasks: Errs.tasks(12), end: s => endScreen(s, 'Помилки повторено')});
}

/* ---------- свій текст ---------- */
let BASEW = null, BASEL = '';
function easyWords() { // слова, які трапляються в прикладах нижчих рівнів: їх не пропонуємо
  const lv = (P().level || 'A2').slice(0, 2), li = Math.max(0, LV.indexOf(lv)); if (BASEW && BASEL === lv) return BASEW;
  BASEW = new Set(); BASEL = lv;
  const put = s => { for (const x of s.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || []) lemmas(x).forEach(l => BASEW.add(l)); };
  if (li) put(DATA.basic);
  WORDS.forEach(w => { const i = LV.indexOf(w.l); if (i < Math.max(1, li)) { put(w.en); put(stripB(w.ex)); } });
  GR.forEach(g => { if (LV.indexOf(g.l) < Math.max(1, li)) g.ex.forEach(e => put(e.split('|')[0])); });
  [...DATA.reading].forEach(r => { if (LV.indexOf(r.l) < Math.max(1, li)) put(r.text); });
  return BASEW;
}
function textWords(t) { // [{w, id, uk, s}]: незнайомі слова тексту з реченням
  const easy = easyWords(), seen = new Set(), out = [], c = P().cards;
  for (const s of rawSents(t)) [...s.matchAll(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g)].forEach((m, i) => {
    const raw = m[0], low = raw.toLowerCase(), f = lookup(raw); if (raw.length < 3 || /['’]/.test(raw)) return;
    if (/^[A-Z]/.test(raw) && (!f || m.index > 2)) return; // ім’я або назва
    const id = f?.id || '', base = (id || f?.en || low).toLowerCase(), key = base;
    if (seen.has(key) || lemmas(raw).some(l => easy.has(l)) || c[base] || P().own[base]) return;
    seen.add(key); out.push({w: id || f?.en || low, id, raw, uk: id ? WORD[id].uk : f ? f.uk.split(';')[0] : '', s});
  });
  return out;
}
const Texts = () => P().texts = P().texts || [];
function mytextScreen(id) {
  const T = Texts(), t = T.find(x => x.id === id); if (id && !t) return location.replace('#/mytext');
  if (!t) {
    app().innerHTML = `<section>${band('<h1>Свій текст</h1><p class="lead">Встав будь-який англійський текст: допис, лист, пісню, шматок статті. Застосунок знайде незнайомі слова й зробить вправи саме з нього.</p>')}
      <div class="page"><label class="lab">Текст англійською<textarea class="field tall" id="tt" rows="9" lang="en" spellcheck="false" maxlength="8000" placeholder="Paste your text here…"></textarea></label><p class="note" id="tm" role="status"></p><p class="row"><button class="btn main" id="tg">Розібрати</button></p>
      ${T.length ? `<h2>Твої тексти</h2><div class="chg">${T.slice().reverse().map(x => `<a href="#/mytext/${x.id}"><span class="nm" lang="en">${esc(x.title)}</span><span>${x.day.split('-').reverse().slice(0, 2).join('.')}</span></a>`).join('')}</div>` : ''}</div></section>`;
    $('#tg').onclick = () => { const v = $('#tt').value.trim(), a = analyse(v); if (a.n < 8) return $('#tm').textContent = 'Потрібно хоча б кілька речень англійською.'; if (a.known < .35) return $('#tm').textContent = 'Це не схоже на англійський текст.';
      const n = {id: 't' + Date.now().toString(36), title: (x => x.slice(0, 7).join(' ').slice(0, 60) + (x.length > 7 ? '…' : ''))(v.split(/\s+/)), text: v.slice(0, 8000), day: dayKey()}; T.push(n); if (T.length > 20) T.shift(); Store.save(); location.hash = '#/mytext/' + n.id; };
    return;
  }
  const W = textWords(t.text).slice(0, 60), ss = rawSents(t.text), blank = W.filter(x => !x.uk).length;
  let n = 0, k = 0; const paras = t.text.split(/\n+/).filter(x => x.trim()).map(p => { const h = sentHtml(p, k); k += rawSents(p).length; return `<p>${h}</p>`; }).join('');
  app().innerHTML = `<section>${band(`<h1 lang="en">${esc(t.title)}</h1><p class="lead">${W.length ? `Незнайомих слів: ${W.length}. Познач ті, які хочеш вивчити.` : 'Незнайомих слів тут не знайшлося.'}</p>`)}
    <div class="page">${W.length ? `<h2>Слова з тексту</h2><ul class="pick">${W.map((x, i) => `<li><input type="checkbox" id="p${i}" ${x.uk && n++ < 8 ? 'checked' : ''}><label for="p${i}" lang="en">${esc(x.w)}</label>${x.id ? `<span class="uk">${esc(x.uk)}</span>` : `<input class="field" id="u${i}" value="${esc(x.uk)}" placeholder="впиши переклад" aria-label="Переклад слова ${esc(x.w)}">`}</li>`).join('')}</ul>${blank && AI.on() ? '<p class="row"><button class="btn small" id="tai">Перекласти решту через ШІ</button></p>' : ''}` : ''}
    <p class="row">${W.length ? '<button class="btn main" id="tl">Вчити позначені</button>' : ''}<button class="btn ${W.length ? 'ghost' : 'main'}" id="tx">Вправи з тексту</button></p>
    <h2>Текст</h2><p class="row"><button class="btn small" id="ts">${ICON.sound} Слухати</button></p><article class="read" id="tb">${paras}</article>
    <p class="row"><a class="btn ghost" href="#/mytext">Інший текст</a><button class="btn ghost" id="td">Видалити цей текст</button></p></div></section>`;
  $('#ts').onclick = e => readAloud(ss, e.currentTarget, $('#tb'));
  $('#td').onclick = () => confirmBox('Видалити цей текст? Слова, які ти вже вчиш, залишаться.', 'Видалити', () => { P().texts = T.filter(x => x !== t); Store.save(); location.hash = '#/mytext'; });
  $('#tx').onclick = () => { const x = textTasks(t.text, W); x.length ? runSession({log: ['mytext', t.title], tasks: x, end: s => endScreen(s, 'Вправи з тексту пройдено')}) : toast('Текст закороткий для вправ.'); };
  if ($('#tl')) $('#tl').onclick = () => {
    const ids = []; let miss = 0;
    W.forEach((x, i) => { if (!$('#p' + i).checked) return; if (x.id) { SRS.add(x.id); ids.push(x.id); return; } const u = $('#u' + i).value.trim(); if (!u) { miss++; return; } const r = addOwn(x.w, u, x.s.length < 200 ? x.s.replace(new RegExp('\\b' + x.raw + '\\b'), '[' + x.raw + ']') : '', '', true); if (r) ids.push(r); });
    Store.save(); if (!ids.length) return toast(miss ? 'Впиши переклад біля позначених слів.' : 'Познач хоча б одне слово.');
    const a = ids.slice(0, 10); runSession({log: ['mytext', t.title], tasks: [...a.map(id => ({k: 'intro', id})), ...shuffle(a).map(id => ({k: 'en-uk', id})), ...shuffle(a).map(id => ({k: 'gap', id}))], end: s => endScreen(s, 'Слова з тексту додано')});
  };
  if ($('#tai')) $('#tai').onclick = async e => { const b = e.currentTarget, L = W.map((x, i) => ({x, i})).filter(({i}) => $('#u' + i) && !$('#u' + i).value); b.disabled = true; b.textContent = 'Перекладаю…';
    try { const r = await AI.ask('Translate each English word as used in its sentence into Ukrainian (1-3 words, dictionary form). Reply ONLY with a JSON object {"word":"translation"}.', [{me: 1, t: L.map(({x}) => `${x.w}: ${x.s.slice(0, 160)}`).join('\n')}], true); for (const {x, i} of L) if (r[x.w] && $('#u' + i)) $('#u' + i).value = String(r[x.w]).slice(0, 60); b.remove(); } catch (x) { toast(AI.why(x)); b.disabled = false; b.textContent = 'Перекласти решту через ШІ'; } };
}
function textTasks(text, W) { // пропуски й порядок слів із речень самого тексту
  const S1 = [...new Set(rawSents(text))].filter(s => { const n = s.split(/\s+/).length; return n >= 4 && n <= 18; }), hard = new Map(W.map(x => [x.raw.toLowerCase(), x]));
  const words = [...new Set((text.match(/\b[a-z]{4,}\b/g) || []))], T = [];
  for (const s of shuffle(S1)) { const c = (s.match(/\b[a-z]{4,}\b/g) || []), w = c.find(x => hard.has(x)) || pick(c); if (!w) continue; const o = shuffle(words.filter(x => x !== w && !s.includes(x) && Math.abs(x.length - w.length) <= 4)).slice(0, 3); if (o.length < 3) continue; T.push({k: 'tgap', s, w, o: [w, ...o]}); if (T.length === 7) break; }
  const B = shuffle(S1.filter(s => s.split(/\s+/).length <= 10 && !T.some(t => t.s === s))).slice(0, 3); (B.length ? B : S1.slice(0, 2)).forEach(s => T.push({k: 'build', s, uk: 'Віднови речення з твого тексту'}));
  return T;
}
TASK.tgap = function (box, foot, t) {
  const o = shuffle(t.o); box.innerHTML = askTitle('Яке слово було в тексті?') + `<p class="sent">${gapHtml(t.s.replace(new RegExp('\\b' + t.w + '\\b'), '___'))}</p>` + optList(o, x => en(x));
  const f = lookup(t.w); choose(box, o, t.w, ok => grade(t, {good: ok, right: t.s, why: f ? `<b lang="en">${esc(t.w)}</b> — ${esc(f.id ? WORD[f.id].uk : f.uk)}` : ''}));
};

/* ---------- повторюй уголос ---------- */
let Rec = null;
function recStop() { if (!Rec) return; clearTimeout(Rec.tm); if (Rec.mr?.state === 'recording') Rec.mr.stop(); Rec.st?.getTracks().forEach(x => x.stop()); }
function recDrop() { recStop(); if (Rec?.url) URL.revokeObjectURL(Rec.url); if (Rec?.a) Rec.a.pause(); Rec = null; }
function startRepeat() {
  const li = Math.max(0, LV.indexOf((P().level || 'A2').slice(0, 2))), ok = w => w && w.ex && w.exuk && stripB(w.ex).split(' ').length <= 12;
  const mine = shuffle(Object.keys(P().cards).map(wordOf).filter(ok)), more = shuffle(WORDS.filter(w => ok(w) && LV.indexOf(w.l) <= li && LV.indexOf(w.l) >= li - 1 && !P().cards[w.id]));
  runSession({log: ['repeat'], tasks: [...mine.slice(0, 6), ...more].slice(0, 8).map(w => ({k: 'echo', s: stripB(w.ex), uk: w.exuk})), end: s => { recDrop(); logDay('spoke', 1); endScreen(s, 'Гарно поговорили'); }});
}
TASK.echo = function (box, foot, t) {
  recDrop(); const can = !!(navigator.mediaDevices?.getUserMedia && window.MediaRecorder);
  box.innerHTML = askTitle('Послухай і повтори вголос') + `<p class="sent" id="es">${en(t.s)}</p><p class="uk">${esc(t.uk)}</p>
    <div class="recbox"><button class="btn round" data-say="${esc(t.s)}">${ICON.sound} Послухати</button><button class="btn round" data-say="${esc(t.s)}" data-slow="1">Повільно</button></div>
    <div class="recbox">${can ? `<button class="btn rec round" id="er">${ICON.mic} <span>Записати себе</span></button><button class="btn round" id="em" hidden>Послухати себе</button><button class="btn round" id="ec" hidden>Порівняти</button>` : ''}${SR ? '<button class="btn ghost round" id="ev">Перевірити вимову</button>' : ''}</div><p class="note" id="en" role="status">${can ? '' : SR ? '' : 'У цьому браузері немає доступу до мікрофона. Просто повторюй уголос за диктором.'}</p>`;
  Voice.say(t.s); const note = x => { if ($('#en')) $('#en').innerHTML = x; }, mine = () => new Promise(ok => { const a = Rec.a = Rec.a || new Audio(Rec.url); a.onended = ok; a.currentTime = 0; a.play().catch(ok); });
  if (can) {
    const lab = x => { if ($('#er')) { $('#er span').textContent = x; $('#er').classList.toggle('live', x === 'Зупинити'); } };
    $('#er').onclick = async () => {
      if (Rec?.mr?.state === 'recording') return recStop();
      Voice.stop(); recDrop(); const r = Rec = {};
      try { r.st = await navigator.mediaDevices.getUserMedia({audio: true}); } catch (_) { Rec = null; return note('Браузер не дозволив мікрофон. Увімкни його в налаштуваннях сайту.'); }
      if (Rec !== r || S?.tasks[S.i] !== t) { r.st.getTracks().forEach(x => x.stop()); return; }
      const ch = []; r.mr = new MediaRecorder(r.st); r.mr.ondataavailable = e => ch.push(e.data);
      r.mr.onstop = () => { r.st.getTracks().forEach(x => x.stop()); if (Rec !== r) return; r.url = URL.createObjectURL(new Blob(ch, {type: r.mr.mimeType})); lab('Записати ще раз'); if ($('#em')) { $('#em').hidden = $('#ec').hidden = false; note('Запис лишається тільки тут і зникне після цього речення.'); } };
      r.mr.start(); lab('Зупинити'); note('Говори…'); r.tm = setTimeout(recStop, 15000);
    };
    $('#em').onclick = () => { Voice.stop(); mine(); };
    $('#ec').onclick = () => { Rec.a?.pause(); Voice.say(t.s, {done: () => Rec?.url && mine()}); };
  }
  if (SR) $('#ev').onclick = () => micOnce(() => { Voice.stop(); recStop(); note('Слухаю…'); listen(l => {
    const say = new Set(l.flatMap(x => norm(x).split(' '))), ws = tileParts(t.s), hit = w => norm(w).split(' ').every(x => say.has(x) || [...say].some(y => near(y, x))), ok = ws.filter(hit).length;
    note(`<span class="heard en" lang="en">${ws.map(w => `<span class="${hit(w) ? 'hit' : 'mis'}">${esc(w)}</span>`).join(' ')}</span><br>${ok === ws.length ? 'Усе зрозуміло!' : `Розпізнано ${ok} з ${ws.length}. Підкреслені слова спробуй ще раз, повільніше.`}`);
  }, e => { if (e) note(micErr(e)); }); });
  footBtn(foot, 'Далі', () => { recDrop(); nextTask(); });
};
