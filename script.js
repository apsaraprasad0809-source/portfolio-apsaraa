// Apsara Prasad portfolio interactivity — plain JavaScript

// Mobile navigation open/close
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

// Close mobile menu after clicking a navigation link
document.querySelectorAll(".nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Light/dark theme toggle. The site starts in dark mode.
const themeToggle = document.getElementById("theme-toggle");
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const lightModeIsOn = document.body.classList.contains("light-theme");
  themeToggle.textContent = lightModeIsOn ? "☾" : "☼";
  themeToggle.setAttribute("aria-label", lightModeIsOn ? "Switch to dark theme" : "Switch to light theme");
});

// Typing effect in the hero introduction
const typingText = document.getElementById("typing-text");
const phrases = ["learning to code.", "building new ideas.", "growing every day."];
let phraseIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeWords() {
  const currentPhrase = phrases[phraseIndex];

  if (deleting) {
    characterIndex--;
  } else {
    characterIndex++;
  }

  typingText.textContent = currentPhrase.substring(0, characterIndex);

  let delay = deleting ? 55 : 95;
  if (!deleting && characterIndex === currentPhrase.length) {
    deleting = true;
    delay = 1300;
  } else if (deleting && characterIndex === 0) {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 350;
  }

  setTimeout(typeWords, delay);
}
typeWords();

// Reveal elements as they enter the viewport
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("in-view");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach((element) => revealObserver.observe(element));

// Highlight the navigation item for the section currently in view
const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-link");
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navItems.forEach((item) => {
        item.classList.toggle("active", item.getAttribute("href") === "#" + entry.target.id);
      });
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });

sections.forEach((section) => sectionObserver.observe(section));

// Back-to-top button
const backToTop = document.getElementById("back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 450);
});
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Certificate preview modal
const certificateModal = document.getElementById("certificate-modal");
const modalTitle = document.getElementById("modal-title");
const modalClose = document.getElementById("modal-close");
const modalOk = document.getElementById("modal-ok");

document.querySelectorAll(".cert-preview").forEach((button) => {
  button.addEventListener("click", () => {
    modalTitle.textContent = button.dataset.cert;
    certificateModal.classList.add("open");
  });
});

function closeModal() {
  certificateModal.classList.remove("open");
}
modalClose.addEventListener("click", closeModal);
modalOk.addEventListener("click", closeModal);
certificateModal.addEventListener("click", (event) => {
  if (event.target === certificateModal) closeModal();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeModal();
});

// Contact form validation only. There is no server connection, so this does not send email.
const contactForm = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("form-name").value.trim();
  const email = document.getElementById("form-email").value.trim();
  const subject = document.getElementById("form-subject").value.trim();
  const message = document.getElementById("form-message").value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!name || !email || !subject || !message) {
    formStatus.textContent = "Please fill in every field.";
    return;
  }

  if (!emailPattern.test(email)) {
    formStatus.textContent = "Please enter a valid email address.";
    return;
  }

  formStatus.textContent = "Form looks good! This demo does not send messages. Add a backend or email service to enable sending.";
  contactForm.reset();
});

// Automatically update the copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Project and proof links marked with # are intentionally placeholders.
// Replace them with your own GitHub repositories, demos or certificate links.
