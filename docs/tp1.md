# TP 1 — Mon premier design system, de la maquette au package npm

|                         |                                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------- |
| **Rendu**               | avant la séance 2, le **mercredi 24 mars 2027**                                    |
| **Modalité**            | individuel                                                                         |
| **Temps estimé**        | 10 à 12 heures, à répartir sur plusieurs semaines                                  |
| **Maquette**            | [Figma — Agora](https://www.figma.com/design/5c44d5hwQoM2AZDqHAXRkQ/Design-System) |
| **Application de test** | [design-system-starter](https://github.com/jkhenkit/design-system-starter)         |

## Objectifs

À la fin de ce TP, vous saurez :

1. lire une maquette Figma comme un développeur de design system : repérer les fondations et les composants ;
2. utiliser des **design tokens** dans du CSS, sans aucune valeur en dur ;
3. développer des composants React qui respectent un **contrat** décrit par des tests ;
4. documenter vos composants dans **Storybook** et vérifier leur accessibilité ;
5. publier votre design system sur **npm** et l'utiliser dans une application.

> **Conseil d'organisation.** Dix semaines, c'est long : faites les étapes 0 à 2 dans la semaine
> qui suit le cours, puis un composant par semaine. Ne gardez pas la publication npm pour la veille.

---

## Étape 0 — Créer votre dépôt (30 min)

Si vous l'avez fait en cours, vérifiez simplement que tout fonctionne.

1. Ouvrez le [template](https://github.com/jkhenkit/design-system-template), cliquez sur
   **Use this template → Create a new repository**. Dépôt **public**, à votre nom.
2. Clonez votre dépôt, installez, lancez Storybook :

   ```bash
   git clone https://github.com/<votre-compte>/<votre-depot>.git
   cd <votre-depot>
   npm install
   npm run storybook
   ```

3. Activez la publication de Storybook : sur GitHub, **Settings → Pages → Build and deployment →
   Source : GitHub Actions**. À chaque push sur `main`, votre Storybook sera en ligne à l'adresse
   `https://<votre-compte>.github.io/<votre-depot>/`.
4. Personnalisez le projet :
   - `package.json` : remplacez `@votre-pseudo` par **votre nom d'utilisateur npm**
     (ex. `@jdupont/agora-ds`) ;
   - `LICENSE` : votre nom ;
   - `src/docs/introduction.mdx` et `.storybook/manager.ts` : le nom de votre design system.
5. Committez et poussez : `git add . && git commit -m "chore: personnalisation" && git push`.

✅ _Votre Storybook s'affiche en local, et l'onglet **Actions** de GitHub montre le déploiement._

## Étape 1 — Comprendre le template (45 min)

1. Dans Storybook, lisez la page **Introduction**, puis **Fondations** : la liste des tokens.
   Essayez le bouton de thème (clair / sombre) dans la barre d'outils.
2. Ouvrez le composant d'exemple **Divider** dans votre éditeur et lisez ses cinq fichiers.
   Repérez :
   - comment une prop (`variant`) devient une classe CSS (`ds-divider--strong`) ;
   - pourquoi `className` et `...props` sont transmis à `<hr>` ;
   - que le CSS n'utilise **que** des `var(--ds-…)`.
3. Lancez `npm run test`. Les tests de Divider passent, ceux de Button, Text et Chip échouent :
   c'est votre travail.

## Étape 2 — Faire l'inventaire de la maquette (1 h 30)

Ouvrez la maquette Figma. En **Dev Mode**, cliquez sur un élément : le nom des variables affiché
est exactement celui des tokens du code, par exemple `var(--ds-color-background-brand)`.

Complétez le fichier [`docs/inventaire.md`](inventaire.md) :

- **les fondations** : quelles couleurs, tailles de texte, espacements et arrondis sont utilisés ;
- **les composants** : pour Button, Text et Chip, toutes leurs variantes, tailles et états ;
- **vos questions** : ce qui vous semble incohérent ou manquant dans la maquette.

Ce travail d'analyse est celui d'une équipe design system avant d'écrire la moindre ligne de code.

## Étape 3 — Travailler avec les tests (15 min)

Lancez les tests en continu dans un terminal à part :

```bash
npm run test:watch
```

Lisez `src/components/button/button.test.tsx`. Chaque `it(…)` décrit un comportement attendu : c'est
le **contrat** du composant. Ne modifiez pas les tests, faites-les passer.

## Étape 4 — Développer Button, Text et Chip (5 à 6 h)

Pour chaque composant, travaillez dans cet ordre :

1. **Le `.tsx`** : récupérez les props (`variant`, `size`…) avec une valeur par défaut, transformez-les en
   classes CSS avec `clsx`, transmettez le reste (`...props`) à l'élément HTML.
2. **Le `.css`** : reproduisez la maquette en n'utilisant que des tokens. Pensez aux **états** :
   `:hover`, `:focus-visible`, `:disabled`.
3. **Les tests** passent au vert dans votre terminal.

| Composant  | Ce qui est attendu                                                                                                                                                    |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Button** | Variantes `primary`, `secondary`, `tertiary`, `danger` ; tailles `sm`, `md`, `lg` ; `fullWidth` ; `type="button"` par défaut ; focus clavier visible ; état désactivé |
| **Text**   | Prop `as` pour la balise (le **sens**) et prop `variant` pour le style (l'**apparence**) : un `<h2>` peut avoir le style `heading-xl` ; prop `tone` pour la couleur   |
| **Chip**   | Statuts `neutral`, `info`, `success`, `warning`, `danger` ; le texte doit dire la même chose que la couleur                                                           |

**Astuces**

- Ne transmettez pas au DOM les props qui ne sont pas des attributs HTML (`variant`, `fullWidth`…) :
  sortez-les de `props` lors de la déstructuration.
- Pour le survol, `&:hover:not(:disabled)` évite de colorer un bouton désactivé.
- `npm run lint:css` vous signale toute valeur en dur. Cherchez le bon token dans la page **Fondations**.
- Le focus clavier se teste avec la touche **Tab** : il doit toujours être visible.

## Étape 5 — Documenter dans Storybook (1 h 30)

Pour chaque composant, ajoutez des stories qui montrent tous les cas d'usage :

- une story par variante ou statut, avec un libellé réaliste (« S'inscrire », « Complet »…) ;
- une story « matrice » qui affiche toutes les combinaisons (variantes × tailles pour Button) ;
- pour Text, une story qui montre qu'un `<h2>` peut avoir le style `heading-xl`.

Ouvrez l'onglet **Accessibility** de chaque story : **zéro violation** attendue.
Vérifiez aussi le rendu en thème sombre.

## Étape 6 — Vérifier et pousser (15 min)

```bash
npm run check
```

Tout doit être vert : lint JS, lint CSS, types et tests. Puis committez et poussez.
Dans l'onglet **Actions** de GitHub, les deux workflows (_Vérifications_ et _Storybook en ligne_) doivent
être verts. Votre Storybook est en ligne.

## Étape 7 — Publier la version 0.1.0 sur npm (45 min)

1. Connectez-vous à npm. Une fenêtre du navigateur s'ouvre pour la double authentification (clé
   d'accès). La session expire au bout de quelques heures : si npm vous demande de vous
   reconnecter, relancez `npm login`.

   ```bash
   npm login
   ```

2. Passez à la version 0.1.0. La commande crée aussi un commit et un tag Git.

   ```bash
   npm version minor
   ```

3. Construisez, puis **vérifiez le contenu du package avant de publier** :

   ```bash
   npm run build
   npm pack --dry-run
   ```

   La liste ne doit contenir que `package.json`, `README.md`, `LICENSE` et le dossier `dist/`
   (JavaScript, types `.d.ts`, `styles.css`, `tokens.css`). Pas de `src/`, pas de tests.

4. Publiez :

   ```bash
   npm publish
   ```

   `publishConfig.access` vaut déjà `public` dans `package.json` : votre package `@pseudo/…` sera
   visible de tous. npm vous demande de valider la publication avec votre clé d'accès.

5. Poussez le commit et le tag : `git push --follow-tags`.

✅ _Votre package apparaît sur `https://www.npmjs.com/package/@<pseudo>/agora-ds`._

## Étape 8 — Utiliser votre package dans une application (1 h 30)

Récupérez l'[application de test](https://github.com/jkhenkit/design-system-starter) (bouton
**Use this template**) et choisissez **une** des deux variantes :

- **`html/`** : une page HTML qui charge votre CSS depuis le CDN jsDelivr, sans rien installer ;
- **`react/`** : une petite application Vite + React qui installe votre package depuis npm.

Reproduisez la **carte d'événement** de la maquette (titre, date, chip de statut, séparateur, bouton)
en n'utilisant que votre design system. Si un style manque, ne le codez pas dans l'application :
notez-le, il ira dans le design system au TP suivant.

## Rendu

Avant le **mercredi 24 mars 2027**, déposez ces quatre liens (le lieu de dépôt vous sera indiqué) :

1. votre dépôt GitHub du design system ;
2. votre Storybook en ligne (GitHub Pages) ;
3. votre package sur npmjs.com ;
4. votre dépôt de l'application de test, avec une capture d'écran de la carte dans son README.

### Liste de vérification

- [ ] `npm run check` est entièrement vert
- [ ] Aucun `#hex`, `px` ou `rem` dans le CSS des composants
- [ ] Toutes les variantes, tailles et états de la maquette sont présents
- [ ] Le focus clavier est visible sur le bouton
- [ ] Zéro violation dans l'onglet Accessibility de Storybook
- [ ] Le thème sombre s'affiche correctement
- [ ] `docs/inventaire.md` est complété
- [ ] Le package `0.1.0` est publié et utilisé dans l'application de test

### Barème indicatif (/20)

| Critère                                                | Points |
| ------------------------------------------------------ | ------ |
| Inventaire de la maquette                              | 3      |
| Contrat des composants respecté (tests verts)          | 5      |
| CSS : tokens uniquement, états, fidélité à la maquette | 4      |
| Stories et documentation                               | 3      |
| Accessibilité (focus, sémantique, contrastes)          | 2      |
| Publication npm et intégration dans l'application      | 3      |

### Pour aller plus loin (bonus)

- Créez un composant **Badge** (un compteur dans une pastille) avec `npm run generate -- badge`.
- Ajoutez une icône optionnelle à gauche du libellé du bouton.
- Mettez en ligne votre application de test (GitHub Pages, Netlify ou Vercel).

## Assistants IA

Vous pouvez vous faire aider par un assistant IA, comme dans la vie professionnelle. Vous restez
responsable de ce que vous rendez : relisez, testez et comprenez chaque ligne.

## Problèmes fréquents

| Symptôme                                          | Solution                                                                                                      |
| ------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `npm publish` : erreur 402 _Payment Required_     | Le package est considéré comme privé : vérifiez `publishConfig.access: "public"`                              |
| `npm publish` : erreur 403 ou 404 sur le nom      | Le scope `@…` doit être **exactement** votre nom d'utilisateur npm                                            |
| `npm publish` : version déjà publiée              | Une version ne se publie qu'une fois : `npm version patch` puis republiez                                     |
| GitHub Pages affiche une erreur 404               | Vérifiez _Settings → Pages → Source : GitHub Actions_ et l'onglet **Actions**                                 |
| Les styles ne s'appliquent pas dans l'application | Avez-vous importé `@<pseudo>/agora-ds/styles.css` une fois, en haut de l'application ?                        |
| Une couleur ne change pas en thème sombre         | Utilisez un token **sémantique** (`--ds-color-text-default`), jamais une primitive (`--ds-color-neutral-900`) |
