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


  // Contact form -> POST /api/contact (serverless backend)
  const form = $('#contactForm');
  if (form) {
    const status = $('#formStatus'), sendBtn = $('#sendBtn');
    const openedAt = Date.now();
    const say = (msg, kind) => { status.textContent = msg; status.dataset.kind = kind || ''; };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const data = Object.fromEntries(new FormData(form));
      if (!data.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim()) || data.message.trim().length < 10) {
        return say('Please enter your name, a valid email and a message (10+ characters).', 'error');
      }
      sendBtn.disabled = true; sendBtn.textContent = 'Sending…'; say('');
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...data, elapsed: Date.now() - openedAt })
        });
        const out = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(out.error || 'Request failed');
        form.reset(); say('Thanks! Your message was sent — I\'ll get back to you soon.', 'ok');
      } catch (err) {
        say('Sorry, that didn\'t go through. Please email jayatu29@gmail.com instead.', 'error');
      } finally { sendBtn.disabled = false; sendBtn.textContent = 'Send message'; }
    });
  }

  // Email button: desktop opens Gmail compose with the recipient filled in;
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
    }
    // Desktop: normal link navigation (new tab) to Gmail's compose URL with the recipient filled in.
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
