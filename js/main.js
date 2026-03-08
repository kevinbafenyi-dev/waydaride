(function () {
  'use strict';

  // Smooth scroll for internal links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const id = link.getAttribute('href');
      if (!id || id === '#') return;
      const el = document.querySelector(id);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Booking form -> WhatsApp
  const form = document.getElementById('booking-form');
  if (form) {
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const fd = new FormData(form);

      const name = (fd.get('name') || '').toString().trim();
      const phone = (fd.get('phone') || '').toString().trim();
      const start = (fd.get('start') || '').toString();
      const weeks = (fd.get('weeks') || '').toString();
      const type = (fd.get('type') || '').toString();
      const notes = (fd.get('notes') || '').toString().trim();

      const extras = fd.getAll('extras')
        .map(v => v.toString())
        .join(', ') || 'None';

      const msgLines = [
        'Hi! I want to book an e‑bike in Gaborone 🚲⚡',
        '',
        `Name: ${name}`,
        `My WhatsApp number: ${phone}`,
        `Start date: ${start}`,
        `Duration: ${weeks}`,
        `Extras: ${extras}`,
        `Rider type: ${type}`,
      ];

      if (notes) {
        msgLines.push('', `Notes: ${notes}`);
      }

      msgLines.push('', 'Sent from the WaydaRide website.');

      const text = encodeURIComponent(msgLines.join('\n'));

      // Temporary WhatsApp number (can be replaced with the official one later)
      const waNumber = '26778456298';
      const url = `https://wa.me/${waNumber}?text=${text}`;

      window.open(url, '_blank');
    });
  }
})();

