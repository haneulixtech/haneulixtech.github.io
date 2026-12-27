const themeToggle = document.getElementById('theme-toggle');
const root = document.documentElement;

function applyTheme(theme) {
  if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
    if (themeToggle) {
      themeToggle.textContent = '🌙';
      themeToggle.setAttribute('aria-label', 'Switch to dark mode');
      themeToggle.setAttribute('title', 'Switch to dark mode');
    }
  } else {
    root.removeAttribute('data-theme');
    if (themeToggle) {
      themeToggle.textContent = '☀️';
      themeToggle.setAttribute('aria-label', 'Switch to light mode');
      themeToggle.setAttribute('title', 'Switch to light mode');
    }
  }
}

const savedTheme = localStorage.getItem('haneulix-theme');
const initialTheme = savedTheme || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
applyTheme(initialTheme);

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    localStorage.setItem('haneulix-theme', nextTheme);
    applyTheme(nextTheme);
  });
}

const menuButton = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuButton && navLinks) {
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.setAttribute('aria-label', expanded ? 'Open navigation' : 'Close navigation');
    navLinks.classList.toggle('open', !expanded);
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Scroll to in-page sections without leaving a fragment in the address bar.
function scrollToFragment(fragment, updateHistory = true) {
  const target = document.getElementById(decodeURIComponent(fragment.replace(/^#/, '')));
  if (!target) return false;
  target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  if (updateHistory) history.replaceState(null, '', `${location.pathname}${location.search}`);
  return true;
}

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href*="#"]');
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

  const destination = new URL(link.href, location.href);
  if (!destination.hash) return;

  if (destination.origin === location.origin && destination.pathname === location.pathname && scrollToFragment(destination.hash)) {
    event.preventDefault();
  }
});

if (location.hash) {
  requestAnimationFrame(() => scrollToFragment(location.hash));
}

// Keep original company logo proportions without overwriting relative src paths.
document.querySelectorAll('.brand-mark, .hero-logo, .about-stamp img').forEach((image) => {
  image.style.objectFit = 'contain';
});

const copyEmailBtn = document.getElementById('copy-email-btn');
if (copyEmailBtn) {
  copyEmailBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('haneulixofficial@gmail.com');
      copyEmailBtn.textContent = 'Copied: haneulixofficial@gmail.com ✓';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy email: haneulixofficial@gmail.com';
      }, 2500);
    } catch {
      copyEmailBtn.textContent = 'Email: haneulixofficial@gmail.com';
    }
  });
}
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.getElementById('contact-name');
    const emailInput = document.getElementById('contact-email');
    const messageInput = document.getElementById('contact-message');
    const statusEl = document.getElementById('contact-status');

    const name = nameInput ? nameInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !emailPattern.test(email) || !message) {
      if (statusEl) statusEl.textContent = 'Please enter your name, a valid email, and a message.';
      return;
    }

    const subject = encodeURIComponent(`Inquiry from ${name} — Haneulix Technologies`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    if (statusEl) statusEl.textContent = 'Opening your email client...';
    window.location.href = `mailto:haneulixofficial@gmail.com?subject=${subject}&body=${body}`;
  });
}
