/* FUNCION SOBRE CARRUSEL INFITO DE TECNOLOGIAS DUPLICANDO DIRECTAMENTE LA SECUENCIA */
function initInfiniteCarousel() {
  const track = document.getElementById("carousel");
  if (!track) {
    console.error(" No se encontró el elemento con id='carousel'");
    return;
  }

  //  Prevenir inicialización múltiple
  if (track.hasAttribute('data-initialized')) {
    console.log(" Carrusel ya inicializado");
    return;
  }
  track.setAttribute('data-initialized', 'true');

  // Obtener elementos ORIGINALES (no clones)
  const originalItems = Array.from(track.children);
  
  if (originalItems.length === 0) {
    console.error(" No hay elementos dentro del carrusel");
    return;
  }

  console.log(` Encontrados ${originalItems.length} elementos originales`);

  // 1. MEDIR ANCHO TOTAL DE UNA VUELTA
  const singleLoopWidth = originalItems.reduce((total, item) => {
    return total + item.getBoundingClientRect().width;
  }, 0);

  // 2. CALCULAR CUÁNTAS COPIA NECESITAMOS
  // Necesitamos suficientes clones para cubrir el viewport + margen
  const viewportWidth = window.innerWidth;
  const neededCopies = Math.ceil((viewportWidth * 2) / singleLoopWidth) + 2;

  // 3. CREAR COPIA DE SEGURIDAD DE LOS ORIGINALES
  const originalItemsClone = originalItems.map(item => item.cloneNode(true));

  // 4. LIMPIAR EL TRACK Y RECONSTRUIR
  track.innerHTML = '';
  
  // Agregar los originales
  originalItemsClone.forEach(item => {
    track.appendChild(item);
  });

  // Agregar clones para el efecto infinito
  for (let i = 0; i < neededCopies; i++) {
    originalItemsClone.forEach(item => {
      const clone = item.cloneNode(true);
      track.appendChild(clone);
    });
  }

  // 5. ANIMACIÓN SEGURA
  let position = 0;
  const speed = 0.8; // Ajusta esta velocidad
  let animationId = null;
  let isAnimating = true;

  function animate() {
    if (!isAnimating) return;

    position -= speed;

    // Reset suave cuando llegamos al fin de los clones
    if (Math.abs(position) >= singleLoopWidth * neededCopies) {
      position = 0;
    }

    track.style.transform = `translateX(${position}px)`;
    animationId = requestAnimationFrame(animate);
  }

  // 6. CONTROLES PARA DETENER/REANUDAR
  function pauseAnimation() {
    isAnimating = false;
    if (animationId) {
      cancelAnimationFrame(animationId);
      animationId = null;
    }
  }

  function resumeAnimation() {
    if (!isAnimating) {
      isAnimating = true;
      animate();
    }
  }

  // Pausar al hacer hover
  track.addEventListener('mouseenter', pauseAnimation);
  track.addEventListener('mouseleave', resumeAnimation);

  // 7. INICIAR ANIMACIÓN
  animate();

  // 8. LIMPIAR AL SALIR
  window.addEventListener('beforeunload', () => {
    pauseAnimation();
    track.removeAttribute('data-initialized');
  });

  console.log("✅ Carrusel inicializado correctamente");
}

/* LLAMADO DE FUNCIONES */

initInfiniteCarousel(); // Carrusel de tecnologias


