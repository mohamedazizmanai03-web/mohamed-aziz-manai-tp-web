const themeToggle = document.getElementById("theme-toggle");
const backToTop = document.getElementById("back-to-top");
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("form-feedback");
const fills = document.querySelectorAll(".fill");

if (localStorage.getItem("cv-theme") === "dark") {
  document.body.classList.add("dark");
  themeToggle.textContent = "Mode clair";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("cv-theme", isDark ? "dark" : "light");
  themeToggle.textContent = isDark ? "Mode clair" : "Mode sombre";
});

backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

window.addEventListener("load", () => {
  fills.forEach((bar) => {
    bar.style.width = `${bar.dataset.level}%`;
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = document.getElementById("nom").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (nom.length < 2) {
    feedback.textContent = "Veuillez saisir un nom valide (au moins 2 caractères).";
    return;
  }
  if (!email.includes("@") || !email.includes(".")) {
    feedback.textContent = "Veuillez saisir une adresse e-mail valide.";
    return;
  }
  if (message.length < 10) {
    feedback.textContent = "Le message doit contenir au moins 10 caractères.";
    return;
  }

  feedback.textContent = "Message validé avec succès (formulaire côté client).";
  contactForm.reset();
});

