const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#navigation");
const links = [...navigation.querySelectorAll('a[href^="#"]')];
const mobile = window.matchMedia("(max-width: 760px)");

function closeMenu() {
  menuButton.setAttribute("aria-expanded", "false");
}

menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
});

navigation.addEventListener("click", closeMenu);
mobile.addEventListener("change", closeMenu);
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener("focusin", event => {
  if (!event.target.closest(".site-header")) closeMenu();
});
document.addEventListener("click", event => {
  if (!event.target.closest(".site-header")) closeMenu();
});

const sections = links.map(link => document.querySelector(link.hash));
function markCurrentSection() {
  const heading = document.querySelector(".university").getBoundingClientRect().bottom + 60;
  const current = sections.find(section => {
    const bounds = section.getBoundingClientRect();
    return bounds.top <= heading && bounds.bottom > heading;
  });
  links.forEach((link, index) => {
    if (sections[index] === current) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}

window.addEventListener("scroll", markCurrentSection, { passive: true });
window.addEventListener("resize", markCurrentSection);
markCurrentSection();
