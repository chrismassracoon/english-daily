/* Екрани, переходи, вікно перекладу, налаштування */
'use strict';
const sv = p => `<svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>`;
const ICON = {
  sound: sv('<path d="M4 9.5v5h3.5L12 18.5v-13L7.500 9.500z"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a8 8 0 0 1 0 11"/>'),
  close: sv('<path d="M6 6l12 12M18 6L6 18"/>'), mic: sv('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>'),
  phone: sv('<path d="M6.500 3.800h3l1.500 4-2 1.600a11.500 11.500 0 0 0 5.600 5.600l1.600-2 4 1.500v3a1.800 1.800 0 0 1-2 1.800A16 16 0 0 1 4.700 5.800a1.800 1.800 0 0 1 1.800-2z"/>'),
  send: sv('<path d="M5 12h13M12.500 6l6 6-6 6"/>'),
  today: sv('<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.600 5.600L7 7M17 17l1.400 1.400M18.400 5.600L17 7M7 17l-1.400 1.400"/>'),
  words: sv('<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z"/><path d="M5 17a3 3 0 0 1 3-3h11M9 8h6"/>'),
  train: sv('<path d="M4 19l5-5 4 3 7-9"/><path d="M15 8h5v5"/>'), talk: sv('<path d="M4 5h16v11H11l-5 4v-4H4z"/>'),
  me: sv('<circle cx="12" cy="8" r="4"/><path d="M4.500 20a7.500 7.500 0 0 1 15 0"/>')
};
const TABS = [['today', 'Сьогодні'], ['words', 'Слова'], ['train', 'Вправи'], ['talk', 'Розмова'], ['me', 'Кабінет']];
function nav(on) { $('#nav').innerHTML = P() ? `<a class="brand" href="#/today"><span lang="en">English</span> щодня</a>` + TABS.map(([k, n]) => `<a href="#/${k}" ${k === on ? 'aria-current="page"' : ''}>${ICON[k]}<span>${n}</span></a>`).join('') : ''; document.body.classList.toggle('nonav', !P()); document.body.dataset.sec = on || ''; }
const band = html => `<header class="band"><div class="in">${html}</div></header>`;
const chg = l => `<div class="chg">${l.filter(Boolean).map(x => `<a href="${x[0]}"><span class="nm" ${x[3] || ''}>${x[1]}</span><span>${x[2] || ''}</span></a>`).join('')}</div>`;
let toastT; function toast(t) { const x = $('#toast'); x.textContent = t; x.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => x.classList.remove('on'), 4200); }

/* ---------- вікно знизу ---------- */
let lastFocus;
function sheet(html) { const s = $('#sheet'); if (s.hidden) lastFocus = document.activeElement; s.innerHTML = `<div class="shade" data-act="close-sheet"></div><div class="panel" role="dialog" aria-modal="true" tabindex="-1">${html}</div>`; s.hidden = false; $('.panel', s).focus({preventScroll: true}); }
function closeSheet() { $('#sheet').hidden = true; $('#sheet').innerHTML = ''; lastFocus?.focus?.({preventScroll: true}); }
function confirmBox(text, yes, fn) { sheet(`<p class="lead">${text}</p><p class="row"><button class="btn main" id="cy">${yes}</button><button class="btn ghost" data-act="close-sheet">Скасувати</button></p>`); $('#cy').onclick = () => { closeSheet(); fn(); }; }

