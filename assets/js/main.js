/**
 * Ehlke Detail — Interatividade + Tracking GA4 + LGPD
 */
import { SITE_CONFIG, PORTFOLIO_MEDIA } from './config.js';
import { renderGallery, renderLightboxContent } from './components.js';

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initCompactHeader();
  initMobileMenu();
  initPortfolio();
  initBookingSimulator();
  initConsentBanner();
  initConversionTracking();
});

/* ============================================================
   HELPERS
   ============================================================ */
function trackEvent(name, params = {}) {
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params);
  }
}

/* Ano dinâmico no footer */
function initYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* Header compacto ao rolar */
function initCompactHeader() {
  const header = document.getElementById('header');
  if (!header) return;

  let ticking = false;
  const update = () => {
    header.classList.toggle('is-compact', window.scrollY > 80);
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(update);
      ticking = true;
    }
  }, { passive: true });
}

/* ============================================================
   MENU MOBILE (CORRIGIDO)
   ============================================================ */
function initMobileMenu() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mobileNav');
  if (!toggle || !nav) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute(
      'aria-label',
      open ? 'Fechar menu de navegação' : 'Abrir menu de navegação'
    );
    nav.hidden = !open;
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener('click', (e) => {
    if (toggle.getAttribute('aria-expanded') !== 'true') return;
    const header = toggle.closest('.site-header');
    if (header && !header.contains(e.target)) setOpen(false);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 960 && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });
}

/* ============================================================
   PORTFÓLIO + FILTROS + LIGHTBOX
   ============================================================ */
function initPortfolio() {
  const grid = document.getElementById('portfolioGrid');
  const filterBar = document.getElementById('filterBar');
  const lightbox = document.getElementById('lightbox');
  const lightboxMedia = document.getElementById('lightboxMedia');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  if (!grid || !filterBar) return;

  let currentFilter = 'todos';

  renderGallery(grid, PORTFOLIO_MEDIA, currentFilter);

  filterBar.addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;

    currentFilter = btn.dataset.filter || 'todos';

    filterBar.querySelectorAll('.filter-btn').forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle('is-active', isActive);
      b.setAttribute('aria-selected', String(isActive));
    });

    renderGallery(grid, PORTFOLIO_MEDIA, currentFilter);

    trackEvent('portfolio_filter', { filter: currentFilter });
  });

  const openLightbox = (card) => {
    const id = card.dataset.id;
    const item = PORTFOLIO_MEDIA.find((m) => m.id === id);
    if (!item || !lightbox) return;

    renderLightboxContent(lightboxMedia, lightboxCaption, item);
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose?.focus();

    trackEvent('portfolio_open', {
      item_id: item.id,
      item_type: item.type,
      item_category: item.category
    });
  };

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.media-card');
    if (card) openLightbox(card);
  });

  grid.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const card = e.target.closest('.media-card');
      if (card) {
        e.preventDefault();
        openLightbox(card);
      }
    }
  });

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    lightboxMedia.innerHTML = '';
    document.body.style.overflow = '';
  };

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox?.addEventListener('click', (e) => {
    if (e.target.hasAttribute('data-close-lightbox')) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.hidden) closeLightbox();
  });
}

/* ============================================================
   SIMULADOR DE AGENDAMENTO
   ============================================================ */
function initBookingSimulator() {
  const form = document.getElementById('bookingForm');
  const serviceSelect = document.getElementById('serviceSelect');
  const carModelInput = document.getElementById('carModel');
  const preview = document.getElementById('waPreview');

  if (!form || !serviceSelect || !carModelInput) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const service = serviceSelect.value;
    const carModel = carModelInput.value.trim();

    if (!carModel) {
      carModelInput.focus();
      if (preview) preview.textContent = 'Por favor, informe o modelo e ano do veículo.';
      return;
    }

    const message = `Olá, ${SITE_CONFIG.brand}! Gostaria de agendar o serviço de *${service}* para o veículo *${carModel}*. Podem me passar valores e disponibilidade?`;
    const encoded = encodeURIComponent(message);
    const finalUrl = `${SITE_CONFIG.whatsappBase}${encoded}${SITE_CONFIG.whatsappTail}&utm_medium=site&utm_campaign=simulador`;

    if (preview) preview.textContent = `Mensagem pronta: "${message}"`;

    trackEvent('generate_lead', {
      service,
      car_model: carModel,
      method: 'whatsapp_simulator'
    });

    window.open(finalUrl, '_blank', 'noopener,noreferrer');
  });
}

/* ============================================================
   CONSENT BANNER LGPD (integra com Consent Mode v2)
   ============================================================ */
function initConsentBanner() {
  const STORAGE_KEY = 'ehlke_consent_v1';
  const banner = document.getElementById('cookieBanner');
  if (!banner) return;

  const grant = () => {
    if (typeof window.gtag === 'function') {
      window.gtag('consent', 'update', {
        analytics_storage: 'granted',
        ad_storage: 'granted',
        ad_user_data: 'granted',
        ad_personalization: 'granted'
      });
    }
  };

  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'accepted') {
    grant();
    banner.hidden = true;
    return;
  }
  if (stored === 'essential') {
    banner.hidden = true;
    return;
  }

  banner.hidden = false;

  document.getElementById('cookieAccept')?.addEventListener('click', () => {
    localStorage.setItem(STORAGE_KEY, 'accepted');
    grant();
    trackEvent('consent_update', { consent: 'accepted' });
    banner.hidden = true;
  });

  document.getElementById('cookieEssentials')?.addEventListener('click', () => {
    localStorage.setItem(STORAGE_KEY, 'essential');
    banner.hidden = true;
  });
}

/* ============================================================
   TRACKING GLOBAL DE CONVERSÕES (WhatsApp, Instagram, Rota)
   ============================================================ */
function initConversionTracking() {
  document.addEventListener('click', (e) => {
    const target = e.target.closest('[data-track]');
    if (!target) return;

    const type = target.dataset.track;
    const location = target.dataset.trackLocation || 'site';

    if (type === 'whatsapp') {
      trackEvent('whatsapp_click', {
        location,
        link_url: target.href
      });
    }

    if (type === 'instagram') {
      trackEvent('instagram_click', { location });
    }

    if (type === 'route') {
      trackEvent('route_click', { location });
    }
  });
}