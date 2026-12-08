(function () {

  /* ---------- honeycomb behind the portrait ---------- */
  var comb = document.getElementById('comb');
  if (comb) {
    var NS = 'http://www.w3.org/2000/svg', r = 34, w = Math.sqrt(3) * r, cells = [];
    // portrait hex occupies the centre; skip lattice cells under it
    var pc = { x: 280, y: 300 }, pr = 210;
    for (var row = -1; row < 12; row++) {
      for (var col = -1; col < 9; col++) {
        var x = col * w + (row % 2 ? w / 2 : 0), y = row * r * 1.5;
        var dx = x - pc.x, dy = y - pc.y, d = Math.sqrt(dx * dx + dy * dy);
        if (d < pr || d > pr + 120) continue;
        var seed = (col * 73 + row * 31 + 7) % 11;
        if (seed > 6) continue;
        var cls = seed === 0 || seed === 4 ? 'c--fill' : seed === 2 ? 'c--ink' : seed === 5 ? 'c--soft' : 'c--line';
        cells.push({ x: x, y: y, d: d, cls: cls, a: Math.atan2(dy, dx) });
      }
    }
    cells.sort(function (a, b) { return a.a - b.a; });
    cells.forEach(function (c, i) {
      var pts = [];
      for (var k = 0; k < 6; k++) { var ang = Math.PI / 180 * (60 * k - 90); pts.push((c.x + (r - 4) * Math.cos(ang)).toFixed(1) + ',' + (c.y + (r - 4) * Math.sin(ang)).toFixed(1)); }
      var p = document.createElementNS(NS, 'polygon');
      p.setAttribute('points', pts.join(' '));
      p.setAttribute('class', 'c ap-cell-in ' + c.cls);
      p.style.setProperty('--ap-i', i);
      comb.appendChild(p);
    });
  }

  /* ---------- header state and active nav ---------- */
  var header = document.querySelector('.site-header');
  function onScroll() {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  var links = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + en.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });

  }
  /* ---------- copy email ---------- */
  var copyBtn = document.getElementById('copy'), status = document.getElementById('copy-status');
  if (copyBtn) copyBtn.addEventListener('click', function () {
    var ok = function () { status.textContent = copyBtn.dataset.copied; setTimeout(function () { status.textContent = ''; }, 2400); };
    if (navigator.clipboard) navigator.clipboard.writeText('dani@travaz.dev').then(ok, function () { select(); });
    else select();
    function select() { var r = document.createRange(); r.selectNodeContents(document.querySelector('.email-link')); var s = getSelection(); s.removeAllRanges(); s.addRange(r); status.textContent = copyBtn.dataset.selected; }
  });

  /* ---------- theme toggle with a circular reveal ---------- */
  var themeBtn = document.getElementById('theme');
  if (themeBtn) themeBtn.addEventListener('click', function () { window.Apis.motion.toggleTheme(themeBtn); });

})();
