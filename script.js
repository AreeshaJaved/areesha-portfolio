// Contact Form
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("formMessage").innerText =
        "Thank you! Your form is submitted.";

    contactForm.reset();
});