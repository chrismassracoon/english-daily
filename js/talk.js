/* Розмови: вбудований бот за сценарієм і живий ШІ, якщо є ключ */
'use strict';
let C = null;
function talkList() {
  const li = Math.max(0, LV.indexOf((P().level || 'A2').slice(0, 2)));
  app().innerHTML = `<section>${band('<h1>Розмова</h1><p class="lead">Вибери ситуацію й відповідай англійською. Наприкінці буде розбір помилок.</p>')}<div class="page">
    <div class="tabs how" role="group" aria-label="Як говорити">${[['Писати', 0], ['Голосом, як дзвінок', 1]].map(([t, v]) => `<button aria-pressed="${!!P().set.call === !!v}" data-how="${v}">${t}</button>`).join('')}</div>
    ${chg([{id: 'free', name: 'Вільна розмова', l: '', role: 'Про вихідні, фільми, подорожі й плани.'}, ...DATA.dialogs].map(d => ['#/talk/' + d.id, `${d.name}<small>${d.role}</small>`, `${d.l || 'будь-який'}${P().done['t-' + d.id] ? ' · пройдено' : ''}`]))}
    <div class="aibox">${AI.on() ? '<b>Живий ШІ увімкнено.</b> Бот розуміє будь-які відповіді й розбирає помилки детально. <a href="#/settings">Налаштування</a>' : '<b>Зараз працює простий бот.</b> Він розуміє відповіді в межах ситуації. Щоб говорити про що завгодно, увімкни живий ШІ від Google, це безкоштовно. <a href="#/ai">Увімкнути</a>'}</div></div></section>`;
  app().querySelectorAll('[data-how]').forEach(b => b.onclick = () => { P().set.call = +b.dataset.how; Store.save(); talkList(); });
}
function startTalk(id, mode, voice) {
  const free = id === 'free', d = free ? {id, name: 'Вільна розмова', role: 'Просто поговоримо. Відповідай повними реченнями.', ai: 'a friendly, curious person having a casual chat with the learner; ask about weekends, films, games, travel, food or plans'} : DATA.dialogs.find(x => x.id === id);
  if (!d) return location.replace('#/talk');
  if (!mode && AI.asks()) return aiAsk(() => startTalk(id, null, voice));
  C = {d, free, ai: mode ? mode === 'ai' : !!AI.on(), log: [], node: d.start, slots: {}, miss: 0, hints: 0, qs: shuffle(DATA.freeTalk).slice(0, 5), qi: 0, fu: 0, over: false, t0: Date.now()};
  if (voice == null) voice = P().set.call;
  if (voice && !Call.can(C.ai)) { toast(C.ai ? 'Цей браузер не дає доступу до мікрофона, тому розмова буде письмовою.' : 'Простий бот не чує голосу в цьому браузері. Увімкни живий ШІ або пиши.'); voice = 0; }
  if (voice) return Call.view();
  chatView(); firstLine();
}
function firstLine() { if (C.ai) aiTurn(); else botSay(C.free ? 'Hi! Let\'s have a little chat. ' + C.qs[0].q : C.d.nodes[C.node].b); }
function chatView() {
  const {d} = C; document.body.classList.add('focus');
  app().innerHTML = `<section class="chat"><header class="runbar"><a class="icon" href="#/talk" aria-label="Вийти з розмови">${ICON.close}</a><div class="chatname"><b>${d.name}</b><span>${C.ai ? 'живий ШІ' : 'простий бот'}</span></div>${Call.can(C.ai) ? `<button class="icon" id="tocall" aria-label="Говорити голосом" title="Говорити голосом">${ICON.phone}</button>` : ''}<button class="btn small" id="fin">Завершити</button></header>
    <div class="msgs" id="msgs" aria-live="polite"><p class="role">${d.role}</p></div>
    <div class="hintbox" id="hintbox" hidden></div>
    <form class="say" id="say"><button type="button" class="btn ghost small" id="hint">Підказка</button>${SR ? `<button type="button" class="icon" id="mic" aria-label="Сказати вголос">${ICON.mic}</button>` : ''}<textarea id="txt" rows="1" lang="en" autocomplete="off" placeholder="English…" aria-label="Твоя відповідь англійською"></textarea><button class="icon send" aria-label="Надіслати">${ICON.send}</button></form></section>`;
  $('#say').onsubmit = e => { e.preventDefault(); sendMsg(); };
  $('#txt').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); e.stopPropagation(); sendMsg(); } };
  $('#txt').oninput = e => { e.target.style.height = 'auto'; e.target.style.height = Math.min(120, e.target.scrollHeight) + 'px'; };
  $('#hint').onclick = showHint; $('#fin').onclick = () => C.log.some(m => m.me) ? endTalk() : (location.hash = '#/talk');
  if (SR) $('#mic').onclick = () => micOnce(() => { Voice.stop(); $('#mic').classList.add('live'); listen(l => { const t = $('#txt'); t.value = (t.value + ' ' + l[0]).trim(); t.oninput({target: t}); }, e => { $('#mic')?.classList.remove('live'); if (e) toast(micErr(e)); }); });
  C.log.forEach(m => bubble(m.t, m.me)); if ($('#tocall')) $('#tocall').onclick = () => { if (C.busy) return toast('Зачекай на відповідь.'); Voice.stop(); P().set.call = 1; Store.save(); Call.view(true); };
}
function bubble(t, me) {
  const m = document.createElement('div'); m.className = 'msg ' + (me ? 'me' : 'bot');
  m.innerHTML = en(t) + (me ? '' : spk(t)); $('#msgs').append(m); m.scrollIntoView({block: 'end'}); $('#msgs').scrollTop = 1e9; return m;
}
function botSay(t, quiet) { const out = C.slots?.name ? t.replace(', ' + C.slots.name + '!', '!') : t; C.log.push({me: 0, t}); bubble(t); if (Call.k) Call.say(out); else if (!quiet) Voice.say(out); $('#hintbox').hidden = true; if (matchMedia('(min-width:800px)').matches) $('#txt')?.focus(); }
function sendMsg() {
  const t = $('#txt').value.trim(); if (!t || C.busy || C.over) return;
  if (/[а-яіїєґ]{3}/i.test(t)) { toast('Спробуй англійською. Якщо важко, натисни «Підказка».'); return; }
  Voice.stop(); $('#txt').value = ''; $('#txt').style.height = 'auto';
  C.log.push({me: 1, t, node: C.ai ? null : C.node}); bubble(t, 1); logDay('said');
  if (C.ai) return aiTurn();
  C.busy = 1; const c = C; setTimeout(() => { if (C !== c) return; C.busy = 0; C.free ? freeReply(t) : botReply(t); }, 450);
}
function botReply(t) {
  const d = C.d, n = d.nodes[C.node], low = t.toLowerCase().replace(/[’‘]/g, "'").trim(), words = low.split(/\s+/).length;
  const fill = s => s.replace(/\{(\w+)\}/g, (_, k) => C.slots[k] || '').replace(/ ,/g, ',');
  const go = (k, pre) => {
    C.miss = 0; if (k === 'END') { botSay(fill(pre || 'Goodbye!')); return finishSoon(); }
    C.node = k; botSay(fill((pre ? pre + ' ' : '') + d.nodes[k].b));
  };
  for (const [re, next, pre] of n.x || []) {
    const m = low.match(re); if (!m) continue;
    for (const [k, v] of Object.entries(m.groups || {})) if (v) C.slots[k] = k === 'name' ? v[0].toUpperCase() + v.slice(1) : v;
    return go(next, pre);
  }
  if (/\b(repeat|pardon|say that again|don't understand|do not understand|what does .* mean|slower)\b|^(sorry|what)\??$/.test(low)) { botSay('Sure, no problem. ' + fill(n.b)); return; }
  if (n.any) {
    if (n.min && words < n.min && !C.miss) { C.miss = 1; botSay(pick(['Could you tell me a bit more?', 'Interesting. Can you say a little more about that?'])); return; }
    return go(n.any, pick(['I see.', 'Right.', 'Okay.']).replace(/^/, n.any === 'job' || n.any === 'quiet' ? '' : ''));
  }
  C.miss++;
  botSay(C.miss === 1 ? 'Sorry, I didn\'t quite get that. ' + fill(n.b) : 'Hmm, let me ask again. ' + fill(n.b));
  if (C.miss >= 2) showHint();
}
function freeReply(t) {
  const words = t.split(/\s+/).length, low = t.toLowerCase(), q = C.qs[C.qi];
  const react = /\b(sad|ill|sick|bad|died|lost|terrible|awful|tired)\b/.test(low) ? 'Oh, I\'m sorry to hear that.' : /\b(love|great|amazing|best|fun|happy|beautiful|wonderful|favourite)\b/.test(low) ? pick(['That sounds wonderful!', 'I love your enthusiasm!']) : /\b(no|never|nothing|don't|didn't)\b/.test(low) ? pick(['Fair enough.', 'I understand.']) : pick(['Interesting!', 'I see.', 'That\'s nice.']);
  if (/\?\s*$/.test(t) && words < 9 && !C.fu) { botSay('Good question! I\'m only a simple bot, so your answer is more interesting than mine. What about you?'); C.fu = 1; return; }
  if (words < 4 && C.fu < 1) { C.fu = 1; botSay(react + ' Can you tell me why, in a full sentence?'); return; }
  if (C.fu < 2) { C.fu = 2; botSay(react + ' ' + q.f); return; }
  C.qi++; C.fu = 0;
  if (C.qi >= C.qs.length) { botSay(react + ' It was really nice talking to you. See you next time!'); return finishSoon(); }
  botSay(react + ' Let\'s talk about something else. ' + C.qs[C.qi].q);
}
function finishSoon() { C.over = true; if (Call.k) return; $('#say').innerHTML = '<button type="button" class="btn main" id="rep2">Показати розбір</button>'; $('#rep2').onclick = endTalk; }
async function aiTurn() {
  const c = C, lv = P().level || 'A2+'; c.busy = 1;
  const w = document.createElement('div'); w.className = 'msg bot wait'; w.textContent = '…'; $('#msgs').append(w); w.scrollIntoView({block: 'end'});
  try {
    const t = await AI.ask(`You are ${c.d.ai}. This is a role-play for a Ukrainian learner of English, level ${lv}. Situation: ${c.d.name}. Stay in role. Reply ONLY in natural English suitable for ${lv}, 1-3 short sentences, and keep the conversation moving, usually with one question. Do not correct mistakes during the chat and do not use markdown or emoji. If the learner writes something unclear, ask politely. When the conversation has reached a natural end (usually after 8-12 replies), say goodbye and add [END] at the very end.`,
      [{me: 1, t: '(The conversation begins. Say your first line.)'}, ...c.log]);
    if (C !== c || !$('#msgs')) return; w.remove(); c.busy = 0;
    const end = /\[END\]/.test(t); botSay(t.replace(/\[END\]/g, '').replace(/\*/g, '').trim()); if (end) finishSoon();
  } catch (e) {
    if (C !== c || !$('#msgs')) return; w.remove(); c.busy = 0;
    const m = document.createElement('div'); m.className = 'role'; m.innerHTML = `<p>${AI.why(e)}</p><button class="btn small" id="again">Ще раз</button> <button class="btn small" id="simple">Продовжити з простим ботом</button>`; $('#msgs').append(m); m.scrollIntoView({block: 'end'});
    $('#again').onclick = () => { m.remove(); aiTurn(); }; $('#simple').onclick = () => startTalk(c.d.id, 'bot');
  }
}
async function showHint() {
  const h = $('#hintbox'); if (!h) return; if (!h.hidden && C.miss < 2) { h.hidden = true; return; }
  C.hints++; h.hidden = false;
  const list = ex => ex.map(e => `<p>${en(e)} ${spk(e)}</p>`).join('');
  if (C.ai) {
    h.innerHTML = '<p>Думаю…</p>'; const c = C;
    try { const r = await AI.ask(`Help a Ukrainian learner of English (level ${P().level || 'A2+'}) who is stuck in this role-play: ${c.d.role}. Suggest two different short natural replies the learner could say next. Reply ONLY with JSON {"idea":string (Ukrainian, one short sentence),"replies":[string,string]}.`, [{me: 1, t: c.log.map(m => (m.me ? 'Learner: ' : 'Partner: ') + m.t).join('\n')}], true);
      if (C === c && $('#hintbox')) h.innerHTML = `<p class="uk">${esc(r.idea)}</p>` + list((r.replies || []).slice(0, 2).map(String)); } catch (e) { if ($('#hintbox')) h.innerHTML = `<p>${AI.why(e)}</p>`; }
    return;
  }
  const n = C.free ? {hint: C.fu === 2 ? 'Відповідай одним-двома реченнями.' : C.qs[C.qi].uk, ex: []} : C.d.nodes[C.node];
  h.innerHTML = `<p class="uk">${esc(n.hint)}</p>` + list(n.ex);
  $('#msgs').scrollTop = 1e9;
}
/* розбір після розмови */
async function endTalk() {
  const c = C, mine = c.log.filter(m => m.me); Voice.stop(); Call.close(); C = {over: true}; const li = logTalk(c);
  P().done['t-' + c.d.id] = dayKey(); logDay('talk');
  document.body.classList.remove('focus');
  const page = inner => { app().innerHTML = `<section>${band(`<p class="tag">${c.d.name}</p><h1>Розбір розмови</h1>`)}<div class="page">${inner}<p class="row"><a class="btn main" href="#/talk">До розмов</a><button class="btn ghost" id="rt">Ще раз цю ситуацію</button></p></div></section>`; $('#rt').onclick = () => startTalk(c.d.id); window.scrollTo(0, 0); };
  let note = '';
  if (c.ai && AI.on()) {
    page('<p class="lead">Перечитую розмову…</p>');
    try {
      const r = await AI.ask(`You are an English teacher. A Ukrainian learner (level ${P().level || 'A2+'}) had this role-play: ${c.d.role}. Analyse ONLY the learner's lines. ${c.voice ? 'The lines were transcribed from speech, so ignore spelling, punctuation and capital letters.' : 'Ignore missing capital letters and final full stops.'} Reply ONLY with JSON {"summary":string,"errors":[{"was":string,"better":string,"why":string}],"natural":[{"was":string,"better":string}],"phrases":[{"en":string,"uk":string}]}. summary and why: simple Ukrainian, short. errors: real mistakes only, most important first, at most 6. natural: up to 3 correct lines that could sound more natural. phrases: 3-4 useful phrases for this situation with Ukrainian translation.`, [{me: 1, t: c.log.map(m => (m.me ? 'Learner: ' : 'Partner: ') + m.t).join('\n')}], true);
      Errs.ai(r.errors); if (li) Log.edit(li, {ai: {summary: String(r.summary || ''), errors: (Array.isArray(r.errors) ? r.errors : []).slice(0, 6)}});
      if (location.hash.indexOf('#/talk') !== 0) return; const ph = (r.phrases || []).slice(0, 4).filter(x => x.en && x.uk);
      page(`<p class="lead">${esc(r.summary)}</p>${r.errors?.length ? `<h2>Помилки і як краще</h2>${errList(r.errors)}` : ''}${r.natural?.length ? `<h2>Можна природніше</h2><ul class="errs">${r.natural.slice(0, 3).map(e => `<li><span class="en" lang="en">${esc(e.was)}</span><ins>${en(e.better || '')}</ins></li>`).join('')}</ul>` : ''}${phraseList(ph)}`);
      return bindPhrases(ph);
    } catch (e) { note = `<p class="note">${AI.why(e)} Ось простіший розбір.</p>`; if (location.hash.indexOf('#/talk') !== 0) return; }
  }
  const bad = mine.map(m => ({m, e: lint(m.t)})).filter(x => x.e.length), nodes = c.d.nodes || {}; mine.forEach(m => Errs.text(m.t));
  const used = [...new Set(mine.map(m => m.node).filter(Boolean))], short = mine.filter(m => m.t.split(/\s+/).length <= 2).length;
  page(note + `<p class="lead">${plural(mine.length, 'репліка', 'репліки', 'реплік')}. ${bad.length ? 'Ось що варто поправити:' : 'Типових помилок не видно. Чудово!'}</p>
    ${bad.length ? `<h2>Помилки і як краще</h2><ul class="errs">${bad.map(({m, e}) => `<li>${hl(m.t, e)}${better(m.t) ? `<ins>${en(better(m.t))}</ins>` : ''}${e.map(x => `<p>${esc(x.msg)}</p>`).join('')}${m.node && nodes[m.node] ? `<p>Природний варіант: ${en(nodes[m.node].ex[0])} ${spk(nodes[m.node].ex[0])}</p>` : ''}</li>`).join('')}</ul>` : ''}
    ${short > 2 ? '<p class="why">Багато відповідей з одного-двох слів. Спробуй наступного разу повними реченнями: так швидше звикаєш говорити.</p>' : ''}
    ${used.length ? `<h2>Як ще можна було відповісти</h2><ul class="plain">${used.slice(0, 7).map(k => `<li>${en(nodes[k].ex[nodes[k].ex.length - 1])} ${spk(nodes[k].ex[nodes[k].ex.length - 1])}</li>`).join('')}</ul>` : ''}
    ${AI.on() ? '' : '<p class="hint">Простий бот бачить лише типові помилки. Живий ШІ розбирає кожне речення: <a href="#/ai">увімкнути</a>.</p>'}`);
}
function hl(t, errs) { let h = esc(t); for (const e of errs) { const b = esc(e.bit); const i = h.indexOf(b); if (i >= 0 && !h.slice(Math.max(0, i - 6), i).includes('<del>')) h = h.slice(0, i) + '<del>' + b + '</del>' + h.slice(i + b.length); } return `<span class="en" lang="en">${h}</span>`; }
const phraseList = ph => ph.length ? `<h2>Корисні фрази</h2><ul class="plain phr">${ph.map((x, i) => `<li><span>${en(x.en)} ${spk(x.en)}<br><span class="uk">${esc(x.uk)}</span></span><button class="btn small" data-ph="${i}">Вчити</button></li>`).join('')}</ul>` : '';
function bindPhrases(ph) { app().querySelectorAll('[data-ph]').forEach(b => b.onclick = () => { const x = ph[+b.dataset.ph]; addOwn(x.en.replace(/[.!]$/, ''), x.uk, '', ''); b.textContent = 'Додано'; b.disabled = true; }); }
