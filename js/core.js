/* Основа: дані, збереження прогресу, розклад повторень, словник, голос, перевірка тексту, живий ШІ */
'use strict';
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.random() * a.length | 0];
const plural = (n, one, few, many) => { const a = n % 10, b = n % 100; return n + ' ' + (a === 1 && b !== 11 ? one : a >= 2 && a <= 4 && (b < 12 || b > 14) ? few : many); };
const LV = ['A1', 'A2', 'B1', 'B2', 'C1'];
const POS = {n:'іменник', v:'дієслово', pv:'фразове дієслово', adj:'прикметник', adv:'прислівник', ph:'фраза', my:'моє слово'};

/* ---------- дати ---------- */
const dayKey = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const addDays = (key, n) => { const [y, m, d] = key.split('-').map(Number); return dayKey(new Date(y, m - 1, d + n)); };
const diffDays = (a, b) => Math.round((new Date(b + 'T12:00') - new Date(a + 'T12:00')) / 864e5);

/* ---------- розбір даних ---------- */
const WORDS = []; const WORD = {};
const stripB = s => s.replace(/[\[\]]/g, '');
(function () {
  let l = 'A1';
  for (const line of DATA.wordsRaw.split('\n')) {
    if (!line.trim()) continue;
    if (line[0] === '#') { l = line.slice(1).trim(); continue; }
    const [p, en, uk, ex, exuk] = line.split('|');
    const w = {id: en, l, p, en, uk, ex, exuk};
    WORDS.push(w); WORD[w.id] = w;
  }
})();
const GR = DATA.grammarRaw.map(g => ({...g, q: g.q.split('\n').filter(Boolean).map(line => {
  const [body, why] = line.split('//'); const p = body.split('|');
  if (p[0] === 'c') return {k:'c', s:p[1], a:p[2], o:p.slice(2), why};
  if (p[0] === 't') return {k:'t', s:p[1], a:p[2].split(';'), why};
  return {k:'o', s:p[1] + (p[2].endsWith('?') ? '?' : '.'), uk:p[2], why};
})}));
const GRID = Object.fromEntries(GR.map(g => [g.id, g]));
const parseLines = raw => raw.split('\n').filter(x => x.trim()).map(x => x.split('|'));
const splitQ = s => { const p = s.split('|'); return {q:p[0], a:p[1], o:p.slice(1)}; };

/* ---------- збереження ---------- */
const KEY = 'english-app-v1', AIKEY = 'english-app-ai-key';
let DB = {v:1, cur:null, profiles:{}};
const Store = {
  ok: true,
  load() {
    try { const s = localStorage.getItem(KEY); if (s) DB = JSON.parse(s); }
    catch (e) { try { DB = JSON.parse(localStorage.getItem(KEY + '-copy')); } catch (_) {} if (!DB) DB = {v:1, cur:null, profiles:{}}; }
  },
  save() { const p = P(); if (p) p.at = Math.max(Date.now(), (p.at || 0) + 1); this.write(); if (typeof Cloud !== 'undefined' && p && p.uid) Cloud.soon(); },
  write() {
    try { localStorage.setItem(KEY, JSON.stringify(DB)); this.ok = true; }
    catch (e) { this.ok = false; }
  },
  backup() { // раз на день — запасна копія
    try { if (localStorage.getItem(KEY + '-copy-day') !== dayKey()) { const s = localStorage.getItem(KEY); if (s) { localStorage.setItem(KEY + '-copy', s); localStorage.setItem(KEY + '-copy-day', dayKey()); } } } catch (_) {}
  }
};
const newProfile = name => ({id: 'p' + Date.now().toString(36), name, created: dayKey(), level: null, skills: null, weak: [], tests: [], cards: {}, own: {}, gram: {}, done: {}, days: {}, draft: null,
  set: {news: 5, voice: '', rate: 0.95, lookup: true}});
const P = () => DB.profiles[DB.cur];
const wordOf = id => WORD[id] || (P() && P().own[id]);
const allWords = () => WORDS.concat(Object.values(P()?.own || {}));

