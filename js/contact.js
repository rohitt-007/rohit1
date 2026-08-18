// js/contact.js
const GAS_URL = 'https://script.google.com/macros/s/AKfycbyEXi9AygfmJARtr6n3lVCquQp3uto6Pu2npH-CChnu5R-K3VrkvEljqV2mUMk57MJA/exec';

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const msg  = document.getElementById('formMsg');
  const submitBtn = form?.querySelector('button[type="submit"]');
  if (!form) return;

  const setMessage = (text, type) => {
    msg.textContent = text;
    msg.className = `form-msg ${type}`;
  };

  const setLoading = (isLoading) => {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.querySelector('span').textContent = isLoading ? 'Sending...' : 'Send Enquiry';
  };

  const normalizePhone = (value) => value.replace(/[^\d+]/g, '');
  const isValidPhone = (value) => {
    const digits = value.replace(/\D/g, '');
    return digits.length >= 10 && digits.length <= 13;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.company && form.company.value) return; // honeypot

    const phone = normalizePhone(form.phone.value.trim());
    const payload = {
      name: form.name.value.trim(),
      phone,
      childAge: form.childAge.value.trim(),
      service: form.service.value.trim(),
      preferredTime: form.preferredTime.value.trim(),
      message: form.message.value.trim(),
      page: location.pathname,
      source: 'website-contact-form'
    };

    if (!payload.name || !payload.phone){
      setMessage('Please fill your name and contact number.', 'error');
      return;
    }

    if (!isValidPhone(payload.phone)){
      setMessage('Please enter a valid contact number.', 'error');
      return;
    }

    try {
      setLoading(true);
      setMessage('Sending your enquiry...', 'pending');

      // no-cors: request is delivered, but response is opaque (can’t read it)
      await fetch(GAS_URL, {
        method: 'POST',
        body: JSON.stringify(payload),
        mode: 'no-cors'
      });

      setMessage('Thanks! We received your enquiry and will call you back shortly.', 'success');
      form.reset();
    } catch (err) {
      setMessage('Sorry, something went wrong. Please try again or call us directly.', 'error');
    } finally {
      setLoading(false);
    }
  });
});
