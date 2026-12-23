// Portfolio welcome message
console.log("Welcome to Surafel's Engineering Portfolio!");

// Highlight navigation links
const navLinks = document.querySelectorAll(".nav-links a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        this.classList.add("active");
    });
});

// Current year in footer
const footer = document.querySelector("footer p");

if (footer) {
    footer.innerHTML =
        "© " + new Date().getFullYear() +
        " Surafel Aklilu. Engineering Portfolio.";
}
