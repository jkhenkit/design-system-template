# Git et npm, pas à pas

Ce guide rassemble les gestes Git et npm du module, dans l'ordre où vous en aurez besoin. Les énoncés
des TP y renvoient à chaque étape.

> **Où taper les commandes ?** Dans le terminal de VS Code (_Terminal → Nouveau terminal_), ouvert
> dans le dossier de votre dépôt. Tapez **une commande par ligne** et attendez la fin de l'une avant
> de lancer la suivante. Sous Windows, n'enchaînez pas les commandes avec `&&` : PowerShell 5 ne le
> comprend pas.

## Sommaire

1. [Vérifier votre poste](#1-vérifier-votre-poste)
2. [Récupérer votre dépôt](#2-récupérer-votre-dépôt)
3. [Enregistrer et envoyer votre travail](#3-enregistrer-et-envoyer-votre-travail)
4. [Écrire un bon message de commit](#4-écrire-un-bon-message-de-commit)
5. [Travailler sur une branche](#5-travailler-sur-une-branche)
6. [Publier une version : le tag et npm](#6-publier-une-version--le-tag-et-npm)
7. [Les commandes npm du module](#7-les-commandes-npm-du-module)
8. [Vérifier votre rendu](#8-vérifier-votre-rendu)
9. [Les mêmes gestes dans VS Code](#9-les-mêmes-gestes-dans-vs-code)
10. [Problèmes fréquents](#10-problèmes-fréquents)

## 1. Vérifier votre poste

La notice de préparation du poste, envoyée avant le premier cours, installe et configure tout. Ces
trois commandes confirment que c'est fait :

| Commande                        | Réponse attendue            | Sinon                                     |
| ------------------------------- | --------------------------- | ----------------------------------------- |
| `git config --global user.name` | Votre prénom et votre nom   | Notice, étape 3 (`git config --global …`) |
| `gh auth status`                | « Logged in to github.com » | `gh auth login`                           |
| `npm whoami`                    | Votre pseudo npm            | `npm login`                               |

## 2. Récupérer votre dépôt

1. Sur GitHub, ouvrez le [template](https://github.com/jkhenkit/design-system-template) et cliquez
   sur **Use this template → Create a new repository**. Nom : `agora-ds`, visibilité : **Public**.
2. Copiez votre dépôt sur votre ordinateur, entrez dans son dossier, puis installez les dépendances :

   ```bash
   git clone https://github.com/<votre-compte>/agora-ds.git
   cd agora-ds
   npm install
   ```

Le dossier `agora-ds` est votre **copie locale**. GitHub garde la **copie de référence** : c'est elle
qui est corrigée. Toutes les commandes de ce guide se lancent dans ce dossier.

L'application de test se récupère de la même façon, depuis le
[starter](https://github.com/jkhenkit/design-system-starter), sous le nom `agora-app`.

## 3. Enregistrer et envoyer votre travail

Un changement passe par trois états : **modifié** dans vos fichiers, **ajouté** au prochain commit,
puis **committé**, c'est-à-dire enregistré dans l'historique. `git push` envoie ensuite vos commits
sur GitHub.

1. **Voyez ce qui a changé.** En rouge, les fichiers modifiés mais pas encore ajoutés ; en vert, ceux
   qui partiront dans le prochain commit.

   ```bash
   git status
   ```

   Pour voir le détail des lignes modifiées : `git diff` (touche `q` pour quitter).

2. **Ajoutez des fichiers au prochain commit** : un fichier, un dossier, ou tout ce qui a changé.

   ```bash
   git add src/components/button/button.css
   git add src/components/button
   git add .
   ```

   Après `git add .`, relancez `git status` pour vérifier qu'aucun fichier indésirable ne part
   (`node_modules`, `dist` et `.npmrc` sont déjà exclus). Un fichier ajouté par erreur se retire avec
   `git restore --staged <fichier>`.

3. **Committez**, avec un message qui dit ce que fait le commit ([section 4](#4-écrire-un-bon-message-de-commit)) :

   ```bash
   git commit -m "feat(button): ajouter les variantes et les tailles"
   ```

4. **Envoyez vos commits sur GitHub :**

   ```bash
   git push
   ```

5. **Vérifiez** sur la page de votre dépôt : votre commit apparaît au-dessus de la liste des fichiers,
   et l'onglet **Actions** lance les vérifications.

> **Le bon rythme.** Un commit par étape qui fonctionne : un composant, ses stories, une correction.
> Poussez au moins à la fin de chaque séance de travail : GitHub est aussi votre sauvegarde.

**Rattraper une erreur**

| Situation                                                   | Commande                                                 |
| ----------------------------------------------------------- | -------------------------------------------------------- |
| Un fichier oublié dans le dernier commit, pas encore poussé | `git add <fichier>`, puis `git commit --amend --no-edit` |
| Un message de commit à corriger, pas encore poussé          | `git commit --amend -m "nouveau message"`                |
| Le commit est déjà poussé                                   | Ne réécrivez pas l'historique : faites un nouveau commit |
| Annuler les modifications d'un fichier, non committées      | `git restore <fichier>` (attention : elles sont perdues) |
| Voir l'historique                                           | `git log --oneline` (touche `q` pour quitter)            |

## 4. Écrire un bon message de commit

Le module suit la convention [Conventional Commits](https://www.conventionalcommits.org/fr/v1.0.0/),
utilisée par de nombreux design systems :

```txt
type(portée): description
```

| Type       | Quand                                                                                   | Exemple                                                        |
| ---------- | --------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| `feat`     | Une nouveauté pour les utilisateurs du design system : composant, variante, prop, token | `feat(chip): ajouter le statut warning`                        |
| `fix`      | La correction d'un bug                                                                  | `fix(button): rendre le focus visible en thème sombre`         |
| `docs`     | La documentation : stories, pages Storybook, README, inventaire, CHANGELOG              | `docs(text): ajouter la story du h2 au style heading-xl`       |
| `test`     | Des tests, sans toucher au composant                                                    | `test(tabs): écrire le contrat de navigation au clavier`       |
| `refactor` | Une réorganisation du code, sans rien changer de visible                                | `refactor(text-field): extraire le calcul de aria-describedby` |
| `chore`    | L'outillage, les dépendances, la configuration                                          | `chore: personnaliser le projet`                               |

- **La portée** est le nom du dossier du composant (`button`, `text-field`), ou `tokens`, `theme`,
  `app`… Elle est facultative quand le commit ne vise rien de précis.
- **La description** commence par un verbe à l'infinitif, en minuscules, sans point final, en moins
  de 72 caractères.
- **Un commit, un sujet** : si la description contient « et », il y a souvent deux commits.
- **Seule exception** : les commits créés par `npm version`, dont le message est le numéro de version
  (`0.1.0`).

Conseillée aux TP, la convention est exigée au projet final : elle rend l'historique lisible pour
vous, pour votre binôme et pour la correction.

## 5. Travailler sur une branche

Aux TP, vous pouvez travailler directement sur `main`. Au projet final, `main` est protégée : chaque
modification passe par une **branche**, puis par une **pull request** relue par votre binôme.

Nommez la branche `type/sujet`, en minuscules et avec des tirets, comme le commit qu'elle
apportera : `feat/tabs`, `fix/button-focus`, `docs/principes`.

1. **Partez d'un `main` à jour :**

   ```bash
   git switch main
   git pull
   ```

2. **Créez la branche et placez-vous dessus :**

   ```bash
   git switch -c feat/tabs
   ```

3. **Travaillez et committez** comme d'habitude ([section 3](#3-enregistrer-et-envoyer-votre-travail)),
   autant de fois que nécessaire.

4. **Publiez la branche sur GitHub.** La première fois :

   ```bash
   git push -u origin feat/tabs
   ```

   Ensuite, `git push` suffit.

5. **Ouvrez la pull request.** Sur GitHub, cliquez sur **Compare & pull request** (ou onglet **Pull
   requests → New pull request**, base `main`, compare `feat/tabs`), puis :
   - donnez-lui un titre au format d'un commit : `feat(tabs): ajouter la navigation au clavier` ;
   - remplissez le modèle de description ;
   - dans **Reviewers**, à droite, choisissez votre binôme ;
   - cliquez sur **Create pull request**.

6. **Relisez**, si c'est votre binôme qui demande. Onglet **Files changed** : cliquez sur le **+**
   d'une ligne pour la commenter, puis sur **Review changes → Approve** ou **Request changes**. Pour
   essayer la branche sur votre ordinateur :

   ```bash
   git fetch
   git switch feat/tabs
   npm run storybook
   ```

7. **Fusionnez.** Quand la pull request est approuvée et que les vérifications sont vertes : **Squash
   and merge**, puis **Confirm squash and merge**, puis **Delete branch**. Le titre de la pull request
   devient le message du commit sur `main`.

8. **Revenez sur `main` et supprimez la branche locale :**

   ```bash
   git switch main
   git pull
   git branch -D feat/tabs
   ```

   Le `-D` majuscule est nécessaire : la fusion « squash » a créé un nouveau commit, et Git croit la
   branche non fusionnée.

**Récupérer les nouveautés de `main`** quand votre binôme a fusionné une pull request pendant que vous
travailliez sur votre branche :

```bash
git switch main
git pull
git switch feat/tabs
git merge main
```

**Résoudre un conflit.** Quand Git annonce `CONFLICT`, ouvrez le fichier dans VS Code : au-dessus de
chaque conflit, choisissez **Accept Current Change** (votre version), **Accept Incoming Change**
(l'autre version) ou **Accept Both Changes**, corrigez si besoin et enregistrez. Puis :

```bash
git add <fichier>
git commit --no-edit
git push
```

## 6. Publier une version : le tag et npm

Chaque rendu est une **version** de votre design system, marquée dans Git par un **tag** :

| Rendu                        | Version              | Tag       | Commande            |
| ---------------------------- | -------------------- | --------- | ------------------- |
| TP 1                         | 0.1.0                | `v0.1.0`  | `npm version minor` |
| TP 2                         | 0.2.0                | `v0.2.0`  | `npm version minor` |
| Projet final                 | 1.0.0                | `v1.0.0`  | `npm version major` |
| Correction après publication | 0.1.1, 0.2.1, 1.0.1… | `v0.1.1`… | `npm version patch` |

`npm version` change le numéro dans `package.json`, crée un commit dont le message est la version, et
pose le tag sur ce commit. Suivez ces étapes dans l'ordre :

1. **Tout est committé et poussé, sur `main`.** N'oubliez pas `RENDU.md` : il fait partie de la
   version.

   ```bash
   git switch main
   git pull
   git status
   ```

   `git status` doit répondre « nothing to commit, working tree clean » (« rien à valider, la copie
   de travail est propre »). Sinon, committez d'abord ([section 3](#3-enregistrer-et-envoyer-votre-travail)).

2. **Tout est vert :**

   ```bash
   npm run check
   ```

3. **À partir du TP 2, le journal des modifications.** Ajoutez la section de la nouvelle version dans
   `CHANGELOG.md`, puis committez-le :

   ```bash
   git add CHANGELOG.md
   git commit -m "docs(changelog): préparer la 0.2.0"
   ```

4. **Créez la version et son tag**, puis vérifiez que le tag existe :

   ```bash
   npm version minor
   git tag
   ```

5. **Construisez et contrôlez le contenu du package :**

   ```bash
   npm run build
   npm pack --dry-run
   ```

   La liste ne doit contenir que `package.json`, `README.md`, `LICENSE`, le dossier `dist/` et, à
   partir du TP 2, `CHANGELOG.md`.

6. **Vérifiez votre connexion à npm, puis publiez :**

   ```bash
   npm whoami
   npm publish
   ```

   Si `npm whoami` n'affiche pas votre pseudo, lancez `npm login` avant `npm publish`. npm vous
   demande de valider la publication avec votre clé d'accès.

7. **Envoyez le commit et le tag sur GitHub :**

   ```bash
   git push --follow-tags
   ```

8. **Vérifiez.** Sur GitHub, le sélecteur de branche (onglet **Tags**) affiche `v0.1.0`, et l'onglet
   **Actions** lance le workflow **Rendu**. Lancez enfin `npm run rendu` ([section 8](#8-vérifier-votre-rendu)).

**Si quelque chose se passe mal**

| Situation                                                     | Solution                                                                |
| ------------------------------------------------------------- | ----------------------------------------------------------------------- |
| `npm version` répond « Git working directory not clean »      | Des fichiers ne sont pas committés : committez-les, puis relancez       |
| La session npm a expiré (`401`, `403`, `ENEEDAUTH`)           | `npm login`, puis `npm publish` : le tag est déjà bon                   |
| Une erreur découverte dans le code après `npm version`        | Corrigez, committez, puis `npm version patch` et reprenez à l'étape 5   |
| « You cannot publish over the previously published versions » | Cette version existe déjà sur npm : `npm version patch`, puis republiez |
| Le commit est sur GitHub, mais pas le tag                     | `git push origin v0.1.0` (avec votre numéro de version)                 |

Un tag ne se déplace pas et une version publiée ne se republie pas : en cas de doute, passez à la
version `patch` suivante.

## 7. Les commandes npm du module

`npm run <nom>` lance un script de `package.json` ; `npm install`, `npm version` et `npm publish` sont
des commandes de npm lui-même. Une commande qui tourne en continu (Storybook, tests en continu)
s'arrête avec **Ctrl+C**.

| Commande                               | Quand                                          | Ce qu'elle fait                                                 |
| -------------------------------------- | ---------------------------------------------- | --------------------------------------------------------------- |
| `npm install`                          | Après le clone, et quand `package.json` change | Installe les dépendances dans `node_modules/`                   |
| `npm run storybook`                    | Pendant le développement                       | Lance Storybook sur http://localhost:6006                       |
| `npm run test:watch`                   | Pendant le développement                       | Relance les tests à chaque sauvegarde                           |
| `npm run test`                         | Avant de committer                             | Lance tous les tests une fois                                   |
| `npm run generate -- badge`            | Pour créer un composant                        | Crée ses cinq fichiers et ses exports ; le `--` transmet le nom |
| `npm run format`                       | Avant de committer                             | Met le code en forme avec Prettier                              |
| `npm run lint` et `npm run lint:css`   | Pour comprendre une erreur de `check`          | Contrôlent le JavaScript, puis le CSS                           |
| `npm run check`                        | Avant chaque push                              | Lint JS et CSS, types et tests : tout doit être vert            |
| `npm run build`                        | Avant de publier                               | Construit le package dans `dist/`                               |
| `npm pack --dry-run`                   | Avant de publier                               | Liste les fichiers qui partiront sur npm, sans rien publier     |
| `npm version minor`                    | Pour une nouvelle version (`patch`, `major`)   | Change la version, crée le commit et le tag                     |
| `npm whoami` et `npm login`            | Avant de publier                               | Affichent votre compte npm, puis vous connectent                |
| `npm publish`                          | Pour publier                                   | Envoie la version sur npm                                       |
| `npm view @<pseudo>/agora-ds versions` | Après une publication                          | Liste les versions publiées                                     |
| `npm run rendu`                        | Avant chaque heure limite                      | Vérifie votre rendu ([section 8](#8-vérifier-votre-rendu))      |

## 8. Vérifier votre rendu

```bash
npm run rendu
```

Cette commande vérifie votre dépôt comme le fera la correction, sans rien modifier :

- le nom du package, `repository` et `homepage` dans `package.json` ;
- la version, son tag poussé sur GitHub et sa publication sur npm ;
- les fichiers non committés ou non poussés ;
- les tests de contrat officiels, que vous ne devez pas modifier ;
- `RENDU.md`, `docs/inventaire.md` (TP 1) et `CHANGELOG.md` (à partir du TP 2) ;
- votre Storybook en ligne et la capture de votre application ;
- `npm run check`, `npm run build` et le contenu du package.

Chaque ligne commence par ✅ (bon), ⚠️ (à vérifier) ou ❌ (à corriger). Avant l'heure limite, il ne doit
rester **aucun ❌**. La commande se termine par les adresses de votre dépôt, de votre Storybook, de
votre package et de votre application : ce sont celles qui seront corrigées.

La même vérification tourne sur GitHub à chaque tag poussé : onglet **Actions**, workflow **Rendu**.

## 9. Les mêmes gestes dans VS Code

Le panneau **Contrôle de code source** (Ctrl+Maj+G, ou Cmd+Maj+G sur Mac) fait la même chose que
les commandes des sections 3 et 5 :

| Geste                       | Dans VS Code                                                                    |
| --------------------------- | ------------------------------------------------------------------------------- |
| Voir ce qui a changé        | La liste **Modifications** ; un clic sur un fichier montre ses lignes modifiées |
| Ajouter un fichier          | Le **+** à droite du fichier                                                    |
| Committer                   | Le message dans le champ du haut, puis **Valider** (_Commit_)                   |
| Pousser                     | **Synchroniser les modifications**, ou **…** → **Push**                         |
| Créer ou changer de branche | Le nom de la branche, en bas à gauche de la fenêtre                             |

Pour les versions, les tags et npm, utilisez le terminal : `npm version` fait tout dans le bon ordre.

## 10. Problèmes fréquents

| Symptôme                                                             | Solution                                                                     |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `fatal: not a git repository`                                        | Vous n'êtes pas dans le dossier du dépôt : `cd agora-ds`                     |
| `Please tell me who you are`                                         | Configurez `git config --global user.name` et `user.email` (notice, étape 3) |
| `git push` demande un mot de passe ou répond `Authentication failed` | `gh auth login`, puis relancez `git push`                                    |
| `git push` répond `rejected` (`fetch first` ou `non-fast-forward`)   | GitHub a des commits que vous n'avez pas : `git pull`, puis `git push`       |
| `CONFLICT` après `git pull` ou `git merge`                           | Voir « Résoudre un conflit », [section 5](#5-travailler-sur-une-branche)     |
| `HEAD detached` ou « HEAD détachée »                                 | Vous êtes sur un tag ou un ancien commit : `git switch main`                 |
| `npm error code ENEEDAUTH`, `401` ou `403` à la publication          | `npm login`, puis relancez `npm publish`                                     |
| `The token '&&' is not a valid statement separator` (Windows)        | Lancez les commandes une par une                                             |
| `npm run rendu` signale un test de contrat modifié                   | Remettez la version officielle du fichier : le lien est dans le message      |
