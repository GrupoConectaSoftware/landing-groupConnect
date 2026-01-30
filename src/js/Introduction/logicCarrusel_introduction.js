function initTemplatesCarousel() {
  const carousel = document.getElementById('templates-carousel');
  if (!carousel) {
    console.error('❌ No se encontró el carrusel templates-carousel');
    return;
  }

  // Evitar múltiples inicializaciones
  if (carousel.dataset.initialized === 'true') return;
  carousel.dataset.initialized = 'true';

  // Obtener elementos originales
  const items = Array.from(carousel.children);
  if (items.length === 0) return;

  // Clonar solo 2 veces para efecto infinito
  for (let i = 0; i < 2; i++) {
    items.forEach(item => {
      const clone = item.cloneNode(true);
      carousel.appendChild(clone);
    });
  }

  // Animación
  let position = 0;
  const speed = 0.8;
  let animationId = null;

  function animate() {
    position -= speed;
    
    // Reset cuando llegamos al ancho de los originales
    if (Math.abs(position) >= items[0].offsetWidth * items.length) {
      position = 0;
    }
    
    carousel.style.transform = `translateX(${position}px)`;
    animationId = requestAnimationFrame(animate);
  }

  // Pausar al hacer hover
  carousel.addEventListener('mouseenter', () => {
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  });

  carousel.addEventListener('mouseleave', () => {
    if (!animationId) {
      animate();
    }
  });

  // Iniciar animación
  animate();
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTemplatesCarousel);
} else {
  initTemplatesCarousel();
}
