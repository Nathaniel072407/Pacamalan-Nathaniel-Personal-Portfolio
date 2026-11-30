// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => navLinks.classList.remove("active"));
});

// Contact form: sends messages through FormSubmit
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const name = document.getElementById("visitorName").value.trim();
    const email = document.getElementById("visitorEmail").value.trim();
    const message = document.getElementById("visitorMessage").value.trim();
    const ownerEmail = "xnathaniel8888x@gmail.com";
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const contactStatus = document.getElementById("contactStatus");

    submitButton.disabled = true;
    contactStatus.textContent = "Sending your message...";

    try {
        const response = await fetch(`https://formsubmit.co/ajax/${ownerEmail}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json"
            },
            body: JSON.stringify({
                name,
                email,
                message,
                _subject: `Portfolio Contact from ${name}`
            })
        });

        let result;
        try {
            result = await response.json();
        } catch {
            throw new Error("The email service returned an invalid response. Please try again later.");
        }

        if (!response.ok || (result.success !== "true" && result.success !== true)) {
            throw new Error(result.message || "The email service could not accept your message.");
        }

        contactForm.reset();
        contactStatus.textContent = "Message submitted. If this is your first submission, check the portfolio owner's inbox for FormSubmit's activation email and confirm it.";
    } catch (error) {
        contactStatus.textContent = error instanceof Error
            ? `Message not sent: ${error.message}`
            : "Message not sent. Please try again later.";
    } finally {
        submitButton.disabled = false;
    }
});
