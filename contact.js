const contactForm = document.querySelector(".contact-form");
const contactStatus = document.querySelector(".contact-status");

contactForm?.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = contactForm.querySelector("button[type='submit']");
    const formData = new FormData(contactForm);
    const payload = {
        name: formData.get("name"),
        email: formData.get("email"),
        message: formData.get("message")
    };

    if (SUPABASE_URL.includes("PASTE_") || SUPABASE_ANON_KEY.includes("PASTE_")) {
        contactStatus.textContent = "Connect Supabase in supabase-config.js before sending.";
        contactStatus.className = "contact-status error";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";
    contactStatus.textContent = "";
    contactStatus.className = "contact-status";

    try {
        const response = await fetch(`${SUPABASE_URL}/rest/v1/contact_messages`, {
            method: "POST",
            headers: {
                apikey: SUPABASE_ANON_KEY,
                Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
                "Content-Type": "application/json",
                Prefer: "return=minimal"
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error("Unable to save message");
        }

        contactForm.reset();
        contactStatus.textContent = "Thanks, your message has been sent.";
        contactStatus.className = "contact-status success";
    } catch (error) {
        contactStatus.textContent = "Something went wrong. Please try again or email me directly.";
        contactStatus.className = "contact-status error";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message →";
    }
});
