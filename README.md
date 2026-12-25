# S26 — Synthèse et construction du portfolio professionnel

Mini-site autonome Vite : dix questions-réponses, onze rubriques LN-IA, actions, résultats attendus, navigation, suivi local, export Markdown, impression et projection.

## Objectif pédagogique de S26

La séance S26 vise à **transformer les preuves sélectionnées en S25 en un portfolio professionnel clair, vérifiable et utile pour préparer l’oral**.

À partir du dossier et du conducteur de démonstration, les dix questions ci-dessous sont formulées du point de vue des participants. Elles structurent la progression de l’atelier et permettent de repérer les apprentissages à mettre en pratique.

## Les dix questions des participants

Dans l’aperçu Markdown de VS Code (**Ctrl+Maj+V**), cliquez sur une question pour afficher ou masquer sa réponse. Les réponses sont repliées à l’ouverture.

<details>
<summary><strong>1. Comment adapter mon portfolio à mon activité et à son destinataire ?</strong></summary>

Clarifier le besoin professionnel auquel il répond et le message à transmettre.

</details>

<details>
<summary><strong>2. Quelles preuves dois-je reprendre de S25 pour montrer mes compétences ?</strong></summary>

Sélectionner six à dix preuves pertinentes, accessibles et reliées à la matrice compétences–preuves.

</details>

<details>
<summary><strong>3. Comment organiser mes réalisations dans les neuf parties du portfolio S26 ?</strong></summary>

Construire un parcours compréhensible, du point de départ à la prochaine étape professionnelle.

</details>

<details>
<summary><strong>4. Comment transformer une simple preuve en un paragraphe professionnel convaincant ?</strong></summary>

Apprendre, grâce au constructeur de la démonstration, à présenter le besoin, l’action, l’assistance de l’IA, le contrôle humain, le résultat et la limite.

</details>

<details>
<summary><strong>5. Comment distinguer ma contribution personnelle de l’aide apportée par l’IA ?</strong></summary>

Expliquer ce que j’ai décidé, délégué, vérifié et corrigé.

</details>

<details>
<summary><strong>6. Comment démontrer une progression réelle avec un avant/après ?</strong></summary>

Observer l’exemple P07 et ses deux états Git pour décrire une correction précise et ses limites.

</details>

<details>
<summary><strong>7. Comment relier chaque compétence annoncée à une preuve que l’on peut consulter ?</strong></summary>

Construire un index fiable, vérifier les liens et distinguer une réalisation documentée d’une capacité à refaire encore à confirmer.

</details>

<details>
<summary><strong>8. Quels contrôles effectuer avant de considérer mon portfolio V1 comme prêt ?</strong></summary>

Vérifier le contenu, les preuves, les liens, la confidentialité, les droits sur les visuels et l’absence d’affirmations inventées.

</details>

<details>
<summary><strong>9. À quoi sert la Preuve 26, et que doit encore valider une personne après les contrôles techniques ?</strong></summary>

Consigner le résultat, les vérifications, la correction principale et la décision humaine.

</details>

<details>
<summary><strong>10. Que dois-je retenir de mon portfolio pour préparer le pitch et la démonstration de S27 ?</strong></summary>

Choisir une réalisation principale, un avant/après, trois messages essentiels et une prochaine étape réaliste.

</details>

### Fil conducteur de l’apprentissage

**Observer la démonstration → Comprendre la méthode → L’appliquer à ses propres preuves.**

Les réalisations du dispositif présentées en exemple ne constituent pas, à elles seules, des acquis individuels des participants.

