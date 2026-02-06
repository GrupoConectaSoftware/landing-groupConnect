document.addEventListener('DOMContentLoaded', () => {
  const section = document.getElementById('portfolio');
  if (!section) return;

  const items = section.querySelectorAll('.portfolio-anim');
  let played = false;

  // Fallback: si ya está visible al cargar
  const rect = section.getBoundingClientRect();
  if (rect.top < window.innerHeight * 0.8) {
    reveal();
    return;
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || played) return;
      reveal();
      observer.disconnect();
    });
  }, { threshold: 0.25 });

  observer.observe(section);

  function reveal() {
    played = true;
    items.forEach((el, i) => {
      setTimeout(() => {
        el.classList.add('is-visible');
      }, i * 180);
    });
  }
});
