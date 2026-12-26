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
  var aboutSection = document.getElementById('about');
  var portraitStage = document.getElementById('portraitStage');
  var isPortraitHovered = false;

  if (portraitStage) {
    portraitStage.addEventListener('mouseenter', function () {
      isPortraitHovered = true;
      portraitStage.classList.add('is-hovering');
    });
    portraitStage.addEventListener('mouseleave', function () {
      isPortraitHovered = false;
      portraitStage.classList.remove('is-hovering');
      updateScrollEffects();
    });
    portraitStage.addEventListener('mousemove', function (e) {
      var rect = portraitStage.getBoundingClientRect();
      var pct = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
      portraitStage.style.setProperty('--scan', pct.toFixed(1) + '%');
      portraitStage.style.setProperty('--aura-strength', '0.95');
      portraitStage.style.setProperty('--hero-opacity', '1');
    });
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

    // Video-matched Scroll-Driven Hero Alter-Ego Morph over About Me Portrait
    if (portraitStage && !isPortraitHovered) {
      var pRect = portraitStage.getBoundingClientRect();
      var vHeight = window.innerHeight || 800;
      // Map vertical viewport travel of portrait (entering bottom -> exiting top) to scan sweep -10%..125%
      var travel = (vHeight - pRect.top) / (vHeight + pRect.height);
      var clamped = Math.max(0, Math.min(1, travel));
      var scanPct = -10 + clamped * 138;
      // Peak aura when sweep passes across head & chest (travel ~0.22..0.82)
      var bell = Math.sin(Math.min(1, Math.max(0, (clamped - 0.08) / 0.84)) * Math.PI);
      portraitStage.style.setProperty('--scan', scanPct.toFixed(1) + '%');
      portraitStage.style.setProperty('--hero-opacity', (0.25 + bell * 0.75).toFixed(2));
      portraitStage.style.setProperty('--aura-strength', (0.15 + bell * 0.8).toFixed(2));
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
