/* =============================================
   CONTACT.JS — Form Validation & Toast
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

  const form = document.getElementById('contact-form');
  if (!form) return;

  /* ---- Helpers ---- */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function isValidPhone(phone) {
    // Accepts: +91 9876543210 | 9876543210 | 98765-43210 etc.
    return /^[+]?[\d\s\-().]{7,15}$/.test(phone.trim());
  }

  function showError(input, message) {
    const group = input.closest('.form-group');
    let errEl = group.querySelector('.form-error');
    if (!errEl) {
      errEl = document.createElement('span');
      errEl.className = 'form-error';
      group.appendChild(errEl);
    }
    errEl.textContent = message;
    errEl.style.display = 'block';
    input.classList.add('error');
    input.classList.remove('valid');
  }

  function clearError(input) {
    const group = input.closest('.form-group');
    const errEl = group.querySelector('.form-error');
    if (errEl) errEl.style.display = 'none';
    input.classList.remove('error');
    input.classList.add('valid');
  }

  function validateField(input) {
    const val = input.value.trim();
    const type = input.id;

    if (!val) {
      showError(input, `${input.placeholder || 'This field'} is required.`);
      return false;
    }

    if (type === 'email' && !isValidEmail(val)) {
      showError(input, 'Please enter a valid email address.');
      return false;
    }

    if (type === 'phone' && val && !isValidPhone(val)) {
      showError(input, 'Please enter a valid phone number.');
      return false;
    }

    if ((type === 'name') && val.length < 2) {
      showError(input, 'Name must be at least 2 characters.');
      return false;
    }

    if (type === 'message' && val.length < 10) {
      showError(input, 'Message must be at least 10 characters.');
      return false;
    }

    clearError(input);
    return true;
  }

  /* ---- Live validation on blur ---- */
  form.querySelectorAll('input, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
    input.addEventListener('input', () => {
      if (input.classList.contains('error')) validateField(input);
    });
  });

  /* ---- Form Submit ---- */
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const fields = form.querySelectorAll('input[required], textarea[required]');
    let allValid = true;

    fields.forEach(field => {
      if (!validateField(field)) allValid = false;
    });

    if (!allValid) {
      showToast('Please fix the errors before submitting.', 'error');
      return;
    }

    // Simulate sending (replace with real API / EmailJS / Formspree)
    const submitBtn = form.querySelector('[type="submit"]');
    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Sending...';

    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;
      form.reset();
      form.querySelectorAll('.valid').forEach(el => el.classList.remove('valid'));
      showToast('Message sent successfully! I\'ll get back to you soon. 🎉', 'success');
    }, 1800);
  });

  /* ---- Toast Notification ---- */
  function showToast(message, type = 'success') {
    let toast = document.getElementById('toast-notification');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast-notification';
      toast.className = 'toast';
      document.body.appendChild(toast);
    }

    const icon = type === 'success'
      ? '<i class="fa-solid fa-circle-check"></i>'
      : '<i class="fa-solid fa-circle-xmark"></i>';

    toast.innerHTML = icon + message;
    toast.className = `toast ${type}`;

    // Show
    requestAnimationFrame(() => {
      requestAnimationFrame(() => toast.classList.add('show'));
    });

    // Auto-hide after 4s
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4000);
  }

});
