(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];

  // Mobile menu
  const menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
  const setMenu = open => {
    navLinks.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.textContent = open ? '✕' : '☰';
  };
  menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
  $$('a', navLinks).forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  $('#year').textContent = new Date().getFullYear();

  // Typed role line
  const el = $('#typedRole');
  const phrases = ['Bhattad.', 'DSA & C++ Problem Solver.', 'Software Developer.', 'AWS Cloud Club Member.', 'Open-Source Contributor.'];
  if (el && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let p = 0, i = el.textContent.length, erasing = false;
    const tick = () => {
      const s = phrases[p];
      if (!erasing) {
        i = Math.min(i + 1, s.length); el.textContent = s.slice(0, i);
        if (i === s.length) { erasing = true; return setTimeout(tick, 1600); }
      } else {
        i = Math.max(0, i - 1); el.textContent = s.slice(0, i);
        if (i === 0) { erasing = false; p = (p + 1) % phrases.length; }
      }
      setTimeout(tick, erasing ? 40 : 75);
    };
    setTimeout(tick, 2200);
  }

  // Staggered reveal transitions as content enters the viewport.
  const reveals = $$('.reveal');
  const staggerGroups = [
    '.project-grid',
    '.skill-grid',
    '.edu-grid',
    '.cert-grid',
    '.timeline'
  ];

  staggerGroups.forEach(selector => {
    $$(selector).forEach(group => {
      $$('.reveal', group).forEach((item, index) => {
        item.style.setProperty('--reveal-delay', `${Math.min(index * 110, 440)}ms`);
      });
    });
  });

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!reduceMotion && 'IntersectionObserver' in window) {
    // Toggle the reveal state every time an element enters or leaves
    // the viewport, so the animation can replay on both downward
    // and upward scrolling.
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle('visible', entry.isIntersecting);
      });
    }, {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px'
    });

    reveals.forEach(item => revealObserver.observe(item));
  } else {
    reveals.forEach(item => item.classList.add('visible'));
  }

  // Update the slim page-scroll progress indicator.
  const progressBar = $('#scrollProgress');
  if (progressBar && !reduceMotion) {
    let progressTicking = false;

    const updateScrollProgress = () => {
      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0
        ? window.scrollY / scrollableHeight
        : 0;

      progressBar.style.transform = `scaleX(${Math.min(1, Math.max(0, progress))})`;
      progressTicking = false;
    };

    window.addEventListener('scroll', () => {
      if (!progressTicking) {
        window.requestAnimationFrame(updateScrollProgress);
        progressTicking = true;
      }
    }, { passive: true });

    updateScrollProgress();
  }

  // Active nav link
  if ('IntersectionObserver' in window) {
    const links = $$('.nav-links a[href^="#"]');
    const no = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-35% 0px -55% 0px' });
    $$('main section[id]').forEach(s => no.observe(s));
  }

  // Copy email
  const copyBtn = $('#copyEmail'), status = $('#copyStatus');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(copyBtn.dataset.email);
      status.textContent = 'Email copied ✓';
    } catch { status.textContent = copyBtn.dataset.email; }
    setTimeout(() => status.textContent = '', 2500);
  });
})();
