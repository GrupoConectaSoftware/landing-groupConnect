/* FUNCION SOBRE CARRUSEL INFITO DE TECNOLOGIAS DUPLICANDO DIRECTAMENTE LA SECUENCIA */
function initProjectsCarousel() {
  const track = document.getElementById("templates-carousel");
  if (!track) return;

  const items = Array.from(track.children);
  if (!items.length) return;

  // Duplicar una sola vez
  items.forEach(item => track.appendChild(item.cloneNode(true)));

  const loopWidth = items.reduce(
    (total, item) => total + item.offsetWidth,
    0
  );

  let position = 0;
  const speed = 0.5;

  function animate() {
    position -= speed;
    if (Math.abs(position) >= loopWidth) position = 0;
    track.style.transform = `translateX(${position}px)`;
    requestAnimationFrame(animate);
  }

  animate();
}

/* LAMADO DE FUNCIONES */

initProjectsCarousel(); /* Carrusel de plantillas de proyectos */


