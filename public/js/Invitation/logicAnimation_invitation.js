function initAdnSectionAnimations() {
  const section = document.getElementById('adn');
  if (!section) return;

  let played = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || played) return;
      played = true;

      // Imagen
      section.querySelector('.adn-image')?.classList.add('adn-visible');

      // Badge
      setTimeout(() => {
        section.querySelector('.adn-badge')?.classList.add('adn-visible');
      }, 200);

      // Cards una por una
      const cards = section.querySelectorAll('.adn-card');
      cards.forEach((card, i) => {
        setTimeout(() => {
          card.classList.add('adn-visible');
        }, 400 + i * 180);
      });

      observer.disconnect();
    });
  }, { threshold: 0.35 });

  observer.observe(section);
}

document.addEventListener('DOMContentLoaded', initAdnSectionAnimations);
