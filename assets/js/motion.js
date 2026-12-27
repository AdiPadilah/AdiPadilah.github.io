(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var progress = function (el) {
    var r = el.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height - innerHeight));
  };
  var updaters = [];

  // 1. Portfolio: teks raksasa membesar sampai layar jadi putih
  var page = document.body.getAttribute('data-page');
  var main = document.querySelector('main');
  if (page === 'portfolio' && main && !location.hash) {
    document.body.classList.add('has-zoom');
    var sec = document.createElement('div');
    sec.className = 'zoom-intro';
    sec.setAttribute('aria-hidden', 'true');
    sec.innerHTML = '<div class="zoom-pin"><svg><g><text text-anchor="middle" x="50%" y="55%">PORTOFOLIO</text></g>' +
      '<text class="zoom-hint" text-anchor="middle" x="50%" y="88%">SCROLL</text></svg></div>';
    main.parentNode.insertBefore(sec, main);
    var g = sec.querySelector('g'), word = g.querySelector('text'), hint = sec.querySelector('.zoom-hint');
    var cx = 0, cy = 0;
    var measure = function () {
      var t = word.getExtentOfChar(3); // huruf T
      cx = t.x + t.width / 2;
      cy = +word.getBoundingClientRect().height ? t.y + t.height * 0.6 : innerHeight / 2;
    };
    measure();
    if (document.fonts) document.fonts.ready.then(function () { measure(); tick(); });
    addEventListener('resize', measure);
    var nav = document.getElementById('floatingNav');
    updaters.push(function () {
      var p = progress(sec), q = clamp(p / 0.92);
      var s = Math.pow(110, q * q);
      var k = clamp(q * 1.6);
      var dx = (innerWidth / 2 - cx) * k, dy = (innerHeight / 2 - cy) * k;
      g.setAttribute('transform', 'translate(' + (cx + dx) + ' ' + (cy + dy) + ') rotate(' + (-6 * q) +
        ') scale(' + s + ') translate(' + (-cx) + ' ' + (-cy) + ')');
      hint.style.opacity = 1 - clamp(p * 6);
      sec.firstChild.style.backgroundColor = p > 0.9 ? '#f8fafc' : '';
      sec.firstChild.style.backgroundImage = p > 0.9 ? 'none' : '';
      if (nav) nav.classList.toggle('is-light', p > 0.8);
    });
  }

  // 2. Home: hero ditahan, matahari terbit dan judul muncul karena scroll
  var hero = document.getElementById('home');
  if (page === 'home' && hero) {
    var wrap = document.createElement('div');
    wrap.className = 'hero-pin';
    hero.parentNode.insertBefore(wrap, hero);
    wrap.appendChild(hero);
    var shown = false;
    updaters.push(function () {
      var p = progress(wrap);
      wrap.style.setProperty('--p', p.toFixed(4));
      if ((p > 0.15) !== shown) {
        shown = p > 0.15;
        hero.classList.toggle('is-revealed', shown);
      }
    });
  }

  // 3. Timeline dan folder muncul bergantian
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) e.target.classList.add('in');
      else if (e.boundingClientRect.top > 0) e.target.classList.remove('in');
    });
  }, { threshold: 0.15 });
  document.querySelectorAll('#educationList .timeline-row, .folder-card').forEach(function (el, i) {
    el.classList.add('stagger');
    el.style.transitionDelay = (i % 3) * 110 + 'ms';
    io.observe(el);
  });

  // 4. Kartu proyek miring 3D mengikuti kursor
  var car = document.getElementById('portfolioCarousel');
  if (car && matchMedia('(hover: hover)').matches) {
    var last = null;
    var reset = function () { if (last) last.style.transform = ''; last = null; };
    car.addEventListener('pointermove', function (e) {
      var c = e.target;
      while (c && c.parentNode !== car) c = c.parentNode;
      if (c !== last) reset();
      if (!c) return;
      last = c;
      c.classList.add('tilt');
      c.style.animation = 'none';
      var r = c.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = 'perspective(800px) rotateY(' + x * 10 + 'deg) rotateX(' + -y * 10 + 'deg) translateY(-8px)';
    });
    car.addEventListener('pointerleave', reset);
  }

  var queued = false;
  function tick() { queued = false; updaters.forEach(function (f) { f(); }); }
  addEventListener('scroll', function () {
    if (!queued) { queued = true; requestAnimationFrame(tick); }
  }, { passive: true });
  addEventListener('resize', tick);
  tick();
})();
