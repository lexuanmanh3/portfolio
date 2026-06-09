/* Portfolio Mạnh — assets/main.js (WordPress theme version) */

const THEME_KEY = 'portfolio-manh-theme';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : '');
  const thumb = document.querySelector('.theme-toggle__thumb');
  if (thumb) thumb.textContent = theme === 'dark' ? '🌙' : '☀️';
  localStorage.setItem(THEME_KEY, theme);
}

function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => obs.observe(el));
}

function initCounters() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      obs.unobserve(e.target);
      const el = e.target;
      const target = parseFloat(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const dur = 2000, steps = 60;
      let step = 0;
      const timer = setInterval(() => {
        step++;
        const cur = Math.min((target / steps) * step, target);
        el.textContent = Math.floor(cur) + suffix;
        if (step >= steps) { el.textContent = target + suffix; clearInterval(timer); }
      }, dur / steps);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter').forEach(el => obs.observe(el));
}

function initBars() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.style.width = e.target.dataset.width; obs.unobserve(e.target); }
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.ba-fill').forEach(el => obs.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  /* Theme */
  const savedTheme = localStorage.getItem(THEME_KEY) ||
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  applyTheme(savedTheme);
  document.getElementById('themeToggle')?.addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    applyTheme(cur === 'dark' ? 'light' : 'dark');
  });

  /* Header scroll */
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => header?.classList.toggle('scrolled', scrollY > 40), { passive: true });

  /* Mobile nav */
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('mainNav');
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    nav?.classList.toggle('open');
  });
  nav?.querySelectorAll('.nav__link').forEach(l => l.addEventListener('click', () => {
    hamburger?.classList.remove('open');
    nav.classList.remove('open');
  }));

  /* Active nav highlight */
  const sections = document.querySelectorAll('section[id]');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (scrollY >= s.offsetTop - 100) cur = s.id; });
    document.querySelectorAll('.nav__link').forEach(l =>
      l.classList.toggle('active', l.getAttribute('href') === '#' + cur));
  }, { passive: true });

  /* Back to top */
  const btt = document.querySelector('.back-to-top');
  window.addEventListener('scroll', () => btt?.classList.toggle('visible', scrollY > 500), { passive: true });
  btt?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Case study filter tabs */
  const filterTabs = document.getElementById('filter-tabs');
  const casesGrid  = document.getElementById('cases-grid');
  filterTabs?.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      filterTabs.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      casesGrid?.querySelectorAll('.case-card').forEach(card => {
        card.style.display = (f === 'all' || card.dataset.industry === f) ? 'flex' : 'none';
      });
    });
  });

  /* Contact form */
  document.getElementById('contactForm')?.addEventListener('submit', async e => {
    e.preventDefault();
    const form = e.target;
    const btn  = form.querySelector('button[type="submit"]');
    const orig = btn.textContent;
    btn.textContent = 'Đang gửi...';
    btn.disabled = true;
    try {
      if (window.portfolioAjax) {
        const data = new FormData(form);
        data.append('action', portfolioAjax.action);
        data.append('nonce',  portfolioAjax.nonce);
        await fetch(portfolioAjax.url, { method: 'POST', body: data });
      }
      btn.textContent = '✓ Đã gửi! Sẽ phản hồi trong 24h.';
      btn.style.background = 'var(--accent-dark)';
      form.reset();
      setTimeout(() => {
        btn.textContent = orig;
        btn.style.background = '';
        btn.disabled = false;
      }, 5000);
    } catch {
      btn.textContent = 'Lỗi — thử lại sau';
      btn.disabled = false;
    }
  });

  /* Init animations */
  initReveal();
  initCounters();
  initBars();
});
