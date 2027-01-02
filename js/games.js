/* Міні-ігри. Розклад повторень не змінюють: тут можна помилятися скільки завгодно */
'use strict';
const GAMES = [
  ['pairs', 'Пари', 'З’єднай слова з перекладом'],
  ['truth', 'Правда чи ні', '45 секунд: чи правильний переклад?'],
  ['letters', 'Збери слово', 'Склади слово з літер'],
  ['ear', 'На слух', 'Почуй слово й знайди його'],
  ['words', 'Знайди слова', 'Щодня нові сітки літер']
];
let G = null;
function gamePool(n, f = () => true) { // спершу слова, які вчаться, потім слова свого рівня
  const mine = shuffle(Object.keys(P().cards).map(wordOf).filter(w => w && f(w))), deep = mine.filter(w => P().cards[w.id].deep), rest = mine.filter(w => !P().cards[w.id].deep);
  const li = Math.max(0, LV.indexOf((P().level || 'A2').slice(0, 2)));
  const extra = shuffle(WORDS.filter(w => !P().cards[w.id] && Math.abs(LV.indexOf(w.l) - li) <= (li ? 1 : 0) && LV.indexOf(w.l) <= li && f(w)));
  const out = [], used = new Set();
  for (const w of [...deep, ...rest, ...extra]) { const k = w.uk.split(',')[0]; if (used.has(k)) continue; used.add(k); out.push(w); if (out.length === n) break; }
  return shuffle(out);
}
function startGame(id) {
  if (id === 'words') return wordsMenu(); const full = id; if (/^words-/.test(id)) { if (!wsTheme(id.slice(8))) return location.replace('#/game/words'); id = 'words'; }
  const g = GAMES.find(x => x[0] === id); if (!g) return location.replace('#/train');
  if (G?.tm) clearInterval(G.tm);
  G = {id, full, ok: 0, no: 0, miss: new Set(), t0: Date.now()}; document.body.classList.add('focus');
  app().innerHTML = `<section class="run"><header class="runbar"><a class="icon" href="#/${id === 'words' ? 'game/words' : 'train'}" aria-label="Вийти з гри">${ICON.close}</a><div class="bar"><i id="gb" style="width:0"></i></div><span class="count" id="gs">0</span></header><div class="task" id="task"></div></section>`;
  GAME[id]($('#task'));
}
const gp = x => { if ($('#gb')) $('#gb').style.width = x * 100 + '%'; };
function endGame(text) {
  clearInterval(G.tm); Voice.stop(); document.body.classList.remove('focus'); logDay('games');
  const miss = [...G.miss], best = P().best = P().best || {}, rec = G.score != null && (best[G.id] == null || G.score > best[G.id]);
  if (rec) { best[G.id] = G.score; Store.save(); }
  logGame(G, 0, text + (rec ? '. Це був найкращий результат.' : ''), miss);
  const id = G.id, ph = G.words, next = G.next || id; G = null;
  app().innerHTML = `<section>${band(`<h1>${text}</h1>${rec ? '<p class="lead">Це твій найкращий результат.</p>' : ''}`)}<div class="page">${miss.length ? `<h2>Тут було важче</h2>${wordRows(miss)}` : ''}<p class="row"><button class="btn main" id="ag">${ph ? 'Ще одна на цю тему' : 'Ще раз'}</button><a class="btn ghost" href="#/${ph ? 'game/words' : 'train'}">${ph ? 'Інші теми' : 'До вправ'}</a></p>${ph ? phraseList(ph).replace('Корисні фрази', 'Слова з гри') : ''}</div></section>`;
  if (ph) bindPhrases(ph); $('#ag').onclick = () => startGame(next); window.scrollTo(0, 0);
}
const GAME = {
  pairs(box) {
    const sets = gamePool(12); let round = 0;
    const draw = () => {
      const w = sets.slice(round * 6, round * 6 + 6); let a = null, left = w.length;
      if (!left) { const s = Math.round((Date.now() - G.t0) / 1000); G.score = -s - G.no * 3; return endGame(`Готово за ${s} с, помилок: ${G.no}`); }
      const L = shuffle(w), R = shuffle(w);
      box.innerHTML = `<h2 class="ask">З’єднай пари</h2><div class="pairs"><div>${L.map(x => `<button class="opt" data-l="${esc(x.id)}" lang="en">${en(x.en)}</button>`).join('')}</div><div>${R.map(x => `<button class="opt" data-r="${esc(x.id)}">${esc(x.uk.split(',')[0])}</button>`).join('')}</div></div>`;
      box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
        const side = b.dataset.l != null ? 'l' : 'r', id = b.dataset[side];
        if (!a || a.side === side) { box.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); b.classList.add('sel'); a = {side, id, b}; if (side === 'l') Voice.say(wordOf(id).en); return; }
        const first = a; a = null; first.b.classList.remove('sel');
        if (first.id === id) { [b, first.b].forEach(x => { x.classList.add('ok'); x.disabled = true; }); G.ok++; $('#gs').textContent = G.ok; gp(G.ok / sets.length); if (!--left) { round++; setTimeout(() => G && draw(), 500); } }
        else { G.no++; G.miss.add(first.side === 'l' ? first.id : id); [b, first.b].forEach(x => { x.classList.add('no'); setTimeout(() => x.classList.remove('no'), 450); }); }
      });
    };
    draw();
  },
  truth(box) {
    const pool = gamePool(40); let i = 0, end = Date.now() + 45000, lock = 0;
    const show = () => {
      const w = pool[i % pool.length], yes = Math.random() < .5, uk = yes ? w.uk : others(w, 1, 'uk')[0];
      box.innerHTML = `<div class="bigword mid">${en(w.en)}</div><p class="uk big mid">${esc(uk)}</p><div class="yn"><button class="btn big no" id="n">Ні</button><button class="btn big ok" id="y">Так</button></div><p class="note mid" id="fb"></p>`;
      const ans = v => { if (lock || !G) return; const ok = v === yes; if (ok) G.ok++; else { G.no++; G.miss.add(w.id); } $('#gs').textContent = G.ok; i++;
        if (ok) return show(); lock = 1; $('#fb').innerHTML = `<b lang="en">${esc(w.en)}</b> — ${esc(w.uk)}`; setTimeout(() => { lock = 0; if (G) show(); }, 1500); };
      $('#y').onclick = () => ans(true); $('#n').onclick = () => ans(false);
    };
    show();
    G.tm = setInterval(() => { if (!G || !$('#gb')) return clearInterval(G?.tm); const l = end - Date.now(); gp(1 - l / 45000); if (l <= 0) { G.score = G.ok - G.no; endGame(`Правильно: ${G.ok}, помилок: ${G.no}`); } }, 200);
  },
  letters(box) {
    const pool = gamePool(8, w => /^[a-z]{4,10}$/.test(w.en)); let i = 0;
    const show = () => {
      const w = pool[i]; gp(i / pool.length); if (!w) { G.score = G.ok; return endGame(`Зібрано слів: ${G.ok} з ${pool.length}`); }
      let mix; do mix = shuffle([...w.en]); while (mix.join('') === w.en); const sel = []; let tries = 0;
      box.innerHTML = `<h2 class="ask">Збери слово</h2><p class="uk big">${esc(w.uk)}</p><div class="line letters" id="ln"></div><div class="tiles" id="tl"></div><p class="note" id="fb"></p><div class="row"><button class="btn ghost" id="snd">${ICON.sound} Почути</button><button class="btn ghost" id="sk">Показати</button></div>`;
      const draw = () => {
        $('#ln').innerHTML = [...w.en].map((_, k) => `<button class="tile ${sel[k] == null ? 'hole' : ''}" data-k="${k}">${sel[k] == null ? '' : mix[sel[k]]}</button>`).join('');
        $('#tl').innerHTML = mix.map((c, k) => `<button class="tile" data-k="${k}" ${sel.includes(k) ? 'disabled' : ''}>${c}</button>`).join('');
        $('#ln').querySelectorAll('.tile').forEach(b => b.onclick = () => { if (+b.dataset.k < sel.length) { sel.splice(+b.dataset.k, 1); draw(); } });
        $('#tl').querySelectorAll('.tile').forEach(b => b.onclick = () => { sel.push(+b.dataset.k); draw(); if (sel.length === mix.length) chk(); });
      };
      const fin = (ok, d) => { if (ok && !tries) { G.ok++; $('#gs').textContent = G.ok; } else G.miss.add(w.id); Voice.say(w.en); setTimeout(() => { if (G) { i++; show(); } }, d); };
      const chk = () => { if (sel.map(k => mix[k]).join('') === w.en) { $('#ln').classList.add('ok'); $('#tl').innerHTML = ''; fin(true, 900); } else { tries++; $('#fb').textContent = 'Ще не так. Торкнись літери вгорі, щоб її забрати.'; } };
      $('#snd').onclick = () => Voice.say(w.en); $('#sk').onclick = e => { e.target.disabled = true; tries++; $('#ln').innerHTML = [...w.en].map(c => `<span class="tile">${c}</span>`).join(''); $('#tl').innerHTML = ''; fin(false, 1600); };
      draw();
    };
    show();
  },
  ear(box) {
    if (!Voice.on) { box.innerHTML = '<p class="lead">У цьому браузері немає голосу, тож гра не запуститься.</p>'; return; }
    const pool = gamePool(10); let i = 0;
    const show = () => {
      const w = pool[i]; gp(i / pool.length); if (!w) { G.score = G.ok; return endGame(`Упізнано на слух: ${G.ok} з ${pool.length}`); }
      delete box.dataset.done;
      const like = WORDS.filter(x => x.id !== w.id).map(x => [dist(x.en, w.en) - (x.en[0] === w.en[0] ? 2 : 0), x]).sort((a, b) => a[0] - b[0]).slice(0, 8).map(x => x[1].en), o = shuffle([w.en, ...shuffle(like).slice(0, 3)]);
      box.innerHTML = `<h2 class="ask">Яке слово звучить?</h2><div class="row mid"><button class="btn round" data-say="${esc(w.en)}">${ICON.sound} Ще раз</button><button class="btn round" data-say="${esc(w.en)}" data-slow="1">Повільно</button></div>` + optList(o, x => en(x)) + '<p class="note mid" id="fb"></p>';
      Voice.say(w.en);
      choose(box, o, w.en, ok => { if (ok) G.ok++; else { G.no++; G.miss.add(w.id); } $('#gs').textContent = G.ok; $('#fb').innerHTML = `<b lang="en">${esc(w.en)}</b> — ${esc(w.uk)}`; setTimeout(() => { if (G) { i++; show(); } }, ok ? 1000 : 2000); });
    };
    show();
  },
  words(box) { // G.full: words-d-<тема> сьогоднішня добірка, words-r-<тема> випадкова
    const th = wsTheme(G.full.slice(8)), day = G.full[6] === 'd', [N, cnt] = WSET[th.l], rnd = day ? wsRnd(dayKey() + th.id) : Math.random, {grid, words: W} = wsBuild(th, rnd);
    const ids = W.map(w => w[0]), found = new Set(), hinted = new Set(), C6 = ['--g', '--l', '--b', '--r1', '--gold', '--w']; let uk = P().set.wsuk == null ? LV.indexOf(th.l) > 2 : !!P().set.wsuk, a = null, drag = null, lock = 0;
    G.next = 'words-r-' + th.id; G.words = W.map(w => ({en: w[0], uk: w[1]}));
    box.innerHTML = `<div class="ws"><div><h2 class="ask">${th.name}</h2><div class="wsg" id="wg" style="--n:${N}" aria-label="Сітка літер"><svg viewBox="0 0 ${N} ${N}" aria-hidden="true"><g id="wl"></g><line id="wc"/></svg>${grid.map(c => `<span>${c.toUpperCase()}</span>`).join('')}</div></div>
      <div><div class="tabs how" role="group" aria-label="Що показувати в списку"><button id="wse">Англійські слова</button><button id="wsu">Лише переклад</button></div><ul class="wsl" id="wsl"></ul><p class="row"><button class="btn ghost" id="wsh">Підказка</button><button class="btn ghost" id="wsx">Показати решту</button></p></div></div>`;
    const el = $('#wg'), cells = [...el.querySelectorAll('span')];
    const list = () => { $('#wse').setAttribute('aria-pressed', !uk); $('#wsu').setAttribute('aria-pressed', uk);
      $('#wsl').innerHTML = W.map(([w, t]) => { const f = found.has(w); return `<li class="${f ? 'f' : ''}">${uk && !f ? `<b>${esc(t)}</b><small>${plural(w.length, 'літера', 'літери', 'літер')}</small>` : `<b lang="en">${w}</b><small>${esc(t)}</small>`}</li>`; }).join(''); };
    const at = e => { const r = el.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / r.width * N), y = Math.floor((e.clientY - r.top) / r.height * N); return {x: Math.max(0, Math.min(N - 1, x)), y: Math.max(0, Math.min(N - 1, y))}; };
    const snap = (p, q) => { // найближчий із восьми напрямків
      const dx = q.x - p.x, dy = q.y - p.y; if (!dx && !dy) return [p]; const k = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)), sx = [1, 1, 0, -1, -1, -1, 0, 1][(k + 8) % 8], sy = [0, 1, 1, 1, 0, -1, -1, -1][(k + 8) % 8], out = [];
      for (let i = 0; i <= Math.max(Math.abs(dx), Math.abs(dy)); i++) { const c = {x: p.x + sx * i, y: p.y + sy * i}; if (c.x < 0 || c.y < 0 || c.x >= N || c.y >= N) break; out.push(c); } return out; };
    const ln = (L, p) => { const q = p[p.length - 1]; L.setAttribute('x1', p[0].x + .5); L.setAttribute('y1', p[0].y + .5); L.setAttribute('x2', q.x + .5 + (q === p[0] ? .001 : 0)); L.setAttribute('y2', q.y + .5); };
    const show = p => { const L = $('#wc'); L.style.display = p ? '' : 'none'; if (p) ln(L, p); };
    const mark = (w, p, lost) => { found.add(w); const L = document.createElementNS('http://www.w3.org/2000/svg', 'line'); ln(L, p); L.style.stroke = `var(${lost ? '--line' : C6[(found.size - 1) % 6]})`; $('#wl').appendChild(L); cells.forEach(c => c.classList.remove('wst')); };
    const finish = () => { const s = Math.round((Date.now() - G.t0) / 1000), t = s < 60 ? s + ' с' : Math.floor(s / 60) + ' хв ' + s % 60 + ' с'; if (!G.no) P().done[(day ? 'ws-' : 'wr-') + th.id] = dayKey(); lock = 1; setTimeout(() => G && G.full && endGame(G.no ? `Знайдено: ${G.ok} з ${W.length}` : `Усі ${plural(W.length, 'слово', 'слова', 'слів')} за ${t}`), G.no ? 2600 : 1300); };
    const check = p => { const s = p.map(c => grid[c.y * N + c.x]).join(''), r = [...s].reverse().join(''), w = ids.find(x => !found.has(x) && (x === s || x === r)); if (!w) return false;
      mark(w, p); G.ok++; $('#gs').textContent = G.ok + '/' + W.length; gp(G.ok / W.length); list(); Voice.say(w); if (found.size === W.length) finish(); return true; };
    el.addEventListener('pointerdown', e => { if (lock) return; const c = at(e); drag = {c, moved: 0}; try { el.setPointerCapture(e.pointerId); } catch (_) {} show(a ? snap(a, c) : [c]); });
    el.addEventListener('pointermove', e => { if (!drag) return; const c = at(e); if (c.x !== drag.c.x || c.y !== drag.c.y) drag.moved = 1; if (drag.moved) show(snap(drag.c, c)); });
    el.addEventListener('pointerup', e => { if (!drag) return; const d = drag, c = at(e); drag = null; if (d.moved) { a = null; check(snap(d.c, c)); return show(); } // провели пальцем
      if (!a) { a = c; return show([c]); } const p = snap(a, c); if (p.length < 2 || !check(p)) { a = p.length < 2 ? null : c; return show(a && [c]); } a = null; show(); }); // або торкнулися першої й останньої літери
    el.addEventListener('pointercancel', () => { drag = a = null; show(); });
    el.addEventListener('touchmove', e => e.preventDefault(), {passive: false}); // щоб сторінка не їхала під пальцем
    const setUk = v => { uk = v; P().set.wsuk = v ? 1 : 0; Store.save(); list(); }; $('#wse').onclick = () => setUk(false); $('#wsu').onclick = () => setUk(true);
    $('#wsh').onclick = () => { const w = W.find(x => !found.has(x[0]) && !hinted.has(x[0])) || W.find(x => !found.has(x[0])); if (!w || lock) return; hinted.add(w[0]); cells.forEach(c => c.classList.remove('wst')); cells[w[2][0].y * N + w[2][0].x].classList.add('wst'); toast(`«${w[1]}» починається тут`); };
    $('#wsx').onclick = () => { if (lock) return; for (const w of W) if (!found.has(w[0])) { G.no++; mark(w[0], w[2], 1); } list(); finish(); };
    show(); $('#gs').textContent = '0/' + W.length; list();
  }
};

