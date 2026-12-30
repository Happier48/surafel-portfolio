// ===================================
// SURAFEL AKLILU - PORTFOLIO JAVASCRIPT
// ===================================

// Welcome message
console.log("Welcome to Surafel's Engineering Portfolio!");

// Navigation links
const navLinks = document.querySelectorAll(".nav-links a");

// Highlight active navigation link
navLinks.forEach((link) => {
  link.addEventListener("click", function () {
    navLinks.forEach((item) => {
      item.classList.remove("active");
    });

    this.classList.add("active");
  });
});

// Update footer year automatically
const footer = document.querySelector("footer p");

if (footer) {
  footer.innerHTML =
    "© " + new Date().getFullYear() + " Surafel Aklilu. Engineering Portfolio.";
}

// ===================================
// MOBILE HAMBURGER NAVIGATION
// ===================================

const menuToggle = document.querySelector(".menu-toggle");
const mobileNav = document.querySelector(".nav-links");

if (menuToggle && mobileNav) {
  // Open and close mobile menu
  menuToggle.addEventListener("click", () => {
    const isOpen = mobileNav.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close menu after selecting a section
  mobileNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mobileNav.classList.remove("active");

      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
