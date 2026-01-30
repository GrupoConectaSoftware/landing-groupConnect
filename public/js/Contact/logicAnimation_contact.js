function initContactFormAnimation() {
  const section = document.getElementById('contact');
  if (!section) return;

  const form = section.querySelector('.contact-form-anim');
  if (!form) return;

  let played = false;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || played) return;

      played = true;
      form.classList.add('is-visible');
      observer.disconnect();
    });
  }, {
    threshold: 0.35
  });

  observer.observe(section);
}

document.addEventListener('DOMContentLoaded', initContactFormAnimation);
