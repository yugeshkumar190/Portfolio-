// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
    navLinks.classList.toggle("open", !isOpen);
  });

  // Close the mobile menu after a navigation link is selected.
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    });
  });

  // Close the menu if the screen becomes wider than the mobile breakpoint.
  window.addEventListener("resize", () => {
    if (window.innerWidth > 700) {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");
    }
  });
}

// Contact form validation (front-end demo only; no email is sent).
const contactForm = document.getElementById("contactForm");

if (contactForm) {
  const fields = {
    name: {
      input: document.getElementById("name"),
      error: document.getElementById("nameError"),
      message: "Please enter your name."
    },
    email: {
      input: document.getElementById("email"),
      error: document.getElementById("emailError"),
      message: "Please enter a valid email address."
    },
    subject: {
      input: document.getElementById("subject"),
      error: document.getElementById("subjectError"),
      message: "Please enter a subject."
    },
    message: {
      input: document.getElementById("message"),
      error: document.getElementById("messageError"),
      message: "Please enter your message."
    }
  };

  function validateField(key) {
    const field = fields[key];
    const value = field.input.value.trim();
    let isValid = value.length > 0;

    if (key === "email" && isValid) {
      isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    }

    field.input.classList.toggle("invalid", !isValid);
    field.input.setAttribute("aria-invalid", String(!isValid));
    field.error.textContent = isValid ? "" : field.message;
    return isValid;
  }

  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener("input", () => validateField(key));
    fields[key].input.addEventListener("blur", () => validateField(key));
  });

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const results = Object.keys(fields).map(validateField);
    const allValid = results.every(Boolean);

    if (!allValid) {
      const firstInvalid = Object.values(fields).find(
        (field) => field.input.getAttribute("aria-invalid") === "true"
      );
      if (firstInvalid) firstInvalid.input.focus();
      return;
    }

    document.getElementById("formStatus").textContent =
      "Thanks! Your form passed validation. This demo does not send messages.";
    alert("Form submitted successfully! (Demo only — no message was sent.)");
    contactForm.reset();

    Object.values(fields).forEach((field) => {
      field.input.classList.remove("invalid");
      field.input.setAttribute("aria-invalid", "false");
      field.error.textContent = "";
    });
  });
}

// Keep the footer year current.
const yearElement = document.getElementById("currentYear");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
