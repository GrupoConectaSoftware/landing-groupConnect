

const navbar = document.getElementById("navbar");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const links = document.querySelectorAll("[data-target]");

let lastScroll = 0;

/* SCROLL SHOW / HIDE */
window.addEventListener("scroll", () => {
  const current = window.scrollY;

  if (current > lastScroll && current > 80) {
    navbar.style.transform = "translateY(-125px)";
  } else {
    navbar.style.transform = "translateY(0)";
  }

  lastScroll = current;
  setActiveSection();
});

/* MOBILE MENU */
menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

/* NAVIGATION */
links.forEach(link => {
  link.addEventListener("click", () => {
    const targetId = link.dataset.target;
    const section = document.getElementById(targetId);

    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }

    mobileMenu.classList.add("hidden");
  });
});

/* ACTIVE SECTION */
function setActiveSection() {
  let currentSection = "";

  links.forEach(link => {
    const section = document.getElementById(link.dataset.target);
    if (!section) return;

    const offset = section.offsetTop - 120;
    if (scrollY >= offset) currentSection = link.dataset.target;
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.remove("text-branding-secondary");
    if (link.dataset.target === currentSection) {
      link.classList.add("text-branding-secondary");
    }
  });
}

setActiveSection();