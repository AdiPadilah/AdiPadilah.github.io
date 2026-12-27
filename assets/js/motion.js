(function () {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var clamp = function (v) { return Math.max(0, Math.min(1, v)); };
  var progress = function (el) {
    var r = el.getBoundingClientRect();
    return clamp(-r.top / Math.max(1, r.height - innerHeight));
  };
  var updaters = [];

  var GALLERY_PHOTOS = [
    { src: 'assets/gallery/gallery-01.jpg', ratio: '570 / 760', wide: false, tall: false, portrait: false, dx: -44, dy: 28,  rot: -9,  start: 0.00 },
    { src: 'assets/gallery/gallery-02.jpg', ratio: '760 / 428', wide: true,  tall: false, portrait: false, dx: 42,  dy: -16, rot: 7,   start: 0.05 },
    { src: 'assets/gallery/gallery-05.jpg', ratio: '760 / 570', wide: true,  tall: false, portrait: false, dx: -36, dy: -28, rot: -6,  start: 0.11 },
    { src: 'assets/gallery/gallery-08.jpg', ratio: '428 / 760', wide: false, tall: true,  portrait: false, dx: 30,  dy: 32,  rot: 8,   start: 0.16 },
    { src: 'assets/gallery/gallery-06.jpg', ratio: '429 / 760', wide: false, tall: true,  portrait: false, dx: 4,   dy: -34, rot: -4,  start: 0.22 },
    { src: 'assets/gallery/gallery-09.jpg', ratio: '570 / 760', wide: false, tall: false, portrait: false, dx: -46, dy: 6,   rot: -10, start: 0.28 },
    { src: 'assets/gallery/gallery-04.jpg', ratio: '760 / 428', wide: true,  tall: false, portrait: false, dx: 45,  dy: 14,  rot: 6,   start: 0.34 },
    { src: 'assets/gallery/gallery-10.jpg', ratio: '428 / 760', wide: false, tall: true,  portrait: false, dx: -24, dy: 34,  rot: 5,   start: 0.40 },
    { src: 'assets/gallery/gallery-03.jpg', ratio: '570 / 760', wide: false, tall: false, portrait: false, dx: 26,  dy: -30, rot: -7,  start: 0.46 },
    { src: 'assets/gallery/gallery-07.jpg', ratio: '570 / 760', wide: false, tall: false, portrait: true,  dx: -8,  dy: 10,  rot: 3,   start: 0.52 }
  ];

  // Opening otomatis: 10 foto terbang keluar 3D, lalu mengungkapkan halaman utama
  function playPhotoOpening(options) {
    options = options || {};
    var durationMs = options.durationMs || 2750;
    var span = 0.48;
    var startOffset = options.startOffset || 0;
    var onReveal = options.onReveal || function () {};
    var nav = document.getElementById('floatingNav');
    var overlay = document.createElement('div');
    overlay.className = 'photo-opening-overlay is-visible';
    overlay.setAttribute('aria-label', 'Animasi pembuka galeri foto');

    var stage = document.createElement('div');
    stage.className = 'photo-opening-stage';

    var nodes = GALLERY_PHOTOS.map(function (item, idx) {
      var el = document.createElement('div');
      el.className = 'opening-photo' +
        (item.wide ? ' is-wide' : '') +
        (item.tall ? ' is-tall' : '') +
        (item.portrait ? ' is-portrait' : '');
      if (item.ratio) el.style.aspectRatio = item.ratio;
      var img = document.createElement('img');
      img.src = item.src;
      img.alt = 'Dokumentasi kegiatan ' + (idx + 1);
      el.appendChild(img);
      stage.appendChild(el);
      return { el: el, item: item };
    });

    var skipBtn = document.createElement('button');
    skipBtn.type = 'button';
    skipBtn.className = 'opening-skip-btn';
    skipBtn.textContent = 'Lewati \u2192';

    overlay.appendChild(stage);
    overlay.appendChild(skipBtn);
    document.body.appendChild(overlay);
    document.body.classList.add('opening-playing');
    if (nav) nav.classList.add('is-light');

    // Segera pindahkan scroll ke atas konten asli di balik overlay putih
    onReveal();

    var finished = false;
    var started = false;
    var rafId = null;
    var startTime = performance.now();

    function finish() {
      if (finished) return;
      finished = true;
      if (rafId) cancelAnimationFrame(rafId);
      overlay.classList.remove('is-visible');
      overlay.classList.add('is-fading');
      document.body.classList.remove('opening-playing');
      document.body.classList.remove('photo-opening-pending');
      document.body.classList.add('photo-opening-done');
      setTimeout(function () {
        if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      }, 480);
    }

    skipBtn.addEventListener('click', finish);

    function frame(now) {
      if (finished) return;
      var raw = clamp((now - startTime) / durationMs);
      var p = clamp(startOffset + raw * (1 - startOffset));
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
        var spread = Math.pow(t, 1.15);
        var tx = n.item.dx * spread * vwScale;
        var ty = n.item.dy * spread * vhScale;
        var sc = 0.24 + Math.pow(t, 1.32) * 1.54;
        var rot = n.item.rot * (0.35 + t * 0.65);
        var op = t < 0.18 ? (t / 0.18) : (t > 0.72 ? Math.max(0, 1 - (t - 0.72) / 0.28) : 1);

        n.el.style.opacity = op.toFixed(3);
        n.el.style.zIndex = String(Math.round(t * 100));
        n.el.style.transform =
          'translate(-50%,-50%) translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) ' +
          'rotate(' + rot.toFixed(1) + 'deg) scale(' + sc.toFixed(3) + ')';
      }

      if (raw >= 1) {
        finish();
      } else {
        rafId = requestAnimationFrame(frame);
      }
    }

    function startAnimation() {
      if (started || finished) return;
      started = true;
      startTime = performance.now();
      rafId = requestAnimationFrame(frame);
    }

    // Tunggu sebentar foto pertama siap (maks 650ms) agar animasi tidak berjalan kosong saat koneksi lambat
    var imgs = nodes.map(function (n) { return n.el.querySelector('img'); }).filter(Boolean);
    var readyCount = 0;
    var needed = Math.min(4, imgs.length);
    if (!needed) {
      startAnimation();
    } else {
      var onImgReady = function () {
        readyCount++;
        if (readyCount >= needed) startAnimation();
      };
      imgs.forEach(function (im) {
        if (im.complete) onImgReady();
        else {
          im.addEventListener('load', onImgReady, { once: true });
          im.addEventListener('error', onImgReady, { once: true });
        }
      });
      if (!started) setTimeout(startAnimation, 650);
    }
  }

  // Preload 10 foto diam-diam agar saat opening mulai semuanya langsung tajam
  function preloadGallery() {
    GALLERY_PHOTOS.forEach(function (item) {
      var im = new Image();
      im.src = item.src;
    });
  }

  var page = document.body.getAttribute('data-page');
  var main = document.querySelector('main');
  var nav = document.getElementById('floatingNav');

  var isFolderOpen = /(?:\?|&)open=1(?:&|$)/.test(location.search || '');
  if (isFolderOpen && window.history && window.history.replaceState) {
    try {
      window.history.replaceState(null, '', location.pathname + (location.hash || ''));
    } catch (err) {}
  }

  // 1. Portfolio (tanpa hash & bukan dari folder):
  //    PORTOFOLIO zoom ke huruf T saat scroll -> otomatis putar opening foto -> masuk ke konten!
  if (page === 'portfolio' && main && !location.hash && !isFolderOpen) {
    preloadGallery();
    document.body.classList.add('has-zoom');
    document.body.classList.add('photo-opening-pending');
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

    var openingTriggered = false;
    updaters.push(function () {
      if (openingTriggered) return;
      var p = progress(sec), q = clamp(p / 0.9);
      var s = Math.pow(110, q * q);
      var k = clamp(q * 1.6);
      var dx = (innerWidth / 2 - cx) * k, dy = (innerHeight / 2 - cy) * k;
      g.setAttribute('transform', 'translate(' + (cx + dx) + ' ' + (cy + dy) + ') rotate(' + (-6 * q) +
        ') scale(' + s + ') translate(' + (-cx) + ' ' + (-cy) + ')');
      hint.style.opacity = 1 - clamp(p * 6);
      sec.firstChild.style.backgroundColor = p > 0.86 ? '#f8fafc' : '';
      sec.firstChild.style.backgroundImage = p > 0.86 ? 'none' : '';
      if (nav) nav.classList.toggle('is-light', p > 0.78);

      // Begitu zoom PORTOFOLIO selesai jadi putih -> jalankan animasi foto otomatis!
      if (p >= 0.88) {
        openingTriggered = true;
        playPhotoOpening({
          durationMs: 2800,
          startOffset: 0.04,
          onReveal: function () {
            sec.style.display = 'none';
            window.scrollTo({ top: 0, behavior: 'instant' });
          }
        });
      }
    });
  }

  // 1b. Portfolio dari folder dokumen (#projects/#certificates/#awards) atau Contact:
  //     langsung putar opening foto otomatis, lalu tampilkan konten/tab tujuan
  if (((page === 'portfolio' && (location.hash || isFolderOpen)) || page === 'contact') && main) {
    preloadGallery();
    document.body.classList.add('has-photo-opening');
    document.body.classList.add('photo-opening-pending');
    playPhotoOpening({
      durationMs: 2450,
      startOffset: 0.1,
      onReveal: function () {
        try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); }
      }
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
      if (c.classList.contains('is-cert-card')) return;
      last = c;
      c.classList.add('tilt');
      c.style.animation = 'none';
      var r = c.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = 'perspective(1000px) rotateY(' + x * 5 + 'deg) rotateX(' + -y * 5 + 'deg) translateY(-6px)';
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
