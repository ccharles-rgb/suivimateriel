const URL_FORM_SORTIE = "https://app.notion.com/p/39335c74b4be8089bd7fd56004d1f356?pvs=106";
const URL_FORM_RETOUR = "https://app.notion.com/p/39335c74b4be8015afe2db619438e3c2?pvs=106";
const URL_FORM_PROBLEME = "https://app.notion.com/p/39335c74b4be806286abc0346dbf6650?pvs=106";
const URL_NOTION_MATERIEL = "https://app.notion.com/p/Mat-riel-39335c74b4be80f5ac3dd50b5de707cd?source=copy_link";
const URL_NOTION_MOUVEMENTS = "https://app.notion.com/p/39335c74b4be80d4b4f3ce150c01cea3?v=39335c74b4be80cabff2000c2272c794&source=copy_link";

const liens = {
  sortie: URL_FORM_SORTIE,
  retour: URL_FORM_RETOUR,
  probleme: URL_FORM_PROBLEME,
  materiel: URL_NOTION_MATERIEL,
  mouvements: URL_NOTION_MOUVEMENTS
};

function ouvrirLien(cle) {
  const url = liens[cle];

  if (!url) {
    return;
  }

  window.open(url, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-link]").forEach((button) => {
  button.addEventListener("click", () => ouvrirLien(button.dataset.link));
});
