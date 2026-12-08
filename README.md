# Trouve ton artisan

## Présentation du projet

Trouve ton artisan est une application web permettant de
rechercher et de contacter les artisans de la région
Auvergne-Rhône-Alpes.

Ce projet a été réalisé dans le cadre d'une formation en
développement web. Il vise à proposer une interface moderne,
responsive, accessible et simple d'utilisation.

## Fonctionnalités

- Présentation des artisans du mois.
- Consultation des artisans par catégorie.
- Recherche par nom, métier ou localisation.
- Consultation des fiches individuelles des artisans.
- Affichage des notes et des spécialités.
- Formulaire de contact avec envoi de messages.
- Pages d'informations légales.
- Gestion des pages introuvables (404).
- Navigation adaptée aux mobiles, tablettes et ordinateurs.
- Optimisation du référencement naturel (SEO).

## Technologies utilisées

### Front-end

- HTML5
- CSS3
- Sass
- JavaScript
- React
- React Router
- Bootstrap
- Bootstrap Icons
- Vite

### Back-end

- Node.js
- Express
- Nodemailer
- Express Rate Limit
- Dotenv
- MailDev

### Outils de développement

- Visual Studio Code
- Git
- GitHub
- Oxlint
- Lighthouse
- Validateurs W3C

## Installation

### Prérequis

- Node.js compatible avec Vite 8
- npm
- Git

### Cloner le dépôt

```bash
git clone https://github.com/Toslove/trouve-ton-artisan.git
cd trouve-ton-artisan
```

### Installer les dépendances

```bash
npm ci
```

### Configurer les variables d'environnement

Créer un fichier `.env` à partir du fichier `.env.example`.

Sous PowerShell :

```powershell
Copy-Item .env.example .env
```

Configuration locale :

```env
PORT=3001
SMTP_HOST=127.0.0.1
SMTP_PORT=1025
MAIL_FROM=contact@example.com
MAIL_TO=artisan@example.com
```

Le fichier `.env` est exclu du dépôt Git.

## Lancement du projet

Ouvrir trois terminaux à la racine du projet.

### Terminal 1 : application React

```bash
npm run dev
```

Application accessible sur :

http://localhost:5173

### Terminal 2 : serveur Express

```bash
node server/index.js
```

Serveur accessible sur :

http://localhost:3001

### Terminal 3 : serveur MailDev

```bash
npx maildev --ip 127.0.0.1 --web-ip 127.0.0.1
```

Interface MailDev accessible sur :

http://localhost:1080

## Structure du projet

```text
trouve-ton-artisan/
├── public/
├── server/
│   └── index.js
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Sécurité

Plusieurs mesures de sécurité ont été mises en place :

- Protection des variables d'environnement.
- Validation des données côté serveur.
- Limitation de la longueur des champs.
- Limitation de la taille des requêtes HTTP.
- Limitation du nombre de requêtes par adresse IP.
- Vérification de l'identifiant de l'artisan.
- Protection contre les injections dans l'objet des emails.
- Échappement des contenus textuels par React.
- Désactivation de l'en-tête X-Powered-By.
- Gestion des erreurs sans divulgation de détails techniques.
- Configuration du destinataire des emails côté serveur.

L'audit des dépendances de production n'a signalé aucune
vulnérabilité lors des dernières vérifications.

Des vulnérabilités résiduelles ont été identifiées dans
les dépendances de développement de MailDev. Cet outil
est réservé aux tests locaux et ne doit pas être exposé
sur Internet.

## Accessibilité et référencement

L'application intègre notamment :

- Une structure HTML sémantique.
- Des libellés associés aux champs des formulaires.
- Une navigation au clavier.
- Des indicateurs de focus visibles.
- Une interface responsive.
- Des titres et descriptions adaptés aux pages.
- Un fichier robots.txt.
- Une prise en compte des préférences de réduction
  des animations.

## Tests et qualité du code

### Analyse statique

```bash
npm run lint
```

### Compilation de production

```bash
npm run build
```

### Prévisualisation

```bash
npm run preview
```

La prévisualisation permet de tester le front-end compilé.

### Audit des dépendances

```bash
npm audit
npm audit --omit=dev
```

### Validations complémentaires

- Validation HTML et CSS avec les outils W3C.
- Audit de la page d'accueil avec Lighthouse.
- Tests responsive.
- Tests de navigation.
- Tests du formulaire de contact avec MailDev.

## Gestion des versions

Le développement repose sur Git et GitHub avec
une organisation par branches de fonctionnalités
et intégration par Pull Requests.

Dépôt GitHub :

https://github.com/Toslove/trouve-ton-artisan

## Limites et perspectives

Les données des artisans sont actuellement des données
de démonstration.

La police Inter est utilisée comme alternative à Graphik.

MailDev permet de tester les emails localement sans
envoyer de véritables messages aux artisans.

L'envoi réel des emails nécessitera une configuration
SMTP adaptée à l'environnement de production.

Des avertissements de dépréciation Sass liés à
l'intégration de Bootstrap restent présents.

## Auteur

Projet réalisé dans le cadre d'une formation
en développement web.