document.addEventListener('DOMContentLoaded', () => {
  const savedLang = localStorage.getItem('joyoqa-lang');
  const browserLang = navigator.language.startsWith('de') ? 'de' : 'en';
  const lang = savedLang || browserLang;

  function setLegalLanguage(langCode) {
    window.joyoqaI18n.setLanguage(langCode);

    document.querySelectorAll('[data-i18n-de]').forEach((el) => {
      const de = el.getAttribute('data-i18n-de');
      const en = el.getAttribute('data-i18n-en');
      if (langCode === 'de' && de) el.textContent = de;
      if (langCode === 'en' && en) el.textContent = en;
    });

    const backLink = document.querySelector('.back-link');
    if (backLink) {
      backLink.textContent = langCode === 'de' ? '← Zurück zur Startseite' : '← Back to homepage';
    }
  }

  setLegalLanguage(lang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLegalLanguage(btn.dataset.lang));
  });

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
