/* ==========================================================================
   home.js — homepage content and interactions
   Renders metrics, promo slides, services, work, process and client reviews
   from data.js, and runs the two carousels.
   ========================================================================== */
(function () {
  'use strict';
  const S = window.SITE;
  const D = S.data.home;
  const { esc, url } = S;
  const attrs = value => `data-ar="${esc(value.ar)}" data-en="${esc(value.en)}"`;

  /* ---------- Metrics ---------- */
  const metrics = document.getElementById('metrics');
  metrics.innerHTML = D.metrics.map(m => `
    <div class="metric">
      <dt ${attrs(m)}>${esc(m.ar)}</dt>
      <dd><span class="metric-value" data-count="${m.value}">${m.value}</span><span aria-hidden="true">+</span></dd>
    </div>`).join('');

  /* Counters start at 0 straight away (no flash of the final number) and
     count up once visible. Time is measured from the first animation frame,
     so the progress never goes below 0 (that showed as -1 on some phones). */
  function animateCounters() {
    const counters = [...metrics.querySelectorAll('[data-count]')];
    if (S.reducedMotion.matches || !('IntersectionObserver' in window)) return;
    counters.forEach(el => { el.textContent = '0'; });
    const run = el => {
      const target = Number(el.dataset.count);
      const duration = 1200;
      let start = null;
      const tick = now => {
        if (start === null) start = now;
        const p = Math.max(0, Math.min((now - start) / duration, 1));
        el.textContent = String(Math.max(0, Math.round((1 - Math.pow(1 - p, 3)) * target)));
        if (p < 1) requestAnimationFrame(tick);
        else el.textContent = String(target);
      };
      requestAnimationFrame(tick);
    };
    /* counters already on screen start right away; the rest when scrolled to */
    const onScreen = el => { const r = el.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
    const later = counters.filter(el => { if (onScreen(el)) { run(el); return false; } return true; });
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        observer.unobserve(entry.target);
        run(entry.target);
      });
    }, { threshold: 0.2 });
    later.forEach(c => observer.observe(c));
  }

  /* ---------- Headline: words rise in one after another ---------- */
  const heroH1 = document.getElementById('heroTitle');
  function splitHeroWords() {
    if (!heroH1 || S.reducedMotion.matches) return;
    let i = 0;
    heroH1.querySelectorAll('.hero-line').forEach(line => {
      if (line.querySelector('.hero-word')) return;
      const words = line.textContent.trim().split(/\s+/);
      line.innerHTML = words.map(w => `<span class="hero-word" style="--i:${i++}">${esc(w)}</span>`).join(' ');
    });
    heroH1.classList.remove('is-words-in'); void heroH1.offsetWidth; heroH1.classList.add('is-words-in');
  }
  splitHeroWords();
  S.onLanguageChange(() => requestAnimationFrame(splitHeroWords));

  /* ---------- Liquid glass: the rim bends what is behind it ----------
     Only Chromium can run an SVG filter on a backdrop; other browsers keep the
     plain frosted glass from home.css. The map pushes pixels near the edge
     inwards and leaves the middle untouched. */
  const lenses = [['.site-header .nav', 40, -12], ['.hero-notes', 0, 0]];
  function setLenses() {
    if (!/Chrome\//.test(navigator.userAgent)) return;
    lenses.forEach(([selector, addW, addH], i) => {
      const el = document.querySelector(selector);
      if (!el) return;
      const w = Math.round(el.offsetWidth + addW), h = Math.round(el.offsetHeight + addH), r = h / 2, rim = Math.round(h * .22);
      const map = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><defs><linearGradient id="x"><stop stop-color="#f00"/><stop offset="1" stop-color="#000"/></linearGradient><linearGradient id="y" x2="0" y2="1"><stop stop-color="#00f"/><stop offset="1" stop-color="#000"/></linearGradient></defs><rect width="100%" height="100%"/><rect width="100%" height="100%" rx="${r}" fill="url(#x)"/><rect width="100%" height="100%" rx="${r}" fill="url(#y)" style="mix-blend-mode:screen"/><rect x="${rim}" y="${rim}" width="${w - rim * 2}" height="${h - rim * 2}" rx="${r - rim}" fill="#800080" style="filter:blur(${rim * .6}px)"/></svg>`;
      let box = document.getElementById('lens' + i);
      if (!box) {
        document.body.insertAdjacentHTML('beforeend', `<svg id="lens${i}" width="0" height="0" style="position:absolute" aria-hidden="true"></svg>`);
        box = document.getElementById('lens' + i);
      }
      box.innerHTML = `<filter id="lensFilter${i}" x="0" y="0" width="${w}" height="${h}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feImage href="data:image/svg+xml,${encodeURIComponent(map)}" x="0" y="0" width="${w}" height="${h}" result="map"/><feDisplacementMap in="SourceGraphic" in2="map" scale="${Math.round(h * .7)}" xChannelSelector="R" yChannelSelector="B"/></filter>`;
      el.style.setProperty('--lens', `url(#lensFilter${i})`);
    });
  }

  /* ---------- Promo slides ---------- */
  document.getElementById('promoCta').href = url(D.slidesLink);
  const slideLang = () => (S.lang() === 'en' ? 'en' : 'ar');
  const isLight = () => document.documentElement.getAttribute('data-theme') === 'light';
  const slideKey = () => slideLang() + (isLight() ? 'Light' : '');
  document.getElementById('promoTrack').innerHTML = D.slides.map((s, i) => `
    <div class="slide"${s.duration ? ` data-duration="${Number(s.duration)}"` : ''}><a class="promo-slide" href="${esc(url(D.slidesLink))}">
      ${s.video
        ? `<video class="promo-video" muted loop playsinline preload="none" poster="${esc(url(s[slideKey()] || s[slideLang()]))}"
             data-video-ar="${esc(url(s.video.ar))}" data-video-en="${esc(url(s.video.en))}" data-poster-ar="${esc(url(s.ar))}" data-poster-en="${esc(url(s.en))}"
             data-video-ar-light="${esc(url(s.video.arLight || s.video.ar))}" data-video-en-light="${esc(url(s.video.enLight || s.video.en))}"
             data-poster-ar-light="${esc(url(s.arLight || s.ar))}" data-poster-en-light="${esc(url(s.enLight || s.en))}"
             aria-label="${esc(s.altAr)}" data-label-ar="${esc(s.altAr)}" data-label-en="${esc(s.altEn)}"></video>`
        : `<img src="${esc(url(s.ar))}" data-src-ar="${esc(s.ar)}" data-src-en="${esc(s.en)}"
           alt="${esc(s.altAr)}" data-alt-ar="${esc(s.altAr)}" data-alt-en="${esc(s.altEn)}"
           width="1440" height="480" decoding="async" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>`}
    </a></div>`).join('');
  /* video slides: play the visible one from the start, pause the others; follow the language */
  function syncSlideVideos() {
    document.querySelectorAll('#promoTrack .promo-video').forEach(v => {
      const key = (slideLang() === 'en' ? 'En' : 'Ar') + (isLight() ? 'Light' : '');
      const poster = v.dataset['poster' + key];
      if (v.getAttribute('poster') !== poster) v.setAttribute('poster', poster);
      const src = v.dataset['video' + key];
      const slide = v.closest('.slide');
      const show = slide.classList.contains('is-active') && !slide.classList.contains('is-clone') && !S.reducedMotion.matches;
      if (show) {
        if (v.getAttribute('src') !== src) { v.setAttribute('src', src); }
        try { v.currentTime = 0; } catch (e) { /* not loaded yet */ }
        v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    });
  }
  const resetSlideVideos = () => { document.querySelectorAll('#promoTrack .promo-video').forEach(v => { if (v.getAttribute('src')) v.removeAttribute('src'); }); syncSlideVideos(); };
  S.onLanguageChange(resetSlideVideos);
  new MutationObserver(resetSlideVideos).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

  /* ---------- Services ---------- */
  const SERVICE_ICONS = {
    social: '<rect x="6" y="2" width="12" height="20" rx="2.5"/><path d="M10.5 18.5h3"/><path d="M12 13.4s-3.2-1.9-3.2-4a1.7 1.7 0 0 1 3.2-.8 1.7 1.7 0 0 1 3.2.8c0 2.1-3.2 4-3.2 4Z"/>',
    identity: '<path d="m12 19 7-7 3 3-7 7-3-3Z"/><path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5Z"/><path d="m2 2 7.586 7.586"/><circle cx="11" cy="11" r="2"/>',
    /* target with an arrow in the bullseye: ads that reach the right audience */
    ads: '<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4.5"/><circle cx="11" cy="13" r="1.2" fill="currentColor"/><path d="m11 13 8.5-8.5"/><path d="M16.5 4.5 19.5 4.5 19.5 7.5"/><path d="M19.5 4.5 21.5 2.5"/>',
    print: '<path d="M6 9V3h12v6"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7" rx="1"/><path d="M18 12h.01"/>',
    content: '<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m16 10.5 5.2-3a.5.5 0 0 1 .8.4v8.2a.5.5 0 0 1-.8.4l-5.2-3"/><path d="m7.5 9.5 4 2.5-4 2.5Z"/>',
    marketing: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/><path d="M15 8h5v5"/>'
  };
  /* services as small chips: icon + name; a click scrolls to that service's work cover */
  document.getElementById('servicesGrid').innerHTML = D.services.map((s, i) => `
    <a class="service-chip" href="${esc(url(s.href))}" aria-describedby="serviceDesc${i}">
      <span class="service-chip-icon" aria-hidden="true"><svg viewBox="0 0 24 24">${SERVICE_ICONS[s.icon] || ''}</svg></span>
      <span ${attrs(s.title)}>${esc(s.title.ar)}</span>
      <span class="service-chip-desc" id="serviceDesc${i}" hidden ${attrs(s.desc)}>${esc(S.t(s.desc))}</span>
    </a>`).join('');

  /* Service descriptions: screen readers get them through aria-describedby;
     sighted visitors see one shared tooltip on mouse hover, on keyboard focus
     and on a long press with a finger (a normal tap still opens the service).
     Escape closes it; the mouse can move onto it without it vanishing. */
  (() => {
    const grid = document.getElementById('servicesGrid');
    const tip = document.createElement('div');
    tip.className = 'service-tip';
    tip.setAttribute('aria-hidden', 'true');                     // read through aria-describedby instead
    document.body.append(tip);
    let owner = null, hideTimer = null, pressTimer = null, pressed = false, mode = '';
    /* a space between the section intro and the services, opened only when
       the tip cannot sit right next to its service without covering something */
    const slot = document.createElement('div');
    slot.className = 'service-tip-slot';
    grid.before(slot);
    const head = grid.closest('.container')?.querySelector('.section-head');
    const nextBox = document.querySelector('.prices-band');
    /* keep the services still under the pointer/finger while the space opens
       or closes (measured on the grid: a hovered service lifts a little);
       the tip itself must never end up under the sticky header */
    const safeTop = () => { const h = document.querySelector('.site-header'); return Math.max(12, h ? h.getBoundingClientRect().bottom + 8 : 12); };
    function steady(change) {
      const before = grid.getBoundingClientRect().top;
      change();
      let delta = grid.getBoundingClientRect().top - before;
      if (tip.classList.contains('in-slot')) delta = Math.min(delta, tip.getBoundingClientRect().top - safeTop());
      if (Math.round(delta)) window.scrollBy({ top: delta, behavior: 'instant' });
    }
    function closeSlot(keep) {
      if (mode !== 'slot') return;
      const done = () => { slot.style.height = ''; tip.classList.remove('in-slot'); document.body.append(tip); };
      keep ? steady(done) : done();
    }
    /* Placement, decided once per service: right above or below it when that
       covers no other service, the section intro or the prices box and stays
       on screen; otherwise in the opened space above the services. The pointer
       shows only when it really points at the service. */
    function place(chip, decide) {
      const r = chip.getBoundingClientRect(), t = tip.getBoundingClientRect();
      const gap = 8, edge = 12;
      const top0 = safeTop();
      const left = Math.min(Math.max(edge, r.left + r.width / 2 - t.width / 2), innerWidth - t.width - edge);
      const caret = Math.min(Math.max(14, r.left + r.width / 2 - left), t.width - 14);
      const blocks = [...grid.children].filter(c => c !== chip).concat([head, nextBox].filter(Boolean)).map(c => c.getBoundingClientRect());
      const clear = top => blocks.every(o => left + t.width <= o.left || left >= o.right || top + t.height <= o.top || top >= o.bottom);
      const fits = top => top >= top0 && top + t.height <= innerHeight - edge;
      const near = [[r.top - gap - t.height, 'above'], [r.bottom + gap, 'below']];
      if (decide) {
        const spot = near.find(([top]) => fits(top) && clear(top));
        mode = spot ? spot[1] : 'slot';
      }
      tip.style.setProperty('--caret', caret + 'px');
      if (mode === 'slot') {
        const firstRow = Math.abs(r.top - grid.getBoundingClientRect().top) < 4;
        tip.dataset.side = firstRow ? 'above' : 'apart';
        tip.style.left = (left - slot.getBoundingClientRect().left) + 'px';
        tip.style.top = '0px';
        return;
      }
      tip.dataset.side = mode;
      tip.style.left = left + 'px';
      tip.style.top = (mode === 'above' ? near[0][0] : near[1][0]) + 'px';
    }
    /* after a click the page glides to the cover: services passing under the
       mouse must not open a description and stop that scroll */
    let quietUntil = 0;
    function show(chip) {
      if (performance.now() < quietUntil) return;
      clearTimeout(hideTimer);
      const prev = owner;
      if (prev && prev !== chip) prev.classList.remove('has-tip');
      owner = chip;
      chip.classList.add('has-tip');
      steady(() => {
        closeSlot();
        tip.classList.remove('in-slot');
        if (tip.parentNode !== document.body) document.body.append(tip);
        tip.textContent = chip.querySelector('.service-chip-desc').textContent;
        tip.style.left = '0px'; tip.style.top = '0px';             // measure at full width before placing
        tip.classList.add('is-shown');
        place(chip, true);
        if (mode === 'slot') {
          const h = tip.getBoundingClientRect().height;
          slot.style.height = (h + 14) + 'px';
          tip.classList.add('in-slot');
          slot.append(tip);
          place(chip, false);
        }
      });
    }
    function hide(now) {
      clearTimeout(hideTimer);
      const go = () => {
        const chip = owner;
        tip.classList.remove('is-shown');
        closeSlot(true);
        if (chip) chip.classList.remove('has-tip');
        owner = null; mode = '';
      };
      if (now) go(); else hideTimer = setTimeout(go, 150);
    }
    grid.addEventListener('pointerover', e => { const c = e.target.closest('.service-chip'); if (c && e.pointerType === 'mouse' && c !== owner) show(c); });
    grid.addEventListener('pointerout', e => { if (e.pointerType === 'mouse' && owner && !owner.contains(e.relatedTarget) && e.relatedTarget !== tip) hide(); });
    tip.addEventListener('pointerenter', () => clearTimeout(hideTimer));
    tip.addEventListener('pointerleave', () => hide());
    grid.addEventListener('focusin', e => { const c = e.target.closest('.service-chip'); if (c && c.matches(':focus-visible')) show(c); });
    grid.addEventListener('focusout', () => hide(true));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && owner) hide(true); });
    /* keep it next to its service while the page scrolls; drop it once an unfocused service leaves the screen */
    let raf = 0;
    window.addEventListener('scroll', () => {
      if (!owner || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        if (!owner) return;
        const r = owner.getBoundingClientRect();
        if ((r.bottom < 0 || r.top > innerHeight) && document.activeElement !== owner) hide(true); else if (mode !== 'slot') place(owner, false);   // a focused service keeps it during a smooth scroll
      });
    }, { passive: true });
    S.onLanguageChange(() => hide(true));
    /* touch: hold for half a second to read the description */
    grid.addEventListener('touchstart', e => {
      const c = e.target.closest('.service-chip');
      hide(true);
      if (!c) return;
      pressed = false;
      clearTimeout(pressTimer);
      pressTimer = setTimeout(() => { pressed = true; show(c); }, 450);
    }, { passive: true });
    ['touchmove', 'touchend', 'touchcancel'].forEach(type => grid.addEventListener(type, () => clearTimeout(pressTimer), { passive: true }));
    grid.addEventListener('contextmenu', e => { if (pressed && e.target.closest('.service-chip')) e.preventDefault(); });
    /* after a long press, the finger lifting must not also open the service */
    grid.addEventListener('click', e => { if (pressed) { pressed = false; e.preventDefault(); e.stopImmediatePropagation(); } }, true);
    grid.addEventListener('click', () => { quietUntil = performance.now() + 1500; hide(true); });
    document.addEventListener('touchstart', e => { if (owner && !grid.contains(e.target)) hide(true); }, { passive: true });
  })();

  /* ---------- Work ---------- */
  document.getElementById('workGrid').innerHTML = D.workTeaser.map(w => `
    <a class="work-card${w.wide ? ' work-card--wide' : ''}" href="${esc(url(w.href))}" data-work="${esc(w.href)}">
      <span class="work-card-media">${w.coverVideo
        ? `<video class="work-card-video img-dark" muted loop playsinline preload="none" poster="${esc(url(w.poster))}" data-src="${esc(url(w.coverVideo))}" aria-hidden="true"></video>${w.coverVideoLight
            ? `<video class="work-card-video img-light" muted loop playsinline preload="none" poster="${esc(url(w.posterLight))}" data-src="${esc(url(w.coverVideoLight))}" aria-hidden="true"></video>` : ''}`
        : `<img data-sm src="${esc(S.sized(url(w.coverAr), { hasAttribute: () => true }))}" data-src-ar="${esc(w.coverAr)}" data-src-en="${esc(w.coverEn)}" alt="" width="1200" height="800" loading="lazy" decoding="async">`}</span>
      <span class="work-card-body">
        <h3 ${attrs(w.title)}>${esc(w.title.ar)}</h3>
        <span class="work-card-arrow" aria-hidden="true">${S.icons.arrow}</span>
      </span>
    </a>`).join('');

  /* Service cards that have a portfolio scroll down to its cover in "Our work"
     and highlight it; the visitor then opens the gallery from the cover.
     Services without a portfolio (content, marketing) go to the contact page. */
  document.getElementById('servicesGrid').addEventListener('click', event => {
    const card = event.target.closest('.service-chip');
    if (!card || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const service = D.services[[...card.parentElement.children].indexOf(card)];
    const cover = service && document.querySelector(`.work-card[data-work="${CSS.escape(service.href)}"]`);
    if (!cover) return;
    event.preventDefault();
    cover.scrollIntoView({ behavior: S.reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
    document.querySelectorAll('.work-card.is-focus').forEach(el => el.classList.remove('is-focus'));
    cover.classList.add('is-focus');
    clearTimeout(cover._focusTimer);
    cover._focusTimer = setTimeout(() => cover.classList.remove('is-focus'), 2600);
    setTimeout(() => cover.focus({ preventScroll: true }), S.reducedMotion.matches ? 0 : 600);
  });

  /* Animated covers play only while on screen (and never with reduced motion).
     The card holds a dark and a light video in the same place; only the one
     for the current theme is loaded and played. */
  const coverVideos = [...document.querySelectorAll('.work-card-video')];
  const forTheme = v => !v.classList.contains(document.documentElement.getAttribute('data-theme') === 'light' ? 'img-dark' : 'img-light');
  if (coverVideos.length && 'IntersectionObserver' in window && !S.reducedMotion.matches) {
    const onScreen = new Set();
    const refresh = () => coverVideos.forEach(v => {
      if (onScreen.has(v) && forTheme(v)) {
        if (!v.src) v.src = v.dataset.src;
        v.play().catch(() => {});
      } else v.pause();
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => (entry.isIntersecting ? onScreen.add(entry.target) : onScreen.delete(entry.target)));
      refresh();
    }, { threshold: 0.25 });
    coverVideos.forEach(v => io.observe(v));
    new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  /* ---------- Process ---------- */
  document.getElementById('processGrid').innerHTML = D.process.map((p, i) => `
    <li class="process-step">
      <span class="process-num" aria-hidden="true">${String(i + 1).padStart(2, '0')}</span>
      <h3 ${attrs(p.title)}>${esc(p.title.ar)}</h3>
      <p ${attrs(p.desc)}>${esc(p.desc.ar)}</p>
    </li>`).join('');

  /* ---------- Testimonials ----------
     Two rows of message-style cards drifting in opposite directions. Each row
     holds its cards twice so the loop is seamless; the copy is hidden from
     screen readers. Hover, touch or keyboard focus pauses the motion. */
  const avatarHtml = item => `<span class="review-avatar${item.logo || item.icon ? ' has-logo' : ''}${item.icon ? ' is-icon' : ''}" aria-hidden="true">${item.logo
          ? `<img src="${esc(url(item.logo))}" alt="" width="80" height="80" loading="lazy" decoding="async">`
          : item.icon === 'cake'
            ? '<svg viewBox="0 0 24 24"><path d="M12 3.5c.9.8 1.4 1.6 1.4 2.4a1.4 1.4 0 0 1-2.8 0c0-.8.5-1.6 1.4-2.4Z"/><path d="M12 7.5V10"/><rect x="4" y="10" width="16" height="4.5" rx="1.5"/><path d="M4 12.2c1.3 1 2.7 1 4 0s2.7-1 4 0 2.7 1 4 0 2.7-1 4 0"/><path d="M5 14.5v5h14v-5"/><path d="M3.5 19.5h17"/></svg>'
            : esc(item.initial || '')}</span>`;

  /* Laptops & tablets: every review is built once and stacked in the same
     place; switching only cross-fades (no text is rebuilt, so nothing jumps).
     The box takes the height of the longest review. Client logos below pick
     a review; reviews rotate by themselves, paused on hover/focus or when
     the section is off screen. */
  const spot = document.getElementById('reviewsSpot');
  const stage = document.getElementById('spotStage');
  const clientsBox = document.getElementById('spotClients');
  const SPOT_TIME = 8000;   // keep in sync with the spotProgress animation in home.css
  let spotIndex = 0, spotTimer = null, spotVisible = false, spotHover = false;
  let spotLeft = SPOT_TIME, spotStart = 0;   // time left on the current review, kept while the mouse holds it
  stage.insertAdjacentHTML('beforeend', D.testimonials.map((item, i) => `
    <figure class="spot-item${i === 0 ? ' is-active' : ''}"${i === 0 ? '' : ' aria-hidden="true"'}>
      <blockquote ${attrs(item.quote)}>${esc(item.quote.ar)}</blockquote>
      <figcaption class="review-author">${avatarHtml(item)}
        <span class="review-meta"><strong ${attrs(item.author)}>${esc(item.author.ar)}</strong><span class="review-service" ${attrs(item.service)}>${esc(item.service.ar)}</span></span>
      </figcaption>
    </figure>`).join(''));
  clientsBox.innerHTML = D.testimonials.map((item, i) => `
    <button class="spot-client" type="button" data-i="${i}" aria-pressed="${i === 0}" aria-label="${esc(item.author.ar)}" data-label-ar="${esc(item.author.ar)}" data-label-en="${esc(item.author.en)}" title="${esc(item.author.ar)}">
      ${avatarHtml(item)}<span class="spot-progress" aria-hidden="true"></span>
    </button>`).join('');
  const items = [...stage.querySelectorAll('.spot-item')];
  const clients = [...clientsBox.querySelectorAll('.spot-client')];
  /* manual changes are announced to screen readers; automatic rotation stays silent */
  const spotLive = document.createElement('p');
  spotLive.className = 'sr-only';
  spotLive.setAttribute('aria-live', 'polite');
  spot.append(spotLive);
  /* client tooltips follow the page language */
  const spotTitles = lang => clients.forEach(c => { c.title = c.getAttribute('data-label-' + lang) || c.title; });
  spotTitles(S.lang());
  S.onLanguageChange(spotTitles);
  function showSpot(i, manual) {
    spotIndex = (i + items.length) % items.length;
    const item = items[spotIndex];
    spotLive.textContent = manual ? item.querySelector('blockquote').textContent + ' — ' + item.querySelector('.review-meta strong').textContent : '';
    items.forEach((el, k) => {
      el.classList.toggle('is-active', k === spotIndex);
      if (k === spotIndex) el.removeAttribute('aria-hidden'); else el.setAttribute('aria-hidden', 'true');
    });
    clients.forEach((c, k) => c.setAttribute('aria-pressed', String(k === spotIndex)));
    restartSpot();
  }
  /* full time for a new review */
  function restartSpot() {
    spotLeft = SPOT_TIME;
    spot.classList.remove('is-running', 'is-held'); void spot.offsetWidth;
    runSpot();
  }
  /* run (or hold) the remaining time; the progress bar pauses with it */
  function runSpot() {
    clearTimeout(spotTimer); spotTimer = null;
    if (!spotVisible || S.reducedMotion.matches) { spot.classList.remove('is-running', 'is-held'); return; }
    spot.classList.add('is-running');
    spot.classList.toggle('is-held', spotHover);
    if (spotHover) return;
    spotStart = performance.now();
    spotTimer = setTimeout(() => showSpot(spotIndex + 1), spotLeft);
  }
  function holdSpot(on) {
    if (on === spotHover) return;
    if (on && spotTimer) spotLeft = Math.max(0, spotLeft - (performance.now() - spotStart));
    spotHover = on;
    runSpot();
  }
  clientsBox.addEventListener('click', e => { const c = e.target.closest('.spot-client'); if (c) showSpot(+c.dataset.i, true); });
  spot.querySelectorAll('[data-spot]').forEach(btn => btn.addEventListener('click', () => showSpot(spotIndex + (btn.dataset.spot === 'next' ? 1 : -1), true)));
  /* hold the current review while the mouse is over it or keyboard focus is inside */
  spot.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') holdSpot(true); });
  spot.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') holdSpot(false); });
  spot.addEventListener('focusin', e => { if (e.target.matches(':focus-visible')) holdSpot(true); });
  spot.addEventListener('focusout', e => { if (!spot.contains(e.relatedTarget)) holdSpot(false); });
  /* phones: swipe the box sideways to change the review */
  let touchX = null;
  stage.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) < 40) return;
    const rtl = document.documentElement.dir === 'rtl';
    showSpot(spotIndex + ((dx < 0) !== rtl ? 1 : -1), true);
  }, { passive: true });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => { spotVisible = entries[0].isIntersecting; restartSpot(); }, { threshold: .35 }).observe(spot);
  } else { spotVisible = true; }
  showSpot(0);


  /* ---------- Titles and their descriptions share both edges ----------
     A title stays on one line (it shrinks a little to fit its column). The
     description runs from the title's start edge to its end edge: a long one
     wraps, justified, and only its last line is shorter; a short one is sized
     to end where the title ends. */
  const MIN_TITLE = 17;       // px; a title that would get smaller wraps instead
  const fits = [...document.querySelectorAll('[data-fit]')];
  /* long titles on phones: two lines, the first one filled to both edges */
  function wrapTitle(box, title, room, base, set) {
    box.classList.remove('is-fitted');
    const range = document.createRange();
    range.selectNodeContents(title);
    let best = null;
    for (let px = base; px >= MIN_TITLE; px -= .5) {
      set(title, px);
      const rows = new Map();
      [...range.getClientRects()].forEach(q => { const k = Math.round(q.bottom / 8); const o = rows.get(k) || [q.left, q.right]; rows.set(k, [Math.min(o[0], q.left), Math.max(o[1], q.right)]); });
      const list = [...rows.values()].map(([a, b]) => b - a);
      const score = (list.length === 2 ? 0 : list.length) + (1 - list[0] / room) * 4 + (base - px) / base;
      if (!best || score < best.score) best = { px, score };
    }
    set(title, best.px);
    box.classList.add('is-wrapped');
  }
  function fitTitle(box) {
    const title = box.querySelector('h1, h2'), text = box.querySelector('p');
    box.classList.remove('is-fitted', 'is-wrapped');
    title.style.fontSize = '';
    if (text) { text.style.cssText = ''; text.classList.remove('is-one-line'); }
    box.classList.add('is-fitted');
    const pad = getComputedStyle(box);
    const room = box.clientWidth - parseFloat(pad.paddingLeft) - parseFloat(pad.paddingRight);
    const size = el => parseFloat(getComputedStyle(el).fontSize);
    const set = (el, px) => { el.style.fontSize = px.toFixed(2) + 'px'; };
    const wide = el => el.getBoundingClientRect().width;
    if (!room) return;
    if (wide(title) > room) {
      const px = size(title) * room / wide(title) * .995;
      if (px < MIN_TITLE) { wrapTitle(box, title, room, size(title), set); return; }
      set(title, px);
    }
    if (!text) return;
    text.style.width = 'max-content';
    const base = size(text), line = wide(text);
    if (line >= wide(title) && base * wide(title) / line >= 16) {
      /* only a word too long: a slightly smaller size keeps it on one line */
      set(text, base * wide(title) / line * .998);
      text.classList.add('is-one-line');
    } else if (line < wide(title)) {
      /* grow the description up to 22%, then let the title give up to 12% */
      const grow = Math.min(1.22, wide(title) / line);
      set(text, base * grow);
      const short = wide(text) / wide(title);
      if (short < .995 && short > .86) set(title, size(title) * short);
      if (wide(text) / wide(title) > .9) text.classList.add('is-one-line');
    }
    text.style.width = wide(title) + 'px';
  }
  const fitAll = () => { fits.forEach(fitTitle); setLenses(); };
  fitAll();
  /* each weight of the web font arrives on its own: measure again every time */
  document.fonts?.ready.then(fitAll);
  document.fonts?.addEventListener?.('loadingdone', fitAll);
  S.onLanguageChange(() => { fitAll(); requestAnimationFrame(fitAll); });
  let fitTimer, fitWidth = innerWidth;
  window.addEventListener('resize', () => {
    if (innerWidth === fitWidth) return;          // phones resize when the address bar hides
    fitWidth = innerWidth; clearTimeout(fitTimer); fitTimer = setTimeout(fitAll, 100);
  });

  /* ---------- Carousel ---------- */
  function Carousel(root) {
    const track = root.querySelector('.slider-track');
    const viewport = root.querySelector('.slider-viewport');
    const slides = [...track.children];
    const dotsBox = root.querySelector('.slider-dots');
    const delay = Number(root.dataset.autoplay) || 0;
    let index = 0;
    let timer = null;
    let paused = false;
    let left = 0, startedAt = 0;   // time left on the current slide, kept while the mouse holds it
    let inView = true;
    if (slides.length < 2) { root.classList.add('is-single'); return; }

    dotsBox.innerHTML = slides.map((_, i) => `<button type="button" class="slider-dot" data-label-ar="الشريحة ${i + 1} من ${slides.length}" data-label-en="Slide ${i + 1} of ${slides.length}" aria-label="الشريحة ${i + 1} من ${slides.length}"></button>`).join('');
    const dots = [...dotsBox.children];
    slides.forEach((slide, i) => {
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('data-label-ar', `${i + 1} من ${slides.length}`);
      slide.setAttribute('data-label-en', `${i + 1} of ${slides.length}`);
      slide.setAttribute('aria-label', `${i + 1} من ${slides.length}`);
    });

    /* Seamless loop: a copy of the last slide sits before the first and a
       copy of the first after the last. Moving past either end animates onto
       the copy, then silently jumps to the real slide, so the carousel always
       moves in the same direction instead of rewinding through every slide. */
    const n = slides.length;
    const cloneOf = slide => {
      const c = slide.cloneNode(true);
      c.classList.add('is-clone');
      c.removeAttribute('aria-label');
      c.setAttribute('aria-hidden', 'true');
      c.inert = true;
      c.querySelectorAll('img').forEach(img => { img.loading = 'eager'; });
      return c;
    };
    track.prepend(cloneOf(slides[n - 1]));
    track.append(cloneOf(slides[0]));
    let pos = 1;           // position on the track, including the two copies
    let moving = false;
    const reduce = () => S.reducedMotion.matches;
    function place(animate) {
      const sign = document.documentElement.dir === 'rtl' ? 1 : -1;
      if (!animate) track.style.transition = 'none';
      track.style.transform = `translateX(${sign * pos * 100}%)`;
      if (!animate) { track.offsetWidth; track.style.transition = ''; }
      moving = animate;
    }
    function settle() {
      if (pos === 0) { pos = n; place(false); }
      else if (pos === n + 1) { pos = 1; place(false); }
      moving = false;
    }
    track.addEventListener('transitionend', event => {
      if (event.target === track && event.propertyName === 'transform') settle();
    });
    function go(next, { user = false, step = null } = {}) {
      if (moving) settle();                          // finish a jump before the next move
      pos = step !== null ? pos + step : next + 1;
      index = ((pos - 1) % n + n) % n;
      place(!reduce());
      if (reduce()) settle();
      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle('is-active', active);
        slide.setAttribute('aria-hidden', String(!active));
        slide.inert = !active;
        /* Make sure the current and next images are requested */
        if (active || i === (index + 1) % n) slide.querySelectorAll('img[loading="lazy"]').forEach(img => { img.loading = 'eager'; });
      });
      dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === index)));
      if (root.id === 'promoSlider') {
        syncSlideVideos();
        /* the video slide has its own "register" button: hide the shared one there */
        root.classList.toggle('is-video-slide', !!slides[index].querySelector('.promo-video'));
      }
      if (user) restart();
    }
    function stop() { clearTimeout(timer); timer = null; }
    /* each slide can stay longer (data-duration, e.g. a 10-second video) */
    function restart() {
      left = Number(slides[index].dataset.duration) || delay;
      run();
    }
    /* run the remaining time, unless something holds the slider */
    function run() {
      stop();
      if (!delay || paused || !inView || S.reducedMotion.matches || document.hidden) return;
      startedAt = performance.now();
      timer = setTimeout(() => { go(null, { step: 1 }); restart(); }, left);
    }
    /* stop without losing the time already spent on this slide */
    function hold() {
      if (timer) left = Math.max(0, left - (performance.now() - startedAt));
      stop();
    }

    root.querySelectorAll('.slider-arrow[data-dir]').forEach(btn => btn.addEventListener('click', () => go(null, { user: true, step: btn.dataset.dir === 'next' ? 1 : -1 })));
    dots.forEach((dot, i) => dot.addEventListener('click', () => go(i, { user: true })));
    root.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const rtl = document.documentElement.dir === 'rtl';
      const forward = (event.key === 'ArrowLeft') === rtl;
      go(null, { user: true, step: forward ? 1 : -1 });
    });
    /* hover or keyboard focus holds the slide; leaving continues the same countdown */
    const resume = () => { hold(); run(); };
    root.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') { paused = true; hold(); } });
    root.addEventListener('pointerleave', event => { if (event.pointerType === 'mouse') { paused = false; resume(); } });
    root.addEventListener('focusin', event => { if (event.target.matches(':focus-visible')) { paused = true; hold(); } });   // keyboard focus only: a tap must not freeze it
    root.addEventListener('focusout', event => { if (!root.contains(event.relatedTarget)) { paused = false; resume(); } });
    document.addEventListener('visibilitychange', resume);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; resume(); }, { threshold: 0.3 }).observe(root);
    }

    /* Swipe */
    let startX = null, startY = null, moved = false;
    viewport.addEventListener('pointerdown', event => {
      if (event.pointerType === 'mouse') return;
      startX = event.clientX; startY = event.clientY; moved = false;
    });
    viewport.addEventListener('pointermove', event => {
      if (startX !== null && Math.abs(event.clientX - startX) > 10) moved = true;
    });
    const end = event => {
      if (startX === null) return;
      const dx = event.clientX - startX, dy = event.clientY - startY;
      startX = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
      const forward = document.documentElement.dir === 'rtl' ? dx > 0 : dx < 0;
      go(null, { user: true, step: forward ? 1 : -1 });
    };
    viewport.addEventListener('pointerup', end);
    viewport.addEventListener('pointercancel', () => { startX = null; });
    /* Don't follow the slide link after a swipe */
    viewport.addEventListener('click', event => { if (moved) { event.preventDefault(); moved = false; } }, true);

    S.onLanguageChange(() => { settle(); place(false); });   // direction flips: re-place without animating
    pos = 1;
    place(false);
    go(0);
    settle();
    restart();
  }

  Carousel(document.getElementById('promoSlider'));
  /* ---------- Prices band: "from" price of each service, from SITE_DATA.pricing ---------- */
  const band = document.getElementById('pricesBand');
  function renderPricesBand() {
    const PR = S.data.pricing;
    if (!band || !PR) return;
    band.innerHTML = PR.categories.map(cat => {
      /* keep dollar amounts like 10$ / $10 in left-to-right order inside Arabic text */
      const price = S.esc(cat.teaser ? S.t(cat.teaser) : '').replace(/(\$?\d[\d.,]*\$?)/g, '<span class="num-ltr">$1</span>');
      const quote = !/\d/.test(price) ? ' is-quote' : '';   // "custom quote" rows read quieter than real prices
      return `<li><a href="${S.esc(S.url('prices.' + cat.id + '/'))}"><span>${S.esc(S.t(cat.title))}</span><span class="prices-band-price${quote}">${price}</span></a></li>`;
    }).join('');
  }
  renderPricesBand();
  S.onLanguageChange(renderPricesBand);

  S.ready();
  animateCounters();
})();
