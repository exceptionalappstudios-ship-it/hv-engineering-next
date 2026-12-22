/* HV Engineering premium: GSAP 3.12 + ScrollTrigger + Lenis */
(function () {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ok = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  if (ok) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }

  /* smooth scroll synced with ScrollTrigger */
  let lenis = null;
  if (ok && !reduce && typeof Lenis !== 'undefined') {
    lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }
  const scrollTo = (el) => lenis ? lenis.scrollTo(el, { offset: -80 }) : el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  $$('a[href^="#"]').forEach((a) => a.addEventListener('click', (e) => { const el = document.querySelector(a.getAttribute('href')); if (el) { e.preventDefault(); scrollTo(el); $('.mobile').classList.remove('open'); } }));

  /* preloader */
  const loader = $('#loader');
  function heroIn() {
    if (!ok || reduce) { $$('.hero h1 .l span').forEach((s) => (s.style.transform = 'none')); return; }
    gsap.timeline({ defaults: { ease: 'power4.out' } })
      .to('.hero h1 .l span', { y: 0, duration: 1.2, stagger: 0.12 })
      .from('.hero .eyebrow', { opacity: 0, y: 10, duration: 0.6 }, '-=1')
      .from('.hero .lede, .hero .cta', { opacity: 0, y: 24, duration: 0.9, stagger: 0.12 }, '-=0.7')
      .from('.hero .bg img', { scale: 1.3, duration: 2.2, ease: 'power2.out' }, 0);
  }
  if (!ok || reduce) { loader.classList.add('done'); heroIn(); }
  else {
    gsap.timeline({ onComplete() { loader.classList.add('done'); heroIn(); } })
      .to('#loader .word span', { y: 0, duration: 0.8, stagger: 0.04, ease: 'power4.out' })
      .to('#loader .rule i', { scaleX: 1, duration: 1, ease: 'power2.inOut' }, '-=0.4')
      .to({}, { duration: 0.25 });
    setTimeout(() => { if (!loader.classList.contains('done')) { loader.classList.add('done'); heroIn(); } }, 3500);
  }

  /* nav */
  addEventListener('scroll', () => $('.nav').classList.toggle('scrolled', scrollY > 40), { passive: true });
  const burger = $('.burger');
  burger.addEventListener('click', () => { const o = $('.mobile').classList.toggle('open'); burger.setAttribute('aria-expanded', o); });

  /* hero parallax */
  if (ok && !reduce) gsap.to('.hero .bg img', { yPercent: 12, scale: 1.05, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* fly-through sequence */
  const fly = $('.fly'), scenes = $$('.fly .scene'), caps = $$('.fly .cap'), cur = $('.fly .counter .cur'), bar = $('.fly .counter .bar i');
  if (!fly) { /* no sequence on this page */ } else if (ok && !reduce) {
    const n = scenes.length, step = 1, hold = 0.55;
    // phones and other touch devices get a lighter crossfade (no clip-path mask, smaller scale) to avoid GPU flicker
    const phone = innerWidth <= 700 || matchMedia('(pointer:coarse)').matches;
    const tl = gsap.timeline({ scrollTrigger: { trigger: fly, start: 'top top', end: () => '+=' + (n * 100) + '%', pin: true, scrub: phone ? 0.6 : 1, anticipatePin: 1, onUpdate(s) { const i = Math.min(n - 1, Math.floor(s.progress * n + 0.001)); cur.textContent = String(i + 1).padStart(2, '0'); bar.style.setProperty('--p', s.progress); } } });
    if (phone) scenes.forEach((s, i) => { s.style.clipPath = 'none'; if (i) s.style.opacity = 0; });
    for (let i = 0; i < n - 1; i++) {
      const at = i * (step + hold) + hold;
      tl.to(scenes[i].querySelector('img'), { scale: phone ? 1.3 : 1.7, duration: step, ease: 'power2.in' }, at)
        .to(scenes[i], { opacity: 0, duration: step * 0.55, ease: 'power1.in' }, at + step * 0.45);
      if (phone) {
        tl.fromTo(scenes[i + 1], { opacity: 0 }, { opacity: 1, duration: step * 0.6, ease: 'power1.out' }, at + step * 0.3)
          .fromTo(scenes[i + 1].querySelector('img'), { scale: 1.12 }, { scale: 1, duration: step, ease: 'power2.out' }, at);
      } else {
        tl.fromTo(scenes[i + 1], { clipPath: 'circle(0% at 50% 55%)', opacity: 1 }, { clipPath: 'circle(85% at 50% 55%)', duration: step, ease: 'power2.inOut' }, at)
          .fromTo(scenes[i + 1].querySelector('img'), { scale: 1.35 }, { scale: 1, duration: step, ease: 'power2.out' }, at);
      }
      tl.to(caps[i], { opacity: 0, y: -30, duration: step * 0.4, ease: 'power2.in' }, at)
        .fromTo(caps[i + 1], { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: step * 0.5, ease: 'power3.out' }, at + step * 0.5);
    }
    tl.to({}, { duration: hold });
  } else {
    scenes.forEach((s) => { s.style.clipPath = 'none'; s.style.opacity = 1; });
    caps.forEach((c) => (c.style.opacity = 1));
    scenes.forEach((s, i) => s.after(caps[i])); // reduced motion: a plain stack of scene + caption
  }

  /* counters */
  $$('.stat b').forEach((b) => {
    const end = +b.dataset.n, t = b.firstChild;
    if (!ok || reduce) { t.textContent = end; return; }
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2.2, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 85%', once: true }, onUpdate: () => (t.textContent = Math.round(o.v)) });
  });

  /* reveals (only for blocks below the first viewport) */
  if (ok && !reduce) {
    $$('.rv').forEach((el) => {
      if (el.getBoundingClientRect().top < innerHeight * 0.9) return;
      gsap.set(el, { opacity: 0, y: 40 });
      ScrollTrigger.create({ trigger: el, start: 'top 88%', once: true, onEnter: () => gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', clearProps: 'transform' }) });
    });
    gsap.to('.mfg .pic img', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.mfg', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  }

  /* request panel */
  const panel = $('#panel'), box = $('#panel .box');
  let last = null;
  function openPanel() { last = document.activeElement; panel.classList.add('open'); lenis && lenis.stop(); document.body.style.overflow = 'hidden'; if (ok && !reduce) gsap.fromTo(box, { x: '100%' }, { x: 0, duration: 0.7, ease: 'power4.out' }); else box.style.transform = 'none'; $('#p-name').focus(); }
  function closePanel() { const done = () => { panel.classList.remove('open'); lenis && lenis.start(); document.body.style.overflow = ''; last && last.focus(); }; if (ok && !reduce) gsap.to(box, { x: '100%', duration: 0.5, ease: 'power3.in', onComplete: done }); else done(); }
  $$('.open-panel').forEach((b) => b.addEventListener('click', () => { openPanel(); const sel = $('#p-product'); if (sel && b.dataset.product) sel.value = b.dataset.product; }));
  $('#panel .close').addEventListener('click', closePanel);
  $('#panel .bg').addEventListener('click', closePanel);
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) closePanel(); });

  /* forms: build a WhatsApp and an email message (nothing is sent server-side) */
  function wire(form, out) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form), v = (k) => String(d.get(k) || '').trim();
      const text = `Hello HV Engineering, I am ${v('name')}${v('company') ? ' from ' + v('company') : ''}. I am interested in: ${v('product') || 'your products'}. ${v('message')} (Phone: ${v('phone')})`;
      const wa = 'https://wa.me/919574221355?text=' + encodeURIComponent(text);
      const mail = 'mailto:info@hvengineering.in?subject=' + encodeURIComponent('Request: ' + (v('product') || 'HV Engineering equipment')) + '&body=' + encodeURIComponent(text);
      out.innerHTML = `Your request is ready. Send it on <a href="${wa}" target="_blank" rel="noopener">WhatsApp (+91 95742 21355)</a> or by <a href="${mail}">email to info@hvengineering.in</a>. If neither opens here, copy this text:<br><em>${text.replace(/</g, '&lt;')}</em>`;
      out.classList.add('show'); form.reset();
    });
  }
  if ($('#enquiry')) wire($('#enquiry'), $('#sent'));
  if ($('#panel-form')) wire($('#panel-form'), $('#p-sent'));

  /* career application: builds an email with the details; the resume is attached by the applicant */
  const app = $('#apply-form');
  if (app) app.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(app), v = (k) => String(d.get(k) || '').trim();
    const file = app.querySelector('input[type=file]'), fname = file && file.files[0] ? file.files[0].name : '';
    const subject = `Application: ${v('position') || 'Open position'} - ${v('fname')} ${v('lname')}`.trim();
    const text = `Hello HV Engineering,\n\nI would like to apply for the position of ${v('position') || '(not specified)'}.\n\nName: ${v('fname')} ${v('lname')}\nPhone: ${v('phone')}\nEmail: ${v('email')}\n\n${v('message')}\n\nResume: ${fname ? fname + ' (attached)' : 'attached'}`;
    const mail = 'mailto:info@hvengineering.in?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
    const wa = 'https://wa.me/919574221355?text=' + encodeURIComponent(text.replace(/\n/g, ' '));
    const out = $('#a-sent');
    out.innerHTML = `Your application is ready. <a href="${mail}">Send it by email to info@hvengineering.in</a>${fname ? ' and attach <em>' + fname.replace(/</g, '&lt;') + '</em> to the message' : ''}, or send the details on <a href="${wa}" target="_blank" rel="noopener">WhatsApp</a> and share the resume there. If neither link opens here, copy this text:<br><em>${text.replace(/</g, '&lt;').replace(/\n/g, '<br>')}</em>`;
    out.classList.add('show'); app.reset(); $('#a-file').textContent = 'Upload your resume (PDF or DOC)';
  });
  const fin = $('#f-resume');
  if (fin) fin.addEventListener('change', () => { $('#a-file').textContent = fin.files[0] ? fin.files[0].name : 'Upload your resume (PDF or DOC)'; });

  /* mega menu */
  const nav = $('.nav'), megaLink = $('.menu a.has-mega'), mega = $('#mega');
  if (megaLink && mega) {
    let t = null, open = false;
    const show = () => { clearTimeout(t); nav.classList.add('mega-open'); megaLink.setAttribute('aria-expanded', 'true'); open = true; };
    const hide = () => { t = setTimeout(() => { nav.classList.remove('mega-open'); megaLink.setAttribute('aria-expanded', 'false'); open = false; }, 160); };
    const hover = matchMedia('(hover:hover)').matches;
    if (hover) { [megaLink, mega].forEach((el) => { el.addEventListener('mouseenter', show); el.addEventListener('mouseleave', hide); }); }
    megaLink.addEventListener('click', (e) => { if (!hover || e.detail === 0) { e.preventDefault(); open ? (clearTimeout(t), nav.classList.remove('mega-open'), open = false) : show(); } });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && open) { clearTimeout(t); nav.classList.remove('mega-open'); open = false; megaLink.focus(); } });
    document.addEventListener('click', (e) => { if (open && !nav.contains(e.target)) { clearTimeout(t); nav.classList.remove('mega-open'); open = false; } });
    const tabs = $$('.mtab'), panes = $$('.mpane');
    const pick = (k) => { tabs.forEach((x) => { const on = x.dataset.fam === k; x.classList.toggle('active', on); x.setAttribute('aria-selected', on); }); panes.forEach((x) => x.classList.toggle('active', x.dataset.fam === k)); if (ok && !reduce) gsap.from('.mpane.active .mitem', { opacity: 0, x: -10, duration: .4, stagger: .03, ease: 'power3.out', clearProps: 'all' }); };
    tabs.forEach((x) => { x.addEventListener('mouseenter', () => pick(x.dataset.fam)); x.addEventListener('click', () => pick(x.dataset.fam)); x.addEventListener('focus', () => pick(x.dataset.fam)); });
  }

  /* lightbox for variant galleries */
  const light = $('#light');
  if (light) {
    const img = light.querySelector('img'), cap = light.querySelector('figcaption');
    const close = () => { light.classList.remove('open'); lenis && lenis.start(); document.body.style.overflow = ''; };
    $$('[data-light]').forEach((a) => a.addEventListener('click', (e) => { e.preventDefault(); img.src = a.getAttribute('href'); img.alt = a.dataset.cap || ''; cap.textContent = a.dataset.cap || ''; light.classList.add('open'); lenis && lenis.stop(); document.body.style.overflow = 'hidden'; if (ok && !reduce) gsap.from(light.querySelector('figure'), { scale: .94, opacity: 0, duration: .5, ease: 'power3.out' }); }));
    light.querySelector('.bg').addEventListener('click', close); light.querySelector('.close').addEventListener('click', close);
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && light.classList.contains('open')) close(); });
  }

  $('#year').textContent = new Date().getFullYear();
})();
