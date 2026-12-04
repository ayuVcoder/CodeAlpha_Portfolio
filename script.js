// 1. Scroll reveal: elements fade in as they come into view
const revealItems = document.querySelectorAll(
  '.section h2, .prose, .card, .pills li, .art-grid li, .job, .contact-inner'
);

if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        el.classList.add('visible');
        obs.unobserve(el);

        // After the fade-in, hand the element back to its normal styles
        // so hover effects keep their normal speed
        el.addEventListener('transitionend', function done(e) {
          if (e.propertyName !== 'opacity') return;
          el.classList.remove('reveal', 'visible');
          el.style.transitionDelay = '';
          el.removeEventListener('transitionend', done);
        });
      });
    },
    { threshold: 0.15 }
  );

  revealItems.forEach((el) => {
    // Small stagger for items that sit side by side
    const index = Array.from(el.parentElement.children).indexOf(el);
    el.style.transitionDelay = `${Math.min(index, 6) * 80}ms`;
    el.classList.add('reveal');
    revealObserver.observe(el);
  });
}

// 2. Highlight the nav link of the section you are reading
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav a');
const sections = document.querySelectorAll('main section[id]');

if ('IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        navLinks.forEach((link) => {
          const isActive = link.getAttribute('href') === '#' + entry.target.id;
          link.classList.toggle('active', isActive);

          // On phones the nav scrolls sideways: keep the active link visible
          if (isActive && nav.scrollWidth > nav.clientWidth) {
            const linkLeft =
              link.getBoundingClientRect().left -
              nav.getBoundingClientRect().left +
              nav.scrollLeft;
            nav.scrollTo({
              left: linkLeft - nav.clientWidth / 2 + link.clientWidth / 2,
              behavior: 'smooth',
            });
          }
        });
      });
    },
    { rootMargin: '-35% 0px -60% 0px' }
  );

  sections.forEach((section) => navObserver.observe(section));
}

// 3. Back-to-top button appears after scrolling down
const toTop = document.querySelector('.to-top');

window.addEventListener(
  'scroll',
  () => {
    toTop.classList.toggle('show', window.scrollY > 600);
  },
  { passive: true }
);