import { siteConfig } from './site.config.js';

const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
const desktop = window.matchMedia('(min-width: 1000px)');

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
    const link = event.target.closest('a');
    if (!link || desktop.matches) return;
    setMenu(false);
    // Keep keyboard focus on the destination when a mobile menu link disappears.
    const destination = document.getElementById(link.hash.slice(1));
    if (destination) {
      destination.tabIndex = -1;
      destination.focus({ preventScroll: true });
    }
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

// The legal page is the static, JavaScript-independent contact fallback.
// Delayed display only discourages basic scraping. It cannot identify people or stop bots.
const emailIsReady = siteConfig.emailVerified === true && /^[a-z0-9._+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(siteConfig.email);
const resumeIsReady = siteConfig.resumeUrl === 'assets/lebenslauf-jan-fonseka.pdf';
const emailHref = `mailto:${siteConfig.email}`;
const disclosure = document.querySelector('[data-email-disclosure]');
const contactStatus = document.querySelector('[data-contact-status]');
if (emailIsReady && disclosure) {
  disclosure.hidden = false;
  if (contactStatus) contactStatus.hidden = true;
  disclosure.addEventListener('toggle', () => {
    if (!disclosure.open) return;
    const address = disclosure.querySelector('[data-email-address]');
    address.textContent = siteConfig.email;
    disclosure.querySelector('[data-email-write]').href = emailHref;
  });
}
document.querySelectorAll('[data-email-subject]').forEach((link) => {
  if (emailIsReady) link.href = `${emailHref}?subject=${encodeURIComponent(link.dataset.emailSubject)}`;
});
document.querySelectorAll('[data-github]').forEach((link) => {
  if (/^https:\/\/github\.com\/[a-z0-9-]+\/?$/i.test(siteConfig.githubUrl)) link.href = siteConfig.githubUrl;
});
document.querySelectorAll('[data-resume]').forEach((link) => {
  if (resumeIsReady) {
    link.href = siteConfig.resumeUrl;
    link.querySelector('[data-resume-label]').textContent = siteConfig.resumeLabel;
    link.setAttribute('aria-label', `${siteConfig.resumeLabel} (PDF)`);
  } else if (emailIsReady) {
    link.href = 'impressum.html#kontakt';
    link.querySelector('[data-resume-label]').textContent = 'Lebenslauf anfragen';
  }
});
document.querySelectorAll('[data-resume-note]').forEach((note) => {
  if (resumeIsReady) note.textContent = 'Lebenslauf als PDF öffnen.';
  else if (emailIsReady) note.textContent = 'Meinen Lebenslauf erhältst du auf Anfrage. Die E-Mail-Adresse steht im Impressum.';
});

const copyButton = document.querySelector('.copy-email');
if (emailIsReady && copyButton && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      copyButton.textContent = 'E-Mail kopiert ✓';
      status.textContent = 'E-Mail-Adresse in die Zwischenablage kopiert.';
    } catch {
      copyButton.textContent = 'Kopieren nicht möglich';
      status.textContent = 'Bitte markiere und kopiere die E-Mail-Adresse direkt.';
    }
  });
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

if (navigation && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navigation.querySelectorAll('a').forEach((link) => {
        if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -60% 0px' });
  document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section));
}
