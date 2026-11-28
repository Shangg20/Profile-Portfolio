document.addEventListener("DOMContentLoaded", () => {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = themeToggle ? themeToggle.querySelector(".theme-icon") : null;
  const headerEl = document.querySelector(".site-header");
  const navLinks = document.querySelectorAll(".nav-links a");
  const sections = document.querySelectorAll("main section[id]");
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  const successDialog = document.getElementById("successDialog");
  const successTitle = document.getElementById("successTitle");
  const successMessage = document.getElementById("successMessage");
  const closeSuccessDialog = document.getElementById("closeSuccessDialog");
  let successDialogTimer;

  const THEME_KEY = "atb_portfolio_theme";

  // 1. Dark / Light Theme Persistence
  function setTheme(theme) {
    const isDark = theme === "dark";
    htmlEl.setAttribute("data-theme", isDark ? "dark" : "light");
    localStorage.setItem(THEME_KEY, isDark ? "dark" : "light");

    if (themeIcon) {
      themeIcon.textContent = isDark ? "☀" : "◐";
    }

    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(isDark));
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      themeToggle.setAttribute(
        "title",
        isDark ? "Switch to light mode" : "Switch to dark mode"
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

  // 3. Contact Form Validation & Success Dialog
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

      formFeedback.hidden = true;
      successTitle.textContent = `Thank you, ${name}!`;
      successMessage.textContent = "Your message has been received. I'll be in touch soon.";
      successDialog.showModal();
      successDialogTimer = window.setTimeout(() => {
        if (successDialog.open) {
          successDialog.close();
        }
      }, 3000);
      contactForm.reset();
    });
  }

  if (successDialog && closeSuccessDialog) {
    closeSuccessDialog.addEventListener("click", () => successDialog.close());
    successDialog.addEventListener("close", () => {
      window.clearTimeout(successDialogTimer);
      contactForm.querySelector('[type="submit"]').focus();
    });
  }
});
