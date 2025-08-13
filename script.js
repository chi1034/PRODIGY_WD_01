// Change navbar background when scrolling
window.addEventListener("scroll", function () {
    const nav = document.querySelector("nav");
    nav.classList.toggle("scrolled", window.scrollY > 50);
});

// Add smooth fade-in on page load
window.addEventListener("load", function () {
    document.body.classList.add("loaded");
});

