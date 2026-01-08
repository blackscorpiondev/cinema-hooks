# Application de Gestion de Films avec React Hooks

Cette application permet de gérer une collection personnelle de films en utilisant les React Hooks. Elle permet d'ajouter, d'afficher et de filtrer des films.

## Fonctionnalités

- **Ajout de films** : Permet d'ajouter de nouveaux films avec titre, réalisateur, année, note et affiche
- **Affichage des films** : Affiche les films sous forme de cartes avec leurs informations
- **Filtrage** : Permet de filtrer les films par titre et par note minimale

## Structure du Projet

```
cinema-hooks/
├── public/
│   ├── index.html
│   └── ...
├── src/
│   ├── components/
│   │   ├── movie.js        # Composant principal de l'application
│   │   ├── CardMovie.js    # Composant pour l'affichage d'une carte de film
│   │   ├── Filter.js       # Composant pour le filtrage des films
│   │   └── movie.css       # Styles pour l'application
│   ├── data.js             # Données initiales des films
│   ├── App.js              # Composant racine
│   └── index.js           # Point d'entrée de l'application
└── package.json
```

## Composants Principaux

### Movies (movie.js)
Composant principal qui gère l'état de l'application, l'ajout de films et le filtrage.

- **États gérés** : 
  - `movieList` : Liste complète des films
  - `filterTitle` : Texte pour filtrer par titre
  - `filterRating` : Note minimale pour filtrer
  - `movieData` : Données du formulaire d'ajout

- **Fonctions principales** :
  - `handleChange` : Gère les changements dans le formulaire
  - `handleSubmit` : Ajoute un nouveau film à la liste

### CardMovie (CardMovie.js)
Composant qui affiche une carte de film avec son affiche, ses informations et sa note.

### Filter (Filter.js)
Composant qui fournit des champs pour filtrer les films par titre et par note.

## Installation et Démarrage

1. Clonez ce dépôt :
```bash
git clone https://github.com/votre-utilisateur/cinema-hooks.git
```

2. Accédez au répertoire du projet :
```bash
cd cinema-hooks
```

3. Installez les dépendances :
```bash
npm install
```

4. Démarrez l'application :
```bash
npm start
```

L'application sera accessible à l'adresse `http://localhost:3000`.

## Technologies Utilisées

- **React** : Bibliothèque JavaScript pour la création d'interfaces utilisateur
- **React Hooks** : Fonctionnalités de React pour gérer l'état et les effets de bord
- **CSS** : Pour le style de l'application

## Auteur

Développé avec React Hooks pour démontrer l'utilisation des états et des effets dans une application React.
