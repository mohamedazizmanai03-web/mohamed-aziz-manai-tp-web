const menuBtn = document.getElementById("menu-btn");
const navMenu = document.getElementById("nav-menu");
const resaForm = document.getElementById("resa-form");
const resaMessage = document.getElementById("resa-message");

menuBtn.addEventListener("click", () => {
  const isOpen = navMenu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

resaForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const nom = document.getElementById("client-nom").value.trim();
  const date = document.getElementById("client-date").value;
  const personnes = Number(document.getElementById("client-personnes").value);

  if (!nom) {
    resaMessage.textContent = "Veuillez indiquer votre nom.";
    return;
  }
  if (!date) {
    resaMessage.textContent = "Veuillez choisir une date de réservation.";
    return;
  }
  if (!Number.isInteger(personnes) || personnes < 1 || personnes > 12) {
    resaMessage.textContent = "Le nombre de personnes doit être entre 1 et 12.";
    return;
  }

  resaMessage.textContent = `Réservation confirmée pour ${nom} (${personnes} pers., le ${date}).`;
  resaForm.reset();
});
