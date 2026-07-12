document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('joyoqa-lang');
  const browserLang = navigator.language.startsWith('de') ? 'de' : 'en';
  const lang = savedLang || browserLang;

  window.joyoqaI18n.setLanguage(lang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.joyoqaI18n.setLanguage(btn.dataset.lang);
    });
  });

  const toggle = document.querySelector('.nav-toggle');
  const navRight = document.querySelector('.nav-right');

  if (toggle && navRight) {
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !expanded);
      navRight.classList.toggle('open', !expanded);
    });

    navRight.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        navRight.classList.remove('open');
      });
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
