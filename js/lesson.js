/* Вправи й щоденне заняття */
'use strict';
const app = () => $('#app');
const spk = (t, label = 'Послухати', slow) => `<button class="spk" data-say="${esc(t)}" ${slow ? 'data-slow="1"' : ''} aria-label="${label}" title="${label}">${ICON.sound}</button>`;
const blanks = ex => ex.replace(/\[[^\]]+\]/g, '___');
const target = ex => (ex.match(/\[([^\]]+)\]/g) || []).map(x => x.slice(1, -1)).join(' ');
const marked = ex => en(ex).replace(/\[/g, '<mark>').replace(/\]/g, '</mark>');
const gapHtml = (s, fill) => en(s).replace(/___/g, fill ? `<span class="gap full">${esc(fill)}</span>` : '<span class="gap"></span>');

/* хибні варіанти: та сама частина мови, близький рівень, інше значення */
function others(w, n, field) {
  const toks = s => s.toLowerCase().replace(/\(.*?\)/g, '').split(/[,;]\s*/).map(x => x.trim());
  const mine = new Set(toks(w.uk)), grp = p => p === 'pv' ? 'v' : p;
  let pool = WORDS.filter(x => x.id !== w.id && !toks(x.uk).some(t => mine.has(t)));
  const near = pool.filter(x => grp(x.p) === grp(w.p) && Math.abs(LV.indexOf(x.l) - LV.indexOf(w.l in {A1:1,A2:1,B1:1,B2:1,C1:1} ? w.l : 'A2')) <= 1);
  if (near.length >= n) pool = near;
  return shuffle(pool).slice(0, n).map(x => x[field]);
}

/* ---------- рушій вправ ---------- */
let S = null;
function runSession(o) { // o: title, tasks, end(S), back
  S = {good: 0, bad: 0, i: 0, rated: {}, missed: [], seen: [], wrong: [], sents: [], said: '', t0: Date.now(), ...o};
  Voice.stop(); showTask();
  setTimeout(() => Voice.preload(o.tasks.flatMap(t => { const w = t.id && wordOf(t.id); return w ? [w.en, w.ex ? stripB(w.ex) : w.en] : t.r?.say ? [t.r.say] : t.k === 'text' ? [rawSents(t.r.text)] : t.k === 'echo' ? [t.s] : []; })), 300); // щоб звук починався без затримки
}
function showTask() {
  const t = S.tasks[S.i];
  if (!t) { const s = S; S = null; Voice.stop(); logSession(s); s.end(s); return; }
  S.said = '';
  document.body.classList.add('focus');
  const N = S.tasks.length, st = S.tasks.map((x, i) => x.again ? 'Ще раз' : x.st || '').map((x, i, a) => x && x !== a[i - 1] ? i : -1).filter(i => i > 0), sn = t.again ? 'Ще раз' : t.st;
  app().innerHTML = `<section class="run"><header class="runbar"><button class="icon" data-act="quit" aria-label="Вийти">${ICON.close}</button>
    <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${S.tasks.length}" aria-valuenow="${S.i}">${st.map(i => `<u class="${i <= S.i ? 'past' : ''}" style="left:${i * 100 / N}%"></u>`).join('')}<i style="width:${S.i * 100 / S.tasks.length}%"></i></div><span class="count">${S.i + 1}/${S.tasks.length}</span></header>
    ${sn ? `<p class="stopname">${sn}</p>` : ''}<div class="task" id="task"></div><footer class="foot" id="foot"></footer></section>`;
  window.scrollTo(0, 0);
  TASK[t.k]($('#task'), $('#foot'), t);
}
function nextTask() { Voice.stop(); S.i++; showTask(); }
function footBtn(foot, label, fn, off) {
  foot.className = 'foot'; foot.innerHTML = `<button class="btn main" id="go" ${off ? 'disabled' : ''}>${label}</button>`;
  $('#go').onclick = fn; return $('#go');
}
/* res: good true/false/'soft'; msg; right; why */
function grade(t, res) {
  const foot = $('#foot'), good = !!res.good;
  if (S.locked === S.i) return; S.locked = S.i;
  good ? S.good++ : S.bad++;
  if (t.id && t.rate && !S.rated[t.id]) { S.rated[t.id] = 1; SRS.answer(t.id, good, res.good === 'soft'); }
  if (!good) {
    if (!t.again && res.right) S.wrong.push({q: t.id && wordOf(t.id) ? wordOf(t.id).uk : '', v: S.said, a: res.right});
    if (t.id && !S.missed.includes(t.id)) S.missed.push(t.id);
    if (!t.again && t.k !== 'compose') S.tasks.push({...t, again: 1, rate: 0});
  }
  t.onGrade?.(good);
  const c = t.id && P().cards[t.id];
  foot.className = 'foot ' + (good ? 'ok' : 'no');
  foot.innerHTML = `<div class="verdict" role="status"><b>${res.msg || (good ? pick(['Так!', 'Правильно', 'Саме так', 'Добре']) : 'Не зовсім')}</b>
    ${res.right ? `<p>${good ? '' : 'Правильно: '}${en(res.right)} ${spk(res.right)}</p>` : ''}${res.why ? `<p class="why">${res.why}</p>` : ''}
    ${!good && c && c.bad >= 3 && !c.deep ? `<button class="link" data-deep="${esc(t.id)}">Слово не дається? Додати в поглиблене вивчення</button>` : ''}
    ${res.extra || ''}</div><button class="btn main" id="go">Далі</button>`;
  $('#go').onclick = nextTask; $('#go').focus({preventScroll: true});
  if (res.say !== 0 && res.right) Voice.say(res.right);
}
const optList = (o, html) => `<div class="opts">${o.map((x, i) => `<button class="opt" data-i="${i}"><kbd>${i + 1}</kbd><span>${html ? html(x) : esc(x)}</span></button>`).join('')}</div>`;
function choose(box, o, right, done) {
  box.querySelectorAll('.opt').forEach(b => b.onclick = () => {
    if (box.dataset.done) return; box.dataset.done = 1;
    const v = o[+b.dataset.i], ok = v === right; if (S) S.said = v;
    b.classList.add(ok ? 'ok' : 'no');
    box.querySelectorAll('.opt').forEach(x => { x.disabled = true; if (o[+x.dataset.i] === right) x.classList.add('ok'); });
    done(ok, v);
  });
}
const askTitle = (t, kind) => `<h2 class="ask">${t}</h2>`;

