# 📚 Ex-Libris

**Ex-Libris** est une application web de fiches de révision consacrée à la littérature et à la culture littéraire.

Elle permet de consulter des fiches organisées par catégories, de rechercher des notions et des auteurs, et de naviguer facilement entre les différentes fiches grâce à un système de liens automatiques.

## ✨ Fonctionnalités

- 📖 **Fiches de révision** : consultation de fiches sur les auteurs, les œuvres, les mouvements littéraires et les genres.
- 🔎 **Recherche** : recherche par titre, résumé ou contenu des fiches.
- 🗂️ **Filtres par catégorie** : affichage des fiches selon leur catégorie.
- 🔗 **Liens automatiques** : les noms, titres et mots-clés présents dans les textes peuvent renvoyer vers les fiches correspondantes.
- 📚 **Fiches liées** : découverte d'autres fiches appartenant à la même catégorie.
- 🧠 **Mode révision** : possibilité de masquer certaines informations pour faciliter l'apprentissage.

## 🛠️ Technologies utilisées

- [React](https://react.dev/) – création de l'interface utilisateur.
- [Vite](https://vite.dev/) – environnement de développement et compilation.
- [React Router](https://reactrouter.com/) – navigation entre les fiches.
- [Tailwind CSS](https://tailwindcss.com/) – mise en forme de l'application.
- JSON – stockage des données des fiches.

## 🚀 Installation

### Prérequis

- [Node.js](https://nodejs.org/)
- npm
- Git (facultatif)

### 1. Cloner le projet

```bash
git clone URL_DU_DEPOT
```

### 2. Accéder au dossier

```bash
cd Ex-Libris
```

### 3. Installer les dépendances

```bash
npm install
```

### 4. Lancer le serveur de développement

```bash
npm run dev
```

L'application sera accessible à l'adresse :

`http://localhost:5173/`

## 🏗️ Construire le projet

Pour générer la version de production :

```bash
npm run build
```

Pour prévisualiser cette version :

```bash
npm run preview
```

## 📁 Structure du projet

```text
Ex-Libris/
│
├── public/
├── src/
│   ├── components/
│   │   └── AutoLinkText.jsx
│   │
│   ├── data/
│   │   └── fiches.json
│   │
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   └── FichePage.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## 📚 Organisation des fiches

Les fiches sont stockées dans le fichier `src/data/fiches.json`.

Chaque fiche contient notamment :

- Un identifiant unique.
- Un titre.
- Une catégorie.
- Des dates.
- Un résumé.
- Des mots-clés.
- Des sections détaillées.
- Des citations.

## 🎯 Objectif du projet

L'objectif d'Ex-Libris est de proposer un outil simple, intuitif et agréable pour réviser la littérature, mémoriser les notions essentielles et établir des liens entre les auteurs, les œuvres et les mouvements littéraires.

---

*Projet Ex-Libris – Application de révision littéraire.*