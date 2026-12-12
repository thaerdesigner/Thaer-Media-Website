/* ==========================================================================
   online.js — online workshop page (/courses.online): registration form
   Saves name, WhatsApp, email, country, payment method and the course name
   in the Google Sheet tab «المسجلين أونلاين», then opens WhatsApp.
   ========================================================================== */
(function () {
  'use strict';
  const S = window.SITE;
  const COURSE = 'من المنشور إلى المبيعات (أونلاين)';

  /* payment cards fill the hidden "payment" field (validated like any other field) */
  const form = document.getElementById('onlineForm');
  const payField = form.elements.namedItem('payment');
  form.querySelectorAll('input[name="paymentPick"]').forEach(r => r.addEventListener('change', () => {
    payField.value = r.value;
    payField.dispatchEvent(new Event('input'));
  }));

  const status = document.getElementById('onlineStatus');
  const payWrap = form.querySelector('.pay-field');
  const payGroup = form.querySelector('.pay-grid');
  const radios = [...form.querySelectorAll('input[name="paymentPick"]')];
  /* the radio group mirrors the payment error for screen readers */
  const syncPay = () => payGroup.setAttribute('aria-invalid', payWrap.classList.contains('is-invalid') ? 'true' : 'false');
  radios.forEach(r => r.addEventListener('change', syncPay));

  /* country suggestions follow the page language (the typed value is saved as written) */
  const countries = [...document.querySelectorAll('#countryList option')];
  countries.forEach(o => { o.dataset.valueAr = o.value; });
  const localiseCountries = lang => countries.forEach(o => { o.value = (lang === 'en' && o.dataset.valueEn) || o.dataset.valueAr; });
  localiseCountries(S.lang());
  S.onLanguageChange(localiseCountries);

  /* the WhatsApp message names the method as the card shows it; the sheet keeps the stored value */
  const payLabel = lang => {
    const picked = radios.find(r => r.checked);
    const name = picked && picked.closest('.pay-option').querySelector('.pay-name');
    return (name && name.getAttribute('data-' + lang)) || payField.value;
  };

  /* «سجّل الآن» scrolls to the form; keyboard focus follows to the first field */
  const nameField = document.getElementById('onlineName');
  document.querySelectorAll('a[href="#register"]').forEach(link => link.addEventListener('click', () => {
    if (nameField) nameField.focus({ preventScroll: true });
  }));
  let lastSaved = '';

  S.whatsappForm(form, {
    rules: { fullName: 'fullName', whatsapp: 'phone', email: 'email', country: 'country', payment: 'choice' },
    status,
    /* the same details are saved once, however many times the button is pressed */
    onSend: (v, lang) => {
      const endpoint = S.data.registrations && S.data.registrations.endpoint;
      if (!endpoint) return;
      const key = JSON.stringify([v.fullName, v.whatsapp, v.email, v.country, v.payment]);
      if (key === lastSaved) return;
      lastSaved = key;
      const trap = document.getElementById('onlineWebsite');
      const body = JSON.stringify({ type: 'online', course: COURSE, fullName: v.fullName, whatsapp: v.whatsapp, email: v.email,
        country: v.country, payment: v.payment, lang, website: trap ? trap.value : '' });
      try {
        fetch(endpoint, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
      } catch (e) { /* the WhatsApp step still works */ }
      try { localStorage.removeItem('regFeed3'); } catch (e) { /* ignore */ }
    },
    message: (v, lang) => (lang === 'en'
      ? ['I would like to register for the “From Posts to Sales” online workshop ($15 offer).', '', `Full name: ${v.fullName}`, `WhatsApp: ${v.whatsapp}`, `Email: ${v.email}`, `Country: ${v.country}`, `Payment method: ${payLabel('en')}`]
      : ['أرغب بالتسجيل في ورشة «من المنشور إلى المبيعات» أونلاين (عرض 15$).', '', `الاسم الكامل: ${v.fullName}`, `رقم الواتساب: ${v.whatsapp}`, `البريد الإلكتروني: ${v.email}`, `البلد: ${v.country}`, `طريقة الدفع: ${v.payment}`]
    ).join('\n')
  });

  /* After a submit: if only the payment is missing, move focus to the first method
     (the hidden field cannot take focus); keep the group's error state in sync */
  form.addEventListener('submit', () => {
    syncPay();
    if (payWrap.classList.contains('is-invalid') && !form.querySelector('.field.is-invalid:not(.pay-field)')) radios[0].focus();
  });
  /* Editing after registering hides the old confirmation */
  form.addEventListener('input', () => { status.hidden = true; });

  S.ready();
})();
