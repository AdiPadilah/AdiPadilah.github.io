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

  // 5. Galeri 3D Foto Terbang Mengikuti Scroll (Portfolio & Contact, sesuai storyboard video)
  var GALLERY_PHOTOS = [
    { src: 'assets/gallery/gallery-01.jpg', wide: false, portrait: false, dx: -44, dy: 28, rot: -9, start: 0.00 },
    { src: 'assets/gallery/gallery-02.jpg', wide: true,  portrait: false, dx: 42,  dy: -16, rot: 7,  start: 0.05 },
    { src: 'assets/gallery/gallery-05.jpg', wide: true,  portrait: false, dx: -36, dy: -28, rot: -6, start: 0.11 },
    { src: 'assets/gallery/gallery-08.jpg', wide: false, portrait: false, dx: 30,  dy: 32,  rot: 8,  start: 0.16 },
    { src: 'assets/gallery/gallery-06.jpg', wide: false, portrait: true,  dx: 4,   dy: -34, rot: -4, start: 0.22 },
    { src: 'assets/gallery/gallery-09.jpg', wide: false, portrait: false, dx: -46, dy: 6,   rot: -10,start: 0.28 },
    { src: 'assets/gallery/gallery-04.jpg', wide: true,  portrait: false, dx: 45,  dy: 14,  rot: 6,  start: 0.34 },
    { src: 'assets/gallery/gallery-10.jpg', wide: false, portrait: false, dx: -24, dy: 34,  rot: 5,  start: 0.40 },
    { src: 'assets/gallery/gallery-03.jpg', wide: false, portrait: false, dx: 26,  dy: -30, rot: -7, start: 0.46 },
    { src: 'assets/gallery/gallery-07.jpg', wide: false, portrait: true,  dx: -8,  dy: 10,  rot: 3,  start: 0.52 }
  ];

  var tunnel = document.getElementById('photoTunnel');
  if (tunnel) {
    var isContactTop = tunnel.classList.contains('is-contact-top');
    var pin = document.createElement('div');
    pin.className = 'photo-tunnel-pin';
    var stage = document.createElement('div');
    stage.className = 'photo-tunnel-stage';

    var nodes = GALLERY_PHOTOS.map(function (item, idx) {
      var el = document.createElement('div');
      el.className = 'tunnel-photo' + (item.wide ? ' is-wide' : '') + (item.portrait ? ' is-portrait' : '');
      var img = document.createElement('img');
      img.src = item.src;
      img.alt = 'Dokumentasi kegiatan ' + (idx + 1);
      img.loading = 'lazy';
      el.appendChild(img);
      stage.appendChild(el);
      return { el: el, item: item };
    });

    pin.appendChild(stage);

    var hintEl = document.createElement('div');
    hintEl.className = 'tunnel-hint';
    hintEl.textContent = isContactTop ? 'SCROLL' : 'SCROLL KE BAWAH';
    pin.appendChild(hintEl);

    var endCta = null;
    if (!isContactTop) {
      endCta = document.createElement('div');
      endCta.className = 'tunnel-end-cta';
      endCta.innerHTML = '<span class="tunnel-end-label">Hubungi Saya</span>' +
        '<a class="btn-pill btn-blue" href="contact.html">Buka Halaman Contact &rarr;</a>';
      pin.appendChild(endCta);
    }

    tunnel.appendChild(pin);

    var span = 0.48;
    var virtualOffset = isContactTop ? 0.14 : 0.0;
    updaters.push(function () {
      var rawP = progress(tunnel);
      var p = clamp(virtualOffset + rawP * (1 - virtualOffset));
      var vwScale = Math.min(innerWidth, 1440) / 100;
      var vhScale = Math.min(innerHeight, 920) / 100;

      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        var t = (p - n.item.start) / span;
        if (t <= 0 || t >= 1) {
          n.el.style.opacity = '0';
          n.el.style.zIndex = '0';
          continue;
        }
        var spread = Math.pow(t, 1.16);
        var tx = n.item.dx * spread * vwScale;
        var ty = n.item.dy * spread * vhScale;
        var sc = 0.24 + Math.pow(t, 1.32) * 1.52;
        var rot = n.item.rot * (0.35 + t * 0.65);
        var op = t < 0.2 ? (t / 0.2) : (t > 0.72 ? Math.max(0, 1 - (t - 0.72) / 0.28) : 1);

        n.el.style.opacity = op.toFixed(3);
        n.el.style.zIndex = String(Math.round(t * 100));
        n.el.style.transform =
          'translate(-50%,-50%) translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) ' +
          'rotate(' + rot.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
      }

      hintEl.style.opacity = String(Math.max(0, 1 - rawP * 4.2).toFixed(3));
      if (endCta) {
        var ctaOp = clamp((rawP - 0.78) / 0.18);
        endCta.style.opacity = ctaOp.toFixed(3);
        endCta.classList.toggle('is-active', ctaOp > 0.25);
      }
    });
  }

  var queued = false;
  function tick() { queued = false; updaters.forEach(function (f) { f(); }); }
  addEventListener('scroll', function () {
    if (!queued) { queued = true; requestAnimationFrame(tick); }
  }, { passive: true });
  addEventListener('resize', tick);
  tick();
})();
