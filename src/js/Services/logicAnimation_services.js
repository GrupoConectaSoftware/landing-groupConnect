function initServicesSequentialAnimation() {
  const container = document.querySelector('.services-animated-container');
  if (!container) return;

  let hasPlayed = false;

  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting || hasPlayed) return;

      hasPlayed = true;

      const items = container.querySelectorAll('.service-item');

      items.forEach((item, index) => {
        setTimeout(() => {
          item.classList.add('is-visible');
        }, index * 180); // ritmo elegante
      });

      observer.disconnect();
    },
    {
      threshold: 0.35
    }
  );

  observer.observe(container);
}

document.addEventListener('DOMContentLoaded', initServicesSequentialAnimation);
