// === Bezobrazov — minimal JS: lang switch + reveal on scroll ===

(function () {
  const root = document.documentElement;

  // 1) Language switcher with localStorage persistence
  const SUPPORTED = ['ru', 'fr', 'en'];
  const stored = localStorage.getItem('bezobrazov-lang');
  if (stored && SUPPORTED.includes(stored)) root.setAttribute('data-lang', stored);

  document.querySelectorAll('[data-set-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-set-lang');
      root.setAttribute('data-lang', lang);
      localStorage.setItem('bezobrazov-lang', lang);
      root.setAttribute('lang', lang);
      updateActive(lang);
    });
  });

  function updateActive(lang) {
    document.querySelectorAll('[data-set-lang]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-set-lang') === lang);
    });
  }
  updateActive(root.getAttribute('data-lang'));

  // 2) Reveal on scroll (IntersectionObserver, no library)
  const targets = document.querySelectorAll(
    '.preface .frame, .preface .title, .preface .subtitle, .preface .epigraph, .chapter, footer'
  );
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          io.unobserve(e.target);
        }
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.05 }
  );
  targets.forEach((t) => io.observe(t));

  // 3) Smooth scroll for the ↓ hint (subtle)
  const hint = document.querySelector('.scroll-hint');
  if (hint) {
    hint.addEventListener('click', () => {
      const first = document.getElementById('lineage');
      if (first) first.scrollIntoView({ behavior: 'smooth' });
    });
    hint.style.cursor = 'pointer';
  }

  // 4) Lightbox for drawings — click to view full-size
  const drawings = document.querySelectorAll('.drawing img');
  drawings.forEach((img) => {
    img.addEventListener('click', () => openLightbox(img.src, img.alt || ''));
  });

  function openLightbox(src, alt) {
    const overlay = document.createElement('div');
    overlay.className = 'lightbox';

    const big = document.createElement('img');
    big.src = src;
    big.alt = alt;

    const closeBtn = document.createElement('button');
    closeBtn.className = 'lightbox-close';
    closeBtn.setAttribute('aria-label', 'close');
    closeBtn.textContent = '×';

    overlay.appendChild(big);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);
    document.body.style.overflow = 'hidden';

    const close = () => {
      overlay.remove();
      document.body.style.overflow = '';
    };
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(); });
    closeBtn.addEventListener('click', close);
    document.addEventListener('keydown', function esc(ev) {
      if (ev.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
    });
  }
})();
