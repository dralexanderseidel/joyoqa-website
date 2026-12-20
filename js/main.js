document.addEventListener('DOMContentLoaded', () => {
  let savedLang;
  try { savedLang = localStorage.getItem('joyoqa-lang'); } catch (_) { /* storage unavailable */ }
  const browserLang = navigator.language.startsWith('de') ? 'de' : 'en';
  const lang = ['de', 'en'].includes(savedLang) ? savedLang : browserLang;

  window.joyoqaI18n.setLanguage(lang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      window.joyoqaI18n.setLanguage(btn.dataset.lang);
    });
  });

  const toggle = document.querySelector('.nav-toggle');
  const navRight = document.querySelector('.nav-right');

  if (toggle && navRight) {
    const setMenu = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      navRight.classList.toggle('open', open);
      const t = window.joyoqaI18n.translations[document.documentElement.lang];
      toggle.setAttribute('aria-label', t[open ? 'nav.close' : 'nav.open']);
    };
    toggle.addEventListener('click', () => {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    navRight.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenu(false));
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        toggle.focus();
      }
    });
  }

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