const sayFull = (q, a) => q.replace(/\s*\([^)]*\)/g, '').replace('___', a === '—' ? '' : a).replace(/ +/g, ' ').replace(/ '/g, "'").trim();
const TASK = {
  /* нове слово */
  intro(box, foot, t) {
    const w = wordOf(t.id); SRS.add(t.id); if (!S.seen.includes(t.id)) { S.seen.push(t.id); logDay('news'); }
    box.innerHTML = `<p class="tag">Нове · ${POS[w.p] || ''}${LV.includes(w.l) ? ' · ' + w.l : ''}</p><div class="bigword">${en(w.en)} ${spk(w.en)}</div><p class="uk big">${esc(w.uk)}</p>
      ${w.ex ? `<div class="exbox"><p>${marked(w.ex)} ${spk(stripB(w.ex))}</p><p class="uk">${esc(w.exuk || '')}</p></div>` : ''}
      <div class="row"><button class="btn ghost" id="know">Уже знаю</button>${SR ? '<button class="btn ghost" id="rep">Повторити вголос</button>' : ''}</div><p class="note" id="heard"></p>`;
    Voice.say(w.ex ? [w.en, stripB(w.ex)] : w.en);
    $('#know').onclick = () => { SRS.know(t.id); S.tasks = S.tasks.filter((x, i) => i <= S.i || x.id !== t.id); nextTask(); };
    if (SR) $('#rep').onclick = () => micOnce(() => { const h = $('#heard'); h.textContent = 'Слухаю…'; Voice.stop();
      listen(l => { const hit = l.some(x => norm(x).includes(norm(w.en)) || near(x, w.en)); h.textContent = hit ? 'Чути добре: «' + w.en + '».' : 'Почулося: «' + l[0] + '». Спробуй ще раз, повільніше.'; }, e => { if (e) h.textContent = micErr(e); }); });
    footBtn(foot, 'Далі', nextTask).focus({preventScroll: true});
  },
  'en-uk'(box, foot, t) {
    const w = wordOf(t.id), o = shuffle([w.uk, ...others(w, 3, 'uk')]);
    box.innerHTML = askTitle('Що це означає?') + `<div class="bigword">${esc(w.en)} ${spk(w.en)}</div>` + optList(o);
    Voice.say(w.en);
    choose(box, o, w.uk, ok => grade(t, {good: ok, right: w.ex ? stripB(w.ex) : w.en, why: `<b>${esc(w.en)}</b> — ${esc(w.uk)}${w.exuk ? '<br>' + esc(w.exuk) : ''}`}));
  },
  'uk-en'(box, foot, t) {
    const w = wordOf(t.id), o = shuffle([w.en, ...others(w, 3, 'en')]);
    box.innerHTML = askTitle('Як це англійською?') + `<p class="uk big">${esc(w.uk)}</p>` + optList(o, x => en(x));
    choose(box, o, w.en, ok => grade(t, {good: ok, right: w.ex ? stripB(w.ex) : w.en, why: w.exuk ? esc(w.exuk) : ''}));
  },
  gap(box, foot, t) {
    const w = wordOf(t.id); if (!w.ex) return TASK['uk-en'](box, foot, t);
    const o = shuffle([w.en, ...others(w, 3, 'en')]);
    box.innerHTML = askTitle('Яке слово пропущено?') + `<p class="sent">${gapHtml(blanks(w.ex))}</p><p class="uk">${esc(w.exuk || w.uk)}</p>` + optList(o, x => en(x));
    choose(box, o, w.en, ok => grade(t, {good: ok, right: stripB(w.ex), why: `<b>${esc(w.en)}</b> — ${esc(w.uk)}`}));
  },
  gaptype(box, foot, t) {
    const w = wordOf(t.id), tg = w.ex ? target(w.ex) : w.en;
    box.innerHTML = askTitle(w.ex ? 'Впиши пропущене' : 'Напиши англійською') + (w.ex ? `<p class="sent">${gapHtml(blanks(w.ex))}</p><p class="uk">${esc(w.exuk || '')}</p>` : '') + `<p class="cue">${esc(w.uk)} · перша літера <b lang="en">${esc(tg[0])}</b></p>
      <input class="field" id="in" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Відповідь англійською">`;
    typed(box, foot, v => {
      if (same(v, tg)) return {good: true, right: w.ex ? stripB(w.ex) : w.en};
      if (same(v, w.en) || same(v, w.en.replace(/^be /, ''))) return {good: 'soft', msg: 'Слово правильне, форма інша', right: w.ex ? stripB(w.ex) : w.en, why: `Тут потрібно <b lang="en">${esc(tg)}</b>.`};
      if (near(v, tg) || near(v, w.en)) return {good: 'soft', msg: 'Майже: глянь на літери', right: w.ex ? stripB(w.ex) : w.en, why: `Пишеться <b lang="en">${esc(tg)}</b>.`};
      return {good: false, right: w.ex ? stripB(w.ex) : w.en, why: `<b lang="en">${esc(w.en)}</b> — ${esc(w.uk)}`};
    }, t);
  },
  /* почути й написати */
  dictate(box, foot, t) {
    const w = wordOf(t.id), s = w.ex ? stripB(w.ex) : w.en, long = s.split(' ').length > 7 && w.ex;
    if (!Voice.on) return TASK.gaptype(box, foot, t);
    box.innerHTML = askTitle(long ? 'Послухай і впиши пропущене' : 'Послухай і напиши') + `<div class="row mid"><button class="btn round" data-say="${esc(s)}">${ICON.sound} Ще раз</button><button class="btn round" data-say="${esc(s)}" data-slow="1">Повільно</button></div>
      ${long ? `<p class="sent">${gapHtml(blanks(w.ex))}</p>` : ''}<input class="field" id="in" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Що чуєш"><button class="link" id="nosound">Не можу слухати зараз</button>`;
    Voice.say(s);
    $('#nosound').onclick = () => { S.tasks.splice(S.i, 1, {...t, k: 'gap'}); showTask(); };
    const goal = long ? target(w.ex) : s;
    typed(box, foot, v => {
      if (same(v, goal)) return {good: true, right: s, why: esc(w.exuk || w.uk)};
      const a = norm(v).split(' '), b = norm(goal).split(' '), hit = b.filter(x => a.some(y => y === x || near(y, x))).length / b.length;
      if (near(v, goal) || (!long && hit >= 0.8)) return {good: 'soft', msg: 'Майже все почуто', right: s, why: esc(w.exuk || w.uk)};
      return {good: false, right: s, why: esc(w.exuk || w.uk)};
    }, t);
  },
  /* скласти речення зі слів */
  build(box, foot, t) {
    const w = t.id ? wordOf(t.id) : null, s = t.s || (w && w.ex && stripB(w.ex)), uk = t.uk || (w && w.exuk);
    if (!s || !uk || s.split(' ').length < 3) return TASK['uk-en'](box, foot, t);
    let parts = tileParts(s);
    while (parts.length > 9) { const i = Math.random() * (parts.length - 1) | 0; parts.splice(i, 2, parts[i] + ' ' + parts[i + 1]); }
    const mix = shuffle(parts.map((x, i) => ({x, i}))), sel = [];
    box.innerHTML = askTitle('Склади речення') + `<p class="uk big">${esc(uk)}</p><div class="line" id="line" aria-label="Твоє речення"></div><div class="tiles" id="tiles"></div>`;
    const draw = () => {
      $('#line').innerHTML = sel.map((p, i) => `<button class="tile" data-i="${i}" lang="en">${esc(p.x)}</button>`).join('') || '<span class="ph">Натискай слова по черзі</span>';
      $('#tiles').innerHTML = mix.map((p, i) => `<button class="tile" data-i="${i}" lang="en" ${sel.includes(p) ? 'disabled' : ''}>${esc(p.x)}</button>`).join('');
      $('#line').querySelectorAll('.tile').forEach(b => b.onclick = () => { if (!box.dataset.done) { sel.splice(+b.dataset.i, 1); draw(); } });
      $('#tiles').querySelectorAll('.tile').forEach(b => b.onclick = () => { if (!box.dataset.done) { sel.push(mix[+b.dataset.i]); draw(); } });
      if ($('#go')) $('#go').disabled = sel.length < parts.length;
    };
    footBtn(foot, 'Перевірити', () => {
      box.dataset.done = 1; const v = sel.map(p => p.x).join(' ');
      if (same(v, s)) return grade(t, {good: true, right: s, why: t.why});
      grade(t, {good: false, msg: 'У зразку інакше', right: s, why: t.why, extra: '<button class="link" id="mine">Мій варіант теж правильний</button>'});
      $('#mine').onclick = e => { S.good++; S.bad--; S.tasks = S.tasks.filter((x, i) => !(i > S.i && x.again && x.id === t.id && x.s === t.s)); if (t.id) { S.missed = S.missed.filter(x => x !== t.id); if (t.rate) SRS.answer(t.id, true, true); } e.target.replaceWith('Зараховано.'); };
    }, true);
    draw();
  },
  /* вправи з граматики */
  gram(box, foot, t) {
    const q = t.q, name = GRID[t.g].name;
    if (q.k === 'o') { t.s = q.s; t.uk = q.uk; t.why = q.why; return TASK.build(box, foot, t); }
    const full = a => sayFull(q.s, a);
    const show = q.s.replace(/\(([^)]*)\)/g, '');
    const cue = (q.s.match(/\(([^)]*)\)/) || [])[1];
    box.innerHTML = `<p class="tag">${name}</p>` + askTitle(q.k === 'c' ? 'Вибери правильний варіант' : 'Впиши пропущене') + `<p class="sent">${gapHtml(show)}</p>` + (cue ? `<p class="cue">підказка: <b>${esc(cue)}</b></p>` : '');
    if (q.k === 'c') {
      const o = shuffle(q.o); box.insertAdjacentHTML('beforeend', optList(o, x => x === '—' ? 'без артикля' : en(x)));
      choose(box, o, q.a, (ok, v) => { t.said = v; grade(t, {good: ok, right: full(q.a), why: q.why}); });
    } else {
      box.insertAdjacentHTML('beforeend', '<input class="field" id="in" lang="en" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Відповідь англійською">');
      typed(box, foot, v => (t.said = v === '~' ? '' : v, q.a.some(a => same(v, a) || norm(full(v)) === norm(full(a))) ? {good: true, right: full(v.trim()[0] === "'" ? v.trim() : q.a.find(a => same(v, a)) || q.a[0]), why: q.why} : {good: false, right: full(q.a[0]), why: q.why}), t);
    }
  },
  rule(box, foot, t) {
    const g = GRID[t.g];
    box.innerHTML = `<p class="tag">Граматика · ${g.l}</p><h2 class="rulename">${g.name}</h2><p class="en sub" lang="en">${g.en}</p><ul class="rule">${g.rule.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="exbox">${g.ex.map(e => { const [a, b] = e.split('|'); return `<p>${en(a)} ${spk(a)}</p><p class="uk">${esc(b)}</p>`; }).join('')}</div>`;
    footBtn(foot, t.last ? 'Зрозуміло' : 'До вправ', nextTask);
  },
  /* своє речення */
  compose(box, foot, t) {
    const w = wordOf(t.id);
    box.innerHTML = askTitle('Склади своє речення') + `<div class="bigword">${esc(w.en)} ${spk(w.en)}</div><p class="uk">${esc(w.uk)}</p><textarea class="field" id="in" rows="3" lang="en" spellcheck="true" aria-label="Твоє речення" placeholder="Про себе, друзів, роботу…"></textarea><p class="note" id="msg"></p><button class="link" id="skip">Пропустити</button>`;
    $('#skip').onclick = nextTask;
    const btn = footBtn(foot, 'Перевірити', async () => {
      const v = $('#in').value.trim(), m = $('#msg');
      if (v.split(/\s+/).length < 4) { m.textContent = 'Додай ще кілька слів, щоб вийшло повне речення.'; return; }
      if (!usesWord(v, w)) { m.innerHTML = `Не бачу тут слова <b lang="en">${esc(w.en)}</b>. Воно може стояти в іншій формі.`; return; }
      btn.disabled = true; $('#in').readOnly = true;
      let html = '', ai = null, bad = lint(v), good = !bad.length;
      if (AI.on()) {
        btn.textContent = 'Перевіряю…';
        try {
          const r = await AI.ask('You check one English sentence written by a Ukrainian learner. Reply ONLY with JSON {"ok":boolean,"better":string,"why":string}. "better" is the minimally corrected natural sentence, "why" is one short explanation in Ukrainian. If the sentence is correct, ok=true, better = same sentence, why = short praise or a small nuance in Ukrainian.', [{me: 1, t: `Word to use: ${w.en}\nSentence: ${v}`}], true);
          if (!S || S.tasks[S.i] !== t) return;
          ai = r; good = !!r.ok; html = (good ? '' : `<p>Краще так: ${en(r.better)}</p>`) + `<p class="why">${esc(r.why)}</p>`;
        } catch (e) { html = `<p class="why">${AI.why(e)} Перевірено простішим способом.</p>`; }
      }
      if (!S || S.tasks[S.i] !== t) return;
      if (!html || html.includes('простішим')) html += bad.length ? (better(v) ? `<p>Краще так: ${en(better(v))}</p>` : '') + bad.map(b => `<p>«<span lang="en">${esc(b.bit)}</span>»: ${esc(b.msg)}</p>`).join('') : `<p class="why">Типових помилок не видно. Порівняй зі зразком.</p>`;
      if (w.ex) html += `<p>Зразок: ${en(stripB(w.ex))}</p>`;
      logDay('wrote'); S.sents.push([v, good ? '' : String((ai ? ai.better : better(v)) || '')]); if (!good) { if (ai) Errs.ai([{was: v, better: ai.better, why: ai.why}]); else Errs.text(v); }
      grade(t, {good: true, msg: good ? 'Добре' : 'Є що поправити', extra: html, say: 0});
    });
    $('#in').focus({preventScroll: true});
  },
  /* читання або діалог із запитаннями */
  text(box, foot, t) {
    const r = t.r, aud = !!t.audio; let i = 0;
    box.innerHTML = `<p class="tag">${aud ? 'Слухання' : 'Читання'}${r.l ? ' · ' + r.l : ''}</p>${r.title ? `<h2 class="en rulename" lang="en">${esc(r.title)}</h2>` : ''}` +
      (aud ? `<div class="row mid"><button class="btn round" id="pl">${ICON.sound} Слухати</button><button class="btn round" id="sl">Повільно</button></div><details class="script"><summary>Показати текст</summary>${r.say.map(s => `<p class="${s[0]}">${en(s.slice(3))}</p>`).join('')}</details>` : `<div class="row"><button class="btn round" id="ra">${ICON.sound} Слухати</button></div><article class="read" id="rb">${sentHtml(r.text)}</article><p class="hint">Затисни або натисни слово, щоб побачити переклад.</p>`) + '<div id="qs"></div>';
    if (aud) { $('#pl').onclick = () => Voice.say(r.say); $('#sl').onclick = () => Voice.say(r.say, {slow: 1}); Voice.say(r.say); } else $('#ra').onclick = e => readAloud(rawSents(r.text), e.currentTarget, $('#rb'));
    let ok = 0;
    const qs = $('#qs'), ask = () => {
      const q = splitQ(r.q[i]), o = shuffle(q.o), d = document.createElement('div'); d.className = 'q';
      d.innerHTML = `<h3>${/[а-яіїєґ]/i.test(q.q) ? esc(q.q) : en(q.q)}</h3>` + optList(o, x => /[а-яіїєґ]/i.test(x) ? esc(x) : en(x)); qs.append(d);
      choose(d, o, q.a, (good, v) => { if (good) ok++; else S.wrong.push({q: q.q, v, a: q.a}); i++;
        if (i < r.q.length) { ask(); } else { P().done[r.id] = dayKey(); logDay(aud ? 'listen' : 'read'); S.good += ok; S.bad += r.q.length - ok;
          footBtn(foot, 'Далі', nextTask); foot.insertAdjacentHTML('afterbegin', `<div class="verdict"><b>${ok} з ${r.q.length}</b></div>`); foot.classList.add(ok === r.q.length ? 'ok' : 'mixed'); } });
    };
    ask();
  },
  /* письмо */
  write(box, foot, t) {
    box.innerHTML = `<p class="tag">Письмо · ${t.l}</p>` + askTitle(esc(t.task)) + `<textarea class="field tall" id="in" rows="8" lang="en" spellcheck="true" aria-label="Твій текст англійською" placeholder="Write in English…"></textarea><p class="note" id="cnt">0 слів</p><div id="out"></div>`;
    const key = 'draft:' + t.task; $('#in').value = P().drafts?.[key] || '';
    const cnt = () => { $('#cnt').textContent = plural(($('#in').value.match(/[A-Za-z][A-Za-z'’]*/g) || []).length, 'слово', 'слова', 'слів'); };
    cnt(); let tm; $('#in').oninput = () => { cnt(); clearTimeout(tm); tm = setTimeout(() => { (P().drafts = P().drafts || {})[key] = $('#in')?.value || ''; Store.save(); }, 500); };
    const btn = footBtn(foot, 'Перевірити', async () => {
      const v = $('#in').value.trim(); if (v.split(/\s+/).length < 8) { $('#out').innerHTML = '<p class="note">Напиши хоча б два речення.</p>'; return; }
      btn.disabled = true; btn.textContent = 'Перевіряю…'; $('#out').innerHTML = await reviewText(v);
      if (!S || S.tasks[S.i] !== t) return;
      if (t.sample) $('#out').insertAdjacentHTML('beforeend', `<details class="script" open><summary>Приклад</summary><p>${en(t.sample)}</p></details>`);
      logDay('wrote'); S.good = Math.max(S.good, 1); S.text = {t: t.task, v, ...(reviewText.ai ? {ai: reviewText.ai} : {})};
      foot.innerHTML = '<button class="btn ghost" id="re">Переписати</button><button class="btn main" id="go">Готово</button>';
      $('#re').onclick = () => showTask(); $('#go').onclick = nextTask; $('#out').scrollIntoView({behavior: 'smooth', block: 'start'});
    });
  }
};
function typed(box, foot, check, t) {
  const inp = $('#in'), go = () => { const v = inp.value.trim(); if (!v || box.dataset.done) return; box.dataset.done = 1; inp.readOnly = true; S.said = v; const r = check(v); inp.classList.add(r.good ? 'ok' : 'no'); grade(t, r); };
  const btn = footBtn(foot, 'Перевірити', go, true);
  foot.insertAdjacentHTML('afterbegin', '<button class="link" id="dunno">Не знаю</button>');
  $('#dunno').onclick = () => { if (!box.dataset.done) { box.dataset.done = 1; grade(t, {...check('~'), good: false, msg: 'Нічого, зараз запам’ятаємо'}); } };
  inp.oninput = () => btn.disabled = !inp.value.trim();
  inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); go(); } };
  inp.focus({preventScroll: true});
}
function usesWord(text, w) {
  const set = new Set(); for (const x of text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || []) lemmas(x).forEach(l => set.add(l));
  return w.en.toLowerCase().split(' ').filter(x => !['be', "one's", 'the', 'a', 'to', 'you', "it's"].includes(x)).every(x => set.has(x) || lemmas(x).some(l => set.has(l)));
}
async function reviewText(v) {
  reviewText.ai = null;
  const a = analyse(v); let html = '';
  if (a.known < 0.5) return '<p class="note">Це не схоже на англійський текст, тож перевірити його не вийде.</p>';
  if (AI.on()) {
    try {
      const r = await AI.ask('You are a kind English teacher for a Ukrainian learner. Check the text. Reply ONLY with JSON {"level":"A1|A2|B1|B2|C1","summary":string,"errors":[{"was":string,"better":string,"why":string}],"tip":string}. summary, why and tip are in simple Ukrainian, 1-2 sentences each. "was" is an exact short fragment. Give at most 6 most important errors; never invent errors.', [{me: 1, t: v}], true); Errs.ai(r.errors); reviewText.ai = {summary: String(r.summary || ''), errors: (Array.isArray(r.errors) ? r.errors : []).slice(0, 6), tip: String(r.tip || '')};
      return `<div class="report"><p>${esc(r.summary)}</p>${errList(r.errors)}<p class="why">${esc(r.tip || '')}</p></div>`;
    } catch (e) { html = `<p class="note">${AI.why(e)}</p>`; }
  }
  Errs.text(v); const tips = [];
  if (a.avg < 6) tips.push('Речення дуже короткі. Спробуй з’єднати деякі через because, so, but або which.');
  if (a.avg > 24) tips.push('Деякі речення задовгі. Розділи їх на два.');
  if (a.simple.length + a.rich.length < 2) tips.push('Додай сполучники: because, although, however, when.');
  if (a.n < 40) tips.push('Можна розгорнути думку: додай приклад або причину.');
  return html + `<div class="report"><p>${plural(a.n, 'слово', 'слова', 'слів')}, ${plural(a.sents, 'речення', 'речення', 'речень')}. ${a.errs.length ? 'Ось що варто поправити:' : 'Типових помилок не видно.'}</p>
    <ul class="errs">${a.errs.map(e => `<li><del lang="en">${esc(e.bit)}</del><p>${esc(e.msg)}</p></li>`).join('')}</ul>${better(v) ? `<p class="why">З виправленнями:</p><p>${en(better(v))}</p>` : ''}${tips.map(x => `<p class="why">${x}</p>`).join('')}
    ${AI.on() ? '' : '<p class="hint">Тут перевіряються лише типові помилки. Повний розбір тексту дає живий ШІ: його можна ввімкнути в налаштуваннях.</p>'}</div>`;
}
const errList = l => `<ul class="errs">${(Array.isArray(l) ? l : []).slice(0, 8).map(e => `<li><del lang="en">${esc(e.was)}</del><ins>${en(e.better || '')}</ins><p>${esc(e.why)}</p></li>`).join('')}</ul>`;

/* ---------- план дня ---------- */
function reviewKind(c, id) {
  const w = wordOf(id), s = c.s;
  if (s <= 1) return pick(['en-uk', 'gap']);
  if (s <= 3) return pick(['gap', 'uk-en', 'build', 'dictate']);
  return pick(['gaptype', 'dictate', 'build']);
}
function grammarQueue() { // слабкі теми з тесту, потім теми рівня, потім далі
  const p = P(), li = Math.max(0, LV.indexOf((p.level || 'A2').slice(0, 2)));
  const weak = GR.filter(g => p.weak.includes(g.id)), cur = GR.filter(g => LV.indexOf(g.l) === li), next = GR.filter(g => LV.indexOf(g.l) === li + 1), prev = GR.filter(g => LV.indexOf(g.l) < li);
  return [...new Set([...weak, ...cur, ...next, ...prev])];
}
function nextGrammar() {
  const g = P().gram, q = grammarQueue(), d = dayKey();
  if (Object.values(g).some(x => x.last === d)) return null;
  return q.find(x => g[x.id] && g[x.id].due <= d) || q.find(x => !g[x.id]) || null;
}
function grammarTasks(id, n = 4) {
  const g = GRID[id]; let ok = 0, seen = 0;
  const qs = shuffle(g.q).slice(0, n);
  return [{k: 'rule', g: id}, ...qs.map(q => ({k: 'gram', g: id, q, onGrade(good) {
    if (this.again) return; seen++; if (good) ok++; else Errs.add({t: 'g', g: id, s: q.s, v: this.said || ''});
    if (seen === qs.length) { const r = P().gram[id] = P().gram[id] || {s: 0, n: 0}; r.n++; r.last = dayKey(); r.score = Math.round(ok * 100 / qs.length);
      if (ok / qs.length >= 0.75) { r.s = Math.min(r.s + 1, 6); } else r.s = Math.max(0, r.s - 1);
      r.due = addDays(dayKey(), [1, 3, 7, 16, 35, 75, 120][r.s]); if (r.s >= 2) P().weak = P().weak.filter(x => x !== id); Store.save(); }
  }}))];
}
function mixTasks(l, n = 12) { // по одній вправі з різних тем рівня
  return shuffle(GR.filter(g => g.l === l)).slice(0, n).map(g => { const q = pick(g.q); return {k: 'gram', g: g.id, q, onGrade(good) { if (!this.again && !good) Errs.add({t: 'g', g: g.id, s: q.s, v: this.said || ''}); }}; });
}
function dayPlan() {
  const p = P(), today = p.days[dayKey()] || {};
  const due = SRS.due().slice(0, 18), left = Math.max(0, p.set.news - (today.news || 0));
  // багато повторень — менше нового, щоб не накопичувалось
  const fresh = SRS.fresh(due.length > 16 ? Math.min(left, 3) : left);
  const errs = Math.min(4, Errs.due().length);
  return {due, fresh, errs, g: nextGrammar(), mins: Math.max(2, Math.round(errs * 0.4 + due.length * 0.25 + fresh.length * 0.8 + (fresh.length || due.length ? 1.5 : 0) + 2))};
}
function dailyTasks(pl = dayPlan()) {
  const T = [];
  for (const id of shuffle(pl.due)) { const c = P().cards[id]; T.push({k: reviewKind(c, id), id, rate: 1, st: 'Повторення'}); }
  T.push(...Errs.tasks(pl.errs).map(x => ({...x, st: 'Мої помилки'})));
  const second = pl.due.filter(id => P().cards[id].deep).map(id => ({k: pick(['gaptype', 'build']), id, st: 'Нові слова'}));
  for (let i = 0; i < pl.fresh.length; i += 3) {
    const g = pl.fresh.slice(i, i + 3);
    g.forEach(id => T.push({k: 'intro', id, st: 'Нові слова'})); shuffle(g).forEach(id => T.push({k: 'en-uk', id, st: 'Нові слова'})); shuffle(g).forEach(id => T.push({k: 'gap', id, rate: 1, st: 'Нові слова'}));
  }
  T.push(...(pl.fresh.length ? second : second.map(x => ({...x, st: 'Повторення'}))));
  if (pl.g) T.push(...grammarTasks(pl.g.id).map(x => Object.assign(x, {st: 'Граматика'})));
  const known = [...pl.fresh, ...pl.due].filter(id => wordOf(id).ex);
  shuffle(known).slice(0, 2).forEach(id => T.push({k: 'dictate', id, st: 'Слухання'}));
  const b = shuffle(pl.fresh.filter(id => wordOf(id).ex && wordOf(id).exuk))[0]; if (b) T.push({k: 'build', id: b, st: 'Своє речення'});
  const comp = pl.due.find(id => P().cards[id].deep) || pl.fresh[0] || pl.due[0]; if (comp) T.push({k: 'compose', id: comp, st: 'Своє речення'});
  return T;
}
function startDay() {
  const tasks = dailyTasks();
  if (!tasks.length) return;
  const t0 = Date.now();
  runSession({title: 'Заняття', log: ['lesson'], tasks, end(s) {
    logDay('lesson'); logDay('mins', Math.max(1, Math.round((Date.now() - t0) / 6e4)));
    endScreen(s, 'Заняття завершено');
  }});
}
function bonus() { // одна порада на день, без примусу
  const p = P(), li = LV.indexOf((p.level || 'A2').slice(0, 2)), fits = x => Math.abs(LV.indexOf(x.l) - li) <= 1 && !p.done[x.id];
  const n = new Date().getDate() % 3, d = DATA.dialogs.find(fits), r = DATA.reading.find(x => LV.indexOf(x.l) <= li + 1 && LV.indexOf(x.l) >= li && fits(x)), l = DATA.listening.find(x => LV.indexOf(x.l) >= li && fits(x));
  const o = [d && [`#/talk/${d.id}`, 'Розмова', d.name], r && [`#/read/${r.id}`, 'Читання', r.title], l && [`#/listen/${l.id}`, 'Слухання', l.title]];
  return o[n] || o.find(Boolean) || ['#/talk/free', 'Розмова', 'Вільна розмова'];
}
function endScreen(s, title) {
  document.body.classList.remove('focus'); nav('today');
  const n = s.good + s.bad, ids = [...new Set([...s.missed, ...s.seen])], b = bonus();
  const sts = [...new Set(s.tasks.map(t => t.st).filter(Boolean))];
  app().innerHTML = `<section>${band(`<h1>${title}</h1>${n ? `<p class="lead">${s.good} з ${plural(n, 'відповіді', 'відповідей', 'відповідей')} правильні.</p>` : ''}${sts.length > 1 ? `<ol class="route all" style="--n:${sts.length}">${sts.map(x => `<li><b>${x}</b></li>`).join('')}</ol>` : ''}<p class="row"><a class="btn start" href="#/today">На головну</a></p>`)}<div class="page">
    ${ids.length ? `<h2>${s.missed.length ? 'Слова, на які варто глянути ще раз' : 'Сьогоднішні слова'}</h2>${wordRows(ids)}` : ''}
    <h2>Якщо хочеться ще</h2>${chg([Errs.due().length && ['#/errors', 'Мої помилки', plural(Errs.due().length, 'завдання', 'завдання', 'завдань')], [b[0], esc(b[2]), b[1].toLowerCase()], ['#/repeat', 'Повторюй уголос', '8 речень']])}</div></section>`;
  if (location.hash !== '#/done') history.replaceState(null, '', '#/done');
  window.scrollTo(0, 0);
}
