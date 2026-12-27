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
          '</div>';
        openPreview(proj.image, proj.title, body);
      }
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

  // =========================================================
  // FLOATING PILL NAV + MASCOT INDICATOR + PARALLAX EFFECTS
  // =========================================================
  var floatingNav = document.getElementById('floatingNav');
  var navPillBg = document.getElementById('navPillBg');
  var navMascot = document.getElementById('navMascot');
  var heroParallaxImg = document.getElementById('heroParallaxImg');
  var heroWelcome = document.getElementById('heroWelcome');
  var giantPortfolio = document.getElementById('giantPortfolio');
  var portfolioBand = document.getElementById('portfolio');
  var portraitStage = document.getElementById('portraitStage');
  var portraitCanvas = document.getElementById('portraitCanvas');
  var portraitHint = document.getElementById('portraitHint');
  var modeBtns = document.querySelectorAll('#portraitModeBar .pmode-btn');

  // 3-Mode Interactive Portrait Reveal Engine:
  // 1) "liquid" (default — matches reference video: solid-core organic brush trail with contracting heal + crimson edge rim)
  // 2) "split"  (interactive left/right before-after slider proving symmetrical face alignment)
  // 3) "full"   (smooth full vertical morph reveal of Kim Dokja + wings + horns)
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
    var HOLD_MS = 1650;
    var SHRINK_MS = 650;
    var BRUSH_R = 112;
    var rafId = null;
    var isHovering = false;
    var targetPt = null;
    var springPt = null;
    var prevSpringPt = null;
    var splitX = 0.5;
    var targetSplitX = 0.5;
    var fullProgress = 0;
    var fullTarget = 1;

    function addBlob(x, y, r, now, holdMs) {
      stamps.push({ x: x, y: y, r: r || BRUSH_R, born: now, hold: holdMs || HOLD_MS });
      if (stamps.length > 220) stamps.splice(0, stamps.length - 220);
      scheduleFrame();
    }

    function addOrganicStroke(x1, y1, x2, y2, now) {
      var dx = x2 - x1;
      var dy = y2 - y1;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var steps = Math.max(1, Math.ceil(dist / 14));
      for (var i = 1; i <= steps; i++) {
        var t = i / steps;
        var wob = Math.sin(now * 0.008 + i * 0.9) * 8;
        addBlob(x1 + dx * t + wob * 0.5, y1 + dy * t + wob * 0.5, BRUSH_R, now, HOLD_MS);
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

    function drawSplitFrame() {
      splitX += (targetSplitX - splitX) * 0.2;
      var cut = Math.max(0, Math.min(CW, splitX * CW));

      ctx.clearRect(0, 0, CW, CH);
      // Left side: Adi
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, cut, CH);
      ctx.clip();
      ctx.drawImage(baseImg, 0, 0, CW, CH);
      ctx.restore();

      // Right side: Kim Dokja
      if (heroReady) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(cut, 0, CW - cut, CH);
        ctx.clip();
        ctx.drawImage(heroImg, 0, 0, CW, CH);
        ctx.restore();
      }

      // Crisp glowing divider line matching reference studio style
      ctx.save();
      ctx.strokeStyle = 'rgba(248, 113, 113, 0.92)';
      ctx.shadowColor = 'rgba(239, 68, 68, 0.85)';
      ctx.shadowBlur = 18;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cut, 16);
      ctx.lineTo(cut, CH - 16);
      ctx.stroke();
      ctx.restore();

      portraitStage.classList.add('canvas-ready');
      if (Math.abs(targetSplitX - splitX) > 0.002) scheduleFrame();
    }

    function drawFullFrame() {
      fullProgress += (fullTarget - fullProgress) * 0.1;
      var sweepY = Math.max(0, Math.min(CH, fullProgress * CH * 1.12));

      ctx.clearRect(0, 0, CW, CH);
      ctx.drawImage(baseImg, 0, 0, CW, CH);
      if (heroReady && fullProgress > 0.005) {
        maskCtx.clearRect(0, 0, CW, CH);
        maskCtx.globalCompositeOperation = 'source-over';
        var fg = maskCtx.createLinearGradient(0, sweepY - 120, 0, sweepY + 30);
        fg.addColorStop(0, '#000');
        fg.addColorStop(0.7, '#000');
        fg.addColorStop(1, 'rgba(0,0,0,0)');
        maskCtx.fillStyle = fg;
        maskCtx.fillRect(0, 0, CW, sweepY + 30);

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
        ctx.drawImage(baseBuf, 0, 0);
        ctx.drawImage(heroBuf, 0, 0);

        if (fullProgress > 0.02 && fullProgress < 0.96) {
          ctx.save();
          var glow = ctx.createLinearGradient(0, sweepY - 18, 0, sweepY + 18);
          glow.addColorStop(0, 'rgba(239,68,68,0)');
          glow.addColorStop(0.5, 'rgba(248,113,113,0.75)');
          glow.addColorStop(1, 'rgba(239,68,68,0)');
          ctx.fillStyle = glow;
          ctx.fillRect(0, sweepY - 18, CW, 36);
          ctx.restore();
        }
      }
      portraitStage.classList.add('canvas-ready');
      if (Math.abs(fullTarget - fullProgress) > 0.004) scheduleFrame();
    }

    function renderFrame(now) {
      rafId = null;
      if (!baseReady) return;

      if (mode === 'split') {
        drawSplitFrame();
        return;
      }
      if (mode === 'full') {
        drawFullFrame();
        return;
      }

      // LIQUID MODE (matches TikTok video: solid crisp core reveal + spring lag + organic shrink heal)
      if (isHovering && targetPt) {
        if (!springPt) {
          springPt = { x: targetPt.x, y: targetPt.y };
          prevSpringPt = { x: targetPt.x, y: targetPt.y };
        } else {
          prevSpringPt.x = springPt.x;
          prevSpringPt.y = springPt.y;
          springPt.x += (targetPt.x - springPt.x) * 0.28;
          springPt.y += (targetPt.y - springPt.y) * 0.28;
        }
        addOrganicStroke(prevSpringPt.x, prevSpringPt.y, springPt.x, springPt.y, now);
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

      // 1. Crisp solid-core liquid mask (contracts smoothly when aging — NO blurry ghost face!)
      maskCtx.clearRect(0, 0, CW, CH);
      maskCtx.globalCompositeOperation = 'source-over';
      for (var j = 0; j < stamps.length; j++) {
        var st = stamps[j];
        var age = now - st.born;
        var scale = 1;
        if (age > st.hold) {
          var t = Math.min(1, (age - st.hold) / SHRINK_MS);
          scale = 1 - t * t * (3 - 2 * t);
        }
        var rad = st.r * scale;
        if (rad < 2) continue;

        // Main crisp core + tiny organic side lobes for fluid ink silhouette
        var ang = st.born * 0.004 + j * 0.7;
        var rg = maskCtx.createRadialGradient(st.x, st.y, rad * 0.74, st.x, st.y, rad);
        rg.addColorStop(0, 'rgba(0,0,0,1)');
        rg.addColorStop(0.84, 'rgba(0,0,0,0.98)');
        rg.addColorStop(1, 'rgba(0,0,0,0)');
        maskCtx.fillStyle = rg;
        maskCtx.beginPath();
        maskCtx.arc(st.x, st.y, rad, 0, Math.PI * 2);
        maskCtx.fill();

        // Subtle metaball lobe
        maskCtx.beginPath();
        maskCtx.arc(st.x + Math.cos(ang) * rad * 0.24, st.y + Math.sin(ang * 1.3) * rad * 0.24, rad * 0.68, 0, Math.PI * 2);
        maskCtx.fill();
      }

      // 2. Erase Adi cleanly inside liquid core
      baseCtx.clearRect(0, 0, CW, CH);
      baseCtx.globalCompositeOperation = 'source-over';
      baseCtx.drawImage(baseImg, 0, 0, CW, CH);
      baseCtx.globalCompositeOperation = 'destination-out';
      baseCtx.drawImage(maskCanvas, 0, 0);

      // 3. Reveal razor-sharp Kim Dokja inside the erased liquid shape
      heroCtx.clearRect(0, 0, CW, CH);
      heroCtx.globalCompositeOperation = 'source-over';
      heroCtx.drawImage(heroImg, 0, 0, CW, CH);
      heroCtx.globalCompositeOperation = 'destination-in';
      heroCtx.drawImage(maskCanvas, 0, 0);

      // 4. Composite onto display canvas with subtle glowing red rim right around active cursor blob
      ctx.clearRect(0, 0, CW, CH);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(baseBuf, 0, 0);
      ctx.drawImage(heroBuf, 0, 0);

      if (isHovering && springPt) {
        ctx.save();
        var rim = ctx.createRadialGradient(springPt.x, springPt.y, BRUSH_R * 0.68, springPt.x, springPt.y, BRUSH_R * 1.18);
        rim.addColorStop(0, 'rgba(239, 68, 68, 0)');
        rim.addColorStop(0.55, 'rgba(239, 68, 68, 0.28)');
        rim.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = rim;
        ctx.beginPath();
        ctx.arc(springPt.x, springPt.y, BRUSH_R * 1.18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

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
        y: ((clientY - rect.top) / rect.height) * CH,
        nx: Math.max(0, Math.min(1, (clientX - rect.left) / rect.width))
      };
    }

    function setMode(nextMode) {
      mode = nextMode;
      portraitStage.setAttribute('data-mode', nextMode);
      modeBtns.forEach(function (b) {
        b.classList.toggle('active', b.getAttribute('data-pmode') === nextMode);
      });
      stamps = [];
      if (nextMode === 'liquid') {
        if (portraitHint) portraitHint.textContent = 'Arahkan kursor ke foto';
        drawStaticBase();
      } else if (nextMode === 'split') {
        targetSplitX = 0.5;
        if (portraitHint) portraitHint.textContent = 'Geser kiri / kanan untuk membelah';
        scheduleFrame();
      } else if (nextMode === 'full') {
        fullTarget = 1;
        if (portraitHint) portraitHint.textContent = 'Klik untuk bolak-balik Adi ↔ Dokja';
        scheduleFrame();
      }
    }

    modeBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setMode(btn.getAttribute('data-pmode'));
      });
    });

    portraitStage.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      isHovering = true;
      portraitStage.classList.add('is-erasing', 'has-interacted');
      var pt = clientToCanvas(e.clientX, e.clientY);
      if (mode === 'split') {
        targetSplitX = pt.nx;
        scheduleFrame();
        return;
      }
      targetPt = { x: pt.x, y: pt.y };
      springPt = { x: pt.x, y: pt.y };
      prevSpringPt = { x: pt.x, y: pt.y };
      addBlob(pt.x, pt.y, BRUSH_R, performance.now(), HOLD_MS);
    });

    portraitStage.addEventListener('pointermove', function (e) {
      var pt = clientToCanvas(e.clientX, e.clientY);
      portraitStage.classList.add('has-interacted');
      if (mode === 'split') {
        targetSplitX = pt.nx;
        scheduleFrame();
        return;
      }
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

    portraitStage.addEventListener('click', function () {
      portraitStage.classList.add('has-interacted');
      if (mode === 'full') {
        fullTarget = fullTarget > 0.5 ? 0 : 1;
        scheduleFrame();
        return;
      }
      if (mode === 'split') {
        targetSplitX = targetSplitX > 0.45 && targetSplitX < 0.55 ? 0.12 : 0.5;
        scheduleFrame();
        return;
      }
      // Liquid click: smooth top-to-bottom organic sweep reveal (great for mobile tap!)
      var rows = 8;
      var cols = 4;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var sx = (c / (cols - 1)) * CW;
          var sy = (r / (rows - 1)) * CH * 0.92;
          var delay = r * 70 + (r % 2 === 0 ? c : cols - 1 - c) * 20;
          (function (px, py, d) {
            setTimeout(function () {
              addBlob(px, py, 165, performance.now(), 1800);
            }, d);
          })(sx, sy, delay);
        }
      }
    });

    baseImg.onload = function () {
      baseReady = true;
      drawStaticBase();
    };
    heroImg.onload = function () {
      heroReady = true;
    };
    baseImg.src = 'assets/img/adi-portrait-base.png?v=5';
    heroImg.src = 'assets/img/adi-portrait-hero.png?v=5';
    if (baseImg.complete && baseImg.naturalWidth > 0) {
      baseReady = true;
      drawStaticBase();
    }
    if (heroImg.complete && heroImg.naturalWidth > 0) {
      heroReady = true;
    }
  }

  function positionNavPill(activeLink) {
    if (!floatingNav || !navPillBg || !activeLink) return;
    var left = activeLink.offsetLeft;
    var width = activeLink.offsetWidth;
    navPillBg.style.width = width + 'px';
    navPillBg.style.transform = 'translateX(' + (left - 6) + 'px)';
    if (navMascot) {
      var mascotX = left + width / 2 - 17;
      navMascot.style.transform = 'translateX(' + mascotX + 'px)';
    }
  }

  var navItems = floatingNav ? Array.prototype.slice.call(floatingNav.querySelectorAll('a[data-section]')) : [];
  var sections = navItems
    .map(function (a) {
      return document.getElementById(a.getAttribute('data-section'));
    })
    .filter(Boolean);

  function updateScrollEffects() {
    var scrollY = window.scrollY || window.pageYOffset || 0;

    if (heroParallaxImg) {
      var scale = 1.04 + Math.min(scrollY * 0.00025, 0.14);
      var shiftY = Math.min(scrollY * 0.25, 160);
      heroParallaxImg.style.transform = 'translate3d(0,' + shiftY + 'px,0) scale(' + scale + ')';
    }

    if (heroWelcome) {
      var heroShift = Math.min(scrollY * 0.38, 150);
      var opacity = Math.max(1 - scrollY / 520, 0);
      heroWelcome.style.transform = 'translate3d(0,' + heroShift + 'px,0)';
      heroWelcome.style.opacity = opacity;
    }

    if (giantPortfolio && portfolioBand) {
      var rect = portfolioBand.getBoundingClientRect();
      var vh = window.innerHeight || 800;
      if (rect.top < vh && rect.bottom > 0) {
        var progress = 1 - Math.abs(rect.top - vh * 0.35) / vh;
        var gScale = 0.94 + Math.max(0, Math.min(progress, 1)) * 0.09;
        giantPortfolio.style.transform = 'scale(' + gScale.toFixed(3) + ')';
      }
    }

    if (floatingNav && portfolioBand) {
      var lightStart = portfolioBand.offsetTop + 90;
      if (scrollY >= lightStart) {
        floatingNav.classList.add('is-light');
      } else {
        floatingNav.classList.remove('is-light');
      }
    }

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
  function renderTimelineList(targetId, items, isEdu) {
    var el = document.getElementById(targetId);
    if (!el || !items) return;
    el.innerHTML = items
      .map(function (item, i) {
        var org = isEdu ? item.school : item.org;
        var role = isEdu ? item.program : item.role;
        return (
          '<div class="timeline-row">' +
          '<div class="timeline-num">' +
          (i + 1) +
          '</div>' +
          '<div class="timeline-card">' +
          '<div class="timeline-card-top">' +
          '<span class="timeline-org">' +
          esc(org) +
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

  // Smooth Scroll Reveal Observer for About, Timeline Columns, Folders & Deck
  var revealTargets = Array.prototype.slice.call(
    document.querySelectorAll('.reveal-el, #educationList, #experienceList, .highlights-deck-section')
  );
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
      { threshold: 0.14 }
    );
    revealTargets.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealTargets.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  // =========================================================
  // PORTFOLIO CAROUSEL + TABS + 3 GLASS FOLDERS LINKING
  // =========================================================
  var carouselEl = document.getElementById('portfolioCarousel');
  var tabBtns = document.querySelectorAll('#portfolioTabs .ptab-btn');
  var currentTab = 'projects';

  function renderPortfolioTab(tab) {
    currentTab = tab;
    tabBtns.forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-tab') === tab);
    });
    if (!carouselEl) return;

    if (tab === 'projects') {
      carouselEl.innerHTML = data.projects
        .map(function (p) {
          var tagsHtml = p.tags
            .slice(0, 3)
            .map(function (t) {
              return '<span class="p-card-tag">' + esc(t) + '</span>';
            })
            .join('');
          return (
            '<article class="p-card">' +
            '<div class="p-card-media" data-preview-src="' +
            esc(p.image) +
            '" data-preview-title="' +
            esc(p.title) +
            '">' +
            '<img src="' +
            esc(p.image) +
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
      carouselEl.innerHTML = list
        .map(function (c) {
          var pageHref = 'sertifikat/' + c.slug + '.html';
          var shareUrl = data.profile.siteUrl + '/' + pageHref;
          var badgeCls = c.isGold ? 'p-card-badge gold' : 'p-card-badge';
          return (
            '<article class="p-card">' +
            '<div class="p-card-media is-cert" data-preview-src="' +
            esc(c.image) +
            '" data-preview-title="' +
            esc(c.title) +
            '">' +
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
            '<div class="p-card-body">' +
            '<div class="p-card-issuer">' +
            esc(c.issuer) +
            '</div>' +
            '<h3 class="p-card-title">' +
            esc(c.shortTitle) +
            '</h3>' +
            '<p class="p-card-desc">' +
            esc(c.description) +
            '</p>' +
            '<div class="p-card-actions">' +
            '<a class="btn-pill btn-blue btn-card-sm" href="' +
            esc(pageHref) +
            '">View Certificate</a>' +
            '<button type="button" class="btn-pill btn-light-secondary btn-card-sm" data-copy-url="' +
            esc(shareUrl) +
            '">Salin Link</button>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }
    carouselEl.scrollLeft = 0;
  }

  if (carouselEl) {
    renderPortfolioTab('projects');
    tabBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        renderPortfolioTab(btn.getAttribute('data-tab'));
      });
    });

    document.querySelectorAll('[data-jump-tab]').forEach(function (folderBtn) {
      folderBtn.addEventListener('click', function () {
        var targetTab = folderBtn.getAttribute('data-jump-tab');
        renderPortfolioTab(targetTab);
        var targetSec = document.getElementById('portfolio');
        if (targetSec) targetSec.scrollIntoView({ behavior: 'smooth' });
      });
    });

    var prevBtn = document.getElementById('carouselPrev');
    var nextBtn = document.getElementById('carouselNext');
    if (prevBtn) {
      prevBtn.addEventListener('click', function () {
        carouselEl.scrollBy({ left: -Math.max(carouselEl.clientWidth * 0.72, 280), behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        carouselEl.scrollBy({ left: Math.max(carouselEl.clientWidth * 0.72, 280), behavior: 'smooth' });
      });
    }
  }

  // =========================================================
  // QUICK SHARE LIST + CONTACT EMAIL LAUNCHER
  // =========================================================
  var quickShareEl = document.getElementById('quickShareList');
  if (quickShareEl) {
    quickShareEl.innerHTML = data.certificates
      .map(function (c) {
        var pageHref = 'sertifikat/' + c.slug + '.html';
        var shareUrl = data.profile.siteUrl + '/' + pageHref;
        return (
          '<div class="share-item">' +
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

  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('senderName').value.trim();
      var email = document.getElementById('senderEmail').value.trim();
      var message = document.getElementById('senderMessage').value.trim();
      var subject = encodeURIComponent('[Portofolio] Pesan dari ' + name);
      var body = encodeURIComponent('Nama: ' + name + '\nEmail: ' + email + '\n\nPesan:\n' + message);
      window.location.href = 'mailto:' + data.profile.email + '?subject=' + subject + '&body=' + body;
      showToast('Membuka aplikasi email untuk mengirim ke ' + data.profile.email);
    });
  }
})();
