/* =========================================
   CR7 LEGACY WEBSITE JAVASCRIPT
========================================= */


/* ---------- MOBILE MENU ---------- */

function toggleMenu() {

    const nav = document.querySelector(".navbar nav");

    nav.classList.toggle("active");

}


/* Close mobile menu when a link is clicked */

const navLinks = document.querySelectorAll(".navbar nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        document
            .querySelector(".navbar nav")
            .classList.remove("active");

    });

});


/* ---------- NAVBAR SCROLL EFFECT ---------- */

window.addEventListener("scroll", function() {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 80) {

        navbar.style.background = "rgba(0, 0, 0, 0.97)";

    } else {

        navbar.style.background = "rgba(0, 0, 0, 0.88)";

    }

});


/* ---------- SCROLL REVEAL ---------- */

const revealElements = document.querySelectorAll(
    ".section-title, .about-container, .timeline-item, .achievement-card, .gallery-item, .motivation-content"
);


const observer = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },

    {
        threshold: 0.15
    }

);


revealElements.forEach(function(element) {

    element.classList.add("reveal");

    observer.observe(element);

});


/* ---------- GOLD CURSOR TRAIL ---------- */

document.addEventListener("mousemove", function(event) {

    const dot = document.createElement("div");

    dot.className = "cursor-dot";

    dot.style.left = event.clientX + "px";

    dot.style.top = event.clientY + "px";

    document.body.appendChild(dot);


    setTimeout(function() {

        dot.remove();

    }, 500);

});


/* ---------- CURRENT YEAR ---------- */

const yearElement = document.querySelector(".copyright");

if (yearElement) {

    const currentYear = new Date().getFullYear();

    yearElement.innerHTML =
        " CR7 LEGACY • MADE BY DEEP";

}