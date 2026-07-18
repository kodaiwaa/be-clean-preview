(() => {
  const header = document.querySelector('[data-header]');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 12);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) { document.querySelectorAll('.reveal').forEach((node) => node.classList.add('is-visible')); return; }
  const observer = new IntersectionObserver((entries, active) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); active.unobserve(entry.target); } }), { threshold: 0.14 });
  document.querySelectorAll('.reveal').forEach((node) => observer.observe(node));
})();
