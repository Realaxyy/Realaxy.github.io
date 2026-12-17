/**
 * REALAXY GAMES — MAIN APPLICATION SCRIPT
 * Pure Vanilla JS (ES6+), Zero Dependencies, Bilingual (TR / EN)
 */

(function () {
  'use strict';

  const DATA = window.SITE_DATA;
  if (!DATA) return;

  const STORAGE_KEY = 'realaxy_lang';
  const PAGE_TYPE = document.body.dataset.page || 'home';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let currentLang = detectInitialLang();
  let currentFilter = 'all';
  let activeLightboxIndex = 0;
  let lastFocusedElement = null;

  // =========================================================================
  // HELPERS
  // =========================================================================
  function detectInitialLang() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'tr' || saved === 'en') return saved;
    } catch (_) {
      // Ignore storage restrictions
    }
    const browserLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return browserLang.startsWith('tr') ? 'tr' : 'en';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function t(path) {
    const parts = path.split('.');
    let node = DATA.i18n[currentLang];
    for (const part of parts) {
      if (node && Object.prototype.hasOwnProperty.call(node, part)) {
        node = node[part];
      } else {
        return '';
      }
    }
    return node;
  }

  function pickLang(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[currentLang] || obj.en || obj.tr || '';
  }

  function getFeatureIcon(name) {
    const icons = {
      camera:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M23 7l-7 5 7 5V7z"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>',
      anomaly:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>',
      difficulty:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
      performance:
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>'
    };
    return icons[name] || icons.camera;
  }

  function getSceneSvg(scene) {
    const scenes = {
      aisle:
        '<svg class="shot-svg-art" viewBox="0 0 400 250" preserveAspectRatio="none" fill="none"><rect x="40" y="30" width="90" height="190" stroke="#E5A93C" stroke-opacity="0.22"/><rect x="270" y="30" width="90" height="190" stroke="#E5A93C" stroke-opacity="0.22"/><line x1="130" y1="30" x2="180" y2="95" stroke="#E8F1F5" stroke-opacity="0.14"/><line x1="270" y1="30" x2="220" y2="95" stroke="#E8F1F5" stroke-opacity="0.14"/><line x1="130" y1="220" x2="180" y2="165" stroke="#E8F1F5" stroke-opacity="0.14"/><line x1="270" y1="220" x2="220" y2="165" stroke="#E8F1F5" stroke-opacity="0.14"/><rect x="180" y="95" width="40" height="70" stroke="#D94444" stroke-opacity="0.38" stroke-dasharray="4 4"/></svg>',
      checkout:
        '<svg class="shot-svg-art" viewBox="0 0 400 250" preserveAspectRatio="none" fill="none"><rect x="60" y="135" width="280" height="75" stroke="#E5A93C" stroke-opacity="0.26"/><rect x="105" y="90" width="75" height="45" stroke="#E8F1F5" stroke-opacity="0.22"/><rect x="220" y="75" width="90" height="60" stroke="#E5A93C" stroke-opacity="0.2"/><circle cx="142" cy="112" r="6" fill="#D94444" fill-opacity="0.55"/></svg>',
      storage:
        '<svg class="shot-svg-art" viewBox="0 0 400 250" preserveAspectRatio="none" fill="none"><rect x="55" y="40" width="290" height="170" stroke="#E8F1F5" stroke-opacity="0.14"/><line x1="200" y1="40" x2="200" y2="210" stroke="#E8F1F5" stroke-opacity="0.14"/><circle cx="200" cy="125" r="48" stroke="#E5A93C" stroke-opacity="0.22" stroke-dasharray="6 4"/><circle cx="200" cy="125" r="14" stroke="#D94444" stroke-opacity="0.45"/></svg>',
      desk:
        '<svg class="shot-svg-art" viewBox="0 0 400 250" preserveAspectRatio="none" fill="none"><rect x="50" y="55" width="92" height="58" stroke="#E5A93C" stroke-opacity="0.26"/><rect x="154" y="55" width="92" height="58" stroke="#E8F1F5" stroke-opacity="0.2"/><rect x="258" y="55" width="92" height="58" stroke="#E5A93C" stroke-opacity="0.26"/><rect x="70" y="150" width="260" height="55" stroke="#E8F1F5" stroke-opacity="0.18"/></svg>'
    };
    return scenes[scene] || scenes.aisle;
  }

  function renderBodyCamPreview(shot) {
    return `
      <div class="shot-svg-preview">
        ${getSceneSvg(shot.scene)}
        <div class="shot-hud-top">
          <span class="hud-rec-group"><span class="rec-dot" aria-hidden="true"></span>REC</span>
          <span>${escapeHtml(shot.camId)}</span>
        </div>
        <div class="shot-hud-bottom">
          <span class="shot-hud-tag">${escapeHtml(t('featured.previewTag'))}</span>
          <span>${escapeHtml(shot.timestamp)} • BAT ${escapeHtml(shot.battery)}</span>
        </div>
      </div>
    `;
  }

  function getStatusClass(status) {
    if (status === 'released') return 'status-pill--released';
    if (status === 'in-development') return 'status-pill--dev';
    return 'status-pill--soon';
  }

  // =========================================================================
  // LANGUAGE SWITCHING & STATIC I18N BINDINGS
  // =========================================================================
  function setLanguage(lang) {
    if (lang !== 'tr' && lang !== 'en') return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (_) {
      // Ignore storage restrictions
    }
    applyTranslations();
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    // Update page title & meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    if (PAGE_TYPE === 'privacy') {
      document.title = t('meta.privacyTitle');
      if (metaDesc) metaDesc.setAttribute('content', t('meta.privacyDescription'));
    } else if (PAGE_TYPE === 'terms') {
      document.title = t('meta.termsTitle');
      if (metaDesc) metaDesc.setAttribute('content', t('meta.termsDescription'));
    } else if (PAGE_TYPE === '404') {
      document.title = t('meta.notFoundTitle');
    } else {
      document.title = t('meta.homeTitle');
      if (metaDesc) metaDesc.setAttribute('content', t('meta.homeDescription'));
    }

    // Update language toggle buttons
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      const isCurrent = btn.getAttribute('data-lang-btn') === currentLang;
      btn.setAttribute('aria-pressed', String(isCurrent));
      btn.classList.toggle('active', isCurrent);
    });

    // Update static [data-i18n] nodes
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      const value = t(key);
      if (typeof value === 'string' && value.length > 0) {
        el.textContent = value;
      }
    });

    // Update aria-labels
    const menuBtn = document.getElementById('nav-toggle');
    if (menuBtn) {
      menuBtn.setAttribute('aria-label', t('nav.menuLabel'));
    }

    // Render page-specific dynamic sections
    if (PAGE_TYPE === 'home') {
      renderFeaturedSection();
      renderGamesSection();
      renderAboutSection();
      renderContactSection();
    } else if (PAGE_TYPE === 'privacy') {
      renderLegalPage('privacy');
    } else if (PAGE_TYPE === 'terms') {
      renderLegalPage('terms');
    }

    renderFooterYear();
  }

  // =========================================================================
  // HOME: FEATURED GAME & ZERO-BROKEN-IMAGE GALLERY
  // =========================================================================
  function renderFeaturedSection() {
    const fg = DATA.featuredGame;
    const statusEl = document.getElementById('featured-status');
    const titleEl = document.getElementById('featured-title');
    const subtitleEl = document.getElementById('featured-subtitle');
    const descEl = document.getElementById('featured-desc');
    const storeEl = document.getElementById('featured-store-actions');
    const featuresGrid = document.getElementById('featured-features-grid');
    const galleryGrid = document.getElementById('featured-gallery-grid');

    if (!statusEl || !featuresGrid || !galleryGrid) return;

    statusEl.className = `status-pill ${getStatusClass(fg.status)}`;
    statusEl.innerHTML = `<span class="rec-dot" aria-hidden="true"></span>${escapeHtml(pickLang(fg.statusLabel))}`;
    titleEl.textContent = fg.title;
    subtitleEl.textContent = fg.subtitle;
    descEl.textContent = pickLang(fg.description);

    // Store Buttons
    const storeButtons = [];
    if (fg.storeLinks.googlePlay) {
      storeButtons.push(
        `<a class="btn btn-primary" href="${escapeHtml(fg.storeLinks.googlePlay)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('featured.playLive'))}</a>`
      );
    } else {
      storeButtons.push(
        `<span class="btn btn-disabled" aria-disabled="true">${escapeHtml(t('featured.playSoon'))}</span>`
      );
    }
    if (fg.storeLinks.steam) {
      storeButtons.push(
        `<a class="btn btn-secondary" href="${escapeHtml(fg.storeLinks.steam)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('featured.steamLive'))}</a>`
      );
    }
    if (fg.storeLinks.appStore) {
      storeButtons.push(
        `<a class="btn btn-secondary" href="${escapeHtml(fg.storeLinks.appStore)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('featured.appStoreLive'))}</a>`
      );
    }
    storeEl.innerHTML = storeButtons.join('');

    // Features
    featuresGrid.innerHTML = fg.features
      .map(
        (feat) => `
      <article class="feature-card">
        <div class="feature-icon" aria-hidden="true">${getFeatureIcon(feat.icon)}</div>
        <div>
          <h3>${escapeHtml(pickLang(feat.title))}</h3>
          <p>${escapeHtml(pickLang(feat.description))}</p>
        </div>
      </article>
    `
      )
      .join('');

    // Screenshots (zero broken images)
    galleryGrid.innerHTML = fg.screenshots
      .map((shot, idx) => {
        const caption = pickLang(shot.caption);
        const subcaption = pickLang(shot.subcaption);
        const mediaHtml = shot.image
          ? `<img src="${escapeHtml(shot.image)}" alt="${escapeHtml(caption)}" loading="lazy" data-fallback-idx="${idx}">`
          : renderBodyCamPreview(shot);

        return `
        <button type="button" class="shot-card" data-shot-index="${idx}" aria-label="${escapeHtml(caption)}">
          <div class="shot-media" data-shot-media="${idx}">
            ${mediaHtml}
          </div>
          <div class="shot-caption">
            <strong>${escapeHtml(caption)}</strong>
            <span>${escapeHtml(subcaption)}</span>
          </div>
        </button>
      `;
      })
      .join('');

    // Attach image error fallback so even an invalid path never leaves a broken icon
    galleryGrid.querySelectorAll('img[data-fallback-idx]').forEach((img) => {
      img.addEventListener('error', () => {
        const idx = Number(img.getAttribute('data-fallback-idx'));
        const container = galleryGrid.querySelector(`[data-shot-media="${idx}"]`);
        if (container && fg.screenshots[idx]) {
          container.innerHTML = renderBodyCamPreview(fg.screenshots[idx]);
        }
      });
    });

    galleryGrid.querySelectorAll('[data-shot-index]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.getAttribute('data-shot-index')));
      });
    });
  }

  // =========================================================================
  // HOME: GAMES CATALOG & FILTERS
  // =========================================================================
  function renderGamesSection() {
    const filterBar = document.getElementById('games-filter-bar');
    const gamesGrid = document.getElementById('games-grid');
    if (!filterBar || !gamesGrid) return;

    const filterKeys = ['all', 'released', 'in-development', 'coming-soon'];
    filterBar.innerHTML = filterKeys
      .map((key) => {
        const isActive = currentFilter === key;
        return `<button type="button" class="filter-btn ${isActive ? 'active' : ''}" data-filter="${key}" aria-pressed="${isActive}">${escapeHtml(t(`games.filters.${key}`))}</button>`;
      })
      .join('');

    filterBar.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.getAttribute('data-filter') || 'all';
        renderGamesSection();
      });
    });

    const filtered = DATA.games.filter((game) =>
      currentFilter === 'all' ? true : game.status === currentFilter
    );

    if (filtered.length === 0) {
      gamesGrid.innerHTML = `<div class="games-empty">${escapeHtml(t('games.empty'))}</div>`;
      return;
    }

    gamesGrid.innerHTML = filtered
      .map((game) => {
        const statusText = t(`games.statusLabels.${game.status}`);
        const isPlaceholder = game.status === 'coming-soon';
        const platforms = (game.platforms || [])
          .map((p) => `<span class="meta-chip">${escapeHtml(p)}</span>`)
          .join('');

        return `
        <article class="game-card ${isPlaceholder ? 'game-card--placeholder' : ''}">
          <div>
            <div class="game-card-top">
              <span class="game-codename">${escapeHtml(game.codename || '')}</span>
              <span class="status-pill ${getStatusClass(game.status)}">${escapeHtml(statusText)}</span>
            </div>
            <h3>${escapeHtml(pickLang(game.title))}</h3>
            <div class="game-meta-row">
              ${platforms}
              <span class="meta-chip">${escapeHtml(pickLang(game.genre))}</span>
            </div>
            <p class="game-summary">${escapeHtml(pickLang(game.summary))}</p>
          </div>
          <div class="game-card-actions">
            <button type="button" class="btn btn-secondary" data-game-detail="${escapeHtml(game.id)}">${escapeHtml(t('games.inspectBtn'))}</button>
            ${
              game.featured
                ? `<a class="btn btn-ghost" href="#featured">${escapeHtml(t('games.featuredLinkBtn'))}</a>`
                : ''
            }
          </div>
        </article>
      `;
      })
      .join('');

    gamesGrid.querySelectorAll('[data-game-detail]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openGameModal(btn.getAttribute('data-game-detail'));
      });
    });
  }

  // =========================================================================
  // HOME: ABOUT & CONTACT
  // =========================================================================
  function renderAboutSection() {
    const techGrid = document.getElementById('about-tech-grid');
    if (!techGrid) return;

    techGrid.innerHTML = (DATA.about.techStack || [])
      .map((tech) => `<div class="tech-badge">${escapeHtml(tech)}</div>`)
      .join('');
  }

  function renderContactSection() {
    const emailLink = document.getElementById('contact-email-link');
    const mailBtn = document.getElementById('contact-mail-btn');
    const copyBtn = document.getElementById('contact-copy-btn');
    const socialList = document.getElementById('contact-social-list');
    if (!emailLink || !socialList) return;

    const email = DATA.studio.email;
    emailLink.textContent = email;
    emailLink.href = `mailto:${email}`;
    if (mailBtn) mailBtn.href = `mailto:${email}`;
    if (copyBtn) copyBtn.textContent = t('contact.copyBtn');

    socialList.innerHTML = (DATA.socials || [])
      .map((item) => {
        if (item.url) {
          return `
            <a class="social-item" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(item.label)}</span>
              <span aria-hidden="true">↗</span>
            </a>
          `;
        }
        if (item.showComingSoon) {
          return `
            <div class="social-item social-item--soon">
              <span>${escapeHtml(item.label)}</span>
              <span class="social-soon-pill">${escapeHtml(t('contact.comingSoonTag'))}</span>
            </div>
          `;
        }
        return '';
      })
      .join('');
  }

  function setupCopyEmail() {
    const copyBtn = document.getElementById('contact-copy-btn');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
      const email = DATA.studio.email;
      let copied = false;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        try {
          await navigator.clipboard.writeText(email);
          copied = true;
        } catch (_) {
          copied = false;
        }
      }

      if (!copied) {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        try {
          copied = document.execCommand('copy');
        } catch (_) {
          copied = false;
        }
        document.body.removeChild(temp);
      }

      if (copied) {
        copyBtn.textContent = t('contact.copiedBtn');
        setTimeout(() => {
          copyBtn.textContent = t('contact.copyBtn');
        }, 2000);
      }
    });
  }

  // =========================================================================
  // LEGAL PAGES (PRIVACY & TERMS)
  // =========================================================================
  function formatLegalParagraph(text) {
    const escaped = escapeHtml(text);
    const email = escapeHtml(DATA.studio.email);
    return escaped.replace(
      /\{\{EMAIL\}\}/g,
      `<a href="mailto:${email}">${email}</a>`
    );
  }

  function renderLegalPage(type) {
    const container = document.getElementById('legal-content');
    if (!container) return;

    const doc = DATA.i18n[currentLang][type];
    if (!doc) return;

    const sectionsHtml = doc.sections
      .map(
        (sec) => `
      <section class="legal-section">
        <h2>${escapeHtml(sec.heading)}</h2>
        ${sec.body.map((p) => `<p>${formatLegalParagraph(p)}</p>`).join('')}
      </section>
    `
      )
      .join('');

    container.innerHTML = `
      <span class="eyebrow">${escapeHtml(doc.eyebrow)}</span>
      <h1 class="section-title">${escapeHtml(doc.title)}</h1>
      <p class="legal-updated">${escapeHtml(doc.updated)}</p>
      <p class="legal-intro">${formatLegalParagraph(doc.intro)}</p>
      ${sectionsHtml}
    `;
  }

  function renderFooterYear() {
    const yearEl = document.getElementById('footer-year');
    if (yearEl) {
      yearEl.textContent = String(DATA.studio.year || 2026);
    }
  }

  // =========================================================================
  // MODALS: LIGHTBOX & GAME DETAIL
  // =========================================================================
  function openLightbox(index) {
    const modal = document.getElementById('lightbox-modal');
    if (!modal) return;
    lastFocusedElement = document.activeElement;
    activeLightboxIndex = index;
    updateLightboxContent();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function updateLightboxContent() {
    const shots = DATA.featuredGame.screenshots;
    const shot = shots[activeLightboxIndex];
    if (!shot) return;

    const titleEl = document.getElementById('lightbox-title');
    const stageEl = document.getElementById('lightbox-stage');
    const captionEl = document.getElementById('lightbox-caption');
    const caption = pickLang(shot.caption);

    titleEl.textContent = `${shot.camId} — ${caption}`;
    captionEl.textContent = pickLang(shot.subcaption);

    if (shot.image) {
      stageEl.innerHTML = `<img src="${escapeHtml(shot.image)}" alt="${escapeHtml(caption)}">`;
      const img = stageEl.querySelector('img');
      if (img) {
        img.addEventListener('error', () => {
          stageEl.innerHTML = renderBodyCamPreview(shot);
        });
      }
    } else {
      stageEl.innerHTML = renderBodyCamPreview(shot);
    }
  }

  function closeLightbox() {
    const modal = document.getElementById('lightbox-modal');
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  function openGameModal(gameId) {
    const modal = document.getElementById('game-modal');
    const game = DATA.games.find((g) => g.id === gameId);
    if (!modal || !game) return;

    lastFocusedElement = document.activeElement;
    document.getElementById('game-modal-title').textContent = pickLang(game.title);

    const bodyEl = document.getElementById('game-modal-body');
    const statusText = t(`games.statusLabels.${game.status}`);
    const playUrl = game.storeLinks && game.storeLinks.googlePlay;

    bodyEl.innerHTML = `
      <div class="game-meta-row" style="margin-bottom: 16px;">
        <span class="status-pill ${getStatusClass(game.status)}">${escapeHtml(statusText)}</span>
        <span class="meta-chip">${escapeHtml(t('games.modalPlatform'))}: ${escapeHtml((game.platforms || []).join(', '))}</span>
        <span class="meta-chip">${escapeHtml(t('games.modalEngine'))}: ${escapeHtml(game.engine || '-')}</span>
        <span class="meta-chip">${escapeHtml(t('games.modalGenre'))}: ${escapeHtml(pickLang(game.genre))}</span>
      </div>
      <p style="color: var(--text-secondary); margin-bottom: 22px;">${escapeHtml(pickLang(game.details))}</p>
      <div class="featured-store-actions">
        ${
          playUrl
            ? `<a class="btn btn-primary" href="${escapeHtml(playUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t('featured.playLive'))}</a>`
            : `<span class="btn btn-disabled" aria-disabled="true">${escapeHtml(t('featured.playSoon'))}</span>`
        }
      </div>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    const closeBtn = modal.querySelector('.modal-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeGameModal() {
    const modal = document.getElementById('game-modal');
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
      lastFocusedElement.focus();
    }
  }

  // =========================================================================
  // NAVIGATION & INTERACTIONS
  // =========================================================================
  function setupNavigation() {
    const toggleBtn = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-drawer');

    if (toggleBtn && drawer) {
      const setDrawer = (open) => {
        drawer.classList.toggle('open', open);
        toggleBtn.setAttribute('aria-expanded', String(open));
      };

      toggleBtn.addEventListener('click', () => {
        const isOpen = drawer.classList.contains('open');
        setDrawer(!isOpen);
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => setDrawer(false));
      });

      document.addEventListener('click', (e) => {
        if (
          drawer.classList.contains('open') &&
          !drawer.contains(e.target) &&
          !toggleBtn.contains(e.target)
        ) {
          setDrawer(false);
        }
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('open')) {
          setDrawer(false);
          toggleBtn.focus();
        }
      });
    }

    // Language switchers (navbar, mobile drawer, footer)
    document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang-btn');
        setLanguage(lang);
      });
    });
  }

  function setupModals() {
    const lightbox = document.getElementById('lightbox-modal');
    if (lightbox) {
      lightbox.querySelector('.modal-close')?.addEventListener('click', closeLightbox);
      lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) closeLightbox();
      });

      document.getElementById('lightbox-prev')?.addEventListener('click', () => {
        const total = DATA.featuredGame.screenshots.length;
        activeLightboxIndex = (activeLightboxIndex - 1 + total) % total;
        updateLightboxContent();
      });

      document.getElementById('lightbox-next')?.addEventListener('click', () => {
        const total = DATA.featuredGame.screenshots.length;
        activeLightboxIndex = (activeLightboxIndex + 1) % total;
        updateLightboxContent();
      });
    }

    const gameModal = document.getElementById('game-modal');
    if (gameModal) {
      gameModal.querySelector('.modal-close')?.addEventListener('click', closeGameModal);
      gameModal.addEventListener('click', (e) => {
        if (e.target === gameModal) closeGameModal();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeLightbox();
        closeGameModal();
      } else if (lightbox && lightbox.classList.contains('open')) {
        const total = DATA.featuredGame.screenshots.length;
        if (e.key === 'ArrowLeft') {
          activeLightboxIndex = (activeLightboxIndex - 1 + total) % total;
          updateLightboxContent();
        } else if (e.key === 'ArrowRight') {
          activeLightboxIndex = (activeLightboxIndex + 1) % total;
          updateLightboxContent();
        }
      }
    });
  }

  function setupHeroClock() {
    const clockEl = document.getElementById('hud-live-clock');
    if (!clockEl || REDUCED_MOTION) return;

    let seconds = 42 * 60 + 18; // Starts at 00:42:18
    setInterval(() => {
      seconds = (seconds + 1) % (6 * 3600);
      const hrs = String(Math.floor(seconds / 3600)).padStart(2, '0');
      const mins = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
      const secs = String(seconds % 60).padStart(2, '0');
      clockEl.textContent = `${hrs}:${mins}:${secs}`;
    }, 1000);
  }

  // =========================================================================
  // BOOTSTRAP
  // =========================================================================
  document.addEventListener('DOMContentLoaded', () => {
    setupNavigation();
    setupCopyEmail();
    setupModals();
    setupHeroClock();
    applyTranslations();
  });
})();
