/* ============================================================
   NXTBITS INNOVATIONS – MAIN JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. NAVBAR SCROLL ── */
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  /* ── 2. HAMBURGER MENU ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');

  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close menu on link click
  navLinks?.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  /* ── 3. SCROLL-REVEAL ── */
  const revealTargets = document.querySelectorAll(
    '.service-card, .why-item, .about-card, .info-card, .stat-item, .faq-item'
  );

  revealTargets.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add('visible'), i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => observer.observe(el));

  /* ── 4. COUNTER ANIMATION ── */
  const counters = document.querySelectorAll('.stat-num');

  const countObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 1600;
        const step   = Math.ceil(target / (duration / 16));
        let current  = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = target;
            clearInterval(timer);
          } else {
            el.textContent = current;
          }
        }, 16);

        countObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => countObserver.observe(c));

  /* ── 5. FAQ ACCORDION ── */
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const answer  = btn.nextElementSibling;
      const isOpen  = btn.classList.contains('open');

      // Close all
      document.querySelectorAll('.faq-question').forEach(b => {
        b.classList.remove('open');
        b.nextElementSibling.style.maxHeight = null;
      });

      // Toggle clicked
      if (!isOpen) {
        btn.classList.add('open');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ── 6. CONTACT FORM VALIDATION ── */
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = {
    firstName : { el: document.getElementById('firstName'), err: document.getElementById('firstNameError'),  rule: v => v.trim().length >= 2,  msg: 'Please enter a valid first name.' },
    lastName  : { el: document.getElementById('lastName'),  err: document.getElementById('lastNameError'),   rule: v => v.trim().length >= 2,  msg: 'Please enter a valid last name.'  },
    email     : { el: document.getElementById('email'),     err: document.getElementById('emailError'),      rule: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Please enter a valid email address.' },
    message   : { el: document.getElementById('message'),   err: document.getElementById('messageError'),    rule: v => v.trim().length >= 10, msg: 'Message must be at least 10 characters.' },
  };

  // Live validation
  Object.values(fields).forEach(({ el, err, rule, msg }) => {
    el.addEventListener('blur', () => {
      if (!rule(el.value)) {
        el.classList.add('error');
        err.textContent = msg;
      } else {
        el.classList.remove('error');
        err.textContent = '';
      }
    });
    el.addEventListener('input', () => {
      if (rule(el.value)) {
        el.classList.remove('error');
        err.textContent = '';
      }
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    Object.values(fields).forEach(({ el, err, rule, msg }) => {
      if (!rule(el.value)) {
        el.classList.add('error');
        err.textContent = msg;
        valid = false;
      }
    });

    if (!valid) return;

    // Simulate submission
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fa fa-spinner fa-spin"></i> Sending…';

    setTimeout(() => {
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa fa-paper-plane"></i> Send Message';
      document.getElementById('formSuccess').classList.add('show');

      setTimeout(() => {
        document.getElementById('formSuccess').classList.remove('show');
      }, 6000);
    }, 1500);
  });

});