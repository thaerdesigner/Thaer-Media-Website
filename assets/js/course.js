/* ==========================================================================
   course.js — workshop page: registration form that opens WhatsApp
   ========================================================================== */
(function () {
  'use strict';
  const S = window.SITE;

  const form = document.getElementById('courseForm');
  const status = document.getElementById('courseStatus');
  /* Editing after registering hides the old confirmation */
  if (form && status) form.addEventListener('input', () => { status.hidden = true; });
  /* «احجز مقعدك الآن» scrolls to the form; keyboard focus follows to the first field */
  const nameField = document.getElementById('courseName');
  document.querySelectorAll('a[href="#register"]').forEach(link => link.addEventListener('click', () => {
    if (nameField) nameField.focus({ preventScroll: true });
  }));
  let lastSaved = '';

  S.whatsappForm(form, {
    rules: { fullName: 'fullName', whatsapp: 'phone', email: 'email' },
    status,
    /* Save the registration in the Google Sheet before WhatsApp opens
       (and clear the cached feed so the new registration shows).
       keepalive lets the request finish even while the new tab is opening. */
    onSend: (v, lang) => {
      const endpoint = S.data.registrations && S.data.registrations.endpoint;
      if (!endpoint) return;
      /* the same details are saved once, however many times the button is pressed */
      const key = JSON.stringify([v.fullName, v.whatsapp, v.email]);
      if (key === lastSaved) return;
      lastSaved = key;
      const trap = document.getElementById('courseWebsite');
      /* center from the registration link (?from=code); unknown or missing → «غير محدد» */
      const code = S.registrationSource().toLowerCase();
      const centers = S.data.registrations.centers || {};
      const center = centers[code] || (code ? 'غير محدد (' + code + ')' : 'غير محدد');
      const body = JSON.stringify({ fullName: v.fullName, whatsapp: v.whatsapp, email: v.email, center, lang, website: trap ? trap.value : '' });
      try {
        fetch(endpoint, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
      } catch (e) { /* the WhatsApp step still works */ }
      try { localStorage.removeItem('regFeed3'); } catch (e) { /* ignore */ }
    },
    message: (v, lang) => (lang === 'en'
      ? ['I would like to register for the in-person “From Posts to Sales” workshop (social media and AI tools).', '', `Full name: ${v.fullName}`, `WhatsApp: ${v.whatsapp}`, `Email: ${v.email}`]
      : ['أريد التسجيل في ورشة «من المنشور إلى المبيعات» الوجاهية (التواصل الاجتماعي ومنصات الذكاء الاصطناعي).', '', `الاسم الكامل: ${v.fullName}`, `رقم الواتساب: ${v.whatsapp}`, `البريد الإلكتروني: ${v.email}`]
    ).join('\n')
  });

  S.ready();
})();
