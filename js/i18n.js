const translations = {
  de: {
    'nav.about': 'Über uns',
    'nav.apps': 'Apps',
    'nav.philosophy': 'Philosophie',
    'nav.contact': 'Kontakt',
    'hero.subtitle': 'Development Studio',
    'hero.tagline': 'simple. human. purposeful.',
    'hero.claim': 'Software with care — feel-good Apps für alle.',
    'hero.cta': 'Unsere Apps entdecken',
    'about.label': 'Über uns',
    'about.title': 'Ein Studio für Apps, die gut tun',
    'about.lead': 'joyoqa ist unser übergeordnetes Development Studio — die Heimat für Apps, die Menschen im Alltag unterstützen, ohne zu überfordern.',
    'about.text': 'Wir entwickeln digitale Begleiter mit Herz: warm im Design, einfach in der Nutzung und für alle gedacht. Jede App bekommt ihre eigene Persönlichkeit und Farbe — verbunden durch unsere gemeinsame Philosophie.',
    'apps.label': 'Apps',
    'apps.title': 'Kleine Apps. Große Wirkung.',
    'apps.desc': 'Unsere Apps lösen keine großen Probleme. Sie helfen dabei, die kleinen Momente im Alltag bewusster wahrzunehmen – mit Klarheit, Freundlichkeit und einem reduzierten Design.',
    'apps.coming': 'In Entwicklung',
    'apps.hmh.tagline': 'Verbundenheit sichtbar machen.',
    'apps.hmh.desc': 'Ein warmer Begleiter für Momente, in denen Nähe zählt. Gemeinsam entsteht eine digitale Kette, die zeigt: Niemand ist allein.',
    'apps.ogt.tagline': 'Ein guter Gedanke am Tag genügt.',
    'apps.ogt.desc': 'Halte jeden Tag genau eine gute Sache fest. Ein kleines Ritual, das den Blick auf das Positive lenkt.',
    'apps.more.title': 'Weitere Projekte',
    'apps.more.lead': 'Neue Ideen entstehen laufend.',
    'apps.more.intro': 'Immer mit derselben Frage:',
    'apps.more.question': 'Kann diese App das Leben eines Menschen ein kleines bisschen besser machen?',
    'philosophy.quote': '„Software sollte sich anfühlen, wie ein guter Begleiter – ruhig, hilfreich und immer auf deiner Seite."',
    'philosophy.simple': 'simple',
    'philosophy.simple.desc': 'Klar, reduziert, ohne Ballast. Jede Funktion hat einen Grund.',
    'philosophy.human': 'human',
    'philosophy.human.desc': 'Warm, einladend, respektvoll. Technologie im Dienst des Menschen.',
    'philosophy.purposeful': 'purposeful',
    'philosophy.purposeful.desc': 'Mit Absicht gebaut — für echte Bedürfnisse im echten Leben.',
    'contact.label': 'Kontakt',
    'contact.title': 'Lass uns sprechen',
    'contact.desc': 'Fragen, Feedback oder einfach Hallo sagen — wir freuen uns auf deine Nachricht.',
    'footer.tagline': 'Software with care',
    'footer.imprint': 'Impressum',
    'footer.privacy': 'Datenschutz',
    'legal.imprint.title': 'Impressum',
    'legal.privacy.title': 'Datenschutzerklärung',
    'legal.placeholder': 'Dieser Text ist ein Platzhalter und muss vor dem Live-Gang mit den rechtlich erforderlichen Angaben ergänzt werden (Name, Adresse, Kontakt, ggf. USt-IdNr.).',
    'legal.back': 'Zurück zur Startseite',
  },
  en: {
    'nav.about': 'About',
    'nav.apps': 'Apps',
    'nav.philosophy': 'Philosophy',
    'nav.contact': 'Contact',
    'hero.subtitle': 'Development Studio',
    'hero.tagline': 'simple. human. purposeful.',
    'hero.claim': 'Software with care — feel-good apps for everyone.',
    'hero.cta': 'Discover our apps',
    'about.label': 'About us',
    'about.title': 'A studio for apps that do good',
    'about.lead': 'joyoqa is our umbrella development studio — home to apps that support people in everyday life without overwhelming them.',
    'about.text': 'We build digital companions with heart: warm in design, simple to use, and made for everyone. Each app gets its own personality and color — united by our shared philosophy.',
    'apps.label': 'Apps',
    'apps.title': 'Small apps. Big impact.',
    'apps.desc': 'Our apps don\'t solve big problems. They help you notice the small moments in everyday life more consciously — with clarity, kindness, and a reduced design.',
    'apps.coming': 'In development',
    'apps.hmh.tagline': 'Making connection visible.',
    'apps.hmh.desc': 'A warm companion for moments when closeness matters. Together, a digital chain forms that shows: No one is alone.',
    'apps.ogt.tagline': 'One good thought a day is enough.',
    'apps.ogt.desc': 'Capture exactly one good thing each day. A small ritual that shifts your focus to the positive.',
    'apps.more.title': 'More projects',
    'apps.more.lead': 'New ideas are always taking shape.',
    'apps.more.intro': 'Always with the same question:',
    'apps.more.question': 'Can this app make a person\'s life a little bit better?',
    'philosophy.quote': '"Software should feel like a good companion — calm, helpful, and always on your side."',
    'philosophy.simple': 'simple',
    'philosophy.simple.desc': 'Clear, reduced, no clutter. Every feature has a reason.',
    'philosophy.human': 'human',
    'philosophy.human.desc': 'Warm, inviting, respectful. Technology in service of people.',
    'philosophy.purposeful': 'purposeful',
    'philosophy.purposeful.desc': 'Built with intention — for real needs in real life.',
    'contact.label': 'Contact',
    'contact.title': 'Let\'s talk',
    'contact.desc': 'Questions, feedback, or just saying hello — we\'d love to hear from you.',
    'footer.tagline': 'Software with care',
    'footer.imprint': 'Imprint',
    'footer.privacy': 'Privacy',
    'legal.imprint.title': 'Imprint',
    'legal.privacy.title': 'Privacy Policy',
    'legal.placeholder': 'This is placeholder text and must be replaced with legally required information before going live (name, address, contact, VAT ID if applicable).',
    'legal.back': 'Back to homepage',
  },
};

function setLanguage(lang) {
  const t = translations[lang];
  if (!t) return;

  document.documentElement.lang = lang;
  localStorage.setItem('joyoqa-lang', lang);

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    const isActive = btn.dataset.lang === lang;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-pressed', isActive);
  });
}

window.joyoqaI18n = { translations, setLanguage };
