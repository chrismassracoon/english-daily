/* Міні-ігри. Розклад повторень не змінюють: тут можна помилятися скільки завгодно */
'use strict';
const GAMES = [
  ['pairs', 'Пари', 'З’єднай слова з перекладом'],
  ['truth', 'Правда чи ні', '45 секунд: чи правильний переклад?'],
  ['letters', 'Збери слово', 'Склади слово з літер'],
  ['ear', 'На слух', 'Почуй слово й знайди його']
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
  const g = GAMES.find(x => x[0] === id); if (!g) return location.replace('#/train');
  if (G?.tm) clearInterval(G.tm);
  G = {id, ok: 0, no: 0, miss: new Set(), t0: Date.now()}; document.body.classList.add('focus');
  app().innerHTML = `<section class="run"><header class="runbar"><a class="icon" href="#/train" aria-label="Вийти з гри">${ICON.close}</a><div class="bar"><i id="gb" style="width:0"></i></div><span class="count" id="gs">0</span></header><div class="task" id="task"></div></section>`;
  GAME[id]($('#task'));
}
const gp = x => { if ($('#gb')) $('#gb').style.width = x * 100 + '%'; };
function endGame(text) {
  clearInterval(G.tm); Voice.stop(); document.body.classList.remove('focus'); logDay('games');
  const miss = [...G.miss], best = P().best = P().best || {}, rec = G.score != null && (best[G.id] == null || G.score > best[G.id]);
  if (rec) { best[G.id] = G.score; Store.save(); }
  logGame(G, 0, text + (rec ? '. Це був найкращий результат.' : ''), miss);
  const id = G.id; G = null;
  app().innerHTML = `<section>${band(`<h1>${text}</h1>${rec ? '<p class="lead">Це твій найкращий результат.</p>' : ''}`)}<div class="page">${miss.length ? `<h2>Тут було важче</h2>${wordRows(miss)}` : ''}<p class="row"><button class="btn main" id="ag">Ще раз</button><a class="btn ghost" href="#/train">До вправ</a></p></div></section>`;
  $('#ag').onclick = () => startGame(id); window.scrollTo(0, 0);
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
  }
};
