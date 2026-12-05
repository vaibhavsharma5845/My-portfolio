/* DARK AND LIGHT MODE */

const themeButton = document.getElementById("theme-toggle");

themeButton.addEventListener("click", function () {

    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeButton.textContent = "🌙";
    } else {
        themeButton.textContent = "☀️";
    }

});


/* MOBILE MENU */

const menuButton = document.getElementById("menu-toggle");

const navLinks = document.getElementById("navLinks");

menuButton.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


/* CLOSE MENU AFTER CLICKING A LINK */

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


/* CONTACT FORM DEMO */

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = document.getElementById("name").value;

    document.getElementById("form-status").textContent =
        "Thank you, " + name + "! Your demo message was submitted.";

    contactForm.reset();

});