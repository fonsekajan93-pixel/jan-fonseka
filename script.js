'use strict';

// Once the application is available, set its relative path or HTTPS URL here.
// Example: 'assets/bewerbung-jan-fonseka.pdf'. Leave empty for email requests.
const applicationUrl = '';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const desktop = window.matchMedia('(min-width: 900px)');
if (menuButton && navigation) {
  const setMenu = (open) => {
    navigation.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.querySelector('span').textContent = open ? '−' : '+';
  };
  const syncMenu = () => {
    menuButton.hidden = desktop.matches;
    setMenu(desktop.matches);
  };
  menuButton.addEventListener('click', () => setMenu(navigation.hidden));
  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a') && !desktop.matches) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !desktop.matches && !navigation.hidden) {
      setMenu(false);
      menuButton.focus();
    }
  });
  desktop.addEventListener('change', syncMenu);
  syncMenu();
}

const codeSamples = {
  html: '<!-- Eine Website. Meine Handschrift. -->\n<main id="inhalt">\n  <h1>JAN FONSEKA.</h1>\n  <p>Mensch. Ideen. Code.</p>\n</main>',
  css: '/* Erst das Smartphone. Dann mehr Raum. */\n.hero-grid {\n  display: grid;\n  gap: 42px;\n}\n@media (min-width: 600px) {\n  .hero-grid {\n    grid-template-columns: 1.05fr .95fr;\n  }\n}',
  js: '// Ein kleines Detail, das aktuell bleibt.\nconst year = new Date().getFullYear();\n\ndocument\n  .querySelectorAll("[data-year]")\n  .forEach((element) => {\n    element.textContent = year;\n  });'
};
const tabs = [...document.querySelectorAll('[data-language]')];
const panel = document.querySelector('#code-panel');
if (tabs.length && panel) {
  document.querySelector('.code-tabs').hidden = false;
  panel.setAttribute('role', 'tabpanel');
  const selectTab = (tab) => {
    tabs.forEach((item) => {
      item.setAttribute('aria-selected', String(item === tab));
      item.tabIndex = item === tab ? 0 : -1;
    });
    panel.setAttribute('aria-labelledby', tab.id);
    panel.querySelector('code').textContent = codeSamples[tab.dataset.language];
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (event) => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      if (next !== undefined) {
        event.preventDefault();
        tabs[next].focus();
        selectTab(tabs[next]);
      }
    });
  });
  selectTab(tabs[0]);
}

const copyButton = document.querySelector('.copy-email');
if (copyButton && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText('fonsekajan93@gmail.com');
      copyButton.textContent = 'Kopiert ✓';
      status.textContent = 'E-Mail-Adresse wurde kopiert.';
    } catch {
      copyButton.textContent = 'Bitte die Adresse direkt markieren und kopieren.';
      status.textContent = 'Kopieren nicht möglich. Bitte die E-Mail-Adresse manuell kopieren.';
    }
  });
}

if (applicationUrl) {
  const applicationLink = document.querySelector('[data-application-link]');
  if (applicationLink) {
    applicationLink.href = applicationUrl;
    applicationLink.textContent = 'Bewerbung ansehen ↗';
    document.querySelector('[data-application-note]').textContent = 'Meine Bewerbungsunterlagen.';
  }
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

if ('IntersectionObserver' in window && navigation) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach((link) => {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -55% 0px', threshold: 0 });
  document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
}
