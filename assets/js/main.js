document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  const productDropdown = document.querySelector('.nav-dropdown');
  const productTrigger = document.querySelector('.nav-trigger');

  const updateNavbar = () => navbar?.classList.toggle('scrolled', window.scrollY > 24);
  updateNavbar();
  window.addEventListener('scroll', updateNavbar, { passive: true });

  const closeMenu = () => {
    hamburger?.classList.remove('open');
    hamburger?.setAttribute('aria-expanded', 'false');
    navLinks?.classList.remove('open');
    document.body.classList.remove('menu-open');
  };

  hamburger?.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', String(isOpen));
    navLinks?.classList.toggle('open', isOpen);
    document.body.classList.toggle('menu-open', isOpen);
  });

  productTrigger?.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = productDropdown.classList.toggle('open');
    productTrigger.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('click', (event) => {
    if (!productDropdown?.contains(event.target)) {
      productDropdown?.classList.remove('open');
      productTrigger?.setAttribute('aria-expanded', 'false');
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeMenu();
      productDropdown?.classList.remove('open');
      productTrigger?.setAttribute('aria-expanded', 'false');
    }
  });

  navLinks?.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));

  const revealTargets = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });

    revealTargets.forEach((target) => {
      target.classList.add('reveal');
      revealObserver.observe(target);
    });
  }

  document.querySelectorAll('.faq-question').forEach((button) => {
    button.addEventListener('click', () => {
      const answer = button.nextElementSibling;
      const shouldOpen = !button.classList.contains('open');

      document.querySelectorAll('.faq-question').forEach((item) => {
        item.classList.remove('open');
        item.setAttribute('aria-expanded', 'false');
        item.nextElementSibling.style.maxHeight = '';
      });

      if (shouldOpen) {
        button.classList.add('open');
        button.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  const form = document.querySelector('#contactForm');
  if (!form) return;

  const requestedProduct = new URLSearchParams(window.location.search).get('product');
  if (requestedProduct) {
    const interest = form.elements.interest;
    const message = form.elements.message;
    if (interest) interest.value = requestedProduct.toLowerCase().includes('suite') || requestedProduct.toLowerCase().includes('flow') ? 'Software product' : 'Hardware product';
    if (message) message.value = `I would like to learn more about ${requestedProduct}. `;
  }

  const validators = {
    firstName: (value) => value.trim().length >= 2 ? '' : 'Please enter your first name.',
    lastName: (value) => value.trim().length >= 2 ? '' : 'Please enter your last name.',
    email: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? '' : 'Please enter a valid email address.',
    message: (value) => value.trim().length >= 10 ? '' : 'Please enter at least 10 characters.'
  };

  const validateField = (field) => {
    const message = validators[field.name]?.(field.value) ?? '';
    const error = document.querySelector(`#${field.name}Error`);
    field.classList.toggle('invalid', Boolean(message));
    field.setAttribute('aria-invalid', String(Boolean(message)));
    if (error) error.textContent = message;
    return !message;
  };

  Object.keys(validators).forEach((name) => {
    const field = form.elements[name];
    field?.addEventListener('blur', () => validateField(field));
    field?.addEventListener('input', () => {
      if (field.classList.contains('invalid')) validateField(field);
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fields = Object.keys(validators).map((name) => form.elements[name]);
    if (!fields.map(validateField).every(Boolean)) return;

    form.reset();
    const notice = document.querySelector('#formNotice');
    notice?.classList.add('show');
    notice?.focus();
  });
});
