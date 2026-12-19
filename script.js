
// ======================================
// INFINEX WEBSITE JAVASCRIPT
// ======================================


// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");

const navLinks = document.getElementById("navLinks");


menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    menuBtn.textContent =
        navLinks.classList.contains("active")
            ? "✕"
            : "☰";

});


// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.textContent = "☰";

    });

});


// CONTACT FORM


   
// Initialize EmailJS

emailjs.init({
    publicKey: "YOUR_PUBLIC_KEY"
});


// Contact form

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const sendBtn = document.getElementById("sendBtn");


contactForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    sendBtn.disabled = true;
    sendBtn.textContent = "Sending...";

    const templateParams = {
        from_name: document.getElementById("name").value,
        from_email: document.getElementById("email").value,
        subject: document.getElementById("subject").value,
        message: document.getElementById("message").value
    };

    try {

        await emailjs.send(
            "YOUR_SERVICE_ID",
            "YOUR_TEMPLATE_ID",
            templateParams
        );

        formMessage.textContent =
            "Thank you! Your enquiry has been sent successfully.";

        contactForm.reset();

    } catch (error) {

        console.error("Email error:", error);

        formMessage.textContent =
            "Unable to send your message. Please try again.";

    } finally {

        sendBtn.disabled = false;
        sendBtn.textContent = "Send Message →";

    }

});



// SCROLL REVEAL ANIMATION

const observer = new IntersectionObserver(

    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


document.querySelectorAll(

    ".about, .services, .contact, " +
    ".highlight-card, .service-card"

).forEach(element => {

    element.classList.add("reveal");

    observer.observe(element);

});


// NAVIGATION SCROLL EFFECT

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.boxShadow =
            "0 5px 25px rgba(0, 217, 255, 0.08)";

    } else {

        header.style.boxShadow = "none";

    }

});
