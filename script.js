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

// HTML contains working email fallbacks, including when JavaScript is disabled.
const emailHref = `mailto:${siteConfig.email}`;
document.querySelectorAll('[data-email]').forEach((link) => {
  link.href = link.dataset.emailSubject
    ? `${emailHref}?subject=${encodeURIComponent(link.dataset.emailSubject)}`
    : emailHref;
  if (link.classList.contains('contact-email')) {
    link.firstChild.textContent = `${siteConfig.email} `;
  }
});
document.querySelectorAll('[data-github]').forEach((link) => {
  link.href = siteConfig.githubUrl;
});
document.querySelectorAll('[data-whatsapp]').forEach((link) => {
  if (siteConfig.whatsappNumber) link.href = `https://wa.me/${siteConfig.whatsappNumber}`;
  else link.hidden = true;
});
document.querySelectorAll('[data-resume]').forEach((link) => {
  if (siteConfig.resumeUrl) {
    link.href = siteConfig.resumeUrl;
    link.firstChild.textContent = `${siteConfig.resumeLabel} `;
    link.setAttribute('aria-label', `${siteConfig.resumeLabel} (PDF)`);
  } else {
    link.href = `${emailHref}?subject=Anfrage%20Lebenslauf`;
  }
});
if (siteConfig.resumeUrl) {
  document.querySelectorAll('[data-resume-note]').forEach((note) => {
    note.textContent = 'Lebenslauf als PDF öffnen.';
  });
}

const copyButton = document.querySelector('.copy-email');
if (copyButton && navigator.clipboard && window.isSecureContext) {
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    const status = document.querySelector('.copy-status');
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      copyButton.textContent = 'E-Mail kopiert ✓';
      status.textContent = 'E-Mail-Adresse in die Zwischenablage kopiert.';
    } catch {
      copyButton.textContent = 'Kopieren nicht möglich';
      status.classList.remove('sr-only');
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
