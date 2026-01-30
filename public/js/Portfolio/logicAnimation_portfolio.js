function initPortfolioAnimations() {
  const section = document.getElementById('portfolio');
  if (!section) return;

  let played = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || played) return;

      played = true;

      const items = section.querySelectorAll('.portfolio-anim');
      items.forEach((el, i) => {
        setTimeout(() => {
          el.classList.add('is-visible');
        }, i * 180);
      });

      observer.disconnect();
    });
  }, {
    threshold: 0.25
  });

  observer.observe(section);
}

document.addEventListener('DOMContentLoaded', initPortfolioAnimations);
