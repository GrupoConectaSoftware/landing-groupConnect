function initAboutAnimations() {
  const section = document.getElementById('about');
  if (!section) return;

  let played = false;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || played) return;

      played = true;

      /* APARICIONES */
      const items = section.querySelectorAll('.about-hidden');
      items.forEach((el, i) => {
        setTimeout(() => {
          el.classList.add('is-visible');
        }, i * 180);
      });

      /* TYPEWRITER */
      const typeEl = section.querySelector('.about-typewriter');
      if (typeEl) {
        const text = typeEl.dataset.text;
        let i = 0;
        typeEl.textContent = '';
        typeEl.classList.add('is-typing');

        const interval = setInterval(() => {
          typeEl.textContent += text.charAt(i);
          i++;
          if (i >= text.length) clearInterval(interval);
        }, 55);
      }

      observer.disconnect();
    },
    {
      threshold: 0.10
    }
  );

  observer.observe(section);
}

document.addEventListener('DOMContentLoaded', initAboutAnimations);
