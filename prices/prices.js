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
    qty: { ar: 'العدد', en: 'Quantity' },
    remove: { ar: 'حذف', en: 'Remove' },
    dec: { ar: 'إنقاص العدد', en: 'Decrease quantity' },
    inc: { ar: 'زيادة العدد', en: 'Increase quantity' },
    removeLabel: { ar: 'حذف من الطلب', en: 'Remove from the order' },
    order: { ar: 'طلبك', en: 'Your order' },
    direct: { ar: 'اطلب الآن', en: 'Order now' },
    total: { ar: 'المجموع التقديري', en: 'Estimated total' },
    totalNote: { ar: 'سعر البنود «يبدأ من» و«حسب الطلب» يُحدَّد بعد النقاش.', en: 'Items marked “From” or “Custom quote” are priced after we talk.' },
    empty: { ar: 'طلبك فارغ. أضف خدمة من الأسعار.', en: 'Your order is empty. Add a service from the prices.' },
    services: n => (lang() === 'en' ? `${n} ${n === 1 ? 'item' : 'items'}` : (n === 1 ? 'خدمة واحدة' : n === 2 ? 'خدمتان' : `${n} ${n <= 10 ? 'خدمات' : 'خدمة'}`))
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
    /* the revision policy is shown once, in the strip above the cards */
    if (item.notes) (item.features || []).forEach(f => feats.push(esc(t(f))));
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

  /* ---------- Pages: prices/ lists the services, prices.<id>/ shows one ---------- */
  const ids = P.categories.map(c => c.id);
  const catPath = id => new URL(S.url('prices.' + id + '/')).pathname;
  const active = document.body.dataset.cat;
  /* old links like prices/#social open that service's own page */
  if (!active && ids.indexOf(location.hash.slice(1)) !== -1) { location.replace(catPath(location.hash.slice(1)) + location.search); return; }
  const T2 = { see: { ar: 'شاهد الباقات', en: 'See packages' } };
  const SHORT = { social: { ar: 'تصاميم السوشيال ميديا', en: 'Social media design' }, print: { ar: 'تصاميم المطبوعات', en: 'Print design' },
    brand: { ar: 'الهوية البصرية', en: 'Visual identity' }, content: { ar: 'صناعة المحتوى', en: 'Content creation' }, ads: { ar: 'الحملات الإعلانية', en: 'Ad campaigns' } };

  /* the package with the lowest dollar price (its shekel price comes with it), or null when every item is quoted */
  const lowest = cat => {
    const list = cat.items.map(i => ITEMS[i.id]).filter(i => !i.quote && i.usd != null);
    return list.length ? list.reduce((a, b) => (b.usd < a.usd ? b : a)) : null;
  };

  function hubCard(cat) {
    const min = lowest(cat);
    const price = min == null
      ? `<span class="svc-price-main svc-price-quote">${esc(t(T.quote))}</span>`
      : `<span class="svc-price-from">${esc(t(T.from))}</span><bdi class="svc-price-main" dir="ltr">${esc(usd(min.usd))}</bdi>${min.ils != null ? `<span class="svc-price-alt">${esc(t(T.equalsCard))} ${esc(ils(min.ils))}</span>` : ''}`;
    return `
      <li><a class="svc-card card" href="${esc(catPath(cat.id))}">
        <h2 class="svc-name">${esc(t(SHORT[cat.id] || cat.title))}</h2>
        <p class="svc-price">${price}</p>
        <span class="btn btn--primary btn--sm svc-btn">${esc(t(T2.see))}<svg class="icon-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span>
      </a></li>`;
  }

  function render() {
    if (!active) {
      $('pricesList').innerHTML = `<section class="prices-section prices-hub"><div class="container"><ul class="svc-grid">${P.categories.map(hubCard).join('')}</ul></div></section>`;
      return;
    }
    const cat = P.categories.find(c => c.id === active);
    if (!cat) return;
    /* revisions note: a highlighted strip; «مجاني / free» and the price stand out */
    /* only services with revisions (cat.revisions) carry this note; ad campaigns have no revision fee */
    $('pricesPolicy').parentElement.hidden = !cat.revisions;
    const policy = esc(t(P.revisions)).replace(/(مجاني|free)/i, '<strong class="policy-free">$1</strong>').replace(/(5 دولارات|\$5)/, '<strong>$1</strong>');
    $('pricesPolicy').innerHTML = `<span class="policy-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg></span><span class="policy-text">${policy}</span>`;
    $('pricesList').innerHTML = `
      <section class="prices-section" id="${esc(cat.id)}">
        <div class="container">
          ${cat.intro ? `<div class="section-head"><p>${esc(t(cat.intro))}</p></div>` : ''}
          <ul class="plans plans--${['', 'one', 'two', 'three', 'four', 'five', 'six'][cat.items.length] || 'many'}">${cat.items.map(i => card(ITEMS[i.id])).join('')}</ul>
          ${cat.note ? `<p class="prices-note">${esc(t(cat.note))}</p>` : ''}
        </div>
      </section>`;
  }

  /* ---------- Order (cart) ---------- */
  /* the saved cart is re-checked: known packages only, and a whole quantity from 1 to 99 */
  const stored = safe(() => JSON.parse(localStorage.getItem(KEY)));
  let cart = (Array.isArray(stored) ? stored : [])
    .filter(l => l && Object.prototype.hasOwnProperty.call(ITEMS, l.id))
    .map(l => ({ id: l.id, qty: ITEMS[l.id].qty ? Math.max(1, Math.min(99, Math.trunc(Number(l.qty)) || 1)) : 1 }));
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
    const sep = ` ${t(T.equals)} `;
    const parts = totals(cart).text.split(sep);
    $('cartTotal').innerHTML = `<span class="cart-total-label">${esc(t(T.total))}:</span> <span class="cart-total-value">${parts.map((x, i) => `<span>${money((i ? sep.trim() + ' ' : '') + x)}</span>`).join(' ')}</span>`;
    fitBar();
  }

  /* reserve exactly the order bar's height under the footer and above the side buttons */
  function fitBar() {
    const inner = document.querySelector('.cart-bar-inner');
    if (inner && !$('cartBar').hidden) document.documentElement.style.setProperty('--cart-h', inner.offsetHeight + 'px');
  }
  window.addEventListener('resize', fitBar);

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
          <button type="button" data-step="-1" data-i="${i}" aria-label="${esc(t(T.dec))}: ${esc(t(it.name))}">−</button>
          <output>${l.qty}</output>
          <button type="button" data-step="1" data-i="${i}" aria-label="${esc(t(T.inc))}: ${esc(t(it.name))}">+</button>
          <span class="qty-unit">${esc(t(it.unit))}</span>
        </span>` : '';
      return `
        <li class="order-line">
          <span class="order-line-text"><strong>${esc(t(it.name))}</strong><small>${esc(t(it.cat.title))}</small></span>
          <span class="order-line-price">${money(priceText(it, l.qty))}</span>
          ${qty || mode === 'cart' ? `<span class="order-line-tools">${qty}${mode === 'cart' ? `<button type="button" class="order-remove" data-remove="${i}" aria-label="${esc(t(T.removeLabel))}: ${esc(t(it.name))}">${esc(t(T.remove))}</button>` : ''}</span>` : ''}
        </li>`;
    }).join('');
    const tot = totals(lines);
    $('orderTotal').innerHTML = `<span>${esc(t(T.total))}</span><strong>${money(tot.text)}</strong>${tot.note ? `<small>${esc(t(T.totalNote))}</small>` : ''}`;
  }

  function addToCart(id) {
    const line = cart.find(l => l.id === id);
    if (line) { if (ITEMS[id].qty) line.qty = Math.min(99, line.qty + 1); }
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

  $('orderForm').elements.note.maxLength = 500;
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
