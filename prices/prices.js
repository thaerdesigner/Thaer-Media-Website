/* ==========================================================================
   prices.js — prices page: package cards, the order (cart) and WhatsApp
   - Prices and packages come from SITE_DATA.pricing (assets/js/data.js).
   - "Add to order" keeps items in this browser (localStorage) until sent.
   - "Order now" opens the same form with just that package.
   - Sending saves the order in the Google Sheet (tab «الطلبات») and opens
     WhatsApp with a ready message.
   ========================================================================== */
(function () {
  'use strict';
  const S = window.SITE;
  const P = S.data.pricing;
  if (!P) return;
  const { t, esc } = S;
  const KEY = 'order';
  const $ = id => document.getElementById(id);
  const lang = () => S.lang();
  const safe = fn => { try { return fn(); } catch (e) { return null; } };

  /* ---------- Items ---------- */
  const ITEMS = {};
  P.categories.forEach(cat => cat.items.forEach(item => { ITEMS[item.id] = Object.assign({ cat }, item); }));

  const num = n => Number(n).toLocaleString(lang() === 'en' ? 'en-US' : 'en-US');
  const usd = n => (lang() === 'en' ? `$${num(n)}` : `${num(n)}$`);
  const ils = n => (lang() === 'en' ? `₪${num(n)}` : `${num(n)} شيكل`);
  const T = {
    from: { ar: 'يبدأ من', en: 'From' },
    quote: { ar: 'السعر حسب الطلب', en: 'Price on request' },
    equals: { ar: 'ما يعادل', en: '≈' },
    equalsCard: { ar: 'ويعادل', en: '≈' },
    quoteLine: { ar: 'عرض سعر حسب الطلب', en: 'custom quote' },
    perDesign: { ar: 'سعر التصميم الواحد', en: 'Price per design' },
    designs: { ar: 'تصاميم', en: 'designs' },
    reach: { ar: 'الوصول المتوقع', en: 'Expected reach' },
    people: { ar: 'شخص', en: 'people' },
    days: { ar: 'مدة الحملة', en: 'Duration' },
    add: { ar: 'أضف للطلب', en: 'Add to order' },
    added: { ar: 'أُضيف إلى طلبك ✓', en: 'Added to your order ✓' },
    inOrder: { ar: 'إزالة من الطلب', en: 'Remove from order' },
    now: { ar: 'اطلب الآن', en: 'Order now' },
    askQuote: { ar: 'اطلب عرض سعر', en: 'Request a quote' },
    firstFree: { ar: 'التعديل الأول مجاني، وكل تعديل بعده بـ 5 دولارات', en: 'First revision free, then $5 per revision' },
    qty: { ar: 'العدد', en: 'Quantity' },
    remove: { ar: 'حذف', en: 'Remove' },
    order: { ar: 'طلبك', en: 'Your order' },
    direct: { ar: 'اطلب الآن', en: 'Order now' },
    total: { ar: 'المجموع التقديري', en: 'Estimated total' },
    totalNote: { ar: 'سعر البنود «يبدأ من» و«حسب الطلب» يُحدَّد بعد النقاش.', en: 'Items marked “From” or “Custom quote” are priced after we talk.' },
    empty: { ar: 'طلبك فارغ. أضف خدمة من الأسعار.', en: 'Your order is empty. Add a service from the prices.' },
    services: n => (lang() === 'en' ? `${n} ${n === 1 ? 'item' : 'items'}` : `${n} ${n === 1 ? 'خدمة' : n === 2 ? 'خدمتان' : n <= 10 ? 'خدمات' : 'خدمة'}`)
  };

  /* price text for one item (times qty) */
  function priceText(item, qty) {
    qty = qty || 1;
    if (item.quote) return t(T.quoteLine);
    let text;
    if (item.usd != null && item.ils != null) text = `${usd(item.usd * qty)} ${t(T.equals)} ${ils(item.ils * qty)}`;
    else text = item.usd != null ? usd(item.usd * qty) : ils(item.ils * qty);
    return (item.from ? t(T.from) + ' ' : '') + text;
  }

  /* escaped text with dollar amounts kept left-to-right inside Arabic */
  const money = text => esc(text).replace(/(\$?\d[\d.,]*\$?)/g, '<span class="num-ltr">$1</span>');

  /* ---------- Cards ---------- */
  function card(item) {
    const id = esc(item.id);
    let price;
    if (item.quote) price = `<span class="plan-price-main">${esc(t(T.quote))}</span>`;
    else {
      const main = item.usd != null ? usd(item.usd) : ils(item.ils);
      const second = item.usd != null && item.ils != null ? `<span class="plan-price-alt">${esc(t(T.equalsCard))} ${esc(ils(item.ils))}</span>` : '';
      price = `${item.from ? `<span class="plan-price-from">${esc(t(T.from))}</span>` : ''}<bdi class="plan-price-main" dir="${item.usd != null ? 'ltr' : 'auto'}">${esc(main)}</bdi>${second}`;
    }
    const feats = [];
    if (item.reach) {
      const [a, b] = item.reach.map(num);
      feats.push(`${t(T.reach)}<br><strong class="plan-reach">${lang() === 'en' ? `${a}–${b} people` : `من ${a} إلى ${b} شخص`}</strong>`);
    }
    if (item.notes) {
      (item.features || []).forEach(f => feats.push(esc(t(f))));
      if (item.cat.revisions) feats.push(esc(t(T.firstFree)));
    }
    return `
      <li class="plan card${item.badge ? ' plan--featured' : ''}${item.hideName ? ' plan--noname' : ''}" data-id="${id}">
        ${item.badge ? `<span class="plan-badge">${esc(t(item.badge))}</span>` : ''}
        ${item.tag ? `<span class="plan-tag">${esc(t(item.tag))}</span>` : ''}
        ${item.hideName ? '' : `<h3 class="plan-name">${esc(t(item.name))}</h3>`}
        <p class="plan-price">${price}</p>
        ${item.desc ? `<p class="plan-desc">${esc(t(item.desc))}</p>` : ''}
        ${item.perks ? `
        <div class="plan-perks">
          <p class="plan-perks-title"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M12 8v13M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7M7.5 8a2.5 2.5 0 0 1 0-5C11 3 12 8 12 8s1-5 4.5-5a2.5 2.5 0 0 1 0 5"/></svg>${esc(t(item.perksTitle || { ar: 'مزايا إضافية', en: 'Extras' }))}</p>
          <ul>${item.perks.map(k => `<li>${esc(t(k))}</li>`).join('')}</ul>
        </div>` : ''}
        ${feats.length ? `<ul class="plan-features">${feats.map(f => `<li>${f}</li>`).join('')}</ul>` : ''}
        <div class="plan-actions">
          <button class="btn btn--primary btn--sm" type="button" data-now="${id}">${esc(t(item.quote ? T.askQuote : T.now))}</button>
          <button class="btn btn--ghost btn--sm" type="button" data-add="${id}">${esc(t(T.add))}</button>
        </div>
      </li>`;
  }

  /* ---------- Tabs: one service at a time ---------- */
  const CAT_ICONS = {
    /* a social post: picture + like */
    social: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="1.6"/><path d="m21 15-4.5-4.5L8 19"/><path d="M15.6 20.2s-2.6-1.5-2.6-3.2a1.3 1.3 0 0 1 2.6-.6 1.3 1.3 0 0 1 2.6.6c0 1.7-2.6 3.2-2.6 3.2Z" fill="currentColor" stroke="none"/>',
    /* a printed flyer: page with folded corner, picture and text lines */
    print: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8Z"/><path d="M14 3v5h5"/><rect x="8" y="10.5" width="8" height="4.5" rx="1"/><path d="M8 18h5"/>',
    /* a colour palette */
    brand: '<path d="M12 3a9 9 0 0 0 0 18c1.4 0 2-1 2-2 0-1.4-1.2-1.8-1.2-3 0-1 .8-1.8 1.9-1.8H17a4 4 0 0 0 4-4C21 6.4 17 3 12 3Z"/><circle cx="7.5" cy="11" r="1.1" fill="currentColor"/><circle cx="10" cy="7" r="1.1" fill="currentColor"/><circle cx="15" cy="7.2" r="1.1" fill="currentColor"/>',
    /* a film clapperboard */
    content: '<path d="M4 10h16v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z"/><path d="m4 10-.6-3.4a1.5 1.5 0 0 1 1.2-1.7l12.8-2.3a1.5 1.5 0 0 1 1.7 1.2L19.7 7Z"/><path d="m8.5 4.2 2.4 4M13.6 3.3l2.4 4"/>',
    /* a megaphone */
    ads: '<path d="M3 10.5v3a1.5 1.5 0 0 0 1.5 1.5H7l8 4.5V4.5L7 9H4.5A1.5 1.5 0 0 0 3 10.5Z"/><path d="M7 15v3.5a1.5 1.5 0 0 0 3 0V16.3"/><path d="M18.5 9.5a3.5 3.5 0 0 1 0 5"/>'
  };

  const ids = P.categories.map(c => c.id);
  /* each service has its own page (prices.social/ …); prices/ opens on the first one */
  const start = document.body.dataset.cat || location.hash.slice(1);
  let active = ids.indexOf(start) !== -1 ? start : ids[0];
  const catPath = id => new URL(S.url('prices.' + id + '/')).pathname;
  const TITLES = { social: ['أسعار تصاميم السوشيال ميديا', 'Social media design prices'], print: ['أسعار تصاميم المطبوعات', 'Print design prices'],
    brand: ['أسعار الهوية البصرية', 'Visual identity prices'], content: ['أسعار صناعة المحتوى', 'Content creation prices'], ads: ['أسعار الحملات الإعلانية', 'Ad campaign prices'] };
  const setTitle = id => { const v = TITLES[id]; if (!v) return;
    document.body.setAttribute('data-title-ar', v[0] + ' | Thaer Media'); document.body.setAttribute('data-title-en', v[1] + ' | Thaer Media');
    document.title = v[lang() === 'en' ? 1 : 0] + ' | Thaer Media'; };

  function render() {
    $('pricesTabs').innerHTML = P.categories.map(cat => `
      <button class="prices-tab" type="button" role="tab" id="tab-${esc(cat.id)}" data-cat="${esc(cat.id)}" aria-controls="${esc(cat.id)}" aria-selected="${cat.id === active}" tabindex="${cat.id === active ? 0 : -1}">
        <svg viewBox="0 0 24 24" aria-hidden="true">${CAT_ICONS[cat.id] || ''}</svg><span>${esc(t(cat.title))}</span>
      </button>`).join('');
    /* revisions note: a highlighted strip; «مجاني / free» and the price stand out */
    const policy = esc(t(P.revisions)).replace(/(مجاني|free)/i, '<strong class="policy-free">$1</strong>').replace(/(5 دولارات|\$5)/, '<strong>$1</strong>');
    $('pricesPolicy').innerHTML = `<span class="policy-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></span><span class="policy-text">${policy}</span>`;
    $('pricesList').innerHTML = P.categories.map(cat => `
      <section class="prices-section" id="${esc(cat.id)}" role="tabpanel" aria-labelledby="tab-${esc(cat.id)}"${cat.id === active ? '' : ' hidden'}>
        <div class="container">
          <div class="section-head">
            <h2 class="sr-only">${esc(t(cat.title))}</h2>
            ${cat.intro ? `<p>${esc(t(cat.intro))}</p>` : ''}
          </div>
          <ul class="plans plans--${['', 'one', 'two', 'three', 'four', 'five', 'six'][cat.items.length] || 'many'}">${cat.items.map(i => card(ITEMS[i.id])).join('')}</ul>
          ${cat.note ? `<p class="prices-note">${esc(t(cat.note))}</p>` : ''}
        </div>
      </section>`).join('');
  }

  function showCat(id, opts) {
    if (ids.indexOf(id) === -1) return;
    active = id;
    document.querySelectorAll('.prices-tab').forEach(tab => {
      const on = tab.dataset.cat === id;
      tab.setAttribute('aria-selected', String(on));
      tab.tabIndex = on ? 0 : -1;
      if (on) tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: S.reducedMotion.matches ? 'auto' : 'smooth' });
    });
    document.querySelectorAll('.prices-section').forEach(sec => { sec.hidden = sec.id !== id; });
    const panel = $(id);
    if (panel && !S.reducedMotion.matches) { panel.classList.remove('is-in'); void panel.offsetWidth; panel.classList.add('is-in'); }
    safe(() => history.replaceState(null, '', catPath(id) + location.search));
    setTitle(id);
    /* keep the tab bar in view: bring the list top under the sticky bar if the visitor had scrolled past it */
    if (opts && opts.scroll) {
      const bar = document.querySelector('.prices-tabbar');
      const top = $('pricesPolicy').getBoundingClientRect().top;
      if (top < bar.getBoundingClientRect().bottom) window.scrollTo({ top: window.scrollY + top - bar.getBoundingClientRect().bottom - 8, behavior: 'auto' });
    }
  }
  $('pricesTabs').addEventListener('click', e => { const tab = e.target.closest('.prices-tab'); if (tab) showCat(tab.dataset.cat, { scroll: true }); });
  $('pricesTabs').addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const rtl = document.documentElement.dir === 'rtl';
    let i = ids.indexOf(active);
    if (e.key === 'Home') i = 0; else if (e.key === 'End') i = ids.length - 1;
    else i = (i + ((e.key === 'ArrowLeft') === rtl ? 1 : -1) + ids.length) % ids.length;
    showCat(ids[i], { scroll: true });
    $('tab-' + ids[i]).focus();
  });
  window.addEventListener('hashchange', () => showCat(location.hash.slice(1), { scroll: true }));

  /* ---------- Order (cart) ---------- */
  let cart = (safe(() => JSON.parse(localStorage.getItem(KEY))) || []).filter(l => ITEMS[l.id]);
  let lines = cart;            // lines shown in the dialog (the cart, or one package for "order now")
  let mode = 'cart';
  const save = () => safe(() => localStorage.setItem(KEY, JSON.stringify(cart)));

  function totals(list) {
    let ilsSum = 0, usdSum = 0, allUsd = true, from = false, quote = false, priced = 0;
    list.forEach(l => {
      const it = ITEMS[l.id];
      if (it.quote) { quote = true; return; }
      priced++;
      if (it.from) from = true;
      if (it.ils != null) ilsSum += it.ils * l.qty;
      if (it.usd != null) usdSum += it.usd * l.qty; else allUsd = false;
    });
    if (!priced) return { text: t(T.quoteLine), note: quote };
    let text = (from ? t(T.from) + ' ' : '') + ils(ilsSum);
    if (allUsd) text = (from ? t(T.from) + ' ' : '') + `${usd(usdSum)} ${t(T.equals)} ${ils(ilsSum)}`;
    return { text, note: from || quote };
  }

  function count(list) { return list.length; }

  function updateBar() {
    syncAddButtons();
    const bar = $('cartBar');
    bar.hidden = !cart.length;
    document.body.classList.toggle('has-cart', cart.length > 0);
    if (!cart.length) return;
    $('cartCount').textContent = `${t(T.order)}: ${T.services(count(cart))}`;
    $('cartTotal').innerHTML = `${esc(t(T.total))}: ${money(totals(cart).text)}`;
  }

  function lineName(it) { return `${t(it.cat.title)} — ${t(it.name)}`; }

  function renderLines() {
    $('orderTitle').textContent = t(mode === 'cart' ? T.order : T.direct);
    const list = $('orderLines');
    if (!lines.length) {
      list.innerHTML = `<li class="order-empty">${esc(t(T.empty))}</li>`;
      $('orderTotal').innerHTML = '';
      return;
    }
    list.innerHTML = lines.map((l, i) => {
      const it = ITEMS[l.id];
      const qty = it.qty ? `
        <span class="qty" role="group" aria-label="${esc(t(T.qty))}">
          <button type="button" data-step="-1" data-i="${i}" aria-label="−">−</button>
          <output>${l.qty}</output>
          <button type="button" data-step="1" data-i="${i}" aria-label="+">+</button>
          <span class="qty-unit">${esc(t(it.unit))}</span>
        </span>` : '';
      return `
        <li class="order-line">
          <span class="order-line-text"><strong>${esc(t(it.name))}</strong><small>${esc(t(it.cat.title))}</small></span>
          <span class="order-line-price">${money(priceText(it, l.qty))}</span>
          ${qty || mode === 'cart' ? `<span class="order-line-tools">${qty}${mode === 'cart' ? `<button type="button" class="order-remove" data-remove="${i}">${esc(t(T.remove))}</button>` : ''}</span>` : ''}
        </li>`;
    }).join('');
    const tot = totals(lines);
    $('orderTotal').innerHTML = `<span>${esc(t(T.total))}</span><strong>${money(tot.text)}</strong>${tot.note ? `<small>${esc(t(T.totalNote))}</small>` : ''}`;
  }

  function addToCart(id) {
    const line = cart.find(l => l.id === id);
    if (line) { if (ITEMS[id].qty) line.qty++; }
    else cart.push({ id, qty: 1 });
    save(); updateBar();
    $('cartBar').classList.remove('is-bump'); void $('cartBar').offsetWidth; $('cartBar').classList.add('is-bump');
  }
  function removeFromCart(id) {
    cart = cart.filter(l => l.id !== id);
    if (mode === 'cart') lines = cart;
    save(); updateBar();
  }
  /* every "add" button shows whether its package is already in the order;
     a package in the order gets a "remove" button instead */
  function syncAddButtons() {
    document.querySelectorAll('[data-add]').forEach(btn => {
      const inCart = cart.some(l => l.id === btn.dataset.add);
      btn.classList.toggle('is-added', inCart);
      btn.textContent = t(inCart ? T.inOrder : T.add);
      btn.setAttribute('aria-pressed', String(inCart));
    });
  }

  const dialog = $('orderDialog');
  function openDialog(newMode, id) {
    mode = newMode;
    lines = mode === 'cart' ? cart : [{ id, qty: 1 }];
    $('orderStatus').hidden = true;
    renderLines();
    if (dialog.showModal) dialog.showModal(); else dialog.setAttribute('open', '');
    document.documentElement.classList.add('dialog-open');
  }
  function closeDialog() {
    if (dialog.close) dialog.close(); else dialog.removeAttribute('open');
  }
  dialog.addEventListener('close', () => document.documentElement.classList.remove('dialog-open'));
  dialog.addEventListener('click', e => { if (e.target === dialog) closeDialog(); });     // click on the backdrop
  $('orderClose').addEventListener('click', closeDialog);
  $('cartOpen').addEventListener('click', () => openDialog('cart'));

  $('orderLines').addEventListener('click', e => {
    const step = e.target.closest('[data-step]');
    const rm = e.target.closest('[data-remove]');
    if (step) {
      const l = lines[+step.dataset.i];
      l.qty = Math.max(1, Math.min(99, l.qty + Number(step.dataset.step)));
    } else if (rm) {
      lines.splice(+rm.dataset.remove, 1);
    } else return;
    if (mode === 'cart') { save(); updateBar(); }
    renderLines();
  });

  $('pricesList').addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    const now = e.target.closest('[data-now]');
    if (add) { if (cart.some(l => l.id === add.dataset.add)) removeFromCart(add.dataset.add); else addToCart(add.dataset.add); }
    if (now) openDialog('direct', now.dataset.now);
  });

  /* ---------- WhatsApp message ---------- */
  function orderLines(list) {
    return list.map((l, i) => {
      const it = ITEMS[l.id];
      const qty = it.qty ? ` × ${l.qty} ${t(it.unit)}` : '';
      const perks = it.perks ? ` (${it.perks.map(k => t(k)).join(lang() === 'en' ? ' + ' : ' + ')})` : '';
      return `${i + 1}. ${lineName(it)}${qty}: ${priceText(it, l.qty)}${perks}`;
    });
  }

  S.whatsappForm($('orderForm'), {
    rules: { name: 'name', whatsapp: 'phone', email: 'email' },
    status: $('orderStatus'),
    onSend: (v, lng) => {
      const list = lines.slice();
      const endpoint = S.data.registrations && S.data.registrations.endpoint;
      if (endpoint && list.length) {
        const body = JSON.stringify({
          type: 'order', name: v.name, whatsapp: v.whatsapp, email: v.email,
          items: orderLines(list).join('\n'), total: totals(list).text,
          note: $('orderForm').elements.note.value.trim().slice(0, 500),
          lang: lng, website: $('orderWebsite').value
        });
        safe(() => fetch(endpoint, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body }));
      }
      if (mode === 'cart' && list.length) { cart = []; lines = []; save(); updateBar(); }
    },
    message: v => {
      const list = lines.length ? lines : [];
      const note = $('orderForm').elements.note.value.trim();
      const tot = totals(list);
      const en = lang() === 'en';
      const out = en
        ? ['Hello Thaer Media, I would like to order the following:', '', `Name: ${v.name}`, `WhatsApp: ${v.whatsapp}`, `Email: ${v.email}`, '', 'Order:']
        : ['مرحباً Thaer Media، أود طلب الخدمات التالية:', '', `الاسم: ${v.name}`, `رقم الواتساب: ${v.whatsapp}`, `البريد الإلكتروني: ${v.email}`, '', 'الطلب:'];
      out.push(...orderLines(list), '', `${t(T.total)}: ${tot.text}`);
      if (tot.note) out.push(t(T.totalNote));
      if (note) out.push('', `${en ? 'Notes' : 'ملاحظات'}: ${note}`);
      return out.join('\n');
    }
  });
  /* block sending an empty order */
  $('orderForm').addEventListener('submit', e => {
    if (!lines.length) { e.stopImmediatePropagation(); e.preventDefault(); }
  }, true);

  /* ---------- Boot ---------- */
  render();
  updateBar();
  S.onLanguageChange(() => { render(); updateBar(); if (dialog.open) renderLines(); });
  /* the header height decides where the tab bar sticks */
  const setHeader = () => { const h = document.querySelector('.site-header'); if (h) document.documentElement.style.setProperty('--prices-sticky', h.offsetHeight + 'px'); };
  setHeader(); window.addEventListener('resize', setHeader);
  S.ready();
})();
