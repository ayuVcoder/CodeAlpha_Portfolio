// Scroll reveal: elements fade in as they come into view
const revealItems = document.querySelectorAll(
  '.section h2, .about-text, .skills li, .card, .job, .contact-inner'
);

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        el.classList.add('visible');
        obs.unobserve(el);

        // Once the fade-in finishes, hand the element back to its normal
        // styles so hover effects keep working at their normal speed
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
    // Small stagger for items that sit side by side (skills, cards, jobs)
    const index = Array.from(el.parentElement.children).indexOf(el);
    el.style.transitionDelay = `${Math.min(index, 6) * 80}ms`;
    el.classList.add('reveal');
    observer.observe(el);
  });
}
