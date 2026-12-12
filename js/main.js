/* ============================================================
   MIKAELLA ABDULLAYEBA — FBLA CAREER PORTFOLIO
   Main JavaScript
   ============================================================ */

'use strict';

/* ---- Utility ---- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ============================================================
   NAVIGATION
   ============================================================ */
(function initNav() {
  const navbar     = $('#navbar');
  const toggle     = $('#nav-toggle');
  const mobileMenu = $('#nav-mobile');
  const links      = $$('.nav-links a');
  const mobileLinks = $$('#nav-mobile a');

  // Scroll: add .scrolled class
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
    updateActiveLink();
    updateProgressBar();
    toggleBackToTop();
  }, { passive: true });

  // Mobile toggle
  if (toggle) {
    toggle.addEventListener('click', () => {
      toggle.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });
  }

  // Close mobile menu on link click
  mobileLinks.forEach(a => {
    a.addEventListener('click', () => {
      toggle.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });

  // Active link based on scroll position
  const sections = $$('section[id]');

  function updateActiveLink() {
    const scrollPos = window.scrollY + 100;
    let current = '';
    sections.forEach(s => {
      if (s.offsetTop <= scrollPos) current = s.id;
    });
    links.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
    mobileLinks.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
  }
})();

/* ============================================================
   PROGRESS BAR
   ============================================================ */
function updateProgressBar() {
  const bar = $('#progress-bar');
  if (!bar) return;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  bar.style.width = pct + '%';
}

/* ============================================================
   BACK TO TOP
   ============================================================ */
function toggleBackToTop() {
  const btn = $('#back-to-top');
  if (!btn) return;
  if (window.scrollY > 400) {
    btn.classList.add('visible');
  } else {
    btn.classList.remove('visible');
  }
}

(function initBackToTop() {
  const btn = $('#back-to-top');
  if (!btn) return;
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
})();

/* ============================================================
   SCROLL REVEAL
   ============================================================ */
(function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Animate skill bars and chart fills when visible
        const fills = $$('.skill-bar-fill, .bar-chart-fill, .factor-fill', entry.target);
        fills.forEach(fill => {
          const target = fill.dataset.width;
          if (target) fill.style.width = target;
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });

  $$('.reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el));
})();

/* ============================================================
   ANIMATE STAT NUMBERS (hero + others)
   ============================================================ */
(function initCounters() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('[data-count]', entry.target).forEach(el => animateCount(el));
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  $$('[data-count]').forEach(el => {
    const wrapper = el.closest('section') || el.parentElement;
    if (wrapper && !wrapper.dataset.countObserved) {
      wrapper.dataset.countObserved = '1';
      observer.observe(wrapper);
    }
  });

  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
    const duration = 1800;
    const start = performance.now();

    function update(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = eased * target;
      el.textContent = prefix + current.toFixed(decimals) + suffix;
      if (progress < 1) requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
  }
})();

/* ============================================================
   SPECIALTY CARDS — EXPAND/COLLAPSE
   ============================================================ */
(function initSpecialtyCards() {
  $$('.specialty-card-toggle').forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = toggle.closest('.specialty-card');
      const isExpanded = card.classList.toggle('expanded');
      toggle.innerHTML = isExpanded
        ? '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="18 15 12 9 6 15"/></svg> Show less'
        : '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg> Learn more';
    });
  });
})();

/* ============================================================
   ACTION PLAN TABS
   ============================================================ */
(function initTabs() {
  const tabs   = $$('.action-tab');
  const panels = $$('.action-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.tab;
      const panel = $(`#${target}`);
      if (panel) panel.classList.add('active');
    });
  });
})();

/* ============================================================
   ANIMATE BARS ON SCROLL
   ============================================================ */
(function initBarAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$('.skill-bar-fill', entry.target).forEach(fill => {
          const target = fill.dataset.width;
          if (target) {
            setTimeout(() => { fill.style.width = target; }, 100);
          }
        });
        $$('.bar-chart-fill', entry.target).forEach(fill => {
          const target = fill.dataset.width;
          if (target) {
            setTimeout(() => { fill.style.width = target; }, 150);
          }
        });
        $$('.factor-fill', entry.target).forEach(fill => {
          const target = fill.dataset.width;
          if (target) {
            setTimeout(() => { fill.style.width = target; }, 200);
          }
        });
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  $$('section').forEach(s => observer.observe(s));
})();

/* ============================================================
   SMOOTH SCROLL FOR ALL # ANCHORS
   ============================================================ */
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  const id = link.getAttribute('href').slice(1);
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  e.preventDefault();
  const offset = 80;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: 'smooth' });
});

/* ============================================================
   HERO SCROLL INDICATOR
   ============================================================ */
(function initHeroScroll() {
  const indicator = $('#hero-scroll');
  if (!indicator) return;
  indicator.addEventListener('click', () => {
    const next = document.getElementById('overview');
    if (next) {
      const top = next.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
})();

/* ============================================================
   PRINT PREP — SET CSS CUSTOM PROPERTY FOR BAR WIDTHS
   ============================================================ */
window.addEventListener('beforeprint', () => {
  $$('.skill-bar-fill, .bar-chart-fill, .factor-fill').forEach(el => {
    el.style.setProperty('--target-width', el.dataset.width || '0%');
    el.style.width = el.dataset.width || '0%';
  });
});
