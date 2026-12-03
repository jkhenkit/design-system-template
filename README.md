# Agora DS — template de design system

Point de départ du module **Design System** (BUT MMI, IUT de Champs-sur-Marne).
Vous allez construire le design system de **Agora**, l'agenda des événements du campus :
des **tokens** jusqu'aux **composants React**, documentés dans **Storybook**, publiés sur **npm**
et utilisés dans une vraie application.

| Brique        | Outil                                       |
| ------------- | ------------------------------------------- |
| Composants    | React 19 + TypeScript                       |
| Styles        | CSS avec variables (tokens), classes `ds-…` |
| Tokens        | Format W3C DTCG + Style Dictionary          |
| Documentation | Storybook 11                                |
| Tests         | Vitest + Testing Library                    |
| Qualité       | ESLint, Stylelint, Prettier                 |
| Livraison     | Package npm + Storybook sur GitHub Pages    |

## Démarrer

Avant le premier cours, suivez la **notice de préparation du poste** (Node.js, Git, comptes GitHub et npm).

1. Sur GitHub, cliquez sur **Use this template → Create a new repository** (dépôt public, à votre nom).
2. Clonez **votre** dépôt puis installez les dépendances :

   ```bash
   git clone https://github.com/<votre-compte>/<votre-depot>.git
   cd <votre-depot>
   npm install
   ```

3. Lancez Storybook : [http://localhost:6006](http://localhost:6006) s'ouvre tout seul.

   ```bash
   npm run storybook
   ```

4. Ouvrez l'énoncé du TP : [docs/tp1.md](docs/tp1.md).

> Au début, `npm run test` affiche des tests en rouge : ils décrivent les composants que vous
> devez coder. Votre objectif est de les faire passer au vert.

## Commandes

| Commande                    | Rôle                                                                    |
| --------------------------- | ----------------------------------------------------------------------- |
| `npm run storybook`         | Lance Storybook en local (régénère d'abord les tokens)                  |
| `npm run tokens`            | Transforme `tokens/*.json` en variables CSS (`src/styles/tokens.css`)   |
| `npm run generate -- <nom>` | Crée un nouveau composant (ex. `npm run generate -- text-field`)        |
| `npm run test:watch`        | Relance les tests à chaque sauvegarde                                   |
| `npm run check`             | Lint JS, lint CSS, types et tests : tout doit être vert avant de rendre |
| `npm run build`             | Construit le package dans `dist/`                                       |
| `npm run build-storybook`   | Construit le Storybook statique dans `storybook-static/`                |
| `npm run format`            | Met en forme le code avec Prettier                                      |

## Organisation

```txt
tokens/                     Source de vérité des design tokens (JSON, format W3C DTCG)
  primitives.json           Valeurs brutes : palette, espacements, typo…
  semantic.light.json       Usages en thème clair (fond de marque, texte discret…)
  semantic.dark.json        Mêmes usages en thème sombre
scripts/                    Génération des tokens, générateur de composant, post-build
src/
  styles/                   tokens.css (généré), base.css, index.css (point d'entrée CSS)
  components/
    divider/                Composant d'exemple, complet : inspirez-vous-en
      divider.tsx           Le composant React (props typées, classes CSS)
      divider.css           Les styles, uniquement avec des tokens
      divider.stories.tsx   Les stories Storybook
      divider.test.tsx      Les tests
      index.ts              Ce que le dossier exporte
    button/ chip/ text/     À compléter pendant le TP 1
  docs/                     Pages de documentation Storybook
docs/                       Énoncés des TP
```

## Règles du design system

- **Aucune valeur en dur** dans le CSS des composants : couleurs, tailles et espacements passent par
  les tokens (`var(--ds-…)`). `npm run lint:css` le vérifie.
- **Classes préfixées** au format `ds-bloc__element--modificateur` (ex. `ds-button--primary`).
- **HTML natif d'abord** : un bouton est un `<button>`, un séparateur est un `<hr>`.
- **Accessibilité** : chaque story est contrôlée par l'onglet _Accessibility_ de Storybook.

## Utiliser le package

```bash
npm install @votre-pseudo/agora-ds
```

```tsx
import '@votre-pseudo/agora-ds/styles.css';
import { Button } from '@votre-pseudo/agora-ds';
```

Sans React, le CSS seul suffit : `<button class="ds-button ds-button--primary ds-button--md">`.

---

Template créé par Alexis Charp en 2025, refondu en 2027 pour le module Design System.
