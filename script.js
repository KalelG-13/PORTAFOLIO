const menuButton = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

if (menuButton && menu) {
  menuButton.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("abierto");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("abierto");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

const anioElemento = document.getElementById("anio");
if (anioElemento) {
  anioElemento.textContent = String(new Date().getFullYear());
}
