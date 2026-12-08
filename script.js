// NexusTech landing page interactions
document.getElementById("year").textContent = new Date().getFullYear();

// Collapse mobile menu after navigating to a page section
const navMenu = document.getElementById("navMenu");
document
  .querySelectorAll("#navMenu .nav-link, #navMenu .btn")
  .forEach((item) => {
    item.addEventListener("click", () => {
      if (navMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
      }
    });
  });

// Update active navigation item while scrolling
const pageSections = document.querySelectorAll("main[id], section[id]");
const pageLinks = document.querySelectorAll(".navbar .nav-link[href^='#']");
function updateActiveLink() {
  let activeId = "home";
  pageSections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 150) activeId = section.id;
  });
  pageLinks.forEach((link) => {
    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${activeId}`,
    );
  });
}
window.addEventListener("scroll", updateActiveLink);
updateActiveLink();

// Dark / light theme toggle; remembers the user's choice
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const themeLabel = themeToggle.querySelector(".theme-label");

function applyTheme(theme) {
  const isLight = theme === "light";
  document.body.classList.toggle("light-mode", isLight);
  themeIcon.className = isLight ? "bi bi-moon-fill" : "bi bi-sun-fill";
  themeLabel.textContent = isLight ? "Dark mode" : "Light mode";
  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Switch to dark mode" : "Switch to light mode",
  );
  localStorage.setItem("nexustech-theme", theme);
}

applyTheme(localStorage.getItem("nexustech-theme") || "dark");
themeToggle.addEventListener("click", () => {
  applyTheme(document.body.classList.contains("light-mode") ? "dark" : "light");
});