/* ---------- «Знайди слова»: теми, добірка дня, сітка ---------- */
const WSET = {A1: [9, 7, 2], A2: [10, 8, 3], B1: [11, 9, 4], B2: [12, 10, 4], C1: [12, 10, 8]}; // розмір сітки, скільки слів, скільки напрямків
const WDIR = [[1, 0], [0, 1], [1, 1], [1, -1], [-1, 0], [0, -1], [-1, -1], [-1, 1]];
const WTH = []; { let l = ''; for (const r of (DATA.puzzles || '').split('\n')) { if (r[0] === '#') l = r.slice(1); else if (r) { const [k, name, w] = r.split('|'); WTH.push({id: l + '_' + k, l, name, w: w.split(';').map(x => x.split('='))}); } } }
for (const t of WTH) for (const [w, uk] of t.w) if (!GLOSS[w]) GLOSS[w] = uk;
const wsRnd = s => { let h = 1779033703; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 3432918353), h = h << 13 | h >>> 19; return () => { h = h + 0x6D2B79F5 | 0; let t = Math.imul(h ^ h >>> 15, 1 | h); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
const mixBy = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const wsFit = (w, l) => /^[a-z]{3,12}$/.test(w) && w.length <= WSET[l][0];
function wsTheme(id) { // готова тема, мікс слів рівня або слова, які людина вчить
  const [l, k] = String(id).split('_'); if (!WSET[l]) return null;
  if (k === 'mix') return {id, l, name: 'Мікс слів ' + l, w: WORDS.filter(w => w.l === l).map(w => [w.en, w.uk.split(',')[0]])};
  if (k === 'my') { const w = Object.keys(P().cards).map(wordOf).filter(w => w && wsFit(w.en.toLowerCase(), l)).map(w => [w.en.toLowerCase(), w.uk.split(',')[0]]); return w.length < WSET[l][1] + 2 ? null : {id, l, name: 'Слова, які я вчу', w}; }
  return WTH.find(t => t.id === id) || null;
}
function wsDaily(l, day = dayKey()) { // чотири теми на день по колу: поки всі не пройдуть, не повторюються
  const T = WTH.filter(t => t.l === l), n = Math.round(Date.parse(day + 'T00:00:00Z') / 864e5), out = [];
  for (let i = n * 4; out.length < Math.min(4, T.length); i++) { const t = mixBy(T, wsRnd(l + Math.floor(i / T.length)))[i % T.length]; if (!out.includes(t)) out.push(t); if (i > n * 4 + 40) break; }
  return [...out, wsTheme(l + '_mix'), wsTheme(l + '_my')].filter(Boolean);
}
function wsBuild(th, rnd) {
  const [N, cnt, dirs] = WSET[th.l], BAD = /fuck|shit|cunt|dick|cock|piss|tits|slut|nigg|fag|rape|porn|whore/;
  for (let round = 0; ; round++) {
    const W = []; for (const w of mixBy(th.w.filter(w => wsFit(w[0], th.l)), rnd)) { if (W.length === cnt) break; if (!W.some(x => x[0].includes(w[0]) || w[0].includes(x[0]) || x[1] === w[1])) W.push([w[0], w[1]]); }
    const g = Array(N * N).fill(''); let ok = true, di = rnd() * dirs | 0;
    for (const w of W.slice().sort((a, b) => b[0].length - a[0].length)) { let put = null;
      for (let t = 0; t < 300 && !put; t++) { const [dx, dy] = WDIR[(di + (t / 40 | 0)) % dirs], L = w[0].length, x = rnd() * N | 0, y = rnd() * N | 0, ex = x + dx * (L - 1), ey = y + dy * (L - 1); if (ex < 0 || ey < 0 || ex >= N || ey >= N) continue;
        const p = [...w[0]].map((c, i) => ({x: x + dx * i, y: y + dy * i, c})); if (p.every(q => !g[q.y * N + q.x] || g[q.y * N + q.x] === q.c)) put = p; }
      if (!put) { ok = false; break; } di++; put.forEach(q => { g[q.y * N + q.x] = q.c; }); w[2] = put; }
    if (!ok && round < 200) continue; const words = W.filter(w => w[2]);
    for (let t = 0; t < 30; t++) { const f = g.map(c => c || 'aaabcdeeeefghiiijklmnooopqrrssttuvwxyz'[rnd() * 38 | 0]), rows = [];
      for (const [dx, dy] of WDIR.slice(0, 4)) for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (x - dx < 0 || y - dy < 0 || y - dy >= N) { let s = ''; for (let i = x, j = y; i < N && j < N && j >= 0; i += dx, j += dy) s += f[j * N + i]; rows.push(s, [...s].reverse().join('')); }
      if (!rows.some(s => BAD.test(s)) || t === 29) return {grid: f, words}; }
  }
}
let wsl = '';
function wordsMenu() {
  G = null; const p = P(), my = (p.level || 'A2').slice(0, 2); wsl = wsl || my; const day = wsDaily(wsl), did = t => p.done['ws-' + t.id] === dayKey(), n = day.filter(did).length;
  app().innerHTML = `<section>${band(`<h1>Знайди слова</h1><p class="lead">Слова сховані в сітці літер. Проведи по слову пальцем або торкнися першої й останньої літери.</p>`)}<div class="page">
    <div class="tabs" role="tablist">${LV.map(l => `<button role="tab" aria-selected="${l === wsl}" data-wl="${l}">${l}${l === my ? ' <i>твій</i>' : ''}</button>`).join('')}</div>
    <h2>На сьогодні</h2><p class="hint">${n === day.length ? 'Усе пройдено. Завтра буде нова добірка.' : `Пройдено ${n} з ${day.length}. Завтра буде нова добірка.`}</p>${chg(day.map(t => ['#/game/words-d-' + t.id, t.name, did(t) ? '<b class="good">пройдено</b>' : plural(WSET[wsl][1], 'слово', 'слова', 'слів')]))}
    <h2>Усі теми ${wsl}</h2><p class="hint">Щоразу інші слова й інша сітка.</p>${chg(WTH.filter(t => t.l === wsl).map(t => ['#/game/words-r-' + t.id, t.name, p.done['wr-' + t.id] ? '<b class="good">✓</b>' : '']))}</div></section>`;
  app().querySelectorAll('[data-wl]').forEach(b => b.onclick = () => { wsl = b.dataset.wl; wordsMenu(); });
}
