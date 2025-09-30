// js/contact.js
const GAS_URL = 'https://script.google.com/macros/s/AKfycbzjcLvXO3K2LIf3jYSVESZ-ML3ahCMEk0KgbF4EcwRGE0nXnCYaw_Oevd0cNXWYyRgr/exec';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const msg  = document.getElementById('formMsg');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.company && form.company.value) return; // honeypot

    const payload = {
      name: form.name.value.trim(),
      phone: form.phone.value.trim(),
      message: form.message.value.trim(),
      page: location.pathname
    };
    if (!payload.name || !payload.phone){
      msg.textContent = 'Please fill your name and contact number.';
      msg.style.color = '#e64949';
      return;
    }

    try {
      // no-cors: request is delivered, but response is opaque (can’t read it)
      await fetch(GAS_URL, {
        method: 'POST',
        body: JSON.stringify(payload),
        mode: 'no-cors'
      });

      msg.textContent = 'Thanks! We received your message and will call you back shortly.';
      msg.style.color = '#177245';
      form.reset();
    } catch (err) {
      msg.textContent = 'Sorry, something went wrong. Please try again or call us directly.';
      msg.style.color = '#e64949';
    }
  });
});
