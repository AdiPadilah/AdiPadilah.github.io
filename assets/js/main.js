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
  var modalEl = document.getElementById('previewModal');
  var modalImg = document.getElementById('modalImg');
  var modalTitle = document.getElementById('modalTitle');
  var modalClose = document.getElementById('modalClose');

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2400);
  }

  function openModal(src, title) {
    if (!modalEl || !modalImg || !modalTitle) return;
    modalImg.src = src;
    modalImg.alt = title;
    modalTitle.textContent = title;
    modalEl.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalEl) {
    modalEl.addEventListener('click', function (e) {
      if (e.target === modalEl) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  // Mobile nav toggle
  var navToggle = document.getElementById('navToggle');
  var navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
      });
    });
  }

  // Copy link helper for standalone certificate pages (works via delegated click)
  document.addEventListener('click', function (e) {
    var copyBtn = e.target.closest('[data-copy-url]');
    if (copyBtn) {
      var url = copyBtn.getAttribute('data-copy-url');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () {
          showToast('Tautan sertifikat disalin!');
        });
      } else {
        showToast('Salin URL: ' + url);
      }
    }

    var previewTrigger = e.target.closest('[data-preview-src]');
    if (previewTrigger) {
      openModal(
        previewTrigger.getAttribute('data-preview-src'),
        previewTrigger.getAttribute('data-preview-title') || 'Pratinjau'
      );
    }
  });

  // Render projects if container present
  var projectsGrid = document.getElementById('projectsGrid');
  if (projectsGrid) {
    function renderProjects(filter) {
      var items = data.projects.filter(function (p) {
        return filter === 'all' || p.category === filter;
      });
      projectsGrid.innerHTML = items
        .map(function (p) {
          var tagsHtml = p.tags
            .map(function (t) {
              return '<span class="card-tag">' + esc(t) + '</span>';
            })
            .join('');
          var linksHtml = p.links
            .map(function (l) {
              var cls = l.primary ? 'btn btn-primary btn-sm' : 'btn btn-secondary btn-sm';
              return (
                '<a class="' +
                cls +
                '" href="' +
                esc(l.url) +
                '" target="_blank" rel="noopener noreferrer">' +
                esc(l.label) +
                '</a>'
              );
            })
            .join('');
          return (
            '<article class="card">' +
            '<div class="card-media" data-preview-src="' +
            esc(p.image) +
            '" data-preview-title="' +
            esc(p.title) +
            '">' +
            '<img src="' +
            esc(p.image) +
            '" alt="' +
            esc(p.title) +
            '" loading="lazy" />' +
            '<span class="badge-corner">' +
            esc(p.categoryLabel) +
            ' • ' +
            esc(p.year) +
            '</span>' +
            '</div>' +
            '<div class="card-body">' +
            '<h3 class="card-title">' +
            esc(p.title) +
            '</h3>' +
            '<p class="card-desc">' +
            esc(p.summary) +
            '</p>' +
            '<div class="card-tags">' +
            tagsHtml +
            '</div>' +
            '<div class="card-actions">' +
            linksHtml +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    renderProjects('all');
    document.querySelectorAll('#projectFilters .filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#projectFilters .filter-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        renderProjects(btn.getAttribute('data-filter'));
      });
    });
  }

  // Render certificates if container present
  var certsGrid = document.getElementById('certsGrid');
  if (certsGrid) {
    function renderCerts(filter) {
      var items = data.certificates.filter(function (c) {
        return filter === 'all' || c.category === filter;
      });
      certsGrid.innerHTML = items
        .map(function (c) {
          var pageUrl = 'sertifikat/' + c.slug + '.html';
          var shareUrl = data.profile.siteUrl + '/' + pageUrl;
          var badgeClass = c.isGold ? 'badge-corner gold' : 'badge-corner';
          var officialBtn = c.officialUrl
            ? '<a class="btn btn-secondary btn-sm" href="' +
              esc(c.officialUrl) +
              '" target="_blank" rel="noopener noreferrer">Verifikasi Asli</a>'
            : '';
          return (
            '<article class="card">' +
            '<div class="card-media cert-media" data-preview-src="' +
            esc(c.image) +
            '" data-preview-title="' +
            esc(c.title) +
            '">' +
            '<img src="' +
            esc(c.image) +
            '" alt="Sertifikat ' +
            esc(c.shortTitle) +
            ' — Adi Padilah A" loading="lazy" />' +
            '<span class="' +
            badgeClass +
            '">' +
            esc(c.categoryLabel) +
            '</span>' +
            '</div>' +
            '<div class="card-body">' +
            '<div class="card-issuer">' +
            esc(c.issuer) +
            '</div>' +
            '<h3 class="card-title">' +
            esc(c.title) +
            '</h3>' +
            '<div class="card-meta-mono">ID: ' +
            esc(c.credentialId) +
            ' • ' +
            esc(c.issueDate) +
            '</div>' +
            '<p class="card-desc">' +
            esc(c.description) +
            '</p>' +
            '<div class="card-actions">' +
            '<a class="btn btn-primary btn-sm" href="' +
            esc(pageUrl) +
            '">Halaman Web</a>' +
            officialBtn +
            '<button type="button" class="btn btn-secondary btn-sm" data-copy-url="' +
            esc(shareUrl) +
            '">Salin Link</button>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');
    }

    renderCerts('all');
    document.querySelectorAll('#certFilters .filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('#certFilters .filter-btn').forEach(function (b) {
          b.classList.remove('active');
        });
        btn.classList.add('active');
        renderCerts(btn.getAttribute('data-filter'));
      });
    });
  }
})();
