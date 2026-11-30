
// Personal Portfolio Website
// Contact Form Functionality

const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        formStatus.textContent =
            "Thank you! Your form has been validated successfully. " +
            "This is a demonstration, so no message has been sent.";

        contactForm.reset();

    });

    contactForm.addEventListener("input", function() {

        formStatus.textContent = "";

    });

}