/* ---------- слово під пальцем ---------- */
function when(c) { const n = diffDays(dayKey(), c.due); return c.known && n > 0 ? 'знаю' : n <= 0 ? 'повторити сьогодні' : n === 1 ? 'повернеться завтра' : `повернеться через ${plural(n, 'день', 'дні', 'днів')}`; }
function wordSheet(raw, ctx) {
  const f = lookup(raw), id = f?.id || (WORD[raw] || P().own[raw] ? raw : null), w = id && wordOf(id), c = id && P().cards[id];
  const head = w ? w.en : f ? f.en : raw, isName = !f && !w && /^[A-Z]/.test(raw);
  sheet(`<div class="bigword">${esc(head)} ${spk(head)}</div>${f?.form && f.form !== f.en ? `<p class="note">у тексті: <span lang="en">${esc(raw)}</span></p>` : ''}
    <p class="uk big">${w ? esc(w.uk) : f ? esc(f.uk) : isName ? 'Схоже на ім’я або назву.' : 'Цього слова немає у словничку.'}</p>
    ${w?.ex ? `<div class="exbox"><p>${marked(w.ex)} ${spk(stripB(w.ex))}</p><p class="uk">${esc(w.exuk || '')}</p></div>` : ''}
    ${c ? `<p class="note">${c.deep ? 'У поглибленому вивченні · ' : ''}${when(c)}${c.ok + c.bad ? ` · правильно ${c.ok} з ${c.ok + c.bad}` : ''}</p>` : ''}
    ${!f && !w ? `<label class="lab">Свій переклад<input class="field" id="nu" value=""></label>${AI.on() ? '<button class="btn small" id="aiw">Перекласти через ШІ</button>' : ''}` : ''}
    <div class="stack">${c?.deep ? '<button class="btn main" data-w="undeep">Прибрати з поглибленого</button>' : '<button class="btn main" data-w="deep">У поглиблене вивчення</button>'}
    ${c ? '<button class="btn ghost" data-w="drop">Більше не повторювати</button>' : '<button class="btn ghost" data-w="add">Просто вчити</button>'}<button class="btn ghost" data-act="close-sheet">Закрити</button></div>
    <p class="hint">Поглиблене вивчення: слово з’являтиметься щонайменше раз на два дні, доки ти його не прибереш.</p>`);
  Voice.say(head);
  const need = () => { // повертає id картки, за потреби створює своє слово
    if (id) return id;
    const uk = f ? f.uk.split(';')[0].replace(/^(скорочення від|заперечення:).*?\((.*)\)$/, '$2') : $('#nu').value.trim(); if (!uk) { toast('Впиши спершу переклад.'); $('#nu').focus(); return null; }
    const base = (f ? f.base && !f.id && /'/.test(f.en) ? f.base : f.en : raw.toLowerCase());
    return addOwn(base, uk, ctx && ctx.includes(raw) ? ctx.replace(raw, '[' + raw + ']') : '', '', true);
  };
  if ($('#aiw')) $('#aiw').onclick = async e => { e.target.textContent = 'Перекладаю…'; try { const r = await AI.ask('Translate the English word as used in the sentence into Ukrainian. Reply ONLY with the Ukrainian translation, 1-4 words.', [{me: 1, t: `Word: ${raw}\nSentence: ${ctx || raw}`}]); if ($('#nu')) $('#nu').value = r.slice(0, 80); e.target.textContent = 'Перекладено'; } catch (x) { toast(AI.why(x)); e.target.textContent = 'Перекласти через ШІ'; } };
  $('#sheet').querySelectorAll('[data-w]').forEach(b => b.onclick = () => {
    const a = b.dataset.w; if (a === 'drop') { delete P().cards[id]; Store.save(); toast('Слово більше не повторюватиметься.'); }
    else { const k = need(); if (!k) return; if (a === 'add') { SRS.add(k); Store.save(); toast('Додано. Слово з’явиться в занятті завтра.'); } else { SRS.setDeep(k, a === 'deep'); toast(a === 'deep' ? 'Тепер це слово траплятиметься частіше.' : 'Слово повернулося до звичайного розкладу.'); } }
    closeSheet(); if (/^#\/(words|done|talk$)/.test(location.hash)) refreshRows();
  });
}
function addOwn(enT, uk, ex, exuk, quiet) {
  const id = enT.trim().toLowerCase(); if (!id || !uk.trim()) return null;
  if (WORD[id]) { SRS.add(id); Store.save(); return id; }
  ex = (ex || '').trim(); if (ex && !/\[.+\]/.test(ex)) { const m = (ex.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) || []).find(x => lemmas(x).includes(id.split(' ')[0])); const i = ex.toLowerCase().indexOf(id); ex = i >= 0 ? ex.slice(0, i) + '[' + ex.slice(i, i + id.length) + ']' + ex.slice(i + id.length) : m ? ex.replace(m, '[' + m + ']') : ''; }
  P().own[id] = {id, l: 'my', p: 'my', en: enT.trim(), uk: uk.trim(), ex, exuk: (exuk || '').trim()};
  if (quiet !== 'new') SRS.add(id); Store.save(); return id;
}
function wordRows(ids) { return `<ul class="rows" id="rows">${ids.filter(wordOf).map(rowHtml).join('')}</ul>`; }
function rowHtml(id) { const w = wordOf(id), c = P().cards[id]; return `<li><button class="wr" data-word="${esc(id)}"><span class="en" lang="en">${esc(w.en)}</span><span class="uk">${esc(w.uk)}</span><small>${c ? when(c) : 'ще не вчили'}</small></button><button class="deep ${c?.deep ? 'on' : ''}" data-deep="${esc(id)}" aria-pressed="${!!c?.deep}">${c?.deep ? 'Поглиблено' : 'Поглибити'}</button></li>`; }
function refreshRows() { const r = $('#rows'); if (r) r.querySelectorAll('.wr').forEach(b => { const li = b.closest('li'); li.outerHTML = P().cards[b.dataset.word] || location.hash !== '#/words' ? rowHtml(b.dataset.word) : ''; }); }

/* ---------- екрани ---------- */
function welcome() {
  nav(); document.body.classList.remove('focus');
  const ps = Object.values(DB.profiles);
  app().innerHTML = `<section class="hello">${band(`<p class="brandbig"><span lang="en">English</span> щодня</p><h1>${ps.length ? 'Хто займається?' : 'Почнімо з того, що ти вже знаєш'}</h1>${ps.length ? '' : '<p class="lead">Короткий тест покаже приблизний рівень, а застосунок складе під нього програму: слова, граматику, слухання й розмови.</p>'}`)}<div class="page">
    ${ps.length ? `<div class="grid">${ps.map(p => `<button class="card go" data-prof="${p.id}"><b>${esc(p.name)}</b><span>${p.level || 'рівень ще не визначено'}</span></button>`).join('')}</div><h2>Новий профіль</h2>` : ''}
    <form id="np"><label class="lab">Як тебе звати?<input class="field" id="nn" maxlength="24" autocomplete="off" required></label><p class="row"><button class="btn main">Далі</button></p></form>
    ${Cloud.on() ? Cloud.uid ? '' : '<h2>Уже займаєшся на іншому пристрої?</h2><p class="row" style="margin-top:0"><button class="btn ghost" data-act="cloud-in">Увійти через Google</button></p><p class="note" id="cst" role="status"></p>' : '<p class="hint">Усе зберігається лише в цьому браузері. Реєстрація не потрібна.</p>'}<p><button class="link" data-act="import">Відновити прогрес із файлу</button></p></div></section>`;
  if (Cloud.on() && !Cloud.uid) Cloud.lib().catch(() => {});
  $('#np').onsubmit = e => { e.preventDefault(); const n = $('#nn').value.trim(); if (!n) return; const p = newProfile(n); if (Cloud.uid) p.uid = Cloud.uid; DB.profiles[p.id] = p; DB.cur = p.id; Store.save(); location.hash = '#/start'; };
  app().querySelectorAll('[data-prof]').forEach(b => b.onclick = () => { DB.cur = b.dataset.prof; Store.save(); location.hash = '#/today'; route(); });
}
function startScreen() {
  const d = P().draft;
  app().innerHTML = `<section>${band(`<h1>Визначмо рівень</h1><p class="lead">Граматика, слова, читання, слухання й письмо. Разом приблизно 20–25 хвилин. Можна перерватися: відповіді зберігаються.</p>
    <p class="row"><button class="btn start" data-act="test">${d ? 'Продовжити тест' : 'Пройти тест'}</button></p>`)}<div class="page">
    <h2>Або вибери рівень без тесту</h2>${lvButtons(P().level)}<p class="hint">Тест можна пройти, а рівень змінити будь-коли пізніше, у «Кабінеті».</p></div></section>`;
  app().querySelectorAll('[data-lv]').forEach(b => b.onclick = () => { setLevel(b.dataset.lv); location.hash = '#/today'; });
}
function week() { const d = P().days, t = dayKey(), wd = (new Date().getDay() + 6) % 7; return ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Нд'].map((n, i) => { const k = addDays(t, i - wd), x = d[k] || {}; return `<span class="${x.lesson ? 'on' : Object.keys(x).length ? 'half' : ''} ${i === wd ? 'now' : ''}">${n}</span>`; }).join(''); }
function todayScreen() {
  const p = P(); if (!p.level) return startScreen();
  const pl = dayPlan(), t = p.days[dayKey()] || {}, b = bonus(), deep = Object.values(p.cards).filter(c => c.deep).length, any = pl.fresh.length || pl.due.length, has = any || pl.g || pl.errs;
  const stops = [pl.due.length && ['Повторення', plural(pl.due.length, 'слово', 'слова', 'слів')], pl.errs && ['Мої помилки', plural(pl.errs, 'завдання', 'завдання', 'завдань')], pl.fresh.length && ['Нові слова', plural(pl.fresh.length, 'слово', 'слова', 'слів')], pl.g && ['Граматика', pl.g.name], any && ['Слухання', 'диктант'], any && ['Своє речення', 'одне']].filter(Boolean);
  const g = GAMES[new Date().getDate() % 4], eo = Errs.open().length, ed = Errs.due().length;
  app().innerHTML = `<section>${band(`<div class="top"><p class="hi">Привіт, ${esc(p.name)}!</p><a class="lvl" href="#/me" aria-label="Твій рівень">${p.level}</a></div>
    ${has ? `<h1>${t.lesson ? 'Можна ще трохи' : 'Маршрут на сьогодні'}</h1><ol class="route" style="--n:${stops.length}">${stops.map(([a, c], i) => `<li class="${i ? '' : 'now'}"><b>${a}</b><i>${c}</i></li>`).join('')}</ol><button class="btn start" data-act="day">${t.news && !t.lesson ? 'Продовжити' : 'Поїхали'} <span>≈ ${pl.mins} хв</span></button>` : `<h1>На сьогодні все</h1><p class="lead">Повторення повернуться тоді, коли слова почнуть забуватися. Відпочинок теж частина навчання.</p>`}`)}
    <div class="page"><div class="two"><div><h2>Ще кілька хвилин?</h2>${chg([
      p.draft ? ['#/test', 'Продовжити тест рівня', 'не закінчено'] : !p.skills && ['#/start', 'Дізнатися свій рівень', '20–25 хв'],
      ['#/errors', 'Мої помилки', eo ? ed ? `<span class="hot">${ed} на сьогодні</span>` : plural(eo, 'чекає', 'чекають', 'чекають') : 'порожньо'],
      ['#/repeat', 'Повторюй уголос', '8 речень'], ['#/grammar', 'Граматика', plural(GR.length, 'тема', 'теми', 'тем')], ['#/mytext', 'Свій текст', Texts().length ? plural(Texts().length, 'текст', 'тексти', 'текстів') : 'встав будь-який'],
      [b[0], esc(b[2]), b[1].toLowerCase()], ['#/game/' + g[0], g[1], 'гра'], deep && ['#/deep', 'Поглиблене вивчення', plural(deep, 'слово', 'слова', 'слів')]])}</div>
    <div>${p.skills ? `<h2>Твої лінії</h2>${lines(p.skills)}` : ''}<h2 ${p.skills ? 'style="margin-top:30px"' : ''}>Цей тиждень</h2><div class="week" role="img" aria-label="Дні із заняттями цього тижня">${week()}</div></div></div>
    ${Store.ok ? '' : '<p class="note">Браузер не дозволяє зберігати дані. Перевір, чи не ввімкнено приватний режим.</p>'}</div></section>`;
}
let wf = 'all', wq = '';
function wordsScreen() {
  const c = P().cards, n = f => Object.entries(c).filter(([id, x]) => wordOf(id) && f(x)).length;
  const F = {all: ['Вчу', x => !x.known], deep: ['Поглиблено', x => x.deep], hard: ['Забуваються', x => x.bad >= 2 && x.s < 4], known: ['Знаю', x => x.known || x.s >= 5]};
  const list = () => { const q = wq.trim().toLowerCase(); const ids = q ? allWords().filter(w => w.en.toLowerCase().includes(q) || w.uk.toLowerCase().includes(q)).map(w => w.id).slice(0, 60) : Object.entries(c).filter(([id, x]) => wordOf(id) && F[wf][1](x)).sort((a, b) => a[1].due < b[1].due ? -1 : 1).map(x => x[0]).slice(0, 300);
    $('#list').innerHTML = ids.length ? wordRows(ids) : `<p class="empty">${q ? 'Нічого не знайдено. Можна додати своє слово.' : {all: 'Тут з’являться слова з першого заняття.', deep: 'Затисни будь-яке слово в тексті й вибери «У поглиблене вивчення».', hard: 'Поки що жодне слово не тікає.', known: 'Слова потраплять сюди, коли добре запам’ятаються.'}[wf]}</p>`; };
  app().innerHTML = `<section>${band(`<div class="top"><h1>Мої слова</h1><button class="btn small" data-act="add-word">Додати своє</button></div>`)}<div class="page"><input class="field" id="wq" type="search" placeholder="Пошук українською чи англійською" aria-label="Пошук слів" value="${esc(wq)}">
    <div class="tabs" role="tablist">${Object.entries(F).map(([k, f]) => `<button role="tab" aria-selected="${k === wf}" data-f="${k}">${f[0]} <i>${n(f[1])}</i></button>`).join('')}</div><div id="list"></div></div></section>`;
  list(); $('#wq').oninput = e => { wq = e.target.value; list(); };
  app().querySelectorAll('[data-f]').forEach(b => b.onclick = () => { wf = b.dataset.f; wq = ''; wordsScreen(); });
}
function addWordSheet() {
  sheet(`<h2>Своє слово або фраза</h2><form id="aw"><label class="lab">Англійською<input class="field" id="a1" lang="en" autocapitalize="off" autocomplete="off" required></label><label class="lab">Українською<input class="field" id="a2" autocomplete="off" required></label><label class="lab">Речення з цим словом (не обов’язково)<input class="field" id="a3" lang="en" autocomplete="off"></label><label class="lab">Переклад речення (не обов’язково)<input class="field" id="a4" autocomplete="off"></label><p class="row"><button class="btn main">Додати</button><button type="button" class="btn ghost" data-act="close-sheet">Закрити</button></p></form>
    <details class="script"><summary>Додати багато одразу</summary><p class="hint">Кожне слово з нового рядка: англійською = українською = речення = переклад. Речення можна не писати.</p><textarea class="field" id="a5" rows="5" placeholder="apple = яблуко = I ate an apple. = Я з’їв яблуко."></textarea><button class="btn small" id="a6">Додати список</button></details>`);
  $('#aw').onsubmit = e => { e.preventDefault(); const id = addOwn($('#a1').value, $('#a2').value, $('#a3').value, $('#a4').value, 'new'); if (!id) return; toast('Додано. Слово буде в найближчому занятті.'); ['a1', 'a2', 'a3', 'a4'].forEach(x => $('#' + x).value = ''); $('#a1').focus(); };
  $('#a6').onclick = () => { let n = 0; for (const l of $('#a5').value.split('\n')) { const p = l.split(/\s*=\s*|\t/); if (p[0]?.trim() && p[1]?.trim() && addOwn(p[0], p[1], p[2] || '', p[3] || '', 'new')) n++; } toast(n ? 'Додано: ' + plural(n, 'слово', 'слова', 'слів') : 'Не вийшло. Перевір, чи є знак = між словом і перекладом.'); if (n) closeSheet(); };
}
function trainScreen() {
  const p = P(), li = LV.indexOf((p.level || 'A2').slice(0, 2)), d = x => p.done[x] ? ' · пройдено' : '', sorted = a => a.slice().sort((x, y) => Math.abs(LV.indexOf(x.l) - li) - Math.abs(LV.indexOf(y.l) - li));
  const done = r => r.l + d(r.id), eo = Errs.due().length;
  app().innerHTML = `<section>${band('<h1>Вправи</h1>')}<div class="page"><h2>Граматика</h2>${chg([...grammarQueue().filter(g => !p.gram[g.id] || p.gram[g.id].score < 75).slice(0, 3).map(g => ['#/gram/' + g.id, `${g.name}<small lang="en">${g.en}</small>`, g.l]), ['#/grammar', 'Усі теми', `<b>${GR.length}</b>`]])}
    <div class="two"><div><h2>Для тебе</h2>${chg([['#/errors', 'Мої помилки', eo ? `<span class="hot">${eo} на сьогодні</span>` : ''], ['#/repeat', 'Повторюй уголос', 'вимова'], ['#/mytext', 'Свій текст', 'слова й вправи з нього']])}</div>
    <div><h2>Ігри</h2>${chg(GAMES.map(g => ['#/game/' + g[0], g[1], g[2]]))}</div>
    <div><h2>Читання</h2>${chg(sorted(DATA.reading).map(r => ['#/read/' + r.id, esc(r.title), done(r), 'lang="en"']))}</div>
    <div><h2>Слухання</h2>${chg(sorted(DATA.listening).map(r => ['#/listen/' + r.id, esc(r.title), done(r), 'lang="en"']))}</div></div>
    <h2>Письмо</h2>${chg(sorted(parseLines(DATA.writing).map((x, i) => ({l: x[0], t: x[1], i}))).map(x => ['#/write/' + x.i, esc(x.t), x.l]))}</div></section>`;
}
let gl = '', gq = '';
function grammarScreen() { // усі теми: рівень, пошук, вибір будь-якої
  const p = P(), my = (p.level || 'A2').slice(0, 2); gl = gl || my; const st = g => p.gram[g.id], good = l => GR.filter(g => (l === 'all' || g.l === l) && st(g) && st(g).score >= 75).length, all = l => GR.filter(g => l === 'all' || g.l === l).length;
  const row = g => { const s = st(g); return ['#/gram/' + g.id, `${g.name}<small lang="en">${g.en}</small>`, s ? `<b class="${s.score >= 75 ? 'good' : 'weak'}">${s.score}%</b>` : p.weak.includes(g.id) ? '<b class="weak">підтягнути</b>' : 'нова']; };
  const list = () => { const q = gq.trim().toLowerCase(), hit = GR.filter(g => (g.name + ' ' + g.en).toLowerCase().includes(q)), L = q ? LV : gl === 'all' ? LV : [gl];
    $('#gl').innerHTML = L.map(l => { const T = (q ? hit : GR).filter(g => g.l === l); return T.length ? `${L.length > 1 ? `<h2>${l}</h2>` : ''}${chg(T.map(row))}` : ''; }).join('') || '<p class="empty">Такої теми немає. Спробуй інше слово, наприклад «артикль» або perfect.</p>'; };
  app().innerHTML = `<section>${band(`<h1>Граматика</h1><p class="lead">Вибери будь-яку тему: коротке правило й вісім вправ. Добре пройдено ${good('all')} з ${GR.length}.</p>`)}<div class="page"><input class="field" id="gq" type="search" placeholder="Знайти тему" aria-label="Пошук теми" value="${esc(gq)}">
    <div class="tabs" role="tablist">${['all', ...LV].map(l => `<button role="tab" aria-selected="${l === gl}" data-gl="${l}">${l === 'all' ? 'Усі' : l} <i>${all(l)}</i></button>`).join('')}</div>
    ${gl === 'all' ? '' : `<p class="row"><a class="btn main" href="#/gram/mix-${gl}">Перевірити себе: мікс ${gl}</a></p>`}<div id="gl"></div></div></section>`;
  list(); $('#gq').oninput = e => { gq = e.target.value; list(); }; app().querySelectorAll('[data-gl]').forEach(b => b.onclick = () => { gl = b.dataset.gl; gq = ''; grammarScreen(); });
}
function settingsScreen() {
  const s = P().set;
  app().innerHTML = `<section>${band("<h1>Налаштування</h1>")}<div class="page">
    <label class="lab">Нових слів на день<select class="field" id="s1">${[2, 3, 5, 7, 10].map(n => `<option ${n === s.news ? 'selected' : ''}>${n}</option>`).join('')}</select></label>
    <label class="lab">Запасний голос (для твоїх власних слів і живого ШІ)<select class="field" id="s2"><option value="">Найкращий із наявних</option>${Voice.list.map(v => `<option value="${esc(v.voiceURI)}" ${v.voiceURI === s.voice ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></label>
    <label class="lab">Швидкість мовлення<input type="range" id="s3" min="0.6" max="1.2" step="0.05" value="${s.rate}"></label><p><button class="btn small" id="s4">Перевірити голос</button></p>
    ${Voice.list.length ? '' : '<p class="note">Запасного англійського голосу в цьому браузері не знайдено: власні слова й живий ШІ будуть без звуку. Решта озвучена записами.</p>'}
    <h2>Живий ШІ для розмов</h2><p>${AI.key() ? 'Увімкнено, зі своїм ключем.' : AI.on() ? 'Увімкнено.' : 'Вимкнено.'} <a href="#/ai">Змінити</a></p>
    <h2>Профіль</h2><label class="lab">Ім’я<input class="field" id="s5" maxlength="24" value="${esc(P().name)}"></label><p class="row"><button class="btn ghost" data-act="who">Змінити профіль</button><button class="btn ghost" data-act="del-prof">Видалити цей профіль</button></p></div></section>`;
  $('#s1').onchange = e => { s.news = +e.target.value; Store.save(); }; $('#s2').onchange = e => { s.voice = e.target.value; Store.save(); }; $('#s3').onchange = e => { s.rate = +e.target.value; Store.save(); };
  $('#s4').onclick = () => Voice.say('Hello! This is how I sound. Shall we start?'); $('#s5').onchange = e => { const v = e.target.value.trim(); if (v) { P().name = v; Store.save(); } };
}
const AINOTE = 'Твої репліки, голос під час дзвінка й тексти отримує Google. На безкоштовному тарифі він може використовувати їх, щоб покращувати свої продукти, тож не пиши особистого.';
const AIWHO = 'Мені є 18 років, і я зараз не в країнах ЄС, Ісландії, Ліхтенштейні, Норвегії, Великій Британії чи Швейцарії.';
function aiAsk(go) { // перша розмова: один раз пояснюємо й питаємо; умови Google вимагають віку й не тих країн
  sheet(`<h2>З ким поговоримо?</h2><p>Живий ШІ розуміє будь-які відповіді, а після розмови пояснює помилки. Це безкоштовно, нічого налаштовувати не треба.</p><p class="hint">${AINOTE}</p><label class="agree"><input type="checkbox" id="ac"><span>${AIWHO} <span class="hint">Такі умови Google.</span></span></label><div class="stack"><button class="btn main" id="ay" disabled>З живим ШІ</button><button class="btn ghost" id="an">З простим ботом</button></div><p class="hint">Змінити вибір можна в налаштуваннях.</p>`);
  $('#ac').onchange = e => { $('#ay').disabled = !e.target.checked; };
  $('#ay').onclick = () => { AI.setOk(1); closeSheet(); go(); }; $('#an').onclick = () => { AI.setOk(0); closeSheet(); go(); };
}
function aiScreen() {
  const sh = AI.shared(), own = `<ol class="plain num big"><li>Відкрий <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Google AI Studio</a> й увійди у свій акаунт Google.</li><li>Натисни <b lang="en">Create API key</b> і скопіюй ключ.</li><li>Встав його сюди. За хвилину він запрацює.</li></ol>
    <form id="kf"><label class="lab">Ключ<input class="field" id="kk" type="password" autocomplete="off" spellcheck="false" placeholder="${AI.key() ? 'ключ збережено' : ''}"></label><p class="row"><button class="btn main">Зберегти й перевірити</button>${AI.key() ? '<button type="button" class="btn ghost" id="kd">Прибрати ключ</button>' : ''}</p></form><p class="note" id="km" role="status"></p>
    <ul class="plain"><li>Ключ лишається в цьому браузері й передається тільки в Google. Ні у файл, ні в базу він не потрапляє.</li><li>Не давай свій ключ іншим: нехай кожен зробить собі власний.</li></ul>`;
  app().innerHTML = `<section>${band(`<h1>Живий ШІ</h1><p class="lead">З ним бот розуміє будь-які відповіді, а після розмови пояснює твої помилки.</p>${sh ? `<p class="row"><button class="btn start" id="ao">${AI.ok() === '1' ? 'Вимкнути' : 'Увімкнути'}</button></p>${AI.ok() === '1' ? '' : `<label class="agree"><input type="checkbox" id="ac"><span>${AIWHO} Такі умови Google.</span></label>`}` : ''}`)}<div class="page">
    <h2>Що варто знати</h2><ul class="plain"><li>${AINOTE}</li><li>Є денний ліміт повідомлень${sh ? ', один на всіх, хто користується застосунком' : ''}. Якщо він скінчиться, можна говорити з простим ботом. Платити ніколи не доведеться.</li></ul>
    ${sh ? `<details class="script" ${AI.key() ? 'open' : ''}><summary>Додати власний ключ, якщо спільного ліміту бракує</summary>${own}</details>` : `<h2>Як підключити</h2>${own}`}</div></section>`;
  if ($('#ao')) $('#ao').onclick = () => { const on = AI.ok() !== '1'; if (on && !$('#ac').checked) { $('#ac').focus(); return toast('Спершу постав позначку під кнопкою.'); } AI.setOk(on); aiScreen(); toast(on ? 'Живий ШІ увімкнено.' : 'Живий ШІ вимкнено.'); };
  $('#kf').onsubmit = async e => { e.preventDefault(); const v = $('#kk').value.trim(), old = AI.key(), ok0 = AI.ok(); if (!v) return; AI.setKey(v); $('#km').textContent = 'Перевіряю…';
    try { if (sh) AI.setOk(0); await AI.ask('Reply with one word.', [{me: 1, t: 'Say hello.'}]); if ($('#km')) { $('#km').textContent = 'Працює! Можна починати розмову.'; $('#kk').value = ''; } }
    catch (x) { const t = AI.why(x); if (!/^(429|net|5\d\d|empty|404)$/.test(x.message)) AI.setKey(old); if ($('#km')) $('#km').textContent = t; }
    if (sh && ok0 === '1') AI.setOk(1); };
  if ($('#kd')) $('#kd').onclick = () => { AI.setKey(''); aiScreen(); toast('Ключ прибрано з цього браузера.'); };
}

/* ---------- мікрофон ---------- */
function micOnce(fn, ai) {
  const key = ai ? MICAI : 'english-app-mic'; let ok; try { ok = localStorage.getItem(key); } catch (_) {}
  if (ok) return fn();
  sheet('<h2>Мікрофон</h2><p>' + (ai ? 'Під час дзвінка твої репліки записуються й ідуть у Google, щоб ШІ тебе почув. У застосунку лишається тільки текст розмови, самі записи не зберігаються.' : 'Розпізнає мовлення сам браузер. Chrome і Edge для цього надсилають запис голосу на свої сервери. Сам застосунок твого голосу нікуди не передає.') + '</p><p class="row"><button class="btn main" id="mo">Зрозуміло, увімкнути</button><button class="btn ghost" data-act="close-sheet">Не зараз</button></p>');
  $('#mo').onclick = () => { try { localStorage.setItem(key, '1'); } catch (_) {} closeSheet(); fn(); };
}
const micErr = e => e === 'not-allowed' || e === 'service-not-allowed' ? 'Браузер не дозволив мікрофон. Увімкни його в налаштуваннях сайту.' : e === 'no-speech' ? 'Нічого не почулося. Спробуй ще раз.' : e === 'network' ? 'Розпізнавання зараз недоступне. Напиши відповідь.' : 'Мікрофон не спрацював. Напиши відповідь.';

/* ---------- файл із прогресом ---------- */
function exportFile() {
  const a = document.createElement('a'), blob = new Blob([JSON.stringify({app: 'english-daily', v: 1, saved: dayKey(), profile: P(), log: Log.list().map(({u, ...e}) => e)})], {type: 'application/json'});
  a.href = URL.createObjectURL(blob); a.download = `english-${P().name.replace(/[^\p{L}\p{N}]+/gu, '-')}-${dayKey()}.json`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); toast('Файл збережено в завантаження.');
}
function cleanProfile(p) { // файл або хмара: лишаємо тільки те, що розуміємо
  const base = newProfile(p.name.slice(0, 24)), q = {...base, ...p, set: {...base.set, ...p.set}}; if (!/^p[a-z0-9]+$/.test(q.id)) q.id = base.id;
  if (q.level != null && !/^(A1|A2|B1|B2|C1)\+?$/.test(q.level)) q.level = null;
  for (const k of ['weak', 'tests']) if (!Array.isArray(q[k])) q[k] = []; q.weak = q.weak.filter(x => GRID[x]);
  for (const k in q.gram) if (!GRID[k]) delete q.gram[k]; else q.gram[k].score = +q.gram[k].score || 0;
  for (const k in q.cards) { const c = q.cards[k]; if (!c || !/^\d{4}-\d\d-\d\d$/.test(c.due)) delete q.cards[k]; else for (const n of ['s', 'ok', 'bad', 'run']) c[n] = +c[n] || 0; }
  for (const t of q.tests) { t.level = String(t.level).slice(0, 3); t.day = String(t.day).slice(0, 10); }
  return q;
}
function importText(txt) {
  let p, lg; try { const d = JSON.parse(txt); lg = d.log; if (d.app !== 'english-daily') throw 0; p = d.profile; if (!p || typeof p.name !== 'string' || typeof p.cards !== 'object') throw 0; } catch (_) { toast('Це не файл із прогресом цього застосунку.'); return; }
  const q = cleanProfile(p); delete q.uid; delete q.base; q.at = Date.now();
  const put = () => { if (old?.uid) { q.uid = old.uid; q.base = old.base; } if (Array.isArray(lg)) Log.merge(q.id, lg, 1); if (Log.box(q.id).v.length) q.logged = 1; DB.profiles[q.id] = q; DB.cur = q.id; if (DB.gone) delete DB.gone[q.id]; Store.save(); toast('Прогрес відновлено.'); location.hash = '#/today'; route(); };
  const old = DB.profiles[q.id];
  old ? confirmBox(`Профіль «${esc(old.name)}» уже є. Замінити його прогрес тим, що у файлі (збережено ${esc(String(JSON.parse(txt).saved || '').slice(0, 10))})?`, 'Замінити', put) : put();
}
function importFile() { const i = document.createElement('input'); i.type = 'file'; i.accept = '.json,application/json'; i.onchange = async () => { if (i.files[0]) importText(await i.files[0].text()); }; i.click(); }

/* ---------- події ---------- */
const ACT = {
  quit() { if (!S) return; confirmBox('Вийти із заняття? Усе, на що ти вже відповів(-ла), збережено.', 'Вийти', () => { logSession(S, 1); S = null; Voice.stop(); location.hash = '#/today'; route(); }); },
  'quit-test'() { Voice.stop(); document.body.classList.remove('focus'); location.hash = '#/today'; },
  'cloud-in'() { Cloud.login(); }, 'cloud-out'() { Cloud.logout(); }, 'cloud-link'() { Cloud.link(); },
  'close-sheet': closeSheet, 'set-level': levelSheet, day() { location.hash = '#/lesson'; },
  test() { if (P().skills && !P().draft) confirmBox('Тест займе приблизно 20–25 хвилин. Попередній результат збережеться в історії.', 'Почати', () => location.hash = '#/test'); else location.hash = '#/test'; },
  deep() { location.hash = '#/deep'; }, 'add-word': addWordSheet, export: exportFile, import: importFile,
  who() { DB.cur = null; Store.save(); history.replaceState(null, '', '#/'); welcome(); },
  'del-prof'() { confirmBox(`Видалити профіль «${esc(P().name)}» разом з усім прогресом${P().uid && P().uid === Cloud.uid ? ', і тут, і в хмарі' : ''}? Повернути його можна буде лише з файлу.`, 'Видалити', () => { Cloud.drop(P()); delete DB.profiles[DB.cur]; DB.cur = null; Store.save(); history.replaceState(null, '', '#/'); welcome(); }); }
};
let hold, held = false, hx = 0, hy = 0;
function sentenceOf(w) { const t = w.closest('.en')?.textContent || ''; if (t.includes('___')) return ''; const s = (t.match(/[^.!?]+[.!?]*/g) || []).find(x => x.includes(w.textContent)) || ''; return s.trim().split(/\s+/).length >= 3 && s.length < 160 ? s.trim() : ''; }
const canLook = w => w && P() && !w.closest('.testing');
document.addEventListener('pointerdown', e => { held = false; const w = e.target.closest?.('w'); if (!canLook(w)) return; hx = e.clientX; hy = e.clientY; hold = setTimeout(() => { held = true; if (navigator.userActivation?.hasBeenActive) navigator.vibrate?.(12); wordSheet(w.textContent, sentenceOf(w)); }, 420); });
document.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - hx, e.clientY - hy) > 10) clearTimeout(hold); });
for (const k of ['pointerup', 'pointercancel', 'scroll']) document.addEventListener(k, () => clearTimeout(hold), true);
document.addEventListener('contextmenu', e => { if (canLook(e.target.closest?.('w'))) e.preventDefault(); });
document.addEventListener('click', e => {
  if (held) { held = false; e.preventDefault(); e.stopPropagation(); return; }
  const t = e.target, b = t.closest('[data-say],[data-act],[data-deep],[data-word]');
  if (b) {
    if (b.dataset.say) { e.preventDefault(); return Voice.say(b.dataset.say, {slow: !!b.dataset.slow}); }
    if (b.dataset.act) return ACT[b.dataset.act]?.();
    if (b.dataset.deep) { const id = b.dataset.deep, on = !P().cards[id]?.deep; SRS.setDeep(id, on); toast(on ? 'Тепер це слово траплятиметься частіше.' : 'Слово повернулося до звичайного розкладу.'); if (b.classList.contains('deep')) refreshRows(); else b.replaceWith('Додано в поглиблене вивчення.'); return; }
    return wordSheet(b.dataset.word, '');
  }
  const w = t.closest('w'); if (canLook(w) && !t.closest('button,a,summary,label')) wordSheet(w.textContent, sentenceOf(w));
}, true);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#sheet').hidden) return closeSheet();
  if (!$('#sheet').hidden || e.ctrlKey || e.metaKey || e.altKey) return;
  if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if (/^[1-4]$/.test(e.key)) { const o = [...document.querySelectorAll('.opts')].pop()?.querySelectorAll('.opt')[e.key - 1]; if (o && !o.disabled) o.click(); }
  if (e.key === 'Enter' && e.target.tagName !== 'BUTTON' && e.target.tagName !== 'A') $('#go')?.click();
});

/* ---------- маршрути ---------- */
function route() {
  const [a, b] = location.hash.replace(/^#\/?/, '').split('/');
  closeSheet(); Voice.stop(); Call.close(); if (P()) { logSession(S, 1); logTalk(C, 1); logGame(G, 1, '', G && [...G.miss]); } S = null; C = null; recDrop(); if (G) { clearInterval(G.tm); G = null; }
  if (!P()) return welcome();
  document.body.classList.remove('focus'); nav({start: 'today', level: 'me', settings: 'me', history: 'me', result: 'me', ai: 'talk', grammar: 'train', lesson: 'today', errors: 'train', repeat: 'train', mytext: 'train', gram: 'train', read: 'train', listen: 'train', write: 'train', game: 'train', deep: 'words', done: 'today'}[a] || a || 'today'); window.scrollTo(0, 0);
  const back = h => s => { endScreen(s, 'Готово'); };
  const R = {
    today: todayScreen, start: startScreen, words: wordsScreen, train: trainScreen, me: meScreen, history: historyScreen, result() { resultScreen(b); }, settings: settingsScreen, ai: aiScreen, level: levelScreen, test: startTest,
    lesson() { dailyTasks().length ? startDay() : (location.replace('#/today')); },
    deep() { const ids = Object.keys(P().cards).filter(id => P().cards[id].deep && wordOf(id)); if (!ids.length) return location.replace('#/words'); const T = []; for (const id of shuffle(ids).slice(0, 8)) T.push({k: 'gap', id, rate: P().cards[id].due <= dayKey() ? 1 : 0}); for (const id of shuffle(ids).slice(0, 8)) T.push({k: pick(['gaptype', 'build', 'dictate']), id}); T.push({k: 'compose', id: pick(ids)}); runSession({log: ['deep'], tasks: T, end: back()}); },
    grammar: grammarScreen, gram() { if (/^mix-/.test(b) && LV.includes(b.slice(4))) return runSession({log: ['gram', b], tasks: mixTasks(b.slice(4)), end: back()}); if (!GRID[b]) return location.replace('#/grammar'); runSession({log: ['gram', b], tasks: grammarTasks(b, 8), end: back()}); },
    read() { const r = DATA.reading.find(x => x.id === b); if (!r) return location.replace('#/train'); runSession({log: ['read', b], tasks: [{k: 'text', r}, {k: 'write', task: r.write, l: r.l}], end: back()}); },
    listen() { const r = DATA.listening.find(x => x.id === b); if (!r) return location.replace('#/train'); runSession({log: ['listen', b], tasks: [{k: 'text', r, audio: 1}], end: back()}); },
    write() { const x = parseLines(DATA.writing)[+b]; if (!x) return location.replace('#/train'); runSession({log: ['write', x[1]], tasks: [{k: 'write', l: x[0], task: x[1], sample: x[2]}], end: back()}); },
    errors: errsScreen, repeat: startRepeat, mytext() { mytextScreen(b); },
    talk() { b ? startTalk(b) : talkList(); }, game() { startGame(b); }, done: todayScreen
  };
  (R[a] || todayScreen)();
}
window.addEventListener('hashchange', route);
window.addEventListener('storage', e => { if (e.key === KEY && !S && !C && !G) { Store.load(); if (!document.body.classList.contains('focus')) route(); } });
Store.load(); Store.backup(); Voice.init(); route(); Cloud.start();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
navigator.storage?.persist?.().catch?.(() => {});
