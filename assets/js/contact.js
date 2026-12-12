/* ==========================================================================
   contact.js — contact page: WhatsApp form and contact details from data.js
   (also loaded by 404.html, where none of these elements exist)
   ========================================================================== */
(function () {
  'use strict';
  const S = window.SITE;
  const C = S.data.contact;

  const whatsapp = document.getElementById('contactWhatsapp');
  if (whatsapp) whatsapp.href = S.whatsappUrl();
  const phone = document.getElementById('contactPhone');
  if (phone) phone.textContent = '+' + C.whatsappNumber.replace(/^(\d{3})(\d{2})(\d{3})(\d{4})$/, '$1 $2 $3 $4');
  const email = document.getElementById('contactEmail');
  if (email) email.href = 'mailto:' + C.email;
  const emailText = document.getElementById('contactEmailText');
  if (emailText) emailText.textContent = C.email;

  /* Social accounts from data.js (WhatsApp and email already have their own cards) */
  const socials = document.getElementById('contactSocials');
  if (socials) {
    const items = (S.data.socials || []).filter(s => s.key !== 'whatsapp' && s.key !== 'email' && S.socialIcons && S.socialIcons[s.key]).map(s => {
      const icon = S.socialIcons[s.key];
      return `<li><a href="${S.esc(s.url)}" target="_blank" rel="noopener noreferrer" aria-label="${icon[0]}" title="${icon[0]}"><svg viewBox="0 0 24 24"${icon[2] ? ' class="stroke"' : ''} aria-hidden="true">${icon[1]}</svg></a></li>`;
    }).join('');
    if (items) { socials.querySelector('ul').innerHTML = items; socials.hidden = false; }
  }

  const form = document.getElementById('contactForm');
  const status = document.getElementById('contactStatus');
  /* Editing after sending hides the old confirmation */
  if (form && status) form.addEventListener('input', () => { status.hidden = true; });
  let lastSaved = '';

  S.whatsappForm(form, {
    rules: { name: 'name', phone: 'phone', details: 'details' },
    status,
    /* Save the message in the Google Sheet (tab «رسائل التواصل») before WhatsApp opens;
       the same details are saved once, however many times the button is pressed */
    onSend: (v, lang) => {
      const endpoint = S.data.registrations && S.data.registrations.endpoint;
      if (!endpoint) return;
      const key = JSON.stringify([v.name, v.phone, v.details]);
      if (key === lastSaved) return;
      lastSaved = key;
      const trap = document.getElementById('contactWebsite');
      const body = JSON.stringify({ type: 'contact', name: v.name, phone: v.phone, details: v.details, lang, website: trap ? trap.value : '' });
      try {
        fetch(endpoint, { method: 'POST', mode: 'no-cors', keepalive: true, headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body });
      } catch (e) { /* the WhatsApp step still works */ }
    },
    message: (v, lang) => (lang === 'en'
      ? ['Hello Thaer Media,', '', `Name: ${v.name}`, `Phone: ${v.phone}`, `Details: ${v.details}`]
      : ['مرحباً Thaer Media،', '', `الاسم: ${v.name}`, `رقم الجوال: ${v.phone}`, `تفاصيل الخدمة: ${v.details}`]
    ).join('\n')
  });

  S.ready();
})();
