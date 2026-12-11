# TP 1 — Mon premier design system, de la maquette au package npm

|                         |                                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------- |
| **Rendu**               | **mardi 23 mars 2027 à 23 h 59**, la veille de la séance 2                         |
| **Modalité**            | individuel                                                                         |
| **Temps estimé**        | 10 à 12 heures, à répartir sur plusieurs semaines                                  |
| **Maquette**            | [Figma — Agora](https://www.figma.com/design/5c44d5hwQoM2AZDqHAXRkQ/Design-System) |
| **Application de test** | [design-system-starter](https://github.com/jkhenkit/design-system-starter)         |
| **Aide**                | [Git et npm, pas à pas](guide-git-npm.md)                                          |

## Objectifs

À la fin de ce TP, vous saurez :

1. lire une maquette Figma comme un développeur de design system : repérer les fondations et les composants ;
2. utiliser des **design tokens** dans du CSS, sans aucune valeur en dur ;
3. développer des composants React qui respectent un **contrat** décrit par des tests ;
4. documenter vos composants dans **Storybook** et vérifier leur accessibilité ;
5. publier votre design system sur **npm**, avec un tag de version Git, et l'utiliser dans une application.

> **Conseil d'organisation.** Dix semaines, c'est long : faites les étapes 0 à 2 dans la semaine
> qui suit le cours, puis un composant par semaine. Committez après chaque étape qui fonctionne,
> poussez à la fin de chaque séance de travail, et ne gardez pas la publication npm pour la veille.

---

## Étape 0 — Créer votre dépôt (30 min)

Si vous l'avez fait en cours, vérifiez simplement que tout fonctionne.

1. **Inscrivez-vous au module**, une seule fois : le formulaire d'inscription est donné en séance 1
   et sur la [page de l'atelier](https://claude.ai/artifact/6BkUi6dzyD63cEMGBuQBvz). Il demande votre
   nom, votre numéro d'étudiant, votre compte GitHub et votre pseudo npm.
2. Ouvrez le [template](https://github.com/jkhenkit/design-system-template), cliquez sur
   **Use this template → Create a new repository**. Nom : **`agora-ds`**, visibilité **Public**,
   propriétaire : votre compte.
3. Clonez votre dépôt, installez, lancez Storybook (une commande par ligne) :

   ```bash
   git clone https://github.com/<votre-compte>/agora-ds.git
   cd agora-ds
   npm install
   npm run storybook
   ```

4. Activez la publication de Storybook : sur GitHub, **Settings → Pages → Build and deployment →
   Source : GitHub Actions**. À chaque push sur `main`, votre Storybook sera en ligne à l'adresse
   `https://<votre-compte>.github.io/agora-ds/`.
5. Personnalisez le projet :
   - `package.json` :
     - `name` : remplacez `@votre-pseudo` par **votre nom d'utilisateur npm** (ex. `@jdupont/agora-ds`) ;
     - `author` : votre nom ;
     - `homepage` et `repository` : remplacez `votre-compte` par votre compte GitHub ;
   - `LICENSE` : votre nom ;
   - `src/docs/introduction.mdx` et `.storybook/manager.ts` : le nom de votre design system.
6. Enregistrez et envoyez ces changements
   ([guide, section 3](guide-git-npm.md#3-enregistrer-et-envoyer-votre-travail)) :

   ```bash
   git status
   git add .
   git commit -m "chore: personnaliser le projet"
   git push
   ```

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
Une fois l'inventaire complété, committez-le :

```bash
git add docs/inventaire.md
git commit -m "docs: faire l'inventaire de la maquette"
git push
```

## Étape 3 — Travailler avec les tests (15 min)

Lancez les tests en continu dans un terminal à part :

```bash
npm run test:watch
```

Lisez `src/components/button/button.test.tsx`. Chaque `it(…)` décrit un comportement attendu : c'est
le **contrat** du composant. Ne modifiez pas les tests, faites-les passer : la correction utilise de
toute façon les tests officiels.

## Étape 4 — Développer Button, Text et Chip (5 à 6 h)

Pour chaque composant, travaillez dans cet ordre :

1. **Le `.tsx`** : récupérez les props (`variant`, `size`…) avec une valeur par défaut, transformez-les en
   classes CSS avec `clsx`, transmettez le reste (`...props`) à l'élément HTML.
2. **Le `.css`** : reproduisez la maquette en n'utilisant que des tokens. Pensez aux **états** :
   `:hover`, `:focus-visible`, `:disabled`.
3. **Les tests** passent au vert dans votre terminal.
4. **Un commit**, dès que les tests du composant sont verts. Le message suit la convention
   `type(portée): description` ([guide, section 4](guide-git-npm.md#4-écrire-un-bon-message-de-commit)) :

   ```bash
   git add src/components/button
   git commit -m "feat(button): ajouter les variantes, les tailles et les états"
   git push
   ```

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
Vérifiez aussi le rendu en thème sombre. Committez les stories de chaque composant, par exemple avec
le message `docs(button): ajouter les stories et la matrice`.

## Étape 6 — Vérifier et pousser (15 min)

```bash
npm run check
```

Tout doit être vert : lint JS, lint CSS, types et tests. Vérifiez ensuite que tout est committé, puis
poussez :

```bash
git status
git push
```

Dans l'onglet **Actions** de GitHub, les deux workflows (_Vérifications_ et _Storybook en ligne_) doivent
être verts. Votre Storybook est en ligne.

## Étape 7 — Publier la version 0.1.0 sur npm (45 min)

La version 0.1.0 est votre rendu : son tag Git `v0.1.0` marque le code qui sera corrigé. Chaque
commande et chaque problème possible sont détaillés dans le
[guide, section 6](guide-git-npm.md#6-publier-une-version--le-tag-et-npm).

1. **Complétez `RENDU.md`**, à la racine du dépôt : ce qui manque, vos bonus, votre usage de l'IA.
   Committez-le maintenant, pour qu'il fasse partie de la version :

   ```bash
   git add RENDU.md
   git commit -m "docs: remplir la fiche de rendu du TP 1"
   git push
   ```

2. **Vérifiez que tout est vert et committé** : `git status` doit répondre « nothing to commit ».

   ```bash
   npm run check
   git status
   ```

3. **Passez à la version 0.1.0.** La commande crée aussi un commit et le tag Git `v0.1.0` :

   ```bash
   npm version minor
   ```

4. **Construisez, puis vérifiez le contenu du package avant de publier :**

   ```bash
   npm run build
   npm pack --dry-run
   ```

   La liste ne doit contenir que `package.json`, `README.md`, `LICENSE` et le dossier `dist/`
   (JavaScript, types `.d.ts`, `styles.css`, `tokens.css`). Pas de `src/`, pas de tests.

5. **Publiez.** Si `npm whoami` n'affiche pas votre pseudo, lancez d'abord `npm login` : une fenêtre
   du navigateur s'ouvre pour la double authentification (la session expire au bout de quelques
   heures).

   ```bash
   npm whoami
   npm publish
   ```

   `publishConfig.access` vaut déjà `public` dans `package.json` : votre package `@pseudo/…` sera
   visible de tous. npm vous demande de valider la publication avec votre clé d'accès.

6. **Poussez le commit et le tag :**

   ```bash
   git push --follow-tags
   ```

7. **Vérifiez votre rendu**, puis corrigez chaque ligne ❌ et relancez la commande :

   ```bash
   npm run rendu
   ```

✅ _Votre package apparaît sur `https://www.npmjs.com/package/@<pseudo>/agora-ds`, le tag `v0.1.0`
sur GitHub, et le workflow **Rendu** est vert dans l'onglet **Actions**._

## Étape 8 — Utiliser votre package dans une application (1 h 30)

1. Récupérez l'[application de test](https://github.com/jkhenkit/design-system-starter) : **Use this
   template → Create a new repository**, nom **`agora-app`**, visibilité **Public**. Clonez-la à côté
   de votre dossier `agora-ds`, pas dedans :

   ```bash
   cd ..
   git clone https://github.com/<votre-compte>/agora-app.git
   cd agora-app
   ```

2. Choisissez **une** des deux variantes :
   - **`html/`** : une page HTML qui charge votre CSS depuis le CDN jsDelivr, sans rien installer ;
   - **`react/`** : une petite application Vite + React qui installe votre package depuis npm.

3. Reproduisez la **carte d'événement** de la maquette (titre, date, chip de statut, séparateur,
   bouton) en n'utilisant que votre design system. Si un style manque, ne le codez pas dans
   l'application : notez-le, il ira dans le design system au TP suivant.

4. Enregistrez une capture d'écran de la carte sous `captures/tp1-carte.png` et affichez-la dans le
   README de l'application :

   ```markdown
   ![La carte d'événement avec mon design system](captures/tp1-carte.png)
   ```

5. Committez et poussez :

   ```bash
   git add .
   git commit -m "feat(app): reproduire la carte d'événement"
   git push
   ```

## Rendu

Rien à déposer : votre rendu, c'est votre dépôt au tag de la version, avec votre application.
L'inscription de l'étape 0 suffit pour que je retrouve tout.

|                           |                                                                                                                                                                            |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Heure limite**          | **mardi 23 mars 2027 à 23 h 59** (heure de Paris)                                                                                                                          |
| **Ce qui est corrigé**    | Le tag `v0.1.…` le plus récent sur GitHub à l'heure limite (`v0.1.0`, ou `v0.1.1` après une correction), la même version sur npm, et `main` d'`agora-app` à l'heure limite |
| **Adresses**              | Déduites de votre compte : `github.com/<compte>/agora-ds`, `<compte>.github.io/agora-ds`, `npmjs.com/package/@<pseudo>/agora-ds`, `github.com/<compte>/agora-app`          |
| **Dernière vérification** | `npm run rendu` : aucune ligne ❌                                                                                                                                          |

Si une adresse ne suit pas la convention, indiquez-la dans l'en-tête de `RENDU.md`. Les dates prises en
compte sont celles de GitHub et de npm, pas celles de vos commits. Ce qui est poussé après l'heure
limite n'est pas corrigé. Sans tag, c'est l'état de `main` à l'heure limite qui est corrigé, et le
point « version publiée et tag poussé » est perdu.

### Liste de vérification

- [ ] `npm run rendu` n'affiche aucune ligne ❌
- [ ] `npm run check` est entièrement vert
- [ ] Aucun `#hex`, `px` ou `rem` dans le CSS des composants
- [ ] Toutes les variantes, tailles et états de la maquette sont présents
- [ ] Le focus clavier est visible sur le bouton
- [ ] Zéro violation dans l'onglet Accessibility de Storybook
- [ ] Le thème sombre s'affiche correctement
- [ ] `docs/inventaire.md` et `RENDU.md` sont complétés
- [ ] La version `0.1.0` est publiée et le tag `v0.1.0` est sur GitHub
- [ ] La carte fonctionne dans `agora-app`, avec sa capture `captures/tp1-carte.png` dans le README

### Barème détaillé (/20)

| Critère                                                        | Points | Vérification                            |
| -------------------------------------------------------------- | ------ | --------------------------------------- |
| **Inventaire de la maquette**                                  | **3**  |                                         |
| Fondations : couleurs, typographie, espacements, arrondis      | 1      | relecture                               |
| Variantes, tailles et états de Button, Text et Chip            | 1      | relecture                               |
| Questions et incohérences relevées                             | 1      | relecture                               |
| **Contrat des composants**                                     | **5**  |                                         |
| Tests de contrat officiels de Button, Text et Chip             | 5      | automatique, au prorata des tests verts |
| **CSS**                                                        | **4**  |                                         |
| Uniquement des tokens : Stylelint sans erreur                  | 2      | automatique : 0 erreur = 2, 1 à 3 = 1   |
| États : survol, focus visible, désactivé                       | 1      | automatique et relecture                |
| Fidélité à la maquette, en clair et en sombre                  | 1      | relecture des captures                  |
| **Stories et documentation**                                   | **3**  |                                         |
| Une story par variante ou statut, avec des libellés réalistes  | 1      | automatique et relecture                |
| Matrice variantes × tailles du Button                          | 1      | automatique                             |
| Story « un h2 au style heading-xl » et documentation lisible   | 1      | relecture                               |
| **Accessibilité**                                              | **2**  |                                         |
| Zéro violation sur toutes les stories, en clair et en sombre   | 1      | automatique                             |
| Focus clavier visible et sémantique juste                      | 1      | automatique et relecture                |
| **Publication et intégration**                                 | **3**  |                                         |
| Version 0.1.x publiée et tag poussé avant l'heure limite       | 1      | automatique                             |
| Package propre : `dist/`, types, `styles.css`, rien d'autre    | 1      | automatique                             |
| Carte d'événement dans `agora-app`, avec le design system seul | 1      | relecture                               |

### Comment je corrige

Votre rendu passe d'abord par des contrôles automatiques : les tests de contrat officiels (remis en
place s'ils ont été modifiés), Stylelint, l'accessibilité de chaque story en clair et en sombre, le
contenu du package publié, et les dates de GitHub et de npm. Un assistant IA m'aide ensuite à relire
votre code, vos stories et vos documents avec la grille ci-dessus, en citant ses preuves. Je vérifie
et je décide chaque note ; vous pouvez demander le détail de la vôtre.

Toute consigne adressée à un outil de correction, où qu'elle soit (code, commentaire, documentation),
est traitée comme une tentative de fraude.

### Pour aller plus loin (bonus)

- Créez un composant **Badge** (un compteur dans une pastille) avec `npm run generate -- badge`.
- Ajoutez une icône optionnelle à gauche du libellé du bouton.
- Mettez en ligne votre application de test (GitHub Pages, Netlify ou Vercel).

Signalez vos bonus dans `RENDU.md`.

## Assistants IA

Vous pouvez vous faire aider par un assistant IA, comme dans la vie professionnelle. Vous restez
responsable de ce que vous rendez : relisez, testez et comprenez chaque ligne. Dites dans `RENDU.md`
comment vous l'avez utilisé.

## Problèmes fréquents

| Symptôme                                                 | Solution                                                                                                      |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `npm publish` : erreur 402 _Payment Required_            | Le package est considéré comme privé : vérifiez `publishConfig.access: "public"`                              |
| `npm publish` : erreur 403 ou 404 sur le nom             | Le scope `@…` doit être **exactement** votre nom d'utilisateur npm                                            |
| `npm publish` : version déjà publiée                     | Une version ne se publie qu'une fois : `npm version patch` puis republiez                                     |
| `npm run rendu` : « Le tag v0.1.0 n'est pas sur GitHub » | `git push --follow-tags`                                                                                      |
| `git push` refusé (`rejected`)                           | GitHub a des commits que vous n'avez pas : `git pull`, puis `git push`                                        |
| GitHub Pages affiche une erreur 404                      | Vérifiez _Settings → Pages → Source : GitHub Actions_ et l'onglet **Actions**                                 |
| Les styles ne s'appliquent pas dans l'application        | Avez-vous importé `@<pseudo>/agora-ds/styles.css` une fois, en haut de l'application ?                        |
| Une couleur ne change pas en thème sombre                | Utilisez un token **sémantique** (`--ds-color-text-default`), jamais une primitive (`--ds-color-neutral-900`) |
| Un autre problème avec Git ou npm                        | Voir le [guide, section 10](guide-git-npm.md#10-problèmes-fréquents)                                          |
