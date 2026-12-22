const REGISTRATION_FORM_URL = "https://forms.cloud.microsoft/r/HAbFLvFg02?origin=lprLink";

const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#mainNav");
const registerButton = document.querySelector("#registerBtn");
const faqButtons = document.querySelectorAll(".faq-question");
const currentYear = document.querySelector("#currentYear");

if (registerButton) {
  registerButton.addEventListener("click", () => {
    window.open(REGISTRATION_FORM_URL, "_blank", "noopener,noreferrer");
  });
}

if (menuToggle && mainNav) {
  const closeMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "فتح القائمة");
    mainNav.classList.remove("is-open");
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    menuToggle.setAttribute("aria-label", isExpanded ? "فتح القائمة" : "إغلاق القائمة");
    mainNav.classList.toggle("is-open", !isExpanded);
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

faqButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const isExpanded = button.getAttribute("aria-expanded") === "true";
    const answer = document.getElementById(button.getAttribute("aria-controls"));

    if (!answer) return;

    button.setAttribute("aria-expanded", String(!isExpanded));
    answer.hidden = isExpanded;
  });
});

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}
