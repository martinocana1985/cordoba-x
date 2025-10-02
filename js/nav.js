// nav.js
document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.querySelector(".nav-toggle-btn");
  const nav = document.querySelector(".main-nav");

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const expanded = toggleBtn.getAttribute("aria-expanded") === "true";
      toggleBtn.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open");
      document.body.classList.toggle("no-scroll"); // evita scroll detrás del menú abierto
    });
  }
});
