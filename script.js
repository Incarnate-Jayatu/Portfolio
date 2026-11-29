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
  const phrases = ['Bhattad.', 'DSA & C++ problem solver.', 'Java developer.', 'AWS Cloud Club member.', 'open-source contributor.'];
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

  // Reveal on scroll
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }), { threshold: .12 });
    reveals.forEach(r => io.observe(r));
  } else reveals.forEach(r => r.classList.add('visible'));

  // Active nav link
  if ('IntersectionObserver' in window) {
    const links = $$('.nav-links a[href^="#"]');
    const no = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-35% 0px -55% 0px' });
    $$('main section[id]').forEach(s => no.observe(s));
  }


  // Email button: desktop opens a compact Gmail compose window with the recipient filled in;
  // phones/tablets attempt to open the Gmail app, with a web fallback.
  const emailBtn = $('#emailBtn');
  if (emailBtn) emailBtn.addEventListener('click', e => {
    const to = emailBtn.dataset.email, web = emailBtn.href;
    const ua = navigator.userAgent;
    const isAndroid = /Android/i.test(ua);
    const isIOS = /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isAndroid) {
      e.preventDefault();
      location.href = 'intent://co?to=' + encodeURIComponent(to) +
        '#Intent;scheme=googlegmail;package=com.google.android.gm;S.browser_fallback_url=' + encodeURIComponent(web) + ';end';
    } else if (isIOS) {
      e.preventDefault();
      location.href = 'googlegmail:///co?to=' + encodeURIComponent(to);
      setTimeout(() => { if (!document.hidden) location.href = web; }, 1500);
    } else {
      // Desktop: Gmail only fills the recipient on its standalone compose page, so open that
      // as a compact window (falls back to a normal new tab if the browser blocks the popup).
      const w = 640, h = 720;
      const left = Math.max(0, Math.round(screenX + (outerWidth - w) / 2));
      const top = Math.max(0, Math.round(screenY + (outerHeight - h) / 2));
      const win = window.open(web, 'gmailCompose', `popup=yes,width=${w},height=${h},left=${left},top=${top}`);
      if (win) e.preventDefault();
    }
  });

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
