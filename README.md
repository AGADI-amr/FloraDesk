# FloraDesk

**FloraDesk** est une application web de gestion intelligente d'inventaire pour pépinière. Elle remplace le suivi des stocks sur papier par une interface numérique, et aide l'équipe à adapter l'arrosage grâce à la météo en temps réel.

Le projet est développé en **100 % Vanilla JS** (sans framework), dans le cadre d'un projet Front-End de 5 jours.

**Démo en ligne :** [https://floradesk-orpin.vercel.app/]

---

## Contexte et problématique

La pépinière suit encore ses stocks sur papier, ce qui provoque :

- des erreurs de comptage ;
- des ruptures de stock imprévues ;
- une difficulté à anticiper l'arrosage selon les conditions climatiques locales.

**Objectif :** digitaliser l'inventaire quotidien et fournir des indicateurs fiables ainsi que des conseils d'entretien basés sur la météo.

---

## Fonctionnalités

### Tableau de bord (KPIs)

Indicateurs calculés dynamiquement avec `reduce` et `filter` :

- nombre de références en stock (espèces dont la quantité est supérieure à 0) ;
- quantité globale d'unités ;
- valeur financière totale du stock (en DH).

### Météo de la pépinière

- Recherche d'une ville (ex. Rabat, Casablanca, Agadir, Marrakech, Meknès…).
- Affichage de la température, de la vitesse du vent, des précipitations et d'une description en français.
- Conseil d'entretien selon la pluie.
- Indicateur de chargement, bouton désactivé pendant la requête, et message d'erreur clair si la ville est introuvable ou si le réseau échoue (`try / catch / finally`).

### Gestion de l'inventaire (CRUD)

- Chargement initial depuis le fichier `plants.json` avec `fetch` et `async / await`.
- Grille responsive de cartes, sans rechargement de page.
- **Ajout** et **modification** via une modale, avec validation par Regex (nom, prix, quantité, URL de l'image, catégorie, exposition, arrosage).
- **Suppression** avec fenêtre de confirmation.
- **Alerte stock critique :** la quantité s'affiche en rouge lorsque le stock est faible.

### Recherche, filtres et tri

- Recherche textuelle par nom commun ou scientifique.
- Filtre par catégorie (Plante d'intérieur, Aromatique, Arbre fruitier, Succulente).
- Tri par nom (A-Z / Z-A), prix (croissant / décroissant) et quantité.
- État vide affiché lorsqu'aucune plante ne correspond.

---

## Technologies utilisées

| Technologie | Usage |
|---|---|
| HTML5 | Structure sémantique et accessible |
| Tailwind CSS (CDN) | Mise en forme et responsive |
| Font Awesome | Icônes |
| JavaScript ES6+ (modules) | Logique, DOM, CRUD, validation |
| JSON | Source de données (`plants.json`) |
| [Open-Meteo](https://open-meteo.com/) | API météo et géocodage, gratuite et sans clé |
| Git / GitHub | Versioning et suivi du projet |

---

## Structure du projet

```text
FloraDesk/
├── html/
│   └── index.html
├── css/
│   └── style.css
├── data/
│   └── plants.json
└── js/
    ├── main.js                  # Point d'entrée
    ├── composants/              # Rendu DOM
    │   ├── cartePlante.js
    │   ├── formulairePlante.js
    │   ├── tableauDeBord.js
    │   └── widgetMeteo.js
    ├── modules/                 # Logique métier
    │   ├── gestionInventaire.js
    │   ├── indicateurs.js
    │   ├── rechercheFiltres.js
    │   └── tri.js
    ├── services/
    │   └── meteo.js             # Appels à l'API Open-Meteo
    ├── data/
    │   └── inventaire.js        # Chargement de plants.json
    └── utils/
        ├── utils.js
        └── validation.js

