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

// Keep section navigation functional without leaving a fragment (#...) in the address bar.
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
    return;
  }

  // For links to a section on another page, the page-load handler below scrolls and clears the fragment.
});

if (location.hash) {
  requestAnimationFrame(() => scrollToFragment(location.hash));
}

// Keep the homepage hero focused on its message rather than a large logo illustration on the right.
if (document.querySelector('.hero-art')) {
  const heroStyle = document.createElement('style');
  heroStyle.textContent = '.hero{grid-template-columns:minmax(0,1fr)!important}.hero-art{display:none!important}.hero-copy{max-width:780px!important}';
  document.head.appendChild(heroStyle);
}
