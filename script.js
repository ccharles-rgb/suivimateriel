const URL_FORM_SORTIE = "https://example.com/formulaire-sortie";
const URL_FORM_RETOUR = "https://example.com/formulaire-retour";
const URL_FORM_PROBLEME = "https://example.com/formulaire-probleme";
const URL_NOTION_MATERIEL = "https://example.com/notion-materiel";
const URL_NOTION_MOUVEMENTS = "https://example.com/notion-mouvements";

const materiels = [
  { nom: "Visseuse Hilti", statut: "Disponible au d\u00e9p\u00f4t" },
  { nom: "Boulonneuse", statut: "Sortie chantier B" },
  { nom: "Perforateur SDS", statut: "SAV \u00e0 contr\u00f4ler" },
  { nom: "Laser rotatif", statut: "Disponible au d\u00e9p\u00f4t" }
];

const liens = {
  sortie: URL_FORM_SORTIE,
  retour: URL_FORM_RETOUR,
  probleme: URL_FORM_PROBLEME,
  materiel: URL_NOTION_MATERIEL,
  mouvements: URL_NOTION_MOUVEMENTS
};

const searchPanel = document.querySelector("#searchPanel");
const searchInput = document.querySelector("#searchInput");
const equipmentList = document.querySelector("#equipmentList");
const closeSearch = document.querySelector("#closeSearch");

function ouvrirLien(cle) {
  const url = liens[cle];

  if (!url) {
    return;
  }

  window.open(url, "_blank", "noopener,noreferrer");
}

function afficherRecherche() {
  searchPanel.hidden = false;
  afficherMateriels("");
  searchInput.focus();
  searchPanel.scrollIntoView({ behavior: "smooth", block: "start" });
}

function afficherMateriels(terme) {
  const recherche = terme.trim().toLowerCase();
  const resultats = materiels.filter((materiel) =>
    materiel.nom.toLowerCase().includes(recherche)
  );

  equipmentList.innerHTML = "";

  if (resultats.length === 0) {
    const item = document.createElement("li");
    item.innerHTML = "<strong>Aucun r\u00e9sultat</strong><span>Essayez un autre mot-cl\u00e9.</span>";
    equipmentList.appendChild(item);
    return;
  }

  resultats.forEach((materiel) => {
    const item = document.createElement("li");
    item.innerHTML = `<strong>${materiel.nom}</strong><span>${materiel.statut}</span>`;
    equipmentList.appendChild(item);
  });
}

document.querySelectorAll("[data-link]").forEach((button) => {
  button.addEventListener("click", () => ouvrirLien(button.dataset.link));
});

document.querySelector("[data-action='search']").addEventListener("click", afficherRecherche);

closeSearch.addEventListener("click", () => {
  searchPanel.hidden = true;
  searchInput.value = "";
});

searchInput.addEventListener("input", (event) => {
  afficherMateriels(event.target.value);
});
