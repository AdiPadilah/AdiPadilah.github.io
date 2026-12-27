(function () {
  var data = window.PORTFOLIO_DATA;
  if (!data) return;

  function esc(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  var toastEl = document.getElementById('toast');
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2600);
  }

  // Modal helpers (Preview + Project Details + CV)
  var modalEl = document.getElementById('previewModal');
  var modalImg = document.getElementById('modalImg');
  var modalTitle = document.getElementById('modalTitle');
  var modalExtra = document.getElementById('modalExtra');
  var modalClose = document.getElementById('modalClose');

  var cvModalEl = document.getElementById('cvModal');
  var openCvBtn = document.getElementById('openCvBtn');
  var cvModalClose = document.getElementById('cvModalClose');

  function openPreview(src, title, extraHtml) {
    if (!modalEl || !modalImg || !modalTitle) return;
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    if (modalExtra) {
      if (extraHtml) {
        modalExtra.innerHTML = extraHtml;
        modalExtra.style.display = 'block';
      } else {
        modalExtra.innerHTML = '';
        modalExtra.style.display = 'none';
      }
    }
    modalEl.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    if (modalEl) modalEl.classList.remove('open');
    if (cvModalEl) cvModalEl.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeAllModals);
  if (cvModalClose) cvModalClose.addEventListener('click', closeAllModals);
  if (openCvBtn && cvModalEl) {
    openCvBtn.addEventListener('click', function () {
      cvModalEl.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }
  [modalEl, cvModalEl].forEach(function (m) {
    if (m) {
      m.addEventListener('click', function (e) {
        if (e.target === m) closeAllModals();
      });
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAllModals();
  });

  // Standalone cert page mobile toggle
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
  }

  // Global delegated actions (copy URL, zoom preview, project details modal)
  document.addEventListener('click', function (e) {
    var copyBtn = e.target.closest('[data-copy-url]');
    if (copyBtn) {
      var url = copyBtn.getAttribute('data-copy-url');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          showToast('Tautan disalin: ' + url);
        });
      } else {
        showToast('URL: ' + url);
      }
      return;
    }

    var detailBtn = e.target.closest('[data-project-id]');
    if (detailBtn) {
      var pid = detailBtn.getAttribute('data-project-id');
      var proj = data.projects.find(function (item) {
        return item.id === pid;
      });
      if (proj) {
        var tagsHtml = proj.tags
          .map(function (t) {
            return '<span class="p-card-tag">' + esc(t) + '</span>';
          })
          .join('');
        var linksHtml = proj.links
          .map(function (l) {
            var cls = l.primary ? 'btn-pill btn-blue btn-card-sm' : 'btn-pill btn-light-secondary btn-card-sm';
            return (
              '<a class="' +
              cls +
              '" href="' +
              esc(l.url) +
              '" target="_blank" rel="noopener noreferrer">' +
              esc(l.label) +
              ' &#8599;</a>'
            );
          })
          .join('');
        var body =
          '<p style="margin:0 0 12px;color:#334155;font-size:0.95rem;">' +
          esc(proj.summary) +
          '</p>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px;">' +
          tagsHtml +
          '</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
          linksHtml +
          '<a class="btn-pill btn-light-secondary btn-card-sm" href="' +
          esc(proj.image) +
          '" target="_blank" rel="noopener noreferrer">Buka Gambar HD &#8599;</a>' +
          '</div>';
        openPreview(proj.image + '?v=15', proj.title, body);
      }
      return;
    }

    function openCertModal(slug) {
      var cert = data.certificates.find(function (item) {
        return item.slug === slug;
      });
      if (!cert) return;
      var pageHref = 'sertifikat/' + cert.slug + '.html';
      var shareUrl = data.profile.siteUrl + '/' + pageHref;
      var badgeBg = cert.isGold ? '#fef3c7;color:#92400e;' : '#e0efff;color:#005ad4;';
      var verifyBtn = cert.officialUrl
        ? '<a class="btn-pill btn-light-secondary btn-card-sm" href="' +
          esc(cert.officialUrl) +
          '" target="_blank" rel="noopener noreferrer">Verifikasi Resmi &#8599;</a>'
        : '';
      var body =
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:10px;">' +
        '<span style="font-size:0.74rem;font-weight:700;padding:4px 10px;border-radius:999px;background:' +
        badgeBg +
        '">' +
        esc(cert.categoryLabel) +
        '</span>' +
        '<span style="font-size:0.82rem;font-weight:700;color:#475569;">' +
        esc(cert.issuer) +
        '</span>' +
        '</div>' +
        '<p style="margin:0;color:#334155;font-size:0.93rem;line-height:1.55;">' +
        esc(cert.description) +
        '</p>' +
        '<div class="cert-modal-meta">' +
        '<div class="cert-modal-row"><span>Terbit</span><strong>' +
        esc(cert.issueDate) +
        '</strong></div>' +
        '<div class="cert-modal-row"><span>Masa Berlaku</span><strong>' +
        esc(cert.expiryDate) +
        '</strong></div>' +
        '<div class="cert-modal-row"><span>ID Kredensial</span><strong>' +
        esc(cert.credentialId) +
        '</strong></div>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:10px;">' +
        '<a class="btn-pill btn-blue btn-card-sm" href="' +
        esc(pageHref) +
        '">Buka Halaman Web &#8599;</a>' +
        '<a class="btn-pill btn-light-secondary btn-card-sm" href="' +
        esc(cert.image) +
        '" target="_blank" rel="noopener noreferrer">Buka Gambar HD &#8599;</a>' +
        '<button type="button" class="btn-pill btn-light-secondary btn-card-sm" data-copy-url="' +
        esc(shareUrl) +
        '">Salin Link</button>' +
        verifyBtn +
        '</div>';
      openPreview(cert.image, cert.shortTitle || cert.title, body);
    }

    var certEl = e.target.closest('[data-cert-slug]');
    if (certEl) {
      openCertModal(certEl.getAttribute('data-cert-slug'));
      return;
    }

    var previewEl = e.target.closest('[data-preview-src]');
    if (previewEl) {
      openPreview(
        previewEl.getAttribute('data-preview-src'),
        previewEl.getAttribute('data-preview-title') || 'Pratinjau'
      );
    }
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var certEl = e.target.closest && e.target.closest('[data-cert-slug]');
    if (certEl) {
      e.preventDefault();
      certEl.click();
    }
  });

  // =========================================================
  // FLOATING PILL NAV + MASCOT INDICATOR + PARALLAX EFFECTS
  // =========================================================
  var floatingNav = document.getElementById('floatingNav');
  var navPillBg = document.getElementById('navPillBg');
  var navMascot = document.getElementById('navMascot');
  var heroSection = document.getElementById('home');
  var heroParallaxImg = document.getElementById('heroParallaxImg');
  var heroWelcome = document.getElementById('heroWelcome');
  var giantPortfolio = document.getElementById('giantPortfolio');

  if (heroSection) {
    function toggleHeroSunrise() {
      var revealed = heroSection.classList.toggle('is-revealed');
      heroSection.setAttribute('aria-pressed', revealed ? 'true' : 'false');
    }
    heroSection.addEventListener('click', toggleHeroSunrise);
    heroSection.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleHeroSunrise();
      }
    });
  }
  var portfolioBand = document.getElementById('portfolio');
  var portraitStage = document.getElementById('portraitStage');
  var portraitCanvas = document.getElementById('portraitCanvas');

  // Cinematic Soft Liquid Portrait Reveal Engine (matches reference video 00:04-00:11):
  // - Hover (Adi mode): Silky-smooth soft-feathered radial brush puddle following cursor with gentle ambient aura
  // - Click / Tap: Smooth curved soft-feathered wave sweep toggles full Kim Dokja <-> Adi
  if (portraitStage && portraitCanvas && portraitCanvas.getContext) {
    var CW = 768;
    var CH = 1024;
    var ctx = portraitCanvas.getContext('2d');

    var maskCanvas = document.createElement('canvas');
    maskCanvas.width = CW;
    maskCanvas.height = CH;
    var maskCtx = maskCanvas.getContext('2d');

    var baseBuf = document.createElement('canvas');
    baseBuf.width = CW;
    baseBuf.height = CH;
    var baseCtx = baseBuf.getContext('2d');

    var heroBuf = document.createElement('canvas');
    heroBuf.width = CW;
    heroBuf.height = CH;
    var heroCtx = heroBuf.getContext('2d');

    var baseImg = new Image();
    var heroImg = new Image();
    var baseReady = false;
    var heroReady = false;

    var mode = 'liquid';
    var stamps = [];
    var HOLD_MS = 950;
    var SHRINK_MS = 600;
    var BRUSH_R = 132;
    var rafId = null;
    var isHovering = false;
    var targetPt = null;
    var springPt = null;
    var prevSpringPt = null;
    var fullProgress = 0;
    var fullTarget = 0;

    function drawSoftFeatherDot(targetCtx, x, y, rad, alpha) {
      // Crisp full-contrast core with smooth rounded liquid feather edge (like video 00:05-00:10)
      var grad = targetCtx.createRadialGradient(x, y, rad * 0.68, x, y, rad);
      grad.addColorStop(0, 'rgba(0,0,0,' + alpha.toFixed(3) + ')');
      grad.addColorStop(0.72, 'rgba(0,0,0,' + (alpha * 0.94).toFixed(3) + ')');
      grad.addColorStop(0.9, 'rgba(0,0,0,' + (alpha * 0.42).toFixed(3) + ')');
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      targetCtx.fillStyle = grad;
      targetCtx.beginPath();
      targetCtx.arc(x, y, rad, 0, Math.PI * 2);
      targetCtx.fill();
    }

    function addBlob(x, y, r, now, holdMs) {
      stamps.push({
        x: x,
        y: y,
        r: r || BRUSH_R,
        born: now,
        hold: holdMs || HOLD_MS
      });
      if (stamps.length > 160) stamps.splice(0, stamps.length - 160);
      scheduleFrame();
    }

    function addSmoothStroke(x1, y1, x2, y2, now) {
      var dx = x2 - x1;
      var dy = y2 - y1;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var steps = Math.max(1, Math.ceil(dist / 18));
      for (var i = 1; i <= steps; i++) {
        var t = i / steps;
        addBlob(x1 + dx * t, y1 + dy * t, BRUSH_R, now, HOLD_MS);
      }
    }

    function drawStaticBase() {
      ctx.clearRect(0, 0, CW, CH);
      if (baseReady) {
        ctx.globalCompositeOperation = 'source-over';
        ctx.drawImage(baseImg, 0, 0, CW, CH);
        portraitStage.classList.add('canvas-ready');
      }
    }

    function drawFullFrame(now) {
      fullProgress += (fullTarget - fullProgress) * 0.088;
      var sweepY = fullProgress * (CH + 220) - 110;

      // Soft feathered liquid wave gradient mask (no harsh jagged neon line)
      maskCtx.clearRect(0, 0, CW, CH);
      maskCtx.globalCompositeOperation = 'source-over';
      var waveGrad = maskCtx.createLinearGradient(0, sweepY - 120, 0, sweepY + 95);
      waveGrad.addColorStop(0, 'rgba(0,0,0,1)');
      waveGrad.addColorStop(0.65, 'rgba(0,0,0,0.85)');
      waveGrad.addColorStop(1, 'rgba(0,0,0,0)');
      maskCtx.fillStyle = waveGrad;
      maskCtx.beginPath();
      maskCtx.moveTo(0, 0);
      for (var x = 0; x <= CW; x += 28) {
        var wave = Math.sin(x * 0.011 + now * 0.003) * 22 + Math.cos(x * 0.024 - now * 0.004) * 10;
        maskCtx.lineTo(x, sweepY + 95 + wave);
      }
      maskCtx.lineTo(CW, 0);
      maskCtx.closePath();
      maskCtx.fill();

      baseCtx.clearRect(0, 0, CW, CH);
      baseCtx.globalCompositeOperation = 'source-over';
      baseCtx.drawImage(baseImg, 0, 0, CW, CH);
      baseCtx.globalCompositeOperation = 'destination-out';
      baseCtx.drawImage(maskCanvas, 0, 0);

      heroCtx.clearRect(0, 0, CW, CH);
      heroCtx.globalCompositeOperation = 'source-over';
      heroCtx.drawImage(heroImg, 0, 0, CW, CH);
      heroCtx.globalCompositeOperation = 'destination-in';
      heroCtx.drawImage(maskCanvas, 0, 0);

      ctx.clearRect(0, 0, CW, CH);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(baseBuf, 0, 0);
      if (heroReady) ctx.drawImage(heroBuf, 0, 0);

      // Subtle atmospheric red veil along the sweeping crest (clean like video 00:04)
      if (fullProgress > 0.02 && fullProgress < 0.96) {
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        var veil = ctx.createRadialGradient(CW / 2, sweepY, 20, CW / 2, sweepY, CW * 0.56);
        veil.addColorStop(0, 'rgba(220, 38, 38, 0.24)');
        veil.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = veil;
        ctx.fillRect(0, Math.max(0, sweepY - 140), CW, 280);
        ctx.restore();
      }

      portraitStage.classList.add('canvas-ready');
      if (Math.abs(fullTarget - fullProgress) > 0.004) {
        scheduleFrame();
      } else if (fullTarget === 0) {
        fullProgress = 0;
        mode = 'liquid';
        portraitStage.setAttribute('data-mode', 'liquid');
        portraitStage.setAttribute('aria-pressed', 'false');
        stamps = [];
        targetPt = null;
        springPt = null;
        prevSpringPt = null;
        drawStaticBase();
      } else {
        fullProgress = 1;
        ctx.clearRect(0, 0, CW, CH);
        ctx.drawImage(heroImg, 0, 0, CW, CH);
      }
    }

    function renderFrame(now) {
      rafId = null;
      if (!baseReady) return;

      if (mode === 'full') {
        drawFullFrame(now);
        return;
      }

      if (isHovering && targetPt) {
        if (!springPt) {
          springPt = { x: targetPt.x, y: targetPt.y };
          prevSpringPt = { x: targetPt.x, y: targetPt.y };
        } else {
          prevSpringPt.x = springPt.x;
          prevSpringPt.y = springPt.y;
          springPt.x += (targetPt.x - springPt.x) * 0.24;
          springPt.y += (targetPt.y - springPt.y) * 0.24;
        }
        addSmoothStroke(prevSpringPt.x, prevSpringPt.y, springPt.x, springPt.y, now);
      }

      var alive = [];
      for (var i = 0; i < stamps.length; i++) {
        if (now - stamps[i].born < stamps[i].hold + SHRINK_MS) alive.push(stamps[i]);
      }
      stamps = alive;

      if (!heroReady || stamps.length === 0) {
        drawStaticBase();
        if (isHovering && targetPt) scheduleFrame();
        return;
      }

      // Soft feathered liquid-brush mask (smooth transitions like video 00:04-00:11)
      maskCtx.clearRect(0, 0, CW, CH);
      maskCtx.globalCompositeOperation = 'source-over';
      for (var j = 0; j < stamps.length; j++) {
        var st = stamps[j];
        var age = now - st.born;
        var ratio = 1;
        if (age > st.hold) {
          var t = Math.min(1, (age - st.hold) / SHRINK_MS);
          ratio = 1 - t * t * (3 - 2 * t);
        }
        var rad = st.r * (0.35 + ratio * 0.65);
        if (rad < 6 || ratio <= 0.01) continue;
        drawSoftFeatherDot(maskCtx, st.x, st.y, rad, ratio);
      }

      baseCtx.clearRect(0, 0, CW, CH);
      baseCtx.globalCompositeOperation = 'source-over';
      baseCtx.drawImage(baseImg, 0, 0, CW, CH);
      baseCtx.globalCompositeOperation = 'destination-out';
      baseCtx.drawImage(maskCanvas, 0, 0);

      heroCtx.clearRect(0, 0, CW, CH);
      heroCtx.globalCompositeOperation = 'source-over';
      heroCtx.drawImage(heroImg, 0, 0, CW, CH);
      heroCtx.globalCompositeOperation = 'destination-in';
      heroCtx.drawImage(maskCanvas, 0, 0);

      ctx.clearRect(0, 0, CW, CH);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(baseBuf, 0, 0);
      ctx.drawImage(heroBuf, 0, 0);

      portraitStage.classList.add('canvas-ready');
      scheduleFrame();
    }

    function scheduleFrame() {
      if (!rafId) rafId = window.requestAnimationFrame(renderFrame);
    }

    function clientToCanvas(clientX, clientY) {
      var rect = portraitStage.getBoundingClientRect();
      return {
        x: ((clientX - rect.left) / rect.width) * CW,
        y: ((clientY - rect.top) / rect.height) * CH
      };
    }

    function toggleDokja() {
      stamps = [];
      if (mode !== 'full') {
        mode = 'full';
        fullProgress = 0;
        fullTarget = 1;
        portraitStage.setAttribute('data-mode', 'full');
        portraitStage.setAttribute('aria-pressed', 'true');
      } else {
        fullTarget = fullTarget > 0.5 ? 0 : 1;
        portraitStage.setAttribute('aria-pressed', fullTarget > 0.5 ? 'true' : 'false');
      }
      targetPt = null;
      springPt = null;
      prevSpringPt = null;
      scheduleFrame();
    }

    portraitStage.addEventListener('pointerdown', function (e) {
      e.preventDefault();
    });

    portraitStage.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      isHovering = true;
      portraitStage.classList.add('is-erasing');
      var pt = clientToCanvas(e.clientX, e.clientY);
      if (mode === 'full') return;
      targetPt = { x: pt.x, y: pt.y };
      springPt = { x: pt.x, y: pt.y };
      prevSpringPt = { x: pt.x, y: pt.y };
      addBlob(pt.x, pt.y, BRUSH_R, performance.now(), HOLD_MS);
    });

    portraitStage.addEventListener('pointermove', function (e) {
      var pt = clientToCanvas(e.clientX, e.clientY);
      if (mode === 'full') return;
      if (e.pointerType !== 'touch') {
        isHovering = true;
        portraitStage.classList.add('is-erasing');
      }
      targetPt = { x: pt.x, y: pt.y };
      if (!springPt) {
        springPt = { x: pt.x, y: pt.y };
        prevSpringPt = { x: pt.x, y: pt.y };
      }
      scheduleFrame();
    });

    portraitStage.addEventListener('pointerleave', function () {
      isHovering = false;
      targetPt = null;
      springPt = null;
      prevSpringPt = null;
      portraitStage.classList.remove('is-erasing');
    });

    portraitStage.addEventListener('click', toggleDokja);
    portraitStage.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleDokja();
      }
    });

    baseImg.onload = function () {
      baseReady = true;
      drawStaticBase();
    };
    heroImg.onload = function () {
      heroReady = true;
    };
    baseImg.src = 'assets/img/adi-portrait-base.png?v=14';
    heroImg.src = 'assets/img/adi-portrait-hero.png?v=14';
    if (baseImg.complete && baseImg.naturalWidth > 0) {
      baseReady = true;
      drawStaticBase();
    }
    if (heroImg.complete && heroImg.naturalWidth > 0) {
      heroReady = true;
    }
  }

  var lastActiveSection = null;
  function positionNavPill(activeLink) {
    if (!floatingNav || !navPillBg || !activeLink) return;
    var left = activeLink.offsetLeft;
    var width = activeLink.offsetWidth;
    var sec = activeLink.getAttribute('data-section') || activeLink.getAttribute('href') || '';
    navPillBg.style.width = width + 'px';
    navPillBg.style.transform = 'translateX(' + (left - 6) + 'px)';
    if (navMascot) {
      var mascotX = left + width / 2 - 19;
      navMascot.style.transform = 'translateX(' + mascotX + 'px)';
      if (lastActiveSection && lastActiveSection !== sec) {
        navMascot.classList.remove('is-hopping');
        void navMascot.offsetWidth;
        navMascot.classList.add('is-hopping');
      }
    }
    lastActiveSection = sec;
  }

  var activeStaticNav = floatingNav ? floatingNav.querySelector('a.active') : null;
  var navItems = floatingNav ? Array.prototype.slice.call(floatingNav.querySelectorAll('a[data-section]')) : [];
  var sections = navItems
    .map(function (a) {
      return document.getElementById(a.getAttribute('data-section'));
    })
    .filter(Boolean);

  // =========================================================
  // CROSS-PAGE VIDEO TRANSITION (DARK->LIGHT MORPH + PILL HOP)
  // =========================================================
  var NAV_TX_KEY = 'adi_nav_transition';
  var curtainEl = document.getElementById('pageIntroCurtain');
  var bodyEl = document.body;
  var pageName = bodyEl && bodyEl.getAttribute ? (bodyEl.getAttribute('data-page') || '') : '';
  var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var landedFromLight = false;
  var savedNavTx = null;

  try {
    var rawTx = window.sessionStorage && window.sessionStorage.getItem(NAV_TX_KEY);
    if (rawTx) {
      var parsedTx = JSON.parse(rawTx);
      window.sessionStorage.removeItem(NAV_TX_KEY);
      if (parsedTx && Date.now() - (parsedTx.ts || 0) < 5000) {
        savedNavTx = parsedTx;
      }
    }
  } catch (err) {
    savedNavTx = null;
  }

  if (savedNavTx && savedNavTx.fromTheme === 'light' && (pageName === 'portfolio' || pageName === 'contact')) {
    landedFromLight = true;
    if (bodyEl && bodyEl.classList) bodyEl.classList.add('nav-from-light');
    if (curtainEl && curtainEl.classList) curtainEl.classList.add('is-soft');
  }

  if (curtainEl) {
    function finishCurtain() {
      if (curtainEl && curtainEl.classList) curtainEl.classList.add('is-done');
    }
    if (prefersReduced) {
      finishCurtain();
    } else {
      curtainEl.addEventListener('animationend', function (e) {
        if (e.target === curtainEl) finishCurtain();
      });
      setTimeout(finishCurtain, landedFromLight ? 900 : 1400);
    }
  }

  var pillHandoffActive = false;
  // Smoothly slide floating nav pill & hop mascot from previous page's tab to current active tab
  if (floatingNav && savedNavTx && activeStaticNav && !prefersReduced) {
    var navAllLinks = Array.prototype.slice.call(floatingNav.querySelectorAll('a'));
    var prevTabLink = navAllLinks.find(function (a) {
      return (a.textContent || '').trim().toLowerCase() === String(savedNavTx.fromTab || '').toLowerCase();
    });
    if (prevTabLink && prevTabLink !== activeStaticNav) {
      pillHandoffActive = true;
      var wantLight = floatingNav.classList.contains('is-light');
      floatingNav.classList.add('is-instant');
      if (savedNavTx.fromTheme === 'dark') floatingNav.classList.remove('is-light');
      else if (savedNavTx.fromTheme === 'light') floatingNav.classList.add('is-light');
      lastActiveSection = null;
      positionNavPill(prevTabLink);
      void floatingNav.offsetWidth;
      floatingNav.classList.remove('is-instant');
      setTimeout(function () {
        pillHandoffActive = false;
        if (!bodyEl || !bodyEl.classList || !bodyEl.classList.contains('has-zoom')) {
          if (wantLight) floatingNav.classList.add('is-light');
          else floatingNav.classList.remove('is-light');
        }
        positionNavPill(activeStaticNav);
      }, landedFromLight ? 80 : 180);
    }
  }

  window.addEventListener('pageshow', function () {
    if (bodyEl && bodyEl.classList) bodyEl.classList.remove('is-exiting');
  });

  // Intercept internal cross-page navigation links to save origin tab/theme + brief exit fade
  document.addEventListener('click', function (e) {
    var link = e.target.closest && e.target.closest('a[href]');
    if (!link) return;
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.getAttribute('target') === '_blank' || link.hasAttribute('download')) return;
    var href = link.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || href.indexOf('http') === 0 || href.indexOf('mailto:') === 0) return;
    var isInternalPage = /^(index\.html|portfolio\.html|contact\.html)(\?[^#]*)?(#.*)?$/i.test(href);
    if (!isInternalPage) return;

    var curActiveLink = floatingNav ? floatingNav.querySelector('a.active') : null;
    var fromTab = curActiveLink ? (curActiveLink.textContent || '').trim() : (pageName === 'home' ? 'About' : pageName);
    var fromTheme = floatingNav && floatingNav.classList.contains('is-light') ? 'light' : 'dark';
    if (pageName === 'portfolio' || pageName === 'contact') fromTheme = 'light';

    var targetBase = href.split('#')[0].split('?')[0].toLowerCase();
    var samePage =
      (targetBase === 'portfolio.html' && pageName === 'portfolio') ||
      (targetBase === 'contact.html' && pageName === 'contact') ||
      (targetBase === 'index.html' && pageName === 'home');
    if (samePage) return;

    try {
      if (window.sessionStorage) {
        window.sessionStorage.setItem(NAV_TX_KEY, JSON.stringify({ fromTab: fromTab, fromTheme: fromTheme, ts: Date.now() }));
      }
    } catch (err) {}

    if (!prefersReduced && bodyEl && bodyEl.classList) {
      e.preventDefault();
      bodyEl.classList.add('is-exiting');
      setTimeout(function () {
        window.location.href = href;
      }, 170);
    }
  });

  var fanDeckEl = document.getElementById('fanDeck');
  var experienceListEl = document.getElementById('experienceList');

  function updateExperienceSpotlight() {
    if (!experienceListEl) return;
    var rows = experienceListEl.querySelectorAll('.timeline-row');
    if (!rows.length) return;
    var listRect = experienceListEl.getBoundingClientRect();
    var focusY = listRect.top + listRect.height * 0.46;
    var bestIdx = 0;
    var bestDist = Infinity;
    for (var i = 0; i < rows.length; i++) {
      var rr = rows[i].getBoundingClientRect();
      var center = rr.top + rr.height * 0.5;
      var d = Math.abs(center - focusY);
      if (d < bestDist) {
        bestDist = d;
        bestIdx = i;
      }
    }
    for (var j = 0; j < rows.length; j++) {
      rows[j].classList.toggle('is-spotlight', j === bestIdx);
    }
  }

  function updateScrollEffects() {
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var vh = window.innerHeight || 800;

    if (heroParallaxImg) {
      var scale = 1.03 + Math.min(scrollY * 0.00032, 0.18);
      var shiftY = Math.min(scrollY * 0.3, 210);
      heroParallaxImg.style.transform = 'translate3d(0,' + shiftY + 'px,0) scale(' + scale.toFixed(4) + ')';
    }

    if (heroWelcome) {
      var heroShift = Math.min(scrollY * 0.28, 120);
      var opacity = Math.max(1 - scrollY / 540, 0);
      heroWelcome.setAttribute('transform', 'translate(0,' + (-heroShift * 0.35).toFixed(1) + ')');
      heroWelcome.style.opacity = opacity.toFixed(3);
    }

    // Scroll-linked dark -> light background color morph + giant PORTFOLIO zoom (00:25 - 00:27)
    var morphProgress = 0;
    if (giantPortfolio && portfolioBand) {
      var rect = portfolioBand.getBoundingClientRect();
      var total = Math.max(1, rect.height);
      morphProgress = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (total * 0.95)));
      var eased = morphProgress < 0.5
        ? 4 * morphProgress * morphProgress * morphProgress
        : 1 - Math.pow(-2 * morphProgress + 2, 3) / 2;

      var r = Math.round(7 + (248 - 7) * eased);
      var g = Math.round(11 + (250 - 11) * eased);
      var b = Math.round(20 + (252 - 20) * eased);
      portfolioBand.style.backgroundColor = 'rgb(' + r + ',' + g + ',' + b + ')';

      var gScale = 0.78 + eased * 0.62;
      var gShiftY = (1 - eased) * 60 - eased * 18;
      var gOpacity = morphProgress < 0.65
        ? Math.min(1, 0.18 + eased * 1.15)
        : Math.max(0.16, 1 - (morphProgress - 0.65) / 0.35);
      giantPortfolio.style.transform = 'translate3d(0,' + gShiftY.toFixed(1) + 'px,0) scale(' + gScale.toFixed(3) + ')';
      giantPortfolio.style.opacity = gOpacity.toFixed(3);

      var textCol = eased > 0.72 ? 'rgba(15, 23, 42, 0.18)' : '#ffffff';
      giantPortfolio.style.color = textCol;
    }

    // Scroll-driven full-width asymmetric scatter burst on certificates deck (00:34 - 00:35)
    if (fanDeckEl) {
      var fRect = fanDeckEl.getBoundingClientRect();
      if (fRect.top < vh * 1.08 && fRect.bottom > -160) {
        var fNorm = Math.max(0, Math.min(1, (vh * 0.96 - fRect.top) / (vh * 0.62)));
        var fEase = 1 - Math.pow(1 - fNorm, 3);
        fanDeckEl.style.setProperty('--fan-spread', fEase.toFixed(3));
      }
    }

    if (floatingNav && portfolioBand) {
      if (morphProgress >= 0.58 || scrollY >= portfolioBand.offsetTop + portfolioBand.offsetHeight * 0.55) {
        floatingNav.classList.add('is-light');
      } else {
        floatingNav.classList.remove('is-light');
      }
    }

    updateExperienceSpotlight();

    if (sections.length) {
      var current = sections[0].id;
      var probe = scrollY + 220;
      sections.forEach(function (sec) {
        if (probe >= sec.offsetTop) current = sec.id;
      });
      navItems.forEach(function (a) {
        var isMatch = a.getAttribute('data-section') === current;
        a.classList.toggle('active', isMatch);
        if (isMatch) positionNavPill(a);
      });
    } else if (activeStaticNav && !pillHandoffActive) {
      positionNavPill(activeStaticNav);
    }
  }

  if (floatingNav) {
    window.addEventListener('scroll', updateScrollEffects, { passive: true });
    window.addEventListener('resize', updateScrollEffects);
    window.addEventListener('load', updateScrollEffects);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateScrollEffects);
    }
    updateScrollEffects();
  }

  // =========================================================
  // RENDER EDUCATION & EXPERIENCE TIMELINE
  // =========================================================
  function getOrgBadge(name) {
    var words = String(name || '').replace(/[^a-zA-Z0-9\s]/g, ' ').trim().split(/\s+/);
    if (!words.length) return '•';
    if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
  }

  function renderTimelineList(targetId, items, isEdu) {
    var el = document.getElementById(targetId);
    if (!el || !items) return;
    el.innerHTML = items
      .map(function (item, i) {
        var org = isEdu ? item.school : item.org;
        var role = isEdu ? item.program : item.role;
        var badgeHtml = item.logo
          ? '<span class="timeline-org-badge has-logo"><img src="' +
            esc(item.logo + '?v=27') +
            '" alt="Logo ' +
            esc(org) +
            '" loading="lazy" /></span>'
          : '<span class="timeline-org-badge">' +
            esc(getOrgBadge(org)) +
            '</span>';
        return (
          '<div class="timeline-row" style="transition-delay:' +
          (i * 65) +
          'ms;">' +
          '<div class="timeline-num">' +
          (i + 1) +
          '</div>' +
          '<div class="timeline-card">' +
          '<div class="timeline-card-top">' +
          '<span class="timeline-org-wrap">' +
          badgeHtml +
          '<span class="timeline-org">' +
          esc(org) +
          '</span>' +
          '</span>' +
          '<span class="timeline-period">' +
          esc(item.period) +
          '</span>' +
          '</div>' +
          '<div class="timeline-role">' +
          esc(role) +
          '</div>' +
          '<div class="timeline-meta">' +
          esc(item.meta) +
          '</div>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');
  }

  renderTimelineList('educationList', data.education, true);
  renderTimelineList('experienceList', data.experiences, false);
  if (experienceListEl) {
    experienceListEl.addEventListener('scroll', updateExperienceSpotlight, { passive: true });
    updateExperienceSpotlight();
  }

  // Smooth Scroll Reveal Observer for About, Timeline Columns, Folders & Deck
  var revealTargets = Array.prototype.slice.call(
    document.querySelectorAll('.reveal-el, #educationList, #experienceList, .highlights-deck-section')
  );
  function revealInViewport() {
    var vh = window.innerHeight || 800;
    revealTargets.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.05 && rect.bottom > -40) {
        el.classList.add('is-visible');
      }
    });
  }
  if ('IntersectionObserver' in window && revealTargets.length) {
    revealTargets.forEach(function (el) {
      if (!el.classList.contains('reveal-el')) el.classList.add('reveal-el');
    });
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.04, rootMargin: '0px 0px -10px 0px' }
    );
    revealTargets.forEach(function (el) {
      io.observe(el);
    });
    window.addEventListener('scroll', revealInViewport, { passive: true });
    window.addEventListener('load', revealInViewport);
    revealInViewport();
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // =========================================================
  // DYNAMIC 3D GLASS FOLDERS (EXACT ITEM COUNT: 10 / 9 / 1)
  // =========================================================
  function populateFolderThumbs(thumbsId, countId, items, isPaper) {
    var thumbsEl = document.getElementById(thumbsId);
    var countEl = document.getElementById(countId);
    if (countEl) countEl.textContent = String(items.length);
    if (!thumbsEl) return;
    var n = items.length;
    thumbsEl.innerHTML = items
      .map(function (item, i) {
        var pos = 0;
        var u = 0;
        if (n > 1 && i > 0) {
          var side = i % 2 === 1 ? -1 : 1;
          var step = Math.ceil(i / 2);
          var maxStep = Math.ceil((n - 1) / 2);
          u = step / maxStep;
          pos = side * u;
        }
        // Index 0 sits frontmost-center (highest z-index); remaining items fan symmetrically behind left & right
        var z = n - i;
        var rx = n === 1 ? 0 : pos * 26;
        var ry = n === 1 ? 10 : 8 + u * 12;
        var rr = n === 1 ? 0 : pos * 4;
        var ox = n === 1 ? 0 : pos * 76;
        var oy = n === 1 ? -44 : -58 + u * 28;
        var or = n === 1 ? 0 : pos * 18;
        var delay = n === 1 ? 0 : i * 20;
        var cls = isPaper ? 'folder-mini is-paper' : 'folder-mini';
        var src = item.image + (isPaper ? '' : '?v=15');
        return (
          '<div class="' +
          cls +
          '" style="z-index:' +
          z +
          ';--rx:' +
          rx.toFixed(1) +
          'px;--ry:' +
          ry.toFixed(1) +
          'px;--rr:' +
          rr.toFixed(1) +
          'deg;--ox:' +
          ox.toFixed(1) +
          'px;--oy:' +
          oy.toFixed(1) +
          'px;--or:' +
          or.toFixed(1) +
          'deg;--delay:' +
          delay +
          'ms;">' +
          '<img src="' +
          esc(src) +
          '" alt="" loading="lazy" />' +
          '</div>'
        );
      })
      .join('');
  }

  populateFolderThumbs('folderProjectsThumbs', 'folderProjectsCount', data.projects, false);
  populateFolderThumbs(
    'folderCertsThumbs',
    'folderCertsCount',
    data.certificates.filter(function (c) { return c.portfolioGroup === 'certificates'; }),
    true
  );
  populateFolderThumbs(
    'folderAwardsThumbs',
    'folderAwardsCount',
    data.certificates.filter(function (c) { return c.portfolioGroup === 'awards'; }),
    true
  );

  // =========================================================
  // PORTFOLIO CAROUSEL + TABS + 3 GLASS FOLDERS LINKING
  // =========================================================
  var carouselEl = document.getElementById('portfolioCarousel');
  var tabBtns = document.querySelectorAll('#portfolioTabs .ptab-btn');
  var ptabPillBg = document.getElementById('ptabPillBg');
  var currentTab = 'projects';

  function positionTabPill(activeBtn) {
    if (!ptabPillBg || !activeBtn) return;
    ptabPillBg.style.width = activeBtn.offsetWidth + 'px';
    ptabPillBg.style.transform = 'translateX(' + (activeBtn.offsetLeft - 6) + 'px)';
  }

  var isInitialTabRender = true;
  function renderPortfolioTab(tab) {
    var baseDelay = isInitialTabRender && curtainEl && !prefersReduced
      ? (landedFromLight ? 240 : 580)
      : 0;
    isInitialTabRender = false;
    currentTab = tab;
    var activeBtn = null;
    tabBtns.forEach(function (b) {
      var isAct = b.getAttribute('data-tab') === tab;
      b.classList.toggle('active', isAct);
      if (isAct) activeBtn = b;
    });
    if (activeBtn) positionTabPill(activeBtn);
    if (!carouselEl) return;

    if (tab === 'projects') {
      var containMap = {
        'game-bath': ' is-contain-dark',
        'pingpong-game': ' is-contain-dark',
        'website-sekolah': ' is-contain-light',
        'web-kasir-madu-jaya': ' is-contain-light',
        'litera-uiux': ' is-contain-light'
      };
      carouselEl.classList.remove('is-single');
      carouselEl.innerHTML = data.projects
        .map(function (p, i) {
          var tagsHtml = p.tags
            .slice(0, 3)
            .map(function (t) {
              return '<span class="p-card-tag">' + esc(t) + '</span>';
            })
            .join('');
          var fitCls = containMap[p.id] || '';
          return (
            '<article class="p-card" style="animation-delay:' +
            (baseDelay + Math.min(i * 55, 260)) +
            'ms;">' +
            '<div class="p-card-media' +
            fitCls +
            '" data-preview-src="' +
            esc(p.image + '?v=15') +
            '" data-preview-title="' +
            esc(p.title) +
            '">' +
            '<img src="' +
            esc(p.image + '?v=15') +
            '" alt="' +
            esc(p.title) +
            '" loading="lazy" />' +
            '<span class="p-card-badge">' +
            esc(p.categoryLabel) +
            ' • ' +
            esc(p.year) +
            '</span>' +
            '</div>' +
            '<div class="p-card-body">' +
            '<h3 class="p-card-title">' +
            esc(p.title) +
            '</h3>' +
            '<p class="p-card-desc">' +
            esc(p.summary) +
            '</p>' +
            '<div class="p-card-tags">' +
            tagsHtml +
            '</div>' +
            '<div class="p-card-actions">' +
            '<button type="button" class="btn-pill btn-blue btn-card-sm" data-project-id="' +
            esc(p.id) +
            '">Details &rsaquo;</button>' +
            '<a class="btn-pill btn-light-secondary btn-card-sm" href="' +
            esc(p.links[0].url) +
            '" target="_blank" rel="noopener noreferrer">' +
            esc(p.links[0].label) +
            ' &#8599;</a>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    } else {
      var list = data.certificates.filter(function (c) {
        return c.portfolioGroup === tab;
      });
      carouselEl.classList.toggle('is-single', list.length === 1);
      carouselEl.innerHTML = list
        .map(function (c, i) {
          var badgeCls = c.isGold ? 'p-card-badge gold' : 'p-card-badge';
          return (
            '<article class="p-card is-cert-card" role="button" tabindex="0" data-cert-slug="' +
            esc(c.slug) +
            '" aria-label="Lihat sertifikat ' +
            esc(c.shortTitle) +
            '" style="animation-delay:' +
            (baseDelay + Math.min(i * 55, 260)) +
            'ms;">' +
            '<div class="p-card-media is-cert">' +
            '<img src="' +
            esc(c.image) +
            '" alt="' +
            esc(c.shortTitle) +
            '" loading="lazy" />' +
            '<span class="' +
            badgeCls +
            '">' +
            esc(c.categoryLabel) +
            '</span>' +
            '<div class="cert-hover-pill"><span>View Certificate</span></div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }
    carouselEl.scrollLeft = 0;
  }

  if (carouselEl) {
    function getHashTab() {
      var h = (window.location.hash || '').replace('#', '').toLowerCase();
      if (h === 'certificates' || h === 'awards' || h === 'projects') return h;
      return 'projects';
    }
    renderPortfolioTab(getHashTab());
    window.addEventListener('hashchange', function () {
      renderPortfolioTab(getHashTab());
    });
    window.addEventListener('resize', function () {
      var curBtn = document.querySelector('#portfolioTabs .ptab-btn.active');
      if (curBtn) positionTabPill(curBtn);
    });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () {
        var curBtn = document.querySelector('#portfolioTabs .ptab-btn.active');
        if (curBtn) positionTabPill(curBtn);
      });
    }
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var nextTab = btn.getAttribute('data-tab');
        renderPortfolioTab(nextTab);
        if (window.history && window.history.replaceState) {
          window.history.replaceState(null, '', '#' + nextTab);
        }
      });
    });

    var prevBtn = document.getElementById('carouselPrev');
    var nextBtn = document.getElementById('carouselNext');
    var glidePaused = false;
    var glideResumeTimer = null;
    function pauseGlideBriefly() {
      glidePaused = true;
      clearTimeout(glideResumeTimer);
      glideResumeTimer = setTimeout(function () {
        glidePaused = false;
      }, 2800);
    }

    carouselEl.addEventListener('pointerenter', function () { glidePaused = true; });
    carouselEl.addEventListener('pointerleave', function () { glidePaused = false; });
    carouselEl.addEventListener('touchstart', pauseGlideBriefly, { passive: true });
    carouselEl.addEventListener('wheel', pauseGlideBriefly, { passive: true });

    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        pauseGlideBriefly();
        carouselEl.scrollBy({ left: -Math.max(carouselEl.clientWidth * 0.65, 280), behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        pauseGlideBriefly();
        carouselEl.scrollBy({ left: Math.max(carouselEl.clientWidth * 0.65, 280), behavior: 'smooth' });
      });
    }

    // Gentle auto-glide carousel when visible (float accumulator avoids integer rounding stall)
    var reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var glideDir = 1;
    var glidePos = 0;
    function tickCarouselGlide() {
      if (!reducedMotion && !glidePaused) {
        var maxScroll = carouselEl.scrollWidth - carouselEl.clientWidth;
        var rectC = carouselEl.getBoundingClientRect();
        var vhC = window.innerHeight || 800;
        if (maxScroll > 16 && rectC.top < vhC && rectC.bottom > 0) {
          if (Math.abs(carouselEl.scrollLeft - glidePos) > 4) {
            glidePos = carouselEl.scrollLeft;
          }
          glidePos = Math.max(0, Math.min(maxScroll, glidePos + 0.65 * glideDir));
          carouselEl.scrollLeft = glidePos;
          if (glidePos >= maxScroll - 1) glideDir = -1;
          else if (glidePos <= 1) glideDir = 1;
        }
      } else {
        glidePos = carouselEl.scrollLeft;
      }
      window.requestAnimationFrame(tickCarouselGlide);
    }
    if (!reducedMotion) window.requestAnimationFrame(tickCarouselGlide);
  }

  // =========================================================
  // QUICK SHARE LIST
  // =========================================================
  var quickShareEl = document.getElementById('quickShareList');
  if (quickShareEl) {
    var shareBaseDelay = landedFromLight ? 280 : 620;
    quickShareEl.innerHTML = data.certificates
      .map(function (c, i) {
        var pageHref = 'sertifikat/' + c.slug + '.html';
        var shareUrl = data.profile.siteUrl + '/' + pageHref;
        return (
          '<div class="share-item" style="animation-delay:' +
          (shareBaseDelay + Math.min(i * 52, 480)) +
          'ms;">' +
          '<div>' +
          '<div class="share-item-title">' +
          esc(c.shortTitle) +
          '</div>' +
          '<div class="share-item-meta">' +
          esc(c.issuer) +
          ' • ID: ' +
          esc(c.credentialId) +
          '</div>' +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-shrink:0;">' +
          '<a class="btn-pill btn-light-secondary btn-card-sm" href="' +
          esc(pageHref) +
          '">Buka</a>' +
          '<button type="button" class="btn-pill btn-blue btn-card-sm" data-copy-url="' +
          esc(shareUrl) +
          '">Salin</button>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');
  }
})();
