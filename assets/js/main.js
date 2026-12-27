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

  // 3-Mode Cinematic Portrait Reveal Engine (Energy-Burn Mask + Sparks + Symmetric Split + Awakening Sweep):
  // 1) "liquid" — Organic jagged ink-burn portal following cursor with glowing crimson rim & rising sparks
  // 2) "split"  — Glowing energy slash divider proving exact symmetrical eye/nose/chin alignment (Adi | Dokja)
  // 3) "full"   — Dramatic full curved energy-wave sweep transforming Adi into horned Kim Dokja
  if (portraitStage && portraitCanvas && portraitCanvas.getContext) {
    var CW = 768;
    var CH = 1024;
    var ctx = portraitCanvas.getContext('2d');

    var maskCanvas = document.createElement('canvas');
    maskCanvas.width = CW;
    maskCanvas.height = CH;
    var maskCtx = maskCanvas.getContext('2d');

    var glowCanvas = document.createElement('canvas');
    glowCanvas.width = CW;
    glowCanvas.height = CH;
    var glowCtx = glowCanvas.getContext('2d');

    var rimCanvas = document.createElement('canvas');
    rimCanvas.width = CW;
    rimCanvas.height = CH;
    var rimCtx = rimCanvas.getContext('2d');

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
    var sparks = [];
    var HOLD_MS = 1750;
    var SHRINK_MS = 720;
    var BRUSH_R = 116;
    var rafId = null;
    var isHovering = false;
    var targetPt = null;
    var springPt = null;
    var prevSpringPt = null;
    var splitX = 0.5;
    var targetSplitX = 0.5;
    var fullProgress = 0;
    var fullTarget = 1;
    var lastSparkTime = 0;

    function spawnSparks(x, y, count, spread, biasUp) {
      if (sparks.length > 140) return;
      for (var i = 0; i < count; i++) {
        var ang = Math.random() * Math.PI * 2;
        var spd = 0.6 + Math.random() * 2.2;
        sparks.push({
          x: x + (Math.random() - 0.5) * spread,
          y: y + (Math.random() - 0.5) * spread,
          vx: Math.cos(ang) * spd * 0.75,
          vy: Math.sin(ang) * spd * 0.6 - (biasUp || 1.9) - Math.random() * 1.4,
          size: 1.8 + Math.random() * 3.8,
          life: 0,
          maxLife: 480 + Math.random() * 620,
          hue: Math.random() > 0.35 ? 'red' : 'amber'
        });
      }
    }

    function updateAndDrawSparks(dt) {
      if (!sparks.length) return;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      var next = [];
      for (var i = 0; i < sparks.length; i++) {
        var sp = sparks[i];
        sp.life += dt;
        if (sp.life >= sp.maxLife) continue;
        sp.x += sp.vx * (dt / 16);
        sp.y += sp.vy * (dt / 16);
        sp.vx += Math.sin(sp.life * 0.015 + i) * 0.04;
        var ratio = 1 - sp.life / sp.maxLife;
        var r = sp.size * (0.4 + ratio * 0.8);
        var grad = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, r * 2.4);
        if (sp.hue === 'red') {
          grad.addColorStop(0, 'rgba(255,220,220,' + (ratio * 0.95).toFixed(3) + ')');
          grad.addColorStop(0.35, 'rgba(248,68,68,' + (ratio * 0.75).toFixed(3) + ')');
          grad.addColorStop(1, 'rgba(239,68,68,0)');
        } else {
          grad.addColorStop(0, 'rgba(255,246,214,' + (ratio * 0.95).toFixed(3) + ')');
          grad.addColorStop(0.4, 'rgba(251,146,60,' + (ratio * 0.7).toFixed(3) + ')');
          grad.addColorStop(1, 'rgba(249,115,22,0)');
        }
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, r * 2.4, 0, Math.PI * 2);
        ctx.fill();
        next.push(sp);
      }
      ctx.restore();
      sparks = next;
    }

    function drawOrganicBlob(targetCtx, x, y, rad, seed) {
      // Multi-lobed jagged ink/portal shape instead of a plain geometric circle
      var pts = 18;
      targetCtx.beginPath();
      for (var i = 0; i <= pts; i++) {
        var a = (i / pts) * Math.PI * 2;
        var n1 = Math.sin(a * 3 + seed) * 0.14;
        var n2 = Math.cos(a * 5 - seed * 1.7) * 0.08;
        var n3 = Math.sin(a * 7 + seed * 0.6) * 0.045;
        var rr = rad * (0.94 + n1 + n2 + n3);
        var px = x + Math.cos(a) * rr;
        var py = y + Math.sin(a) * rr;
        if (i === 0) targetCtx.moveTo(px, py);
        else targetCtx.lineTo(px, py);
      }
      targetCtx.closePath();
      targetCtx.fill();
    }

    function addBlob(x, y, r, now, holdMs) {
      stamps.push({
        x: x,
        y: y,
        r: r || BRUSH_R,
        born: now,
        hold: holdMs || HOLD_MS,
        seed: (now * 0.003 + stamps.length * 1.37) % 100
      });
      if (stamps.length > 180) stamps.splice(0, stamps.length - 180);
      scheduleFrame();
    }

    function addOrganicStroke(x1, y1, x2, y2, now) {
      var dx = x2 - x1;
      var dy = y2 - y1;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var steps = Math.max(1, Math.ceil(dist / 16));
      for (var i = 1; i <= steps; i++) {
        var t = i / steps;
        addBlob(x1 + dx * t, y1 + dy * t, BRUSH_R, now, HOLD_MS);
      }
      if (dist > 3 && now - lastSparkTime > 26) {
        var nSp = Math.min(4, Math.max(1, Math.round(dist / 22)));
        spawnSparks(x2, y2, nSp, BRUSH_R * 0.95, 1.8);
        lastSparkTime = now;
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

    function drawSplitFrame(now, dt) {
      splitX += (targetSplitX - splitX) * 0.18;
      var cut = Math.max(0, Math.min(CW, splitX * CW));

      ctx.clearRect(0, 0, CW, CH);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, cut, CH);
      ctx.clip();
      ctx.drawImage(baseImg, 0, 0, CW, CH);
      ctx.restore();

      if (heroReady) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(cut, 0, CW - cut, CH);
        ctx.clip();
        ctx.drawImage(heroImg, 0, 0, CW, CH);
        ctx.restore();
      }

      // Glowing energy slash seam + white-hot core
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      var halo = ctx.createLinearGradient(cut - 36, 0, cut + 36, 0);
      halo.addColorStop(0, 'rgba(239,68,68,0)');
      halo.addColorStop(0.5, 'rgba(239,68,68,0.42)');
      halo.addColorStop(1, 'rgba(239,68,68,0)');
      ctx.fillStyle = halo;
      ctx.fillRect(cut - 36, 0, 72, CH);
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = 'rgba(255, 224, 224, 0.95)';
      ctx.shadowColor = 'rgba(239, 68, 68, 0.95)';
      ctx.shadowBlur = 22;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cut, 12);
      ctx.lineTo(cut, CH - 12);
      ctx.stroke();

      // Subtle floating pills showing symmetry side labels
      ctx.shadowBlur = 0;
      ctx.font = '700 20px "Plus Jakarta Sans", sans-serif';
      if (cut > 110) {
        ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
        ctx.fillRect(24, 28, 72, 34);
        ctx.fillStyle = '#e2e8f0';
        ctx.fillText('ADI', 43, 52);
      }
      if (CW - cut > 130) {
        ctx.fillStyle = 'rgba(127, 29, 29, 0.78)';
        ctx.fillRect(CW - 124, 28, 100, 34);
        ctx.fillStyle = '#fecaca';
        ctx.fillText('DOKJA', CW - 107, 52);
      }
      ctx.restore();

      if (Math.abs(targetSplitX - splitX) > 0.003 && now - lastSparkTime > 38) {
        spawnSparks(cut, 220 + Math.random() * 520, 2, 16, 1.4);
        lastSparkTime = now;
      }
      updateAndDrawSparks(dt);

      portraitStage.classList.add('canvas-ready');
      if (Math.abs(targetSplitX - splitX) > 0.002 || sparks.length > 0) scheduleFrame();
    }

    function drawFullFrame(now, dt) {
      fullProgress += (fullTarget - fullProgress) * 0.085;
      var sweepY = fullProgress * CH * 1.16 - 50;

      // Subtle awakening micro-zoom pulse as the wave sweeps across the eyes (y ~ 428)
      var pulse = Math.sin(Math.max(0, Math.min(1, fullProgress)) * Math.PI);
      var zoom = 1 + pulse * 0.028;

      // Build organic jagged curved energy wave front mask
      maskCtx.clearRect(0, 0, CW, CH);
      maskCtx.globalCompositeOperation = 'source-over';
      maskCtx.fillStyle = '#000';
      maskCtx.beginPath();
      maskCtx.moveTo(0, 0);
      for (var x = 0; x <= CW; x += 24) {
        var wave =
          Math.sin(x * 0.015 + now * 0.004) * 26 +
          Math.cos(x * 0.032 - now * 0.005) * 14;
        maskCtx.lineTo(x, sweepY + wave);
      }
      maskCtx.lineTo(CW, 0);
      maskCtx.closePath();
      maskCtx.fill();

      // Subtle burning crimson rim right underneath the wave crest
      glowCtx.clearRect(0, 0, CW, CH);
      glowCtx.globalCompositeOperation = 'source-over';
      glowCtx.fillStyle = 'rgba(239, 68, 68, 0.92)';
      glowCtx.beginPath();
      for (var xg = 0; xg <= CW; xg += 24) {
        var wg =
          Math.sin(xg * 0.015 + now * 0.004) * 26 +
          Math.cos(xg * 0.032 - now * 0.005) * 14;
        if (xg === 0) glowCtx.moveTo(xg, sweepY + wg - 14);
        else glowCtx.lineTo(xg, sweepY + wg - 14);
      }
      for (var xb = CW; xb >= 0; xb -= 24) {
        var wb =
          Math.sin(xb * 0.015 + now * 0.004) * 26 +
          Math.cos(xb * 0.032 - now * 0.005) * 14;
        glowCtx.lineTo(xb, sweepY + wb + 22);
      }
      glowCtx.closePath();
      glowCtx.fill();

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
      ctx.save();
      ctx.translate(CW / 2, CH * 0.42);
      ctx.scale(zoom, zoom);
      ctx.translate(-CW / 2, -CH * 0.42);
      ctx.drawImage(baseBuf, 0, 0);
      if (heroReady) ctx.drawImage(heroBuf, 0, 0);
      if (fullProgress > 0.03 && fullProgress < 0.96) {
        ctx.globalCompositeOperation = 'lighter';
        ctx.drawImage(glowCanvas, 0, 0);
        if (now - lastSparkTime > 28) {
          spawnSparks(Math.random() * CW, Math.max(20, Math.min(CH - 40, sweepY)), 3, 28, 2.2);
          lastSparkTime = now;
        }
      }
      ctx.restore();

      updateAndDrawSparks(dt);
      portraitStage.classList.add('canvas-ready');
      if (Math.abs(fullTarget - fullProgress) > 0.003 || sparks.length > 0) scheduleFrame();
    }

    var lastFrameNow = performance.now();
    function renderFrame(now) {
      rafId = null;
      var dt = Math.min(48, Math.max(8, now - lastFrameNow));
      lastFrameNow = now;
      if (!baseReady) return;

      if (mode === 'split') {
        drawSplitFrame(now, dt);
        return;
      }
      if (mode === 'full') {
        drawFullFrame(now, dt);
        return;
      }

      // LIQUID PORTAL BURN MODE
      if (isHovering && targetPt) {
        if (!springPt) {
          springPt = { x: targetPt.x, y: targetPt.y };
          prevSpringPt = { x: targetPt.x, y: targetPt.y };
        } else {
          prevSpringPt.x = springPt.x;
          prevSpringPt.y = springPt.y;
          springPt.x += (targetPt.x - springPt.x) * 0.30;
          springPt.y += (targetPt.y - springPt.y) * 0.30;
        }
        addOrganicStroke(prevSpringPt.x, prevSpringPt.y, springPt.x, springPt.y, now);
      }

      var alive = [];
      for (var i = 0; i < stamps.length; i++) {
        if (now - stamps[i].born < stamps[i].hold + SHRINK_MS) alive.push(stamps[i]);
      }
      stamps = alive;

      if (!heroReady || (stamps.length === 0 && sparks.length === 0)) {
        drawStaticBase();
        if (isHovering && targetPt) scheduleFrame();
        return;
      }

      // 1. Build crisp inner organic reveal mask + wider outer burning-edge mask
      maskCtx.clearRect(0, 0, CW, CH);
      maskCtx.globalCompositeOperation = 'source-over';
      maskCtx.fillStyle = '#000';

      glowCtx.clearRect(0, 0, CW, CH);
      glowCtx.globalCompositeOperation = 'source-over';
      glowCtx.fillStyle = 'rgba(239, 68, 68, 1)';

      for (var j = 0; j < stamps.length; j++) {
        var st = stamps[j];
        var age = now - st.born;
        var scale = 1;
        if (age > st.hold) {
          var t = Math.min(1, (age - st.hold) / SHRINK_MS);
          scale = 1 - t * t * (3 - 2 * t);
        }
        var rad = st.r * scale;
        if (rad < 3) continue;
        drawOrganicBlob(maskCtx, st.x, st.y, rad, st.seed + now * 0.0012);
        drawOrganicBlob(glowCtx, st.x, st.y, rad + 13, st.seed + now * 0.0012);
      }

      // 2. Subtract inner mask from outer mask -> pure burning crimson seam around EVERY stroke!
      rimCtx.clearRect(0, 0, CW, CH);
      rimCtx.globalCompositeOperation = 'source-over';
      rimCtx.drawImage(glowCanvas, 0, 0);
      rimCtx.globalCompositeOperation = 'destination-out';
      rimCtx.drawImage(maskCanvas, 0, 0);

      // 3. Punch Adi away inside organic portal
      baseCtx.clearRect(0, 0, CW, CH);
      baseCtx.globalCompositeOperation = 'source-over';
      baseCtx.drawImage(baseImg, 0, 0, CW, CH);
      baseCtx.globalCompositeOperation = 'destination-out';
      baseCtx.drawImage(maskCanvas, 0, 0);

      // 4. Reveal razor-sharp Kim Dokja inside the exact same organic portal
      heroCtx.clearRect(0, 0, CW, CH);
      heroCtx.globalCompositeOperation = 'source-over';
      heroCtx.drawImage(heroImg, 0, 0, CW, CH);
      heroCtx.globalCompositeOperation = 'destination-in';
      heroCtx.drawImage(maskCanvas, 0, 0);

      // 5. Composite + glowing crimson-amber burned border + floating embers
      ctx.clearRect(0, 0, CW, CH);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(baseBuf, 0, 0);
      ctx.drawImage(heroBuf, 0, 0);

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      ctx.globalAlpha = 0.85;
      ctx.shadowColor = 'rgba(239, 68, 68, 0.95)';
      ctx.shadowBlur = 22;
      ctx.drawImage(rimCanvas, 0, 0);
      ctx.restore();

      updateAndDrawSparks(dt);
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
      sparks = [];
      if (nextMode === 'liquid') {
        if (portraitHint) portraitHint.textContent = 'Arahkan kursor untuk membakar portal';
        drawStaticBase();
      } else if (nextMode === 'split') {
        targetSplitX = 0.5;
        if (portraitHint) portraitHint.textContent = 'Geser kiri / kanan untuk membelah';
        scheduleFrame();
      } else if (nextMode === 'full') {
        fullProgress = 0;
        fullTarget = 1;
        if (portraitHint) portraitHint.textContent = 'Klik untuk bolak-balik Adi ↔ Dokja';
        scheduleFrame();
      }
    }

    // Prevent accidental text selection when clicking/dragging on the portrait stage or buttons
    portraitStage.addEventListener('pointerdown', function (e) {
      e.preventDefault();
    });
    modeBtns.forEach(function (btn) {
      btn.addEventListener('pointerdown', function (e) {
        e.preventDefault();
      });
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
      if (mode === 'full') return;
      targetPt = { x: pt.x, y: pt.y };
      springPt = { x: pt.x, y: pt.y };
      prevSpringPt = { x: pt.x, y: pt.y };
      spawnSparks(pt.x, pt.y, 5, 48, 2.0);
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
        targetSplitX = targetSplitX > 0.45 && targetSplitX < 0.55 ? 0.08 : 0.5;
        scheduleFrame();
        return;
      }
      // Liquid click: cinematic diagonal energy sweep revealing full Kim Dokja + sparks
      var rows = 8;
      var cols = 4;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          var sx = (c / (cols - 1)) * CW;
          var sy = (r / (rows - 1)) * CH * 0.94;
          var delay = r * 68 + c * 22;
          (function (px, py, d) {
            setTimeout(function () {
              spawnSparks(px, py, 2, 40, 2.2);
              addBlob(px, py, 170, performance.now(), 1950);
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
    baseImg.src = 'assets/img/adi-portrait-base.png?v=11';
    heroImg.src = 'assets/img/adi-portrait-hero.png?v=11';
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
