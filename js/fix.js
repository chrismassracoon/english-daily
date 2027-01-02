/* Старі браузери (iPhone з iOS 12 і далі): доповнення й вибір версії коду. Лише старий синтаксис. ?old в адресі вмикає стару версію для перевірки. */
(function () {
  var root = document.documentElement, old = /[?&]old\b/.test(location.search), first = '';
  window.addEventListener('error', function (e) { if (!first) first = (e.message || 'не завантажився файл') + ' ' + String(e.filename || (e.target && e.target.src) || '').split('/').pop() + (e.lineno ? ':' + e.lineno : ''); }, true);
  window.addEventListener('load', function () { setTimeout(function () {
    var a = document.getElementById('app'); if (!a || a.childNodes.length) return;
    a.style.padding = '24px'; a.textContent = 'Застосунок не запустився в цьому браузері. Зроби знімок цього екрана й надішли його тому, хто дав тобі посилання. ' + first + ' | ' + navigator.userAgent;
  }, 1500); });

  if (!Object.fromEntries) Object.fromEntries = function (it) { var o = {}; Array.from(it).forEach(function (x) { o[x[0]] = x[1]; }); return o; };
  if (!Array.prototype.flat) Array.prototype.flat = function () { return [].concat.apply([], this); };
  if (!Array.prototype.flatMap) Array.prototype.flatMap = function (f, t) { return [].concat.apply([], this.map(f, t)); };
  if (!String.prototype.matchAll) String.prototype.matchAll = function (re) { var g = new RegExp(re.source, re.flags), m, out = []; while ((m = g.exec(this))) { out.push(m); if (!m[0]) g.lastIndex++; } return out; };
  if (window.Blob && !Blob.prototype.text) Blob.prototype.text = function () { var b = this; return new Promise(function (ok, no) { var r = new FileReader(); r.onload = function () { ok(r.result); }; r.onerror = function () { no(r.error); }; r.readAsText(b); }); };
  if (!window.PointerEvent) [['touchstart', 'pointerdown'], ['touchmove', 'pointermove'], ['touchend', 'pointerup'], ['touchcancel', 'pointercancel']].forEach(function (p) {
    document.addEventListener(p[0], function (e) { var t = e.changedTouches[0], n = new Event(p[1], {bubbles: true}); n.clientX = t.clientX; n.clientY = t.clientY; e.target.dispatchEvent(n); }, {passive: true, capture: true});
  });

  var d = document.createElement('div'); d.style.cssText = 'display:flex;flex-direction:column;gap:1px;position:absolute'; d.innerHTML = '<i></i><i></i>'; root.appendChild(d);
  if (d.scrollHeight !== 1 || old) root.classList.add('nogap'); root.removeChild(d);
  if (old || !(window.CSS && CSS.supports && CSS.supports('height', '1dvh'))) { var vh = function () { root.style.setProperty('--vh', innerHeight / 100 + 'px'); }; root.classList.add('novh'); vh(); window.addEventListener('resize', vh); }

  if (!old) try { new Function('var a;return a?.b??1'); } catch (e) { old = true; }
  window.OLDJS = old;
  (old ? ['old'] : ['core', 'lesson', 'level', 'talk', 'call', 'games', 'extra', 'cabinet', 'sync', 'app']).forEach(function (n) { var s = document.createElement('script'); s.async = false; s.src = 'js/' + n + '.js'; document.body.appendChild(s); });
})();