/* ---------- розклад повторень ---------- */
const STEPS = [1, 3, 7, 16, 35, 80, 160]; // днів до наступної зустрічі
const SRS = {
  card: id => P().cards[id],
  add(id, extra = {}) { if (!P().cards[id]) P().cards[id] = {s: 0, due: addDays(dayKey(), 1), ok: 0, bad: 0, run: 0, add: dayKey(), ...extra}; return P().cards[id]; },
  answer(id, good, soft) {
    const c = this.add(id);
    if (good) {
      c.ok++; c.run++;
      if (!soft) c.s = Math.min(c.s + 1, STEPS.length);
      let gap = STEPS[Math.max(0, c.s - 1)];
      if (soft) gap = Math.min(gap, 2);
      if (c.deep) gap = Math.min(gap, 2);   // поглиблене вивчення: не рідше ніж раз на два дні
      c.due = addDays(dayKey(), gap);
    } else {
      c.bad++; c.run = 0; c.s = Math.max(0, c.s - 2); c.due = addDays(dayKey(), 1);
    }
    c.last = dayKey(); if (c.s >= 4 && !c.got) c.got = c.last; // день, коли слово запам'яталося
    Store.save();
    return c;
  },
  setDeep(id, on) {
    const c = this.add(id); c.deep = on ? 1 : 0;
    if (on) { const t = addDays(dayKey(), 1); if (c.due > t) c.due = t; c.known = 0; }
    else if (c.s > 0) c.due = addDays(c.last || dayKey(), STEPS[c.s - 1]);
    c.run = 0; Store.save();
  },
  know(id) { const c = this.add(id); c.s = 6; c.known = 1; c.due = addDays(dayKey(), 45); c.last = dayKey(); Store.save(); },
  due(day = dayKey()) {
    return Object.entries(P().cards).filter(([id, c]) => c.due <= day && wordOf(id)).sort((a, b) => (b[1].deep || 0) - (a[1].deep || 0) || (a[1].due < b[1].due ? -1 : a[1].due > b[1].due ? 1 : a[1].s - b[1].s)).map(x => x[0]);
  },
  fresh(n) { // нові слова: свої, потім рівень користувача, потроху наступний
    const has = P().cards, li = Math.max(0, LV.indexOf((P().level || 'A2').slice(0, 2)));
    const own = Object.values(P().own).filter(w => !has[w.id]);
    const by = l => seeded(WORDS.filter(w => w.l === LV[l] && !has[w.id]), P().id);
    const main = by(li), next = li < 4 ? by(li + 1) : [], prev = [];
    for (let i = li - 1; i >= 0; i--) prev.push(...by(i));
    const out = own.slice(0, n);
    while (out.length < n) {
      const w = (out.length % 5 === 4 && next.length ? next : main.length ? main : next.length ? next : prev).shift();
      if (!w) break; out.push(w);
    }
    return out.map(w => w.id);
  }
};
function seeded(arr, seed) { // сталий, але не абетковий порядок
  const h = s => { let x = 2166136261; for (const c of s) { x ^= c.charCodeAt(0); x = Math.imul(x, 16777619); } return x >>> 0; };
  return arr.map(w => [h(seed + w.id), w]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
}
const logDay = (k, n = 1) => { const d = P().days[dayKey()] = P().days[dayKey()] || {}; d[k] = (d[k] || 0) + n; Store.save(); };

/* ---------- словник: переклад будь-якого слова ---------- */
const GLOSS = {};
for (const part of (DATA.glossRaw || '').split(/[\n;]/)) { const i = part.indexOf('='); if (i > 0) GLOSS[part.slice(0, i).trim()] = part.slice(i + 1).trim(); }
const IRR = {}; for (const part of (DATA.irregular || '').split(/\s+/)) { const [f, b] = part.split(':'); if (b) IRR[f] = b; }
for (const w of WORDS) if (!w.en.includes(' ') && !GLOSS[w.en]) GLOSS[w.en] = w.uk;
function lemmas(raw) {
  let w = raw.toLowerCase().replace(/[’‘]/g, "'").replace(/^'+|'+$/g, '');
  const out = [w]; const add = x => { if (x && !out.includes(x)) out.push(x); };
  if (IRR[w]) add(IRR[w]);
  if (/'s$|s'$/.test(w)) { w = w.replace(/'s$|'$/, ''); add(w); if (IRR[w]) add(IRR[w]); }
  const dbl = s => /([b-df-hj-np-tvz])\1$/.test(s) ? s.slice(0, -1) : s;
  for (const [re, subs] of [[/ies$/, ['y', 'ie']], [/es$/, ['', 'e']], [/s$/, ['']], [/ied$/, ['y', 'ie']], [/ed$/, ['', 'e']], [/ying$/, ['y', 'ie']], [/ing$/, ['', 'e']], [/iest$/, ['y']], [/est$/, ['', 'e']], [/ier$/, ['y']], [/er$/, ['', 'e']], [/ily$/, ['y']], [/ly$/, ['', 'le']]])
    if (re.test(w)) for (const s of subs) { const b = w.replace(re, s); if (b.length > 1) { add(b); add(dbl(b)); } }
  return out;
}
function lookup(raw) {
  const low = raw.toLowerCase().replace(/[’‘]/g, "'"), own0 = P()?.own[low];
  if (own0) return {en: low, uk: own0.uk, id: low};
  const irr = IRR[low];
  if (irr && GLOSS[irr]) { // left: і «лівий», і форма від leave
    const neg = /n't$|^cannot$/.test(low), full = low.includes("'");
    if (full) return {en: low, uk: (neg ? 'заперечення: не + ' : 'скорочення від ') + irr + ' (' + GLOSS[irr] + ')', id: null, base: irr};
    return GLOSS[low] && low !== irr ? {en: low, uk: GLOSS[low] + '; або форма від ' + irr + ': ' + GLOSS[irr], id: WORD[irr] ? irr : null, base: irr} : {en: irr, uk: GLOSS[irr], id: WORD[irr] || P()?.own[irr] ? irr : null, form: low};
  }
  for (const l of lemmas(raw)) {
    const own = P()?.own[l]; if (own) return {en: l, uk: own.uk, id: l};
    if (GLOSS[l]) return {en: l, uk: GLOSS[l], id: WORD[l] ? l : null, form: low};
  }
  return null;
}
/* англійський текст, де кожне слово можна затиснути */
const en = (t, cls = '') => `<span class="en ${cls}" lang="en">${esc(t).replace(/(&#39;|&amp;|&quot;|&lt;|&gt;)|([A-Za-z]+(?:(?:&#39;|’|-)[A-Za-z]+)*)/g, (m, ent, w) => ent ? ent : `<w>${w}</w>`)}</span>`;

/* ---------- голос ---------- */
/* Готовий текст застосунку озвучено заздалегідь (папка audio). Голос браузера лишається для власних слів і живого ШІ. */
const sayClean = t => String(t).replace(/^[AB]:\s*/, '').replace(/^\(.*?\)\s*…?/, '').replace(/[’‘`]/g, "'").replace(/[“”«»"]/g, '').replace(/\s+/g, ' ').trim();
const sayParts = t => (sayClean(t).replace(/\b(Mr|Mrs|Ms|Dr)\. /g, '$1.\u00a0').match(/[^.!?…]*(?:\.(?=\S)[^.!?…]*)*[.!?…]*\s*/g) || []).map(x => x.trim()).filter(x => /[a-z0-9]/i.test(x));
const sayId = (t, v = 'a') => { let h = 5381, g = 52711; for (const c of v + '|' + t.toLowerCase().replace(/\u00a0/g, ' ').replace(/\.$/, '')) { h = Math.imul(h, 33) ^ c.charCodeAt(0); g = Math.imul(g, 31) + c.charCodeAt(0) | 0; } return (h >>> 0).toString(36) + (g >>> 20).toString(36); };
const REC = {}; (DATA.audio || []).forEach(([pack, ids]) => ids.split(' ').forEach(id => REC[id] = pack));
const PACKS = {}; // пакет: обіцянка із записами
window.AUDIO_PACK = (name, data) => PACKS[name]?.ok(data);
function loadPack(name) {
  if (PACKS[name]) return PACKS[name].p;
  const o = PACKS[name] = {}; o.p = new Promise((ok, no) => { o.ok = ok; const s = document.createElement('script'); s.src = `audio/${name}.js`; s.onload = () => s.remove(); s.onerror = () => { s.remove(); delete PACKS[name]; no(new Error('audio')); }; document.head.append(s); });
  o.p.catch(() => {}); return o.p;
}
const Voice = {
  synth: 'speechSynthesis' in window, on: true, list: [], run: 0, el: typeof Audio === 'undefined' ? null : new Audio(),
  init() {
    if (this.el) { // телефони дозволяють звук лише після дотику, тож «відкриваємо» програвач першим дотиком
      this.el.preservesPitch = this.el.webkitPreservesPitch = true;
      // айфон зараховує дотик лише на touchend / click, тому пробуємо на кожній із цих подій
      const un = () => { if (!this.el.paused) return; this.el.onended = this.el.onpause = this.el.onerror = null; this.el.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; const p = this.el.play(); if (p) p.catch(() => {}); };
      for (const k of ['pointerdown', 'touchend', 'click', 'keydown']) addEventListener(k, un, {once: true, capture: true});
    }
    if (!this.synth) return;
    const f = () => { this.list = speechSynthesis.getVoices().filter(v => /^en[-_]/i.test(v.lang)); };
    f(); speechSynthesis.addEventListener?.('voiceschanged', f);
  },
  main() {
    const want = P()?.set.voice; const L = this.list;
    return L.find(v => v.voiceURI === want) || L.find(v => /natural/i.test(v.name)) || L.find(v => /google uk english female|samantha/i.test(v.name)) || L.find(v => /en[-_]GB/i.test(v.lang)) || L[0];
  },
  plan(text) { // [{t, v, id, gap}]: що і яким голосом сказати
    const out = [];
    (Array.isArray(text) ? text : [text]).forEach((line, n) => { const n0 = out.length;
      const v = /^B:/.test(line) ? 'b' : 'a', whole = sayClean(line); if (!whole) return;
      const ids = (x => x.every(y => REC[y.id]) ? x : [{t: whole, v}])(sayParts(line).map(t => ({t, v, id: sayId(t, v)})));
      if (REC[sayId(whole, v)]) out.push({t: whole, v, id: sayId(whole, v), gap: 350}); else { out.push(...ids.map(x => ({...x, gap: 60}))); if (out.length) out[out.length - 1].gap = 350; }
      for (let i = n0; i < out.length; i++) out[i].n = n;
    });
    return out;
  },
  preload(texts) { for (const t of texts) for (const x of this.plan(t)) if (x.id) loadPack(REC[x.id]).catch(() => {}); },
  async say(text, {slow, done, on} = {}) {
    this.stop(); const me = this.run, q = this.plan(text), rate = (P()?.set.rate || 0.95) / 0.95 * (slow ? 0.75 : 1);
    for (const [i, x] of q.entries()) {
      let ok = false; on?.(x.n);
      if (x.id && this.el) try { const d = (await loadPack(REC[x.id]))[x.id]; if (me !== this.run) return; await this.play(d, rate); ok = true; } catch (_) {}
      if (me !== this.run) return;
      if (!ok) await this.speak(x.t, x.v, rate * 0.95);
      if (i < q.length - 1) await new Promise(r => setTimeout(r, x.gap));
      if (me !== this.run) return;
    }
    done?.();
  },
  play(b64, rate) {
    return new Promise((ok, no) => { const a = this.el; a.onended = a.onpause = () => ok(); a.onerror = () => no(new Error('play')); a.src = 'data:audio/mpeg;base64,' + b64; a.defaultPlaybackRate = a.playbackRate = rate; a.play().catch(no); });
  },
  speak(t, v, rate) {
    if (!this.synth) return Promise.resolve();
    return new Promise(ok => {
      const u = new SpeechSynthesisUtterance(t), A = this.main(), fem = /female|hazel|zira|susan|jenny|sonia|aria/i, B = v === 'b' && A && (this.list.find(x => x.name !== A.name && fem.test(x.name) !== fem.test(A.name)) || this.list.find(x => x.name !== A.name));
      u.lang = 'en-GB'; const w = B || A; if (w) { u.voice = w; u.lang = w.lang; } u.rate = rate; u.onend = u.onerror = () => ok(); speechSynthesis.speak(u);
    });
  },
  stop() { this.run++; if (this.synth) speechSynthesis.cancel(); if (this.el && !this.el.paused) { this.el.onended = this.el.onpause = null; this.el.pause(); } }
};
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function listen(onText, onEnd) {
  const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 3; let got = false;
  r.onresult = e => { got = true; onText([...e.results[0]].map(x => x.transcript)); };
  r.onerror = e => { got = true; onEnd(e.error); }; r.onend = () => { if (!got) onEnd('no-speech'); else onEnd(); };
  r.start(); return r;
}

/* ---------- порівняння відповідей ---------- */
const CONTR = [[/\bcan't\b|\bcannot\b/g, 'can not'], [/\bwon't\b/g, 'will not'], [/\bshan't\b/g, 'shall not'], [/n't\b/g, ' not'], [/\b(i)'m\b/g, '$1 am'], [/'re\b/g, ' are'], [/'ve\b/g, ' have'], [/'ll\b/g, ' will'], [/\blet's\b/g, 'let us'], [/\b(he|she|it|that|there|what|where|who|how|here)'s\b/g, '$1 is']];
function norm(s) {
  s = String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ');
  for (const [a, b] of CONTR) s = s.replace(a, b);
  return s.replace(/[^a-z0-9' -]/g, ' ').replace(/-/g, ' ').replace(/\s+/g, ' ').trim();
}
const same = (a, b) => norm(a) === norm(b);
function dist(a, b) { const d = Array.from({length: b.length + 1}, (_, i) => i); for (let i = 1; i <= a.length; i++) { let p = i - 1; d[0] = i; for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, p + (a[i - 1] === b[j - 1] ? 0 : 1)); p = t; } } return d[b.length]; }
const tileParts = s => s.replace(/[.!?]+(?=\s|$)|,(?=\s|$)|["«»()]/g, '').trim().split(/\s+/);
const near = (a, b) => { a = norm(a); b = norm(b); return a !== b && b.length > 3 && dist(a, b) <= (b.length > 7 ? 2 : 1); };

/* ---------- типові помилки українців в англійській ---------- */
const LINT = [
  [/\bi am agree\b|\bi'm agree\b/i, '«Погоджуюся» — дієслово, тому без am: I agree.'],
  [/\b(he|she|it) (don't|do not|have not got|haven't)\b/i, 'Після he / she / it: doesn\'t (hasn\'t).'],
  [/\b(he|she) (have|like|want|go|work|live|need|know|think|play|say|love|make|do|eat|drink)\b(?! not)/i, 'Після he / she у звичайному теперішньому часі додаємо -s: he likes, she has.', m => { if (/\b(?:does|did|do|can|could|will|would|should|may|might|must|let|lets|make|makes|made|help|helped|saw|see|heard|suggest|suggested|recommend|if|with|than|to|as|cannot|can't) $/i.test(m.input.slice(0, m.index))) return false; const p = m.input.slice(0, m.index).split(/[.!?]/).pop(); return !/\b(and|or) $/i.test(p) || (/\b(am|is|are|was|were|has|have|had|went|likes?|wants?|goes|go|works?|lives?|needs?|knows?|thinks?|plays?|says?|loves?|makes?)\b|'(s|m|re)\b/i.test(p) && !/\b(can|could|will|would|should|may|might|must|let|lets|make|help|does|did|do|if)\b/i.test(p)); }],
  [/\b(my|his|her|your|our|their) (friend|brother|sister|mother|father|mum|mom|dad|wife|husband|son|daughter|boss|teacher|cat|dog|colleague|neighbour|grandmother|grandfather) (have|like|want|go|work|live|need|know|think|play|say|love|make|do|eat|drink)\b/i, 'Одна людина, тому дієслово з -s: my friend has, my brother likes.', m => !/\b(?:does|did|and|or|can|will|would|could|should|let|make|help) $/i.test(m.input.slice(0, m.index))],
  [/\b(we|they|you) was\b/i, 'We, they, you були — were.'],
  [/\b(didn't|did not|doesn't|does not|don't|do not) (went|saw|was|were|had|did|came|bought|made|took|got|said|knew|thought|liked|wanted|worked|goes|likes|wants|works|has|lives|needs)\b/i, 'Після do / does / did дієслово у звичайній формі: didn\'t go, doesn\'t like.'],
  [/\b(can|could|must|should|will|would|may|might) to\b(?! (and|or)\b)/i, 'Після can, must, should, will не ставимо to: I can swim.'],
  [/\b(want|wants|wanted|need|needs|decided|hope|hopes|plan) (buy|go|see|eat|drink|make|do|get|be|have|learn|sleep|visit|play|work|try|order|pay|travel|know|speak|find|take|watch|read|book)\b/i, 'Між двома дієсловами тут потрібне to: I want to buy.'],
  [/\b(enjoy|enjoys|enjoyed|avoid|avoids|finish|finished|suggest|suggested) to\b/i, 'Після enjoy, avoid, finish, suggest вживаємо -ing: I enjoy reading.'],
  [/\b(a|an) (advice|information|news|furniture|luggage|homework|money|bread|weather|knowledge|equipment|traffic)\b(?! [a-z]*(app|site|channel|report|shop|story|forecast))/i, 'Це слово не рахується, тому без a / an: some advice, some news.'],
  [/\b(advices|informations|furnitures|luggages|homeworks|knowledges|equipments)\b/i, 'Це слово не має множини: advice, information, homework.'],
  [/\b(peoples|childrens|mens|womens|childs|mans|womans|foots|tooths)\b/i, 'Особлива множина: people, children, men, women, feet, teeth.'],
  [/\bpeople (is|was|has|likes|wants|does|goes)\b/i, 'People — множина: people are, people have.'],
  [/\bmore (better|worse|bigger|smaller|cheaper|faster|easier|older|younger|harder|longer|shorter|happier|colder|hotter|warmer)\b/i, 'Подвійне порівняння: досить better, cheaper без more.'],
  [/\b(more|bigger|smaller|cheaper|better|worse|faster|older|younger|taller|colder|hotter|warmer|longer|shorter|easier|harder|higher) then\b/i, '«Ніж» у порівнянні — than, а then — «потім».'],
  [/\bi very (like|love|want)\b/i, '«Дуже люблю»: I really like або I like it very much.'],
  [/\bhow much (people|friends|books|days|hours|times|children|brothers|sisters|languages|countries|cats|dogs)\b/i, 'Те, що можна порахувати: how many.'],
  [/^\W*how (much|many) it (cost|costs|is)\b/i, 'У запитанні: How much does it cost? / How much is it?'],
  [/\b(yesterday|last (?:week|month|year|night|summer|weekend)),? (i|we|they|he|she|you) (go|see|buy|eat|have|is|are|am|make|come|get|meet|work|play|watch|visit)\b/i, 'Минуле потребує минулої форми: yesterday I went, we saw.'],
  [/\b(i|we|they|he|she|you) (go|see|buy|eat|make|come|meet|watch|visit|play) [^.!?]{0,40}\b(yesterday|last (?:week|month|year|night|summer|weekend)|ago)\b/i, 'Минуле потребує минулої форми: we went yesterday.'],
  [/\b(i|we|they|you|he|she) (have|has) (?:\w+ )?(been|seen|done|gone|bought|visited|made|met|eaten|watched)\b[^.!?]{0,40}\b(yesterday|last (?:week|month|year|night)|\w+ (?:days?|weeks?|months?|years?) ago)\b/i, 'Із точним часом у минулому вживаємо Past Simple: I saw it yesterday.'],
  [/\bif (i|you|he|she|it|we|they) (will|'ll|would)\b(?! (?:be so kind|like))/i, 'Після if зазвичай без will / would: If it rains… / If I had…'],
  [/\b(listen|listens|listened|listening) (music|radio|songs|podcasts|me|him|her|them)\b/i, 'Listen завжди з to: listen to music.'],
  [/\bdepends? (from|of)\b/i, 'Залежить від — depends on.'],
  [/\b(go|goes|going|went|come|came|coming) to (home|here|there|abroad)\b/i, 'Без to: go home, come here.'],
  [/\b(discuss|discussed) about\b/i, 'Discuss уживаємо без about.'],
  [/\b(explain|explained|explains) (me|him|us|them)\b/i, 'Пояснити комусь: explain it to me.'],
  [/\b(in|on) (?:the )?night\b(?! of|s| bus| train| shift)/i, 'Уночі — at night.'],
  [/\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/i, 'Із днями тижня — on: on Monday.'],
  [/\bon (january|february|march|april|may|june|july|august|september|october|november|december)(?! \d|\w)\b/i, 'Із місяцями — in: in July.'],
  [/\bi (?:have|am) (\w+ )?years( old)?\b/i, 'Вік — через to be: I am thirty years old.'],
  [/\b(there|here) is (many|two|three|four|five|six|seven|eight|nine|ten|some (?:people|books|shops|cafes|trees))\b/i, 'Множина: there are two, there are many.'],
  [/\b(two|three|four|five|six|seven|eight|nine|ten|many|several) (day|week|month|year|hour|minute|friend|book|cat|dog|time|thing|place|brother|sister|euro|bag|table|ticket|night)\b(?!-|'s)/i, 'Після числа й many — множина: two days, many friends.'],
  [/\b(does|did) (not )?(he|she|it|i|you|we|they) (\w+ed|went|saw|likes|has|goes|wants)\b/i, 'У запитанні з does / did дієслово у звичайній формі.'],
  [/\b(is|are|am|was|were) (go|like|want|know|have|play|speak|understand|think)\b/i, 'Два дієслова поруч: або I am going, або I go.'],
  [/\b(a) ([aeio][a-z]+)\b/i, 'Перед голосним звуком — an: an apple.', m => !/^(one|once|eu|uni)/i.test(m[2])],
  [/\ban ([bcdfgjklmnpqrstvwxyz][a-z]+)\b/i, 'Перед приголосним звуком — a: a book.', m => !/^(mp|fb|x-)/i.test(m[1])],
  [/(^|[.!?]\s+|\s)i(?=\s|')/, '«Я» англійською завжди з великої: I.']
];
function lint(text) {
  const t = text.replace(/[’‘]/g, "'"), out = [];
  for (const [re, msg, ok] of LINT) { const g = new RegExp(re.source, re.flags + 'g'); let m; while ((m = g.exec(t))) if (!ok || ok(m)) { out.push({bit: m[0].trim(), msg}); break; } }
  return out;
}
/* виправлений варіант речення: лише те, що можна виправити напевно */
const PASTF = {go:'went', see:'saw', buy:'bought', eat:'ate', make:'made', come:'came', meet:'met', get:'got', have:'had', is:'was', are:'were', am:'was', work:'worked', play:'played', watch:'watched', visit:'visited'};
const sForm = v => ({have:'has', do:'does', go:'goes'}[v] || (/[^aeiou]y$/.test(v) ? v.slice(0, -1) + 'ies' : /(s|sh|ch|x|o)$/.test(v) ? v + 'es' : v + 's'));
const ingForm = v => /ie$/.test(v) ? v.slice(0, -2) + 'ying' : /[^e]e$/.test(v) && v !== 'be' ? v.slice(0, -1) + 'ing' : /^(get|run|swim|sit|put|cut|stop|plan|shop|win|begin|hit|let|jog)$/.test(v) ? v + v.slice(-1) + 'ing' : v + 'ing';
const baseForm = v => IRR[v] || ({goes:'go', does:'do'}[v]) || v.replace(/ies$/, 'y').replace(/(lik|mak|com|liv|us)e?d$/, '$1e').replace(/ed$/, '').replace(/s$/, '');
const V3 = 'have|like|want|go|work|live|need|know|think|play|say|love|make|do|eat|drink';
function better(text) {
  let t = text.replace(/[’‘]/g, "'").trim(); const e = lint(t); if (!e.length) return '';
  const hit = re => e.some(x => re.test(x.msg));
  const R = [
    [/Погоджуюся/, /\b(i) (?:am|'m) agree\b|\bi'm agree\b/gi, 'I agree'],
    [/він|doesn't \(hasn't\)/, /\b(he|she|it) (don't|do not|haven't)\b/gi, (m, a, b) => a + (/^h/i.test(b) ? " hasn't" : " doesn't")],
    [/додаємо -s/, new RegExp('\\b(he|she) (' + V3 + ')\\b', 'gi'), (m, a, b) => a + ' ' + sForm(b.toLowerCase())],
    [/Одна людина/, new RegExp('\\b(my|his|her|your|our|their) (friend|brother|sister|mother|father|mum|mom|dad|wife|husband|son|daughter|boss|teacher|cat|dog|colleague|neighbour|grandmother|grandfather) (' + V3 + ')\\b', 'gi'), (m, a, b, v) => a + ' ' + b + ' ' + sForm(v.toLowerCase())],
    [/були — were/, /\b(we|they|you) was\b/gi, '$1 were'],
    [/do \/ does \/ did дієслово у/, /\b(didn't|did not|doesn't|does not|don't|do not) (went|saw|had|did|came|bought|made|took|got|said|knew|thought|liked|wanted|worked|goes|likes|wants|works|has|lives|needs)\b/gi, (m, a, b) => a + ' ' + baseForm(b.toLowerCase())],
    [/не ставимо to/, /\b(can|could|must|should|will|would|may|might) to\b/gi, '$1'],
    [/потрібне to/, /\b(want|wants|wanted|need|needs|decided|hope|hopes|plan) (buy|go|see|eat|drink|make|do|get|be|have|learn|sleep|visit|play|work|try|order|pay|travel|know|speak|find|take|watch|read|book)\b/gi, '$1 to $2'],
    [/вживаємо -ing/, /\b(enjoy|enjoys|enjoyed|avoid|avoids|finish|finished|suggest|suggested) to ([a-z]+)\b/gi, (m, a, b) => a + ' ' + ingForm(b.toLowerCase())],
    [/не рахується/, /\b(a|an) (advice|information|news|furniture|luggage|homework|money|bread|knowledge|equipment)\b/gi, 'some $2'],
    [/не має множини/, /\b(advice|information|furniture|luggage|homework|knowledge|equipment)s\b/gi, '$1'],
    [/Особлива множина/, /\b(peoples|childrens|childs|mens|mans|womens|womans|foots|tooths)\b/gi, m => ({peoples:'people', childrens:'children', childs:'children', mens:'men', mans:'men', womens:'women', womans:'women', foots:'feet', tooths:'teeth'}[m.toLowerCase()])],
    [/People — множина/, /\bpeople (is|was|has|likes|wants|does|goes)\b/gi, (m, v) => 'people ' + ({is:'are', was:'were', has:'have', likes:'like', wants:'want', does:'do', goes:'go'}[v.toLowerCase()])],
    [/Подвійне/, /\bmore ((?:better|worse|[a-z]+er)\b)/gi, '$1'],
    [/— than/, /\b(more|better|worse|[a-z]+er) then\b/gi, '$1 than'],
    [/really like/, /\bi very (like|love|want)\b/gi, 'I really $1'],
    [/можна порахувати/, /\bhow much\b/gi, 'how many'],
    [/How much does it cost/, /\bhow (?:much|many) it (cost|costs|is)\b/gi, (m, v) => v.toLowerCase() === 'is' ? 'how much is it' : 'how much does it cost'],
    [/yesterday I went/, /\b(yesterday|last (?:week|month|year|night|summer|weekend))(,?) (i|we|they|he|she|you) (go|see|buy|eat|have|is|are|am|make|come|get|meet|work|play|watch|visit)\b/gi, (m, a, c, b, v) => `${a}${c} ${b} ${b.toLowerCase() === 'i' && v === 'are' ? 'was' : PASTF[v.toLowerCase()]}`],
    [/we went yesterday/, /\b(i|we|they|he|she|you) (go|see|buy|eat|make|come|meet|watch|visit|play)\b/gi, (m, a, v) => a + ' ' + PASTF[v.toLowerCase()]],
    [/Listen завжди/, /\b(listen|listens|listened|listening) (music|radio|songs|podcasts|me|him|her|them)\b/gi, '$1 to $2'],
    [/depends on/, /\b(depends?) (?:from|of)\b/gi, '$1 on'],
    [/^Без to/, /\b(go|goes|going|went|come|came|coming) to (home|here|there|abroad)\b/gi, '$1 $2'],
    [/без about/, /\b(discuss|discussed) about\b/gi, '$1'],
    [/Пояснити комусь/, /\b(explain|explained|explains) (me|him|us|them)\b/gi, '$1 to $2'],
    [/at night/, /\b(in|on) (the )?night\b/gi, 'at night'],
    [/on Monday/, /\bin (monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/gi, 'on $1'],
    [/in July/, /\bon (january|february|march|april|may|june|july|august|september|october|november|december)\b/gi, 'in $1'],
    [/two days/, /\b(two|three|four|five|six|seven|eight|nine|ten|many|several) (day|week|month|year|hour|minute|friend|book|cat|dog|time|thing|place|brother|sister|euro|bag|table|ticket|night)\b/gi, '$1 $2s'],
    [/an apple/, /\ba ([aeio][a-z]+)\b/gi, (m, w) => /^(one|once|eu|uni)/i.test(w) ? m : 'an ' + w],
    [/a book/, /\ban ([bcdfgjklmnpqrstvwxyz][a-z]+)\b/gi, 'a $1'],
    [/з великої/, /(^|[^A-Za-z])i(?=[\s'])/g, '$1I']
  ];
  const t0 = t; for (const [msg, re, to] of R) if (hit(msg)) t = t.replace(re, to);
  if (t === t0) return '';
  t = t.replace(/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday|january|february|april|june|july|august|september|october|november|december)\b/g, m => m[0].toUpperCase() + m.slice(1)).replace(/(^|[.!?]\s+)([a-z])/g, (m, a, b) => a + b.toUpperCase());
  return t;
}
/* оцінка вільного тексту: груба, але чесна */
function analyse(text) {
  const words = (text.match(/[A-Za-z][A-Za-z'’]*/g) || []), n = words.length, sents = text.split(/[.!?]+/).filter(s => /[A-Za-z]{2}/.test(s)).length || 1;
  const known = words.filter(w => lookup(w) || /^[A-Z]/.test(w)).length / Math.max(1, n);
  const low = ' ' + text.toLowerCase() + ' ', has = l => l.filter(x => new RegExp('\\b' + x + '\\b').test(low));
  const simple = has(['and', 'but', 'because', 'so', 'when', 'then', 'also', 'or']);
  const rich = has(['although', 'however', 'even though', 'which', 'who', 'while', 'if', 'since', 'unless', 'instead', 'therefore', 'despite', 'until', 'whereas', 'eventually', 'as soon as', 'on the other hand']);
  const past = /\b(was|were|had|did|went|saw|came|took|made|got|\w{2,}ed)\b/i.test(text), perf = /\b(have|has|had|'ve)\b (?:\w+ )?(\w+ed|been|seen|done|gone|made|known|met|had|taken|written|read)\b/i.test(text), cond = /\bwould\b|\bcould\b|\bmight\b/i.test(text);
  const errs = lint(text), uniq = new Set(words.map(w => w.toLowerCase())).size;
  return {n, sents, known, simple, rich, past, perf, cond, errs, avg: n / sents, uniq, per100: errs.length * 100 / Math.max(1, n)};
}

/* ---------- живий ШІ (Google Gemini, ключ користувача) ---------- */
const AIOK = 'english-app-ai-ok';
const limit = (url, o, ms) => { if (!window.AbortController) return fetch(url, o); const a = new AbortController(), t = setTimeout(() => a.abort(), ms); return fetch(url, {...o, signal: a.signal}).then(r => { clearTimeout(t); return r; }, e => { clearTimeout(t); throw e; }); };
const AI = { // шляхи до ШІ по черзі: власний ключ, спільний Gemini через Firebase, запасний сервер (DATA.aiServer, напр. для Claude)
  base: 'https://generativelanguage.googleapis.com/v1beta/models/',
  models: ['gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-3.1-flash-lite', 'gemini-flash-latest'],
  key() { try { return localStorage.getItem(AIKEY) || ''; } catch (_) { return ''; } },
  setKey(k) { try { k ? localStorage.setItem(AIKEY, k.trim()) : localStorage.removeItem(AIKEY); } catch (_) {} },
  shared: () => !!(DATA.cloud && DATA.cloud.captcha), // спільний ШІ налаштовано
  ok() { try { return localStorage.getItem(AIOK); } catch (_) { return null; } }, // згода людини: '1', '0' або ще не питали
  setOk(v) { try { localStorage.setItem(AIOK, v ? '1' : '0'); } catch (_) {} },
  on() { return !!this.key() || (this.shared() && this.ok() === '1'); },
  asks() { return !this.key() && this.shared() && this.ok() == null; },
  voices: ['gemini-3.8-flash-tts', 'gemini-3.1-flash-tts-preview'], dry: {}, // голос моделі для дзвінків
  async routes(models = this.models) {
    const R = [], j = {'Content-Type': 'application/json'};
    if (this.key()) { const h = {...j, 'x-goog-api-key': this.key()}; models.forEach(m => R.push({own: 1, url: this.base + m + ':generateContent', h})); }
    if (this.shared() && this.ok() === '1') {
      try { const h = {...j, ...await Cloud.aiHead()}; models.slice(0, 3).forEach(m => R.push({url: `https://firebasevertexai.googleapis.com/v1beta/projects/${DATA.cloud.projectId}/models/${m}:generateContent`, h})); } catch (e) { if (!R.length && !DATA.aiServer) throw new Error('net'); }
      if (DATA.aiServer) R.push({url: DATA.aiServer, h: j});
    }
    return R;
  },
  async speak(text, voice, onPcm, alive) { // озвучує голосом моделі, звук віддає шматками, щойно вони приходять. Вказівок «говори повільно» не додавати: модель читає їх уголос. Безкоштовно 10 озвучень на день на модель
    const body = JSON.stringify({contents: [{role: 'user', parts: [{text}]}], generationConfig: {responseModalities: ['AUDIO'], speechConfig: {voiceConfig: {prebuiltVoiceConfig: {voiceName: voice}}}}});
    const cf = DATA.voiceServer; // спершу Cloudflare (cloudflare/voice.js), потім Gemini
    if (cf && this.shared() && !(this.dry[cf] > Date.now())) { let n = 0;
      try {
        const h = await Cloud.aiHead(), r = await limit(cf, {method: 'POST', headers: {'Content-Type': 'application/json', 'X-Firebase-AppCheck': h['X-Firebase-AppCheck']}, body: JSON.stringify({text: text.slice(0, 400), voice: voice === 'Puck' ? 'helios' : 'athena'})}, 9000);
        if (!r.ok) { this.dry[cf] = Date.now() + (r.status === 429 ? 18e5 : 6e4); throw new Error('cf'); }
        const rd = r.body.getReader(); let odd = null;
        for (;;) {
          const z = await Promise.race([rd.read(), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 9000))]); if (!alive()) return rd.cancel().catch(() => {}); if (z.done) break;
          const k = odd == null ? 0 : 1, u = new Uint8Array(z.value.length + k); if (k) u[0] = odd; u.set(z.value, k); odd = u.length % 2 ? u[u.length - 1] : null; if (u.length > 1) { onPcm(u); n++; }
        }
        if (n) return;
      } catch (e) { if (!(this.dry[cf] > Date.now())) this.dry[cf] = Date.now() + 6e4; if (n) throw e; }
    }
    for (const x of await this.routes(this.voices)) {
      if (!/models/.test(x.url) || this.dry[x.url] > Date.now()) continue; let n = 0;
      try {
        const r = await limit(x.url.replace(':generateContent', ':streamGenerateContent?alt=sse'), {method: 'POST', headers: x.h, body}, 9000);
        if (!r.ok) { const m = /retry in (?:(\d+)h)?(?:(\d+)m)?(?:([\d.]+)s)?/.exec(await r.text().catch(() => '')) || []; this.dry[x.url] = Date.now() + Math.max(5e3, ((+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (+m[3] || 0)) * 1000 || (r.status === 429 ? 6e5 : 6e4)); continue; }
        const rd = r.body.getReader(), dc = new TextDecoder(); let b = '', odd = null;
        for (;;) {
          const z = await Promise.race([rd.read(), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 9000))]); if (!alive()) return rd.cancel().catch(() => {}); if (z.done) break; b += dc.decode(z.value, {stream: true}); const L = b.split('\n'); b = L.pop();
          for (const l of L) { if (l.indexOf('data:') !== 0) continue; for (const p of JSON.parse(l.slice(5)).candidates?.[0]?.content?.parts || []) if (p.inlineData) {
            const s = atob(p.inlineData.data), k = odd == null ? 0 : 1, u = new Uint8Array(s.length + k); if (k) u[0] = odd; for (let i = 0; i < s.length; i++) u[i + k] = s.charCodeAt(i); odd = u.length % 2 ? u[u.length - 1] : null; if (u.length > 1) { onPcm(u); n++; } } }
        }
        if (n) return;
      } catch (e) { this.dry[x.url] = Date.now() + 6e4; if (n) throw e; }
    }
    throw new Error('voice');
  },
  async ask(system, turns, json) {
    let last = 'net', skip = 0;
    const body = JSON.stringify({systemInstruction: {role: 'system', parts: [{text: system}]}, contents: turns.map(t => ({role: t.me ? 'user' : 'model', parts: t.wav ? [{inlineData: {mimeType: 'audio/wav', data: t.wav}}] : [{text: t.t}]})), generationConfig: json ? {responseMimeType: 'application/json'} : {}});
    for (const x of await this.routes()) {
      if (skip && x.own) continue; let r;
      try { r = await limit(x.url, {method: 'POST', headers: x.h, body}, 30000); } catch (e) { last = 'net'; continue; }
      if (r.ok) {
        const d = await Promise.race([r.json(), new Promise(ok => setTimeout(() => ok({}), 20000))]).catch(() => ({})), txt = (d.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('').trim();
        if (!txt) { last = 'empty'; continue; }
        if (!json) return txt;
        try { return JSON.parse(txt.replace(/^```(?:json)?|```$/g, '').trim()); } catch (e) { last = 'empty'; continue; }
      }
      last = r.status;
      if (x.own && (r.status === 400 || r.status === 401 || r.status === 403)) skip = 1; // ключ не підходить — інші моделі з ним не допоможуть
    }
    throw new Error(String(last));
  },
  why(e) {
    const c = e.message;
    return c === 'net' ? 'Немає зв’язку з Google. Перевір інтернет.' : c === '429' ? 'Безкоштовний ліміт на зараз вичерпано. Спробуй трохи пізніше.' : this.key() && /^(400|401|403)$/.test(c) ? 'Google не прийняв ключ. Перевір його в налаштуваннях (новий ключ починає діяти приблизно за хвилину).' : 'Живий ШІ зараз не відповідає. Спробуй ще раз за хвилину.';
  }
};
