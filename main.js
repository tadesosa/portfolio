/* Tadeo Sosa · Portfolio — interacciones */

/* ── Datos de contacto ──────────────────────────────────────
   Completá estos dos valores y los botones aparecen solos.
   whatsapp: solo números con código de país, ej. '5492611234567'
   email: 'tu@correo.com'                                       */
const CONTACTO = {
  whatsapp: '',
  email: '',
};

(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Contacto */
  const wa = document.querySelector('[data-contact="whatsapp"]');
  const em = document.querySelector('[data-contact="email"]');
  if (CONTACTO.whatsapp && wa) {
    const msg = encodeURIComponent('Hola Tadeo, vi tu portfolio y quiero contarte una idea.');
    wa.href = `https://wa.me/${CONTACTO.whatsapp}?text=${msg}`;
    wa.target = '_blank'; wa.rel = 'noopener'; wa.hidden = false;
  }
  if (CONTACTO.email && em) { em.href = `mailto:${CONTACTO.email}`; em.hidden = false; }

  /* Nav con fondo al bajar */
  const nav = document.getElementById('nav');
  let raf = 0;
  const onScroll = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { nav.classList.toggle('scrolled', scrollY > 24); raf = 0; });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Menú móvil */
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  /* Aparición escalonada */
  const reveals = document.querySelectorAll('.reveal');
  const count = new Map();
  reveals.forEach((el) => {
    const i = count.get(el.parentElement) || 0;
    el.style.setProperty('--d', `${Math.min(i * 0.07, 0.35)}s`);
    count.set(el.parentElement, i + 1);
  });
  if (reduce || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
  } else {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach((el) => io.observe(el));
  }

  /* Terminal del hero: líneas que aparecen una a una */
  const lines = document.querySelectorAll('#term li');
  const startTerm = () => {
    if (reduce) lines.forEach((li) => li.classList.add('on'));
    else lines.forEach((li, i) => setTimeout(() => li.classList.add('on'), 600 + i * 420));
  };

  /* Intro de arranque: una vez por visita */
  const root = document.documentElement;
  const boot = document.getElementById('boot');
  if (!root.classList.contains('booting') || !boot) {
    boot?.remove();
    startTerm();
  } else {
    scrollTo({ top: 0, behavior: 'instant' });
    const body = document.getElementById('boot-body');
    const U = '<span class="u">tadeo@portfolio</span><span class="p">:~$</span> ';
    const script = [
      { cmd: 'whoami' },
      { out: 'Tadeo Sosa — desarrollo de producto con IA · Mendoza, AR' },
      { cmd: 'ls proyectos/' },
      { out: 'fidelia/   neon-bash-arena/   genesis-lab/   che-party/   che-deportes/' },
      { cmd: './portfolio --iniciar' },
      { out: 'cargando proyectos ........ ok' },
      { out: 'conectando agentes de IA .. ok' },
      { out: 'listo. bienvenido.', hi: true },
    ];
    const timers = [];
    const wait = (ms) => new Promise((r) => timers.push(setTimeout(r, ms)));
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      try { sessionStorage.setItem('ts-boot', '1'); } catch (e) {}
      scrollTo({ top: 0, behavior: 'instant' });
      boot.classList.add('off');
      root.classList.remove('booting');
      document.querySelectorAll('.hero .reveal').forEach((el) => el.classList.add('visible'));
      startTerm();
      setTimeout(() => boot.remove(), 700);
      removeEventListener('keydown', onKey);
    };
    const onKey = (e) => { if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') finish(); };
    addEventListener('keydown', onKey);
    document.getElementById('boot-skip').addEventListener('click', finish);
    boot.addEventListener('click', (e) => { if (e.target === boot) finish(); });

    (async () => {
      await wait(300);
      for (const step of script) {
        if (done) return;
        const p = document.createElement('p');
        if (step.cmd) {
          p.className = 'cmd';
          p.innerHTML = U;
          const t = document.createElement('span');
          const cur = document.createElement('i'); cur.className = 'cur';
          p.append(t, cur);
          body.append(p);
          for (const ch of step.cmd) { if (done) return; t.textContent += ch; await wait(55); }
          await wait(260);
          cur.remove();
        } else {
          p.textContent = step.out;
          if (step.hi) p.className = 'hi';
          body.append(p);
          await wait(170);
        }
      }
      await wait(650);
      finish();
    })();
  }

  /* Link activo del menú según la sección */
  const links = [...document.querySelectorAll('.nav-links a')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.classList.remove('active'));
    byId.get(e.target.id)?.classList.add('active');
  }), { rootMargin: '-45% 0px -50% 0px' });
  byId.forEach((_, id) => { const s = document.getElementById(id); if (s) spy.observe(s); });

  /* Videos: se reproducen solo cuando se ven */
  const vids = document.querySelectorAll('video[data-autoplay]');
  if (!reduce) {
    const vio = new IntersectionObserver((entries) => entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }), { threshold: 0.3 });
    vids.forEach((v) => vio.observe(v));
  }
})();
