// Smooth scrolling for internal links
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    // close mobile nav if open
    if (window.innerWidth < 700) closeMobileNav();
  });
});

/* Simple mobile menu toggle */
const menuBtn = document.getElementById("menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuBtn) {
  menuBtn.addEventListener("click", () => {
    if (!mainNav) return;
    const isOpen = mainNav.style.display === "block";
    mainNav.style.display = isOpen ? "none" : "block";
    menuBtn.textContent = isOpen ? "☰" : "✕";
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      mainNav.style.display = "";
      menuBtn.textContent = "☰";
    }
  });
}

function closeMobileNav() {
  if (window.innerWidth < 700 && mainNav) {
    mainNav.style.display = "none";
    if (menuBtn) menuBtn.textContent = "☰";
  }
}

/* Accessibility: focus outlines for keyboard users */
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") document.body.classList.add("show-focus-outline");
});
document.addEventListener("mousedown", () => {
  document.body.classList.remove("show-focus-outline");
});
