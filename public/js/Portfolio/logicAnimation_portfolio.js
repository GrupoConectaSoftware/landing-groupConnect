function revealPortfolio() {

  const elements = document.querySelectorAll(".portfolio-anim, .contact-form-anim");

  elements.forEach((el) => {

    const rect = el.getBoundingClientRect();
    const windowHeight = window.innerHeight;

    // cuando el elemento entra al viewport
    if (rect.top < windowHeight - 100) {
      el.classList.add("is-visible");
    }

  });

}

// ejecutar al cargar
window.addEventListener("load", revealPortfolio);

// ejecutar al hacer scroll
window.addEventListener("scroll", revealPortfolio);