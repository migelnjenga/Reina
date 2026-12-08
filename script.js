// A tiny sparkle of life: reveal sections gently as they enter the page.
document.addEventListener('DOMContentLoaded', () => {
  const items = document.querySelectorAll('.intro, .wish-inner, .letter-card, .memory-card, .closing');
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach(item => {
    item.classList.add('reveal');
    observer.observe(item);
  });
});
