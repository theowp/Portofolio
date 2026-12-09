# Portfolio — Théo Alasseur-Dejoie

Site personnel : contrôle interne, risques & data.
En ligne sur [portofolio-phi-rosy.vercel.app](https://portofolio-phi-rosy.vercel.app).

## Stack

Next.js 16 (App Router, pages statiques), React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lenis (défilement fluide), police auto-hébergée Hanken Grotesk, PWA.

## Mettre à jour le contenu

Tout le contenu est dans **`src/lib/data.ts`** : projets, expériences, formations, compétences, langues, certifications, centres d'intérêt, coordonnées et risques de la matrice.
Aucune page n'a besoin d'être modifiée pour ajouter un projet ou une expérience.

- `featured: true` sur un projet le place en grand sur la page Projets et sur l'accueil.
- `current: true` sur une expérience ou une formation affiche « En cours ».
- `githubUrl` / `demoUrl` sur un projet affichent les boutons « Voir le code » / « Voir la présentation ».
- `risks` alimente la matrice des risques de l'accueil (probabilité et impact de 1 à 5).

## Structure

```
src/
  app/
    page.tsx              Accueil
    projets/page.tsx      Projets
    competences/page.tsx  Compétences, langues, certifications
    parcours/page.tsx     Expériences, formations, centres d'intérêt
    contact/page.tsx      Contact
    layout.tsx            Navigation, pied de page, métadonnées
    globals.css           Couleurs, typographie, boutons, panneaux
  components/
    RiskMatrix.tsx        Matrice des risques interactive
    ControlPipeline.tsx   Méthode en 4 étapes
    ProjectVisual.tsx     Illustrations des projets
    Navigation.tsx  Footer.tsx  PageTransition.tsx  SmoothScroll.tsx
  lib/data.ts             Tout le contenu
```

## Lancer en local

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # vérifie que tout compile
```
