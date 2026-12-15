const unitesParCategorie = {
  longueur: {
    base: "m",
    unites: [
      { code: "km", nom: "Kilomètre (km)", facteur: 1000 },
      { code: "m", nom: "Mètre (m)", facteur: 1 },
      { code: "cm", nom: "Centimètre (cm)", facteur: 0.01 },
      { code: "mm", nom: "Millimètre (mm)", facteur: 0.001 }
    ]
  },
  masse: {
    base: "kg",
    unites: [
      { code: "kg", nom: "Kilogramme (kg)", facteur: 1 },
      { code: "g", nom: "Gramme (g)", facteur: 0.001 },
      { code: "mg", nom: "Milligramme (mg)", facteur: 0.000001 },
      { code: "lb", nom: "Livre (lb)", facteur: 0.45359237 }
    ]
  },
  temperature: {
    base: null,
    unites: [
      { code: "C", nom: "Celsius (°C)" },
      { code: "F", nom: "Fahrenheit (°F)" },
      { code: "K", nom: "Kelvin (K)" }
    ]
  }
};

const categorieSelect = document.querySelector("#categorie");
const valeurInput = document.querySelector("#valeur");
const departSelect = document.querySelector("#unite-depart");
const arriveeSelect = document.querySelector("#unite-arrivee");
const btnInverser = document.querySelector("#btn-inverser");
const erreurEl = document.querySelector("#message-erreur");
const resultatEl = document.querySelector("#resultat");

function remplirUnites() {
  const cat = categorieSelect.value;
  const liste = unitesParCategorie[cat].unites;

  departSelect.innerHTML = "";
  arriveeSelect.innerHTML = "";

  liste.forEach((unite) => {
    const optDepart = document.createElement("option");
    optDepart.value = unite.code;
    optDepart.textContent = unite.nom;
    departSelect.appendChild(optDepart);

    const optArrivee = document.createElement("option");
    optArrivee.value = unite.code;
    optArrivee.textContent = unite.nom;
    arriveeSelect.appendChild(optArrivee);
  });

  if (liste.length > 1) {
    arriveeSelect.selectedIndex = 1;
  }

  mettreAJourConversion();
}

function convertirTemperature(valeur, de, vers) {
  if (de === vers) {
    return valeur;
  }

  let celsius;
  if (de === "C") {
    celsius = valeur;
  } else if (de === "F") {
    celsius = ((valeur - 32) * 5) / 9;
  } else if (de === "K") {
    celsius = valeur - 273.15;
  }

  if (vers === "C") {
    return celsius;
  }
  if (vers === "F") {
    return (celsius * 9) / 5 + 32;
  }
  if (vers === "K") {
    return celsius + 273.15;
  }

  return valeur;
}

function convertirStandard(valeur, categorie, de, vers) {
  if (de === vers) {
    return valeur;
  }

  const liste = unitesParCategorie[categorie].unites;
  const uniteDepart = liste.find((u) => u.code === de);
  const uniteArrivee = liste.find((u) => u.code === vers);

  const valeurEnBase = valeur * uniteDepart.facteur;
  return valeurEnBase / uniteArrivee.facteur;
}

function arrondir(nombre) {
  return Math.round(nombre * 10000) / 10000;
}

function mettreAJourConversion() {
  const texteValeur = valeurInput.value.trim();

  if (texteValeur === "") {
    erreurEl.textContent = "";
    resultatEl.textContent = "Entrez une valeur pour voir le résultat.";
    return;
  }

  const valeur = Number(texteValeur);
  if (!Number.isFinite(valeur)) {
    erreurEl.textContent = "Erreur : veuillez saisir un nombre valide.";
    resultatEl.textContent = "-";
    return;
  }

  const cat = categorieSelect.value;
  const de = departSelect.value;
  const vers = arriveeSelect.value;

  if (cat === "temperature" && de === "K" && valeur < 0) {
    erreurEl.textContent = "Erreur : la température en Kelvin ne peut pas être négative.";
    resultatEl.textContent = "-";
    return;
  }

  erreurEl.textContent = "";

  const brut =
    cat === "temperature"
      ? convertirTemperature(valeur, de, vers)
      : convertirStandard(valeur, cat, de, vers);

  const resultatFinal = arrondir(brut);
  resultatEl.textContent = `${arrondir(valeur)} ${de} = ${resultatFinal} ${vers}`;
}

function inverserUnites() {
  const ancienDepart = departSelect.value;
  departSelect.value = arriveeSelect.value;
  arriveeSelect.value = ancienDepart;
  mettreAJourConversion();
}

categorieSelect.addEventListener("change", remplirUnites);
valeurInput.addEventListener("input", mettreAJourConversion);
departSelect.addEventListener("change", mettreAJourConversion);
arriveeSelect.addEventListener("change", mettreAJourConversion);
btnInverser.addEventListener("click", inverserUnites);

remplirUnites();
