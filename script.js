document.querySelectorAll('#year').forEach(function (el) {
  el.textContent = new Date().getFullYear();
});

// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', isOpen);
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
}));

// Submit the signup form to MailerLite in the background and show an inline
// thank-you message instead of navigating away.
document.querySelectorAll('form[data-mailerlite]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var formData = new FormData(form);
    fetch(form.action, { method: 'POST', body: formData, mode: 'no-cors' }).catch(function () {});
    form.hidden = true;
    var success = form.nextElementSibling;
    if (success && success.classList.contains('signup-success')) {
      success.hidden = false;
    }
  });
});
