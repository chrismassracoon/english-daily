/* Розмова голосом, як дзвінок. З живим ШІ: запис репліки -> модель чує й відповідає -> голос моделі. Без ШІ: розпізнавання мовлення браузером і простий бот. */
'use strict';
const MICAI = 'english-app-mic-ai';
const toWav = (chunks, rate) => { // моно, 16 кГц, 16 біт, у base64
  const len = chunks.reduce((a, x) => a + x.length, 0), all = new Float32Array(len); let o = 0; for (const x of chunks) { all.set(x, o); o += x.length; }
  const k = Math.max(1, rate / 16000), n = Math.floor(len / k), u = new Uint8Array(44 + n * 2), v = new DataView(u.buffer), st = (p, s) => { for (let i = 0; i < s.length; i++) u[p + i] = s.charCodeAt(i); };
  st(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); st(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, Math.round(rate / k), true); v.setUint32(28, Math.round(rate / k) * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); st(36, 'data'); v.setUint32(40, n * 2, true);
  for (let i = 0; i < n; i++) { const a = Math.floor(i * k), b = Math.max(a + 1, Math.floor((i + 1) * k)); let s = 0; for (let j = a; j < b; j++) s += all[j]; v.setInt16(44 + i * 2, Math.max(-1, Math.min(1, s / (b - a))) * 32767, true); }
  let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s);
};
const Call = {
  k: null,
  AC: window.AudioContext || window.webkitAudioContext,
  can(ai) { return ai ? !!(this.AC && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) : !!SR; },
  view(now) { // екран дзвінка; now — одразу дзвонимо (перемкнулися з переписки)
    const c = C; document.body.classList.add('focus');
    app().innerHTML = `<section class="call" data-st="ready"><header class="runbar"><a class="icon" href="#/talk" aria-label="Вийти з розмови">${ICON.close}</a><div class="chatname"><b>${c.d.name}</b><span id="ctm">${c.ai ? 'живий ШІ' : 'простий бот'}</span></div><button class="btn small" id="totext">Писати</button></header>
      <div class="cmid"><p class="crole">${c.d.role}</p><button class="orb" id="orb" aria-describedby="cs1"><i></i><span>${ICON.phone}</span></button><p class="cs1" id="cs1" role="status">Натисни, щоб подзвонити</p><p class="cs2" id="cs2"></p><div id="cerr"></div></div>
      <div class="msgs" id="msgs" hidden></div><div class="hintbox" id="hintbox" hidden></div>
      <footer class="cbar"><button id="cmute" aria-pressed="false">Мікрофон</button><button id="ctext" aria-pressed="false">Текст</button><button id="chint">Підказка</button><button id="cend" class="end">Завершити</button></footer></section>`;
    c.log.forEach(m => bubble(m.t, m.me));
    $('#orb').onclick = () => this.tap(); $('#totext').onclick = () => this.toText();
    $('#cmute').onclick = e => { const k = this.k; if (!k) return; k.mute = !k.mute; e.currentTarget.setAttribute('aria-pressed', k.mute); if (k.st === 'listen' || k.st === 'mute') this.listen(); };
    $('#ctext').onclick = e => { const m = $('#msgs'); m.hidden = !m.hidden; e.currentTarget.setAttribute('aria-pressed', !m.hidden); $('.call').classList.toggle('txt', !m.hidden); m.scrollTop = 1e9; };
    $('#chint').onclick = () => { if (C.log.length) showHint(); }; $('#cend').onclick = () => C.log.some(m => m.me) ? endTalk() : (location.hash = '#/talk');
    if (now) this.dial();
  },
  dial() { const c = C; micOnce(() => { if (C === c && $('.call')) this.start(); }, c.ai); },
  async start() {
    this.close(); const c = C, k = this.k = {c, st: '', src: [], next: 0, turn: 0, t0: Date.now(), noise: .006}; c.voice = 1;
    if (this.AC) try { k.ctx = new this.AC(); k.ctx.resume && k.ctx.resume().catch(() => {}); } catch (_) {}
    k.tm = setInterval(() => { const s = Math.floor((Date.now() - k.t0) / 1000), x = $('#ctm'); if (x) x.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 500);
    if (navigator.wakeLock) navigator.wakeLock.request('screen').then(w => { this.k === k ? k.wake = w : w.release(); }).catch(() => {});
    this.set('ring');
    if (c.ai) {
      try { const s = await navigator.mediaDevices.getUserMedia({audio: {echoCancellation: true, noiseSuppression: true, autoGainControl: true}}); if (this.k !== k) return s.getTracks().forEach(t => t.stop()); k.mic = s; }
      catch (e) { if (this.k === k) this.fail(e.name === 'NotAllowedError' ? micErr('not-allowed') : 'Мікрофон не знайдено або його зайняла інша програма.'); return; }
      if (k.ctx.state !== 'running') k.ctx.resume().catch(() => {});
      k.node = k.ctx.createScriptProcessor(4096, 1, 1); k.in = k.ctx.createMediaStreamSource(k.mic); k.in.connect(k.node); k.node.connect(k.ctx.destination);
      k.node.onaudioprocess = e => this.frame(e.inputBuffer.getChannelData(0));
    }
    const last = c.log[c.log.length - 1];
    if (last && !last.me) return this.say(last.t);
    if (c.ai) return this.reply();
    last ? botReply(last.t) : firstLine();
  },
  set(st, t, sub) {
    const k = this.k, v = $('.call'); if (!k || !v) return; k.st = st; v.dataset.st = st; $('#cerr').innerHTML = '';
    $('#cs1').textContent = t || {ring: 'Дзвоню…', think: 'Думає…', speak: 'Говорить', listen: 'Говори, я слухаю', mute: 'Мікрофон вимкнено', idle: 'Натисни й говори'}[st];
    $('#cs2').textContent = sub != null ? sub : {speak: 'Натисни на коло, щоб перебити', listen: k.c.ai ? 'Закінчиш, і я відповім. Якщо поспішаєш, натисни на коло' : ''}[st] || '';
    $('#orb').style.setProperty('--lv', 0);
    $('#orb span').innerHTML = {listen: ICON.mic, idle: ICON.mic, mute: ICON.mic, speak: ICON.sound}[st] || ICON.phone;
  },
  tap() {
    const k = this.k; if (!k) return this.dial();
    if (k.st === 'speak') { this.hush(); this.listen(); } else if (k.st === 'listen' && k.c.ai) { if (k.talk) this.cut(); } else if (k.st === 'idle') this.listen();
    else if (k.st === 'mute') $('#cmute').click();
  },
  fail(t, again) {
    this.set('idle', 'Зв’язок перервався', ''); const k = this.k; k.st = 'fail';
    $('#cerr').innerHTML = `<p>${t}</p><p class="row">${again ? '<button class="btn" id="cagain">Ще раз</button>' : ''}<button class="btn ghost" id="cwrite">Продовжити письмово</button></p>`;
    if (again) $('#cagain').onclick = again; $('#cwrite').onclick = () => this.toText();
  },
  /* слухаємо */
  listen() {
    const k = this.k; if (!k) return; k.buf = []; k.pre = []; k.talk = 0; k.loud = 0; k.quiet = 0; k.since = Date.now(); k.sr && k.sr.abort(); k.sr = null;
    if (k.mute) return this.set('mute', null, 'Натисни «Мікрофон», щоб тебе знову було чути'); this.set('listen');
    if (k.c.ai) return;
    let got = '', r; const mine = () => this.k === k && k.sr === r && k.st === 'listen';
    try {
      r = listen(l => { got = l[0]; }, e => {
        if (!mine()) return; k.sr = null;
        if (got) return this.heard(got);
        if (!e || e === 'no-speech' || e === 'aborted') { k.miss = (k.miss || 0) + 1; return k.miss < 3 ? this.listen() : (k.miss = 0, this.set('idle', null, 'Не чую тебе. Якщо важко, візьми підказку')); }
        this.fail(micErr(e));
      }); k.sr = r;
    } catch (_) { this.set('idle'); }
  },
  frame(d) { // шматок звуку з мікрофона, близько 90 мс
    const k = this.k; if (!k || k.st !== 'listen' || (Voice.el && !Voice.el.paused) || (Voice.synth && speechSynthesis.speaking)) return;
    let s = 0; for (let i = 0; i < d.length; i++) s += d[i] * d[i]; const rms = Math.sqrt(s / d.length), ms = d.length / k.ctx.sampleRate * 1000, on = rms > Math.max(.011, k.noise * 2.8), x = new Float32Array(d);
    $('#orb') && $('#orb').style.setProperty('--lv', Math.min(1, rms * 9).toFixed(2));
    if (!on && !k.talk) k.noise = k.noise * .95 + rms * .05;
    if (!k.talk) {
      k.pre.push(x); if (k.pre.length > 6) k.pre.shift(); k.loud = on ? k.loud + 1 : 0;
      if (k.loud >= 2) { k.talk = 1; k.buf = k.pre; k.pre = []; k.len = 0; k.voiced = 2; k.quiet = 0; $('#cs2').textContent = 'Чую тебе'; }
      else if (Date.now() - k.since > 15000) { k.since = Date.now(); $('#cs2').textContent = 'Поки тихо. Якщо важко, натисни «Підказка»'; }
      return;
    }
    k.buf.push(x); k.len += ms; if (on) { k.voiced++; k.quiet = 0; } else k.quiet += ms;
    if (k.quiet > 1600 || k.len > 45000) k.voiced * ms > 300 ? this.cut() : this.listen();
  },
  cut() { const k = this.k, w = toWav(k.buf, k.ctx.sampleRate); k.buf = []; this.reply(w); },
  heard(t) { const c = this.k.c; this.k.miss = 0; c.log.push({me: 1, t, node: c.ai ? null : c.node}); bubble(t, 1); logDay('said'); $('#hintbox').hidden = true; if (!c.ai) { this.set('think'); setTimeout(() => { if (this.k && this.k.c === c) c.free ? freeReply(t) : botReply(t); }, 350); } },
  /* ШІ чує репліку й відповідає */
  async reply(wav) {
    const k = this.k, c = k.c, lv = P().level || 'A2+', n = ++k.turn, mine = () => this.k === k && k.turn === n; if (c.log.length || wav) this.set('think');
    try {
      const r = await AI.ask(`You are ${c.d.ai}. This is a voice call with a Ukrainian learner of English, level ${lv}. Situation: ${c.d.name}. Stay in role. The learner's newest line may come as audio. Reply ONLY with JSON {"heard":string,"reply":string,"end":boolean}. "heard": the learner's exact words from the audio, word for word, keeping every grammar mistake and never correcting it; empty string if there is no speech or no audio. "reply": what you say next in natural spoken English suitable for ${lv}, 1-2 short sentences, usually with one question; no markdown, no emoji. If the learner says a word in Ukrainian, give the English word and carry on. If the words are unclear, politely ask to repeat. Do not correct mistakes during the call. "end": true only when the call has reached a natural end (usually after 8-12 replies) and you have said goodbye.`,
        [...(c.log.length ? [] : [{me: 1, t: '(The call begins. Say your first line. There is no audio yet.)'}]), ...c.log, ...(wav ? [{me: 1, wav}] : [])], true);
      if (!mine()) return; const said = String(r.heard || '').trim();
      if (wav) { if (!/\p{L}/u.test(said) || /^[\[(]/.test(said)) return this.listen(); this.heard(said); }
      if (r.end === true) k.bye = 1; botSay(String(r.reply || 'Sorry, could you say that again?').replace(/\*/g, ''));
    } catch (e) { if (mine()) this.fail(AI.why(e), () => this.reply(wav)); }
  },
  /* говоримо */
  async say(t) {
    const k = this.k; if (!k) return; const n = ++k.turn, mine = () => this.k === k && k.turn === n, done = () => { if (!mine()) return; k.bye || k.c.over ? endTalk() : this.listen(); }; this.hush(); this.set('speak');
    if (k.c.ai && k.ctx && !k.c.plain) try {
      k.next = 0; await AI.speak(t, k.c.who = k.c.who || pick(['Kore', 'Puck']), b => { if (mine()) this.play(b); }, mine); if (!mine()) return;
      return setTimeout(done, Math.max(0, k.next - k.ctx.currentTime) * 1000 + 250);
    } catch (_) { k.c.plain = 1; /* ліміт голосу скінчився: далі весь дзвінок одним голосом браузера */ if (!mine()) return; if (k.next) return setTimeout(done, Math.max(0, k.next - k.ctx.currentTime) * 1000 + 250); }
    Voice.say(t, {done}); setTimeout(() => { if (mine() && k.st === 'speak' && !(Voice.synth && speechSynthesis.speaking) && (!Voice.el || Voice.el.paused)) done(); }, 4000 + t.length * 130); // браузер інколи не каже, що договорив
  },
  play(u8) { // 16 біт, 24 кГц
    const k = this.k, n = u8.length >> 1, v = new DataView(u8.buffer, u8.byteOffset, n * 2), b = k.ctx.createBuffer(1, n, 24000), f = b.getChannelData(0); for (let i = 0; i < n; i++) f[i] = v.getInt16(i * 2, true) / 32768;
    const s = k.ctx.createBufferSource(); s.buffer = b; s.connect(k.ctx.destination); k.next = Math.max(k.ctx.currentTime + .05, k.next); s.start(k.next); k.next += b.duration; k.src.push(s); s.onended = () => { k.src = k.src.filter(x => x !== s); };
  },
  hush() { const k = this.k; Voice.stop(); if (k) { k.src.forEach(s => { try { s.onended = null; s.stop(); } catch (_) {} }); k.src = []; } },
  toText() { this.close(); P().set.call = 0; Store.save(); chatView(); const l = C.log[C.log.length - 1]; if (!l) firstLine(); else if (l.me) C.ai ? aiTurn() : botReply(l.t); },
  close() {
    const k = this.k; if (!k) return; this.hush(); this.k = null; clearInterval(k.tm); if (k.sr) try { k.sr.abort(); } catch (_) {}
    if (k.node) { k.node.onaudioprocess = null; k.node.disconnect(); k.in.disconnect(); } if (k.mic) k.mic.getTracks().forEach(t => t.stop()); if (k.ctx && k.ctx.state !== 'closed') k.ctx.close().catch(() => {}); if (k.wake) k.wake.release().catch(() => {});
  }
};