**Sources du dossier de l’atelier :** [contenu pédagogique S26](https://github.com/elhisse-CLPrepas/atelier-seance-26-ln-ia/blob/main/src/data/atelier-s26.js) et [conducteur de démonstration](https://elhisse-clprepas.github.io/demonstration-portfolio-challenge-automne-s26/documents/03-conducteur-seance.md).

## Démarrage Windows

### Réaliser son propre portfolio avec un assistant

Le [prompt maître participant S26](PROMPT-MAITRE-PARTICIPANT-S26.md) guide la réalisation des dix réponses, du portfolio personnel, du mini-site Vite et du pack ZIP, puis la préparation et la publication GitHub Pages après accord du participant. Complétez ses paramètres et copiez son bloc de consignes dans votre assistant de code.

Double-cliquer sur `Lancer-Synthese-S26.cmd`, ou ouvrir ce dossier dans un terminal :

```powershell
npm install
npm run dev
```

Adresse : http://127.0.0.1:4263/ . Node.js 24 ou supérieur recommandé. Conserver la console ouverte.

```powershell
npm run check
npm run preview
npm run recette
```

La recette utilise le serveur preview sur 4264. Si Chromium manque : `npx playwright install chromium`. Le HTML source passe par Vite ; ouvrir directement index.html par file:// ne lance pas l’application.

## Versionnement et publication GitHub Pages

Dépôt autonome : [elhisse-CLPrepas/synth-se-construction-portfolio-professionnel-S26](https://github.com/elhisse-CLPrepas/synth-se-construction-portfolio-professionnel-S26), branche `main`. Le dépôt local utilise SHA-1, format annoncé par ce distant. Il est indépendant de l’atelier parent ; aucun fichier extérieur n’est inclus dans ses commits.

Le workflow `.github/workflows/pages.yml` se déclenche sur un push vers `main` ou manuellement. Avec Node 24, il exécute `npm ci`, `npm run check` et la recette Chromium bureau/mobile/Projection avant de déployer `dist`. La base Vite est calculée à partir du nom réel du dépôt. La source GitHub Pages doit être **GitHub Actions**.

Adresse Pages attendue : https://elhisse-clprepas.github.io/synth-se-construction-portfolio-professionnel-S26/ . L’exécution du workflow et l’accès effectif à cette adresse constituent les contrôles de publication.

Pour reproduire les vérifications sous le préfixe public depuis PowerShell :

```powershell
npm ci
$env:VITE_BASE_PATH = '/synth-se-construction-portfolio-professionnel-S26/'
npm run check
npm run recette:ci
Remove-Item Env:VITE_BASE_PATH
```

`recette:ci` démarre et arrête son propre serveur sur 4265 ; `recette` utilise un serveur déjà actif sur 4264, ou l’URL fournie en argument. Les rapports et captures sont placés dans `rapports/` et exclus de Git.

Les documents téléchargeables du site sont produits au build depuis le README et le prompt maître à la racine. L’affiche est disponible dans `public/affiches/`. Les dépendances, builds, captures, ZIP et secrets restent exclus du versionnement. Le script SHA-1/SHA-256 de l’atelier parent ne s’applique pas à ce dépôt.

## Sources et limites

Sources locales consultées : src/data/atelier-s26.js, src/data/rubriques.js et public/portfolio-s26/documents/03-conducteur-seance.md dans l’atelier parent. La copie de rubriques.js conserve la norme S26. Les dix questions sont regroupées par rubrique pour suivre les onze étapes ; leur numéro reste stable.

Les liens pointent vers les présentations publiques existantes et nécessitent Internet. Le suivi ne stocke que les numéros cochés, dans localStorage ; aucun envoi serveur. Son export est une autoévaluation, pas une attestation de compétences. Aucun texte confidentiel n’est collecté. Les dates historiques des sources sont préservées. Polices locales sous licences OFL incluses.

## Naviguer entre les trois supports

La barre de navigation et l’accueil donnent accès à la présentation S26, à la démonstration réelle et à l’affiche des dix questions. Les liens publics sont proposés par défaut. Le bouton **Utiliser les versions locales** active `?supports=locaux` : présentation sur 4260 et démonstration sur 4262, à lancer au préalable avec leurs lanceurs Windows. Le carnet démarre sur 4263 avec son propre lanceur.

Les présentations principale et autonome proposent en retour un accès au carnet depuis leurs ressources et leur navigation. Les sources sont modifiées puis recompilées ; les dossiers `dist/` ne sont pas édités manuellement.
