function initIntroAnimations() {
  console.log('🔥 Intro animations running');

  /* =========================
     APARICIONES
  ========================= */
  const appearElements = document.querySelectorAll('.appear');

  appearElements.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('is-visible');
    }, i * 200);
  });

  /* =========================
     TYPEWRITER (UNA SOLA VEZ)
  ========================= */
  const el = document.querySelector('.typewriter-text');
  if (!el) {
    console.warn('⚠️ No se encontró .typewriter-text');
    return;
  }

  // ⛔ ya se ejecutó → no repetir
  if (el.dataset.typed === 'true') return;
  el.dataset.typed = 'true';

  const text = el.getAttribute('data-text');
  if (!text) {
    console.warn('⚠️ data-text vacío');
    return;
  }

  let index = 0;
  el.textContent = '';
  el.classList.add('is-typing');

  const speed = 150;

  const interval = setInterval(() => {
    el.textContent += text.charAt(index);
    index++;

    if (index >= text.length) {
      clearInterval(interval);
      // cursor SE QUEDA (no se elimina)
    }
  }, speed);
}

document.addEventListener('DOMContentLoaded', initIntroAnimations);
