// ---------- Mobile nav toggle ----------
const toggle = document.querySelector('.nav-toggle');
const navItems = document.querySelector('.nav-items');

toggle.addEventListener('click', () => {
  const isOpen = navItems.classList.toggle('open');
  toggle.setAttribute('aria-expanded', isOpen);
});

navItems.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navItems.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// ---------- Scroll-reveal for sections ----------
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealTargets = document.querySelectorAll('.section');
revealTargets.forEach(el => el.classList.add('reveal'));

if ('IntersectionObserver' in window && !prefersReducedMotion) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealTargets.forEach(el => observer.observe(el));
} else {
  revealTargets.forEach(el => el.classList.add('in-view'));
}