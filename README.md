# Suivi materiel chantier

Petite application web statique pour tester une interface terrain de suivi de materiel avec Notion et GitHub Pages.

## Fichiers

- `index.html` : structure de la page
- `style.css` : design mobile-first
- `script.js` : liens Notion/Formulaires et recherche de test

## Modifier les liens

Ouvrez `script.js`, puis remplacez les valeurs en haut du fichier :

```js
const URL_FORM_SORTIE = "https://example.com/formulaire-sortie";
const URL_FORM_RETOUR = "https://example.com/formulaire-retour";
const URL_FORM_PROBLEME = "https://example.com/formulaire-probleme";
const URL_NOTION_MATERIEL = "https://example.com/notion-materiel";
const URL_NOTION_MOUVEMENTS = "https://example.com/notion-mouvements";
```

Vous pouvez utiliser des liens vers des formulaires Notion, Tally, Google Forms, Fillout ou toute autre page web.

## Modifier la liste de test

Dans `script.js`, modifiez le tableau `materiels` :

```js
const materiels = [
  { nom: "Visseuse Hilti", statut: "Disponible au depot" },
  { nom: "Boulonneuse", statut: "Sortie chantier B" }
];
```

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

La page ne stocke aucune donnee. Elle sert de tableau d'acces rapide pour ouvrir les formulaires et bases Notion. Les donnees reelles restent dans Notion.
