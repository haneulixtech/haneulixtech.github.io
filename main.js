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

// Use the original company logo file without altering its proportions.
const companyLogo = new URL('/web_logo.png', location.origin).href;
document.querySelectorAll('.brand-mark, .hero-logo, .about-stamp img').forEach((image) => {
  image.src = companyLogo;
  image.style.objectFit = 'contain';
});

document.querySelectorAll('link[rel~="icon"]').forEach((icon) => {
  icon.href = companyLogo;
  icon.type = 'image/png';
});

// Add the LESS launcher card on the app directory without changing its layout.
if (/\/apps\/?$/.test(location.pathname) || /\/apps\/index\.html$/.test(location.pathname)) {
  const appsGrid = document.querySelector('.apps-grid');
  if (appsGrid) {
    fetch('./less-launcher-card.html')
      .then((response) => {
        if (!response.ok) throw new Error('Could not load the LESS app card.');
        return response.text();
      })
      .then((cardMarkup) => appsGrid.insertAdjacentHTML('beforeend', cardMarkup))
      .catch((error) => console.error(error));
  }
}
