/* ==========================================================================
   EMMANUEL OYEWALE — PORTFOLIO INTERACTIONS
   Capability-gated motion: reveal on scroll, magnetic buttons, pointer tilt,
   spotlight, route wipe, active nav, mobile menu, motion toggle.
   ========================================================================== */
(() => {
  const root = document.documentElement;
  const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = window.matchMedia('(pointer: fine)');

  const storedMotion = (() => {
    try { return localStorage.getItem('eo:motion'); } catch { return null; }
  })();

  if (storedMotion === 'off' || (storedMotion === null && reduceQuery.matches)) {
    root.dataset.motion = 'off';
  } else {
    root.dataset.motion = 'on';
  }

  const motionOn = () => root.dataset.motion !== 'off';
  const toggleBtn = document.getElementById('motion-toggle');

  function syncToggle() {
    if (!toggleBtn) return;
    const on = motionOn();
    toggleBtn.textContent = `Motion: ${on ? 'on' : 'off'}`;
    toggleBtn.setAttribute('aria-pressed', String(!on));
  }
  syncToggle();

  toggleBtn?.addEventListener('click', () => {
    const next = motionOn() ? 'off' : 'on';
    root.dataset.motion = next;
    try { localStorage.setItem('eo:motion', next); } catch { /* ignore */ }
    syncToggle();
  });

  // Reveal on scroll
  const revealEls = [...document.querySelectorAll('.reveal')];
  if ('IntersectionObserver' in window && motionOn()) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // Header state on scroll
  const header = document.getElementById('site-header');
  const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const menuToggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  const setMenu = (open) => {
    menuToggle?.setAttribute('aria-expanded', String(open));
    menuToggle?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav?.classList.toggle('is-open', open);
    header?.classList.toggle('is-open', open);
  };
  menuToggle?.addEventListener('click', () => {
    setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
  });

  // Route wipe on internal section navigation
  const wipe = document.createElement('div');
  wipe.className = 'route-wipe';
  wipe.setAttribute('aria-hidden', 'true');
  document.body.appendChild(wipe);

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', () => setMenu(false));
    if (motionOn() && link.getAttribute('href') !== '#top') {
      link.addEventListener('click', () => {
        wipe.classList.remove('is-active');
        void wipe.offsetWidth;
        wipe.classList.add('is-active');
      });
    }
  });
  wipe.addEventListener('animationend', () => wipe.classList.remove('is-active'));

  // Active nav section tracking
  const navLinks = [...document.querySelectorAll('.site-nav .nav-link[href^="#"]')];
  const sections = navLinks
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((l) => {
          l.classList.toggle('is-active', l.getAttribute('href') === `#${entry.target.id}`);
        });
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    sections.forEach((s) => navObserver.observe(s));
  }

  // Count-up stat numbers in the toolkit
  const counters = [...document.querySelectorAll('[data-count]')];
  if (counters.length && 'IntersectionObserver' in window && motionOn()) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        countObserver.unobserve(el);
        const target = Number(el.dataset.count);
        const suffix = el.querySelector('.stat-accent')?.outerHTML ?? '';
        const duration = 1100;
        const start = performance.now();
        const tick = (now) => {
          if (!motionOn()) { el.innerHTML = `${target}${suffix}`; return; }
          const t = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          el.innerHTML = `${Math.round(target * eased)}${suffix}`;
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.6 });
    counters.forEach((el) => countObserver.observe(el));
  }

  // Magnetic buttons + tilt + spotlight (fine pointer + motion only)
  if (finePointer.matches && motionOn()) {
    document.querySelectorAll('[data-magnetic]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.2;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.2;
        el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    document.querySelectorAll('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${px * 6}deg) rotateX(${-py * 6}deg)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = ''; });
    });

    document.querySelectorAll('.project-card').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
        el.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
      });
    });
  }
})();
