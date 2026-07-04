# Suivi materiel chantier

Petite application web statique servant d'interface terrain pour un suivi de materiel gere dans Notion.

## Fichiers

- `index.html` : structure de la page
- `style.css` : design mobile-first
- `script.js` : liens Notion/Formulaires

## Modifier les liens

Ouvrez `script.js`, puis remplacez les valeurs en haut du fichier :

```js
const URL_FORM_SORTIE = "COLLER_LE_LIEN_FORMULAIRE_SORTIE";
const URL_FORM_RETOUR = "COLLER_LE_LIEN_FORMULAIRE_RETOUR";
const URL_FORM_PROBLEME = "COLLER_LE_LIEN_FORMULAIRE_SAV";
const URL_NOTION_MATERIEL = "COLLER_LE_LIEN_BASE_MATERIEL";
const URL_NOTION_MOUVEMENTS = "COLLER_LE_LIEN_BASE_MOUVEMENTS";
```

Vous pouvez utiliser des liens vers des formulaires Notion, Tally, Google Forms, Fillout ou toute autre page web.

## Mettre le site sur GitHub Pages

1. Creez un depot GitHub.
2. Ajoutez les fichiers `index.html`, `style.css`, `script.js` et `README.md` a la racine du depot.
3. Dans GitHub, ouvrez `Settings`.
4. Allez dans `Pages`.
5. Dans `Build and deployment`, choisissez `Deploy from a branch`.
6. Selectionnez la branche `main` et le dossier `/root`.
7. Enregistrez.

GitHub donnera ensuite une adresse du type :

```text
https://votre-utilisateur.github.io/nom-du-depot/
```

## Utilisation

La page ne stocke aucune donnee. Elle sert de tableau d'acces rapide pour ouvrir les formulaires et bases Notion. Les donnees restent dans Notion.
