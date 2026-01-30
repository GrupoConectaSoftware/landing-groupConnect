/* =========================
   FOOTER SCROLL ANIMATION
========================= */

function initFooterScrollAnimation() {
  const footerInner = document.querySelector('.footer-inner');
  if (!footerInner) return;

  let lastScrollY = window.scrollY;

  // Estado inicial (oculto hacia abajo)
  footerInner.style.transform = 'translateY(200px)';
  footerInner.style.transition = 'transform 0.6s ease';

  function onScroll() {
    const currentScrollY = window.scrollY;
    const footerWrapper = footerInner.parentElement;
    const footerTop = footerWrapper.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    // Solo actuar cuando el footer entra en viewport
    if (footerTop <= windowHeight) {
      if (currentScrollY > lastScrollY) {
        // Scroll hacia abajo → aparece
        footerInner.style.transform = 'translateY(0)';
      } else {
        // Scroll hacia arriba → se esconde
        footerInner.style.transform = 'translateY(200px)';
      }
    }

    lastScrollY = currentScrollY;
  }

  window.addEventListener('scroll', onScroll, { passive: true });
}

/* =========================
   INIT
========================= */
document.addEventListener('DOMContentLoaded', function () {
  initFooterScrollAnimation();
});
