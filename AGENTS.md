# S26 — Consignes du dépôt autonome

Ce dépôt contient uniquement le carnet de progression S26. Préserver les dix questions, leur numérotation, les réponses et les onze rubriques définies dans `src/rubriques.js`.

Conserver la charte LN-IA : ivoire, cartes blanches, bleu nuit, accents or, logo et polices locales. Vérifier séparément le contraste de l’accueil sombre. Ne pas modifier les dates historiques des preuves.

Avant publication : `npm ci`, `npm run check`, puis `npm run recette:ci`. Inspecter les captures bureau, mobile et Projection dans `rapports/`. Contrôler les noms et l’ordre des onze rubriques, les onze contrats, les onze paginations, la rubrique active, les liens et les téléchargements.

La publication est autorisée sur `elhisse-CLPrepas/synthese-construction-portfolio-professionnel-S26`, branche `main`. Le workflow Pages contrôle la compilation et la recette sous le préfixe du dépôt avant déploiement. Ne pas pousser en force. Le distant annonce SHA-1 ; le dépôt est indépendant de l’atelier parent.

Les dépendances, builds, captures, ZIP et secrets restent exclus de Git. Les documents du README et du prompt maître sont émis au build depuis leurs sources uniques à la racine, sans copie manuelle à maintenir.
