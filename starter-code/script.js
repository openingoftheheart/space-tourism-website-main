const navLinks = document.querySelector(".nav-links");
const navToggle = document.querySelector(".mobile-nav-toggle");




  navToggle.addEventListener("click", () => {
    const visibility = navLinks.getAttribute("data-visible");


    if (visibility === "false") {
        navLinks.setAttribute("data-visible", true);
        navToggle.setAttribute("aria-expanded", true);
    } else if (visibility === "true") {
        navLinks.setAttribute("data-visible", false)
        navToggle.setAttribute("aria-expanded", false)
    }
  });