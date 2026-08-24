/* =============================================================
   VIAGENS INTENSAS — app.js
   ============================================================= */

(function() {
  'use strict';

  // ---------- HEADER SCROLL ----------
  const header = document.getElementById('header');
  const onScroll = () => {
    if (window.scrollY > 40) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- MOBILE MENU ----------
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('open');
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        menuToggle.classList.remove('open');
        nav.classList.remove('open');
      });
    });
  }

  // ---------- SEARCH TABS ----------
  const tabs = document.querySelectorAll('.search-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  // ---------- VERÃO TABS (Onde será o Verão?) ----------
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.pane;
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));
      btn.classList.add('active');
      const pane = document.querySelector(`.tab-pane[data-pane="${target}"]`);
      if (pane) pane.classList.add('active');
    });
  });

  // ---------- REVEAL ON SCROLL ----------
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // Stagger reveals when many elements share a parent grid
  const stagger = (selector, delayStep = 80) => {
    document.querySelectorAll(selector).forEach((parent) => {
      [...parent.children].forEach((child, i) => {
        if (child.classList.contains('reveal')) {
          child.style.transitionDelay = (i * delayStep) + 'ms';
        }
      });
    });
  };
  stagger('.desejadas-grid', 90);
  stagger('.frota-grid', 70);
  stagger('.sonho-grid', 90);
  stagger('.tab-list', 70);
  stagger('.faq-list', 50);

  // ---------- SMOOTH ANCHOR ----------
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (id.length > 1) {
        const t = document.querySelector(id);
        if (t) {
          e.preventDefault();
          const top = t.getBoundingClientRect().top + window.scrollY - 70;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

  // (cards são <a> e navegam directamente para detalhe.html?id=...)

  // ---------- DEFAULT DATES ----------
  const today = new Date();
  const fmt = (d) => d.toISOString().split('T')[0];
  const partida = document.getElementById('partidaInput');
  const regresso = document.getElementById('regressoInput');
  if (partida) {
    const d1 = new Date(today); d1.setDate(d1.getDate() + 30);
    partida.value = fmt(d1);
    partida.min = fmt(today);
  }
  if (regresso) {
    const d2 = new Date(today); d2.setDate(d2.getDate() + 37);
    regresso.value = fmt(d2);
    regresso.min = fmt(today);
  }

})();

// ---------- HANDLERS GLOBAIS (do form) ----------
function searchHandler() {
  const dest = document.getElementById('destinoInput').value.trim();
  const url = dest
    ? `catalogo.html?q=${encodeURIComponent(dest)}`
    : 'catalogo.html';
  window.location.href = url;
}

function subscribeHandler(form) {
  const email = form.querySelector('input').value;
  alert('Obrigado! ' + email + ' foi adicionado à lista.\n\n(Em produção, integrar com Mailchimp / Brevo / API própria.)');
  form.reset();
}
