const headerMenus = document.querySelectorAll("header .section-menu, header .site-language");

document.addEventListener("click", (event) => {
  for (const menu of headerMenus) {
    if (menu.open && (!menu.contains(event.target) || event.target.closest("a"))) {
      menu.open = false;
    }
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  for (const menu of headerMenus) {
    if (menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  }
});

window.matchMedia("(min-width: 860px)").addEventListener("change", () => {
  for (const menu of headerMenus) menu.open = false;
});
