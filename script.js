/**
 * Café Do Bairro — interações leves
 * - Menu mobile
 * - Filtro do cardápio
 * - Lightbox de imagens
 * - Revelar elementos ao rolar
 * - Ano no rodapé
 */
(() => {
  'use strict';

  document.documentElement.classList.add('js');

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- Ano no rodapé ----------
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // ---------- Menu mobile ----------
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('siteNav');

  function openNav() {
    if (!toggle || !nav) return;
    toggle.classList.add('is-open');
    nav.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', 'Fechar menu');
  }

  function closeNav() {
    if (!toggle || !nav) return;
    toggle.classList.remove('is-open');
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Abrir menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.contains('is-open');
      if (isOpen) closeNav();
      else openNav();
    });

    // Fecha ao clicar em um link
    nav.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener('click', () => {
        closeNav();
      });
    });

    // Fecha com Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        closeNav();
        toggle.focus();
      }
    });

    // Fecha ao clicar fora (mobile)
    document.addEventListener('click', (e) => {
      if (!nav.classList.contains('is-open')) return;
      const target = e.target;
      if (!(target instanceof Node)) return;
      if (toggle.contains(target) || nav.contains(target)) return;
      closeNav();
    });

    // Se voltar para desktop, garante estado limpo
    const mqDesktop = window.matchMedia('(min-width: 861px)');
    function handleDesktop(e) {
      if (e.matches) {
        closeNav();
      }
    }
    if (mqDesktop.addEventListener) mqDesktop.addEventListener('change', handleDesktop);
    else if (mqDesktop.addListener) mqDesktop.addListener(handleDesktop);
  }

  // ---------- Filtro do cardápio ----------
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn[data-filter]'));
  const items = Array.from(document.querySelectorAll('.menu-item[data-category]'));

  function applyFilter(filter) {
    items.forEach((item) => {
      const cat = item.getAttribute('data-category');
      const show = filter === 'todos' || cat === filter;
      item.classList.toggle('is-hidden', !show);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter') || 'todos';
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      applyFilter(filter);
    });
  });

  // ---------- Lightbox ----------
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const triggers = Array.from(document.querySelectorAll('.lightbox-trigger[data-full]'));
  let lastFocus = null;

  function openLightbox(src, alt) {
    if (!lightbox || !lightboxImg) return;
    lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    lightboxImg.src = src;
    lightboxImg.alt = alt || 'Imagem ampliada';
    if (lightboxCaption) lightboxCaption.textContent = alt || '';
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (lightboxClose) lightboxClose.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    lightboxImg.src = '';
    lightboxImg.alt = '';
    if (lightboxCaption) lightboxCaption.textContent = '';
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') {
      lastFocus.focus();
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const src = trigger.getAttribute('data-full');
      const alt = trigger.getAttribute('data-alt') || '';
      if (src) openLightbox(src, alt);
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      // fecha ao clicar no fundo (fora da figura/imagem)
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && lightbox.classList.contains('is-open')) {
      closeLightbox();
    }
  });

  // ---------- Reveal ao rolar ----------
  const revealEls = Array.from(document.querySelectorAll('.reveal'));

  function showAllReveal() {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  if (prefersReduced.matches || !('IntersectionObserver' in window)) {
    showAllReveal();
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach((el) => io.observe(el));

    // Caso a preferência mude em tempo real
    const onChange = (e) => {
      if (e.matches) {
        showAllReveal();
        io.disconnect();
      }
    };
    if (prefersReduced.addEventListener) prefersReduced.addEventListener('change', onChange);
    else if (prefersReduced.addListener) prefersReduced.addListener(onChange);
  }
})();
