// =========================================================
// 1. FITUR DARK / LIGHT MODE
// =========================================================
const themeToggle = document.getElementById("themeToggle");
const htmlEl = document.documentElement;

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-theme", nextTheme);
    themeToggle.textContent = nextTheme === "dark" ? "☀️" : "🌙";
  });
}

// =========================================================
// 2. MENU NAVIGASI MOBILE
// =========================================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// =========================================================
// 3. SIMULASI FORM KONTAK
// =========================================================
const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

if (contactForm && formFeedback) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const dict = translations[currentLang] || translations.id;
    formFeedback.textContent = dict.feedback_sent(name);
    contactForm.reset();
  });
}