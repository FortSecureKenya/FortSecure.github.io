
/* FORTSECURE KENYA
   Main JavaScript
   Mobile Navigation + Careers Application Submission
*/

(function () {
  'use strict';

  // 1. MOBILE NAVIGATION
  function initMenuToggle() {
    const btn = document.getElementById('menu-toggle');
    const nav = document.getElementById('primary-nav');

    if (!btn || !nav) return;

    btn.addEventListener('click', function () {
      const expanded = btn.getAttribute('aria-expanded') === 'true';

      btn.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('open');
    });

    document.addEventListener('click', function (event) {
      if (!nav.classList.contains('open')) return;

      if (btn.contains(event.target) || nav.contains(event.target)) {
        return;
      }

      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('open');
        btn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. CAREERS APPLICATION FORM
  function initJobForm() {
    const form = document.getElementById('job-form');

    if (!form) return;

    const message = document.getElementById('job-form-message');
    const status = document.getElementById('application-status');
    const progress = document.getElementById('progress-fill');
    const submitButton = form.querySelector('button[type="submit"]');

    if (!submitButton) return;

    function showMessage(text, type) {
      if (!message) return;

      message.textContent = text;
      message.className = 'form-message ' + type;
      message.setAttribute('role', 'alert');
      message.setAttribute('aria-live', 'polite');
    }

    form.addEventListener('submit', async function (event) {
      event.preventDefault();

      if (!form.reportValidity()) return;

      if (!form.action || !form.action.includes('formspree.io/f/')) {
        showMessage(
          'Application submission is not configured. Please email fortsecurekenya@gmail.com.',
          'error'
        );
        return;
      }

      const originalText = submitButton.textContent;

      submitButton.disabled = true;
      submitButton.textContent = 'Submitting...';

      showMessage('', '');

      try {
        const response = await fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: {
            'Accept': 'application/json'
          }
        });

        let result = {};

        try {
          result = await response.json();
        } catch (error) {
          result = {};
        }

        if (!response.ok) {
          const details = result.errors
            ? result.errors.map(function (item) {
                return item.message;
              }).join(' ')
            : 'Please try again.';

          throw new Error(details);
        }

        showMessage(
          'Thank you for applying to FortSecure Kenya. Your application has been received. Our team will review it and contact you if you are shortlisted.',
          'success'
        );

        if (status) {
          status.textContent = 'Application Received';
          status.className = 'status-badge status-submitted';
        }

        if (progress) {
          progress.style.width = '25%';
        }

        form.reset();

      } catch (error) {
        console.error('Careers form submission error:', error);

        showMessage(
          'We could not submit your application. Please check your internet connection and try again, or email fortsecurekenya@gmail.com.',
          'error'
        );

      } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalText;
      }
    });
  }

  // 3. INITIALISE
  function initialiseFortSecure() {
    initMenuToggle();
    initJobForm();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initialiseFortSecure);
  } else {
    initialiseFortSecure();
  }

})();
