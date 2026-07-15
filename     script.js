// =========================
// ELITE BAR - SCRIPT.JS
// =========================

// Highlight the active navigation link
const currentPage = window.location.pathname.split("/").pop();

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage || (currentPage === "" && linkPage === "index.html")) {
        link.style.color = "#d4af37";
        link.style.fontWeight = "bold";
    }
});

// Smooth fade-in animation
const cards = document.querySelectorAll(".card");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
});

cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(40px)";
    card.style.transition = "all 0.8s ease";
    observer.observe(card);
});

// Reservation & Contact Forms
const forms = document.querySelectorAll("form");

forms.forEach(form => {
    form.addEventListener("submit", function(e){
        e.preventDefault();

        alert("✅ Thank you! Your request has been received.");

        form.reset();
    });
});

// Welcome Message
window.onload = function(){
    console.log("Welcome to Elite Bar");
};