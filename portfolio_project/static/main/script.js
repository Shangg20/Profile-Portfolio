document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const headerEl = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section[id]");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  const THEME_KEY = "atb_portfolio_theme";

  // 1. Dark / Light Theme Persistence
  function setTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
      );
    }
  }

  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  setTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme = htmlEl.getAttribute("data-theme");
      setTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // 2. Subtle Header Border on Scroll & Active Nav Link
  function onScroll() {
    if (headerEl) {
      headerEl.classList.toggle("scrolled", window.scrollY > 12);
    }

    let currentId = "";
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      const hrefId = link.getAttribute("href").replace("#", "");
      link.classList.toggle("active", hrefId === currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // 3. Contact Form Validation & Alert Feedback
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("name");
      const emailInput = document.getElementById("email");
      const messageInput = document.getElementById("message");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!name || !email || !message) {
        formFeedback.hidden = false;
        formFeedback.textContent = "Please fill in your name, email address, and project details.";
        return;
      }

      if (!emailValid) {
        formFeedback.hidden = false;
        formFeedback.textContent = "Please enter a valid email address.";
        return;
      }

      alert(`Thank you, ${name}! Your message has been received.`);
      formFeedback.hidden = false;
      formFeedback.textContent = `Message received from ${name} (${email}). Thank you for reaching out.`;
      contactForm.reset();
    });
  }
});