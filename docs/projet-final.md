# Projet final — Agora DS 1.0 et la page Agenda

|                |                                                                                  |
| -------------- | -------------------------------------------------------------------------------- |
| **Modalité**   | en binôme                                                                        |
| **Calendrier** | lancé à la séance 2, travaillé aux séances 3 et 4, rendu à la fin de la séance 4 |
| **Dates**      | les dates des séances 3 et 4 vous seront communiquées                            |
| **Soutenance** | aucune : votre dépôt, votre Storybook et votre note de conception suffisent      |
| **Aide**       | [Git et npm, pas à pas](guide-git-npm.md), sections 4 à 6                        |

## L'objectif

Faire passer votre design system en **version 1.0** et l'utiliser pour livrer la page **Agenda**
d'Agora : la liste des événements, leurs filtres, le détail d'un événement et l'inscription.

Vous travaillez comme une petite équipe design system : vous décidez, vous documentez vos décisions,
vous relisez le code de votre binôme et vous publiez une version stable.

## Organisation du binôme

1. **Choisissez le dépôt de base** : un des deux `agora-ds` du TP 2, avec l'`agora-app` du même
   membre. Son propriétaire ajoute l'autre membre comme collaborateur sur les deux dépôts :
   **Settings → Collaborators → Add people**. L'invité accepte l'invitation reçue par e-mail.

2. **L'autre membre clone les deux dépôts** dans un nouveau dossier, pour ne pas les confondre avec
   les siens :

   ```bash
   mkdir projet
   cd projet
   git clone https://github.com/<proprietaire>/agora-ds.git
   git clone https://github.com/<proprietaire>/agora-app.git
   cd agora-ds
   npm install
   ```

3. **Le propriétaire protège `main`** sur `agora-ds` : **Settings → Branches → Add classic branch
   protection rule**, puis :
   - **Branch name pattern** : `main` ;
   - cochez **Require a pull request before merging**, puis **Require approvals** (1 relecture) ;
   - cochez **Require status checks to pass before merging** et choisissez la vérification `check` ;
   - cochez **Do not allow bypassing the above settings** ;
   - cliquez sur **Create**.

   Faites de même sur `agora-app`, avec seulement les deux premières cases.

4. **Déclarez le binôme dans `RENDU.md`** : complétez son en-tête (`binome`, `composants`, `theme`).
   C'est votre premier tour du circuit de travail, décrit plus bas :

   ```bash
   git switch -c docs/binome
   git add RENDU.md
   git commit -m "docs: déclarer le binôme, les composants et le thème"
   git push -u origin docs/binome
   ```

   Ouvrez ensuite la pull request sur GitHub, faites-la approuver par l'autre membre, puis
   fusionnez-la.

5. **Publiez sous le scope npm du propriétaire.** S'il le souhaite, il ajoute l'autre membre comme
   mainteneur du package :

   ```bash
   npm owner add <pseudo-npm-de-l-autre-membre> @<pseudo-du-proprietaire>/agora-ds
   ```

## Le circuit de travail

Toute modification suit le même circuit, détaillé dans le
[guide, section 5](guide-git-npm.md#5-travailler-sur-une-branche) :

1. une branche par sujet, nommée `type/sujet` : `feat/tabs`, `feat/theme-contraste-eleve`,
   `docs/principes`, `fix/dialog-focus` ;
2. des commits au format `type(portée): description`
   ([guide, section 4](guide-git-npm.md#4-écrire-un-bon-message-de-commit)) ;
3. une pull request dont le titre suit la même convention, relue et approuvée par l'autre membre ;
4. une fusion **Squash and merge** quand les vérifications sont vertes ;
5. le retour sur `main` : `git switch main`, puis `git pull`.

Répartissez-vous les sujets pour que chacun ouvre des pull requests et en relise.

## Les livrables

### 1. Trois nouveaux composants

Choisissez-en trois dans cette liste, dont **au moins un qui se pilote au clavier** :

| Composant  | Clavier | Ce qui le rend intéressant                                         |
| ---------- | ------- | ------------------------------------------------------------------ |
| Card       |         | La composition : image, titre, métadonnées, actions                |
| Tabs       | oui     | Les flèches du clavier, `role="tablist"`, l'onglet actif           |
| Dialog     | oui     | Le focus piégé, la touche Échap, le retour du focus à la fermeture |
| Select     | oui     | Un choix dans une liste, natif ou personnalisé                     |
| Pagination |         | La navigation entre pages, la page courante annoncée               |
| Avatar     |         | L'image, ses initiales de secours et leur texte alternatif         |
| Badge      |         | Un compteur lisible, y compris par un lecteur d'écran              |
| Toast      | oui     | Un message temporaire, annoncé et fermable au clavier              |

Cette fois, **c'est vous qui écrivez les tests de contrat**, avant le composant. Créez chaque
composant avec `npm run generate -- tabs` (par exemple), dans sa propre branche.

### 2. Un thème supplémentaire

Ajoutez un thème **sans modifier aucun composant**, uniquement par les tokens sémantiques :

- soit un thème **contraste élevé** (contraste de 7:1 pour le texte) ;
- soit une **seconde marque** (un partenaire d'Agora, avec ses propres couleurs).

Il s'active avec `data-theme` et apparaît dans le sélecteur de thème de Storybook.

### 3. La documentation

- une page **Principes** : les trois à cinq règles qui guident vos choix ;
- un guide de contribution `CONTRIBUTING.md` : comment proposer un composant, nommer, tester, publier ;
- une page **Bien utiliser les formulaires** : ce qu'il faut faire et ne pas faire, avec des exemples ;
- un `CHANGELOG.md` complet jusqu'à la 1.0.0.

### 4. La version 1.0.0

Publiée sur npm. `main` est protégée : le commit de version passe donc lui aussi par une pull request,
et le tag se pose **après** la fusion. N'utilisez pas `npm version major` seul, comme aux TP : GitHub
refuserait son commit sur `main`.

1. **Préparez la version sur une branche.** Complétez d'abord `CHANGELOG.md` (section `[1.0.0]`),
   `RENDU.md` et la note de conception, puis :

   ```bash
   git switch main
   git pull
   git switch -c chore/version-1.0.0
   git add .
   git commit -m "docs: préparer la 1.0.0"
   npm version major --no-git-tag-version
   git add package.json package-lock.json
   git commit -m "chore: passer en version 1.0.0"
   git push -u origin chore/version-1.0.0
   ```

   `--no-git-tag-version` change seulement le numéro de version, sans créer de commit ni de tag.

2. **Ouvrez la pull request**, faites-la approuver, puis fusionnez-la (**Squash and merge**).

3. **Le propriétaire publie depuis `main` à jour**, puis pose le tag et le pousse :

   ```bash
   git switch main
   git pull
   npm run check
   npm run build
   npm pack --dry-run
   npm whoami
   npm publish
   git tag -a v1.0.0 -m "1.0.0"
   git push origin v1.0.0
   npm run rendu
   ```

Pour un correctif, reprenez les mêmes étapes avec `npm version patch --no-git-tag-version` et le tag
`v1.0.1`. Si vous avez cassé une API depuis la 0.2.0, le CHANGELOG explique comment migrer.

### 5. La page Agenda

Dans l'application de test : la liste des événements, des filtres, le détail d'un événement et le
formulaire d'inscription du TP 2. Uniquement avec votre design system, et responsive du mobile au
grand écran.

Mettez-la en ligne (GitHub Pages, Netlify ou Vercel) et ajoutez deux captures dans `agora-app` :
`captures/agenda-mobile.png` et `captures/agenda-ordinateur.png`. Si elle n'est pas sur
`https://<proprietaire>.github.io/agora-app/`, indiquez son adresse dans l'en-tête de `RENDU.md`
(`application_en_ligne`).

### 6. La note de conception

Deux pages au maximum, dans `docs/note-de-conception.md`. Elle remplace la soutenance :

- les trois décisions les plus importantes et ce que vous avez écarté ;
- votre audit d'accessibilité : ce que vous avez vérifié, ce qui reste à corriger ;
- la répartition du travail dans le binôme ;
- ce que vous feriez ensuite.

## Calendrier conseillé

| Quand                    | Quoi                                                                            |
| ------------------------ | ------------------------------------------------------------------------------- |
| Avant la séance 3        | Former le binôme, choisir le dépôt de base, protéger `main`, déclarer le binôme |
| Séance 3                 | Écrire les contrats, construire les composants, poser le thème                  |
| Entre les séances 3 et 4 | Documentation, page Agenda, revue de code croisée                               |
| Séance 4                 | Revue croisée entre binômes, corrections, version 1.0.0 et son tag, rendu       |

Pendant la **revue croisée** de la séance 4, chaque binôme teste le travail d'un autre binôme
pendant vingt minutes et lui laisse ses remarques dans une issue GitHub.

## Rendu

Rien à déposer : le rendu, c'est le dépôt `agora-ds` du propriétaire au tag de la version 1, avec
son `agora-app`.

|                               |                                                                                                                                |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **Heure limite**              | **à la fin de la séance 4** (l'heure exacte est donnée en séance)                                                              |
| **Ce qui est pris en compte** | Le tag `v1.…` le plus récent sur GitHub à l'heure limite (au moins `v1.0.0`), la même version sur npm, et `main` d'`agora-app` |
| **Adresses**                  | Déduites du compte du propriétaire ; la page Agenda sur `<proprietaire>.github.io/agora-app`, ou à l'adresse de `RENDU.md`     |
| **Dernière vérification**     | `npm run rendu` : aucune ligne ❌                                                                                              |

La documentation, `CONTRIBUTING.md`, `CHANGELOG.md` et `docs/note-de-conception.md` font partie de la
version taguée : committez-les avant de publier (livrable 4). Les dates prises en compte sont celles de
GitHub et de npm ; ce qui est poussé après l'heure limite n'est pas pris en compte.

## Assistants IA

Même règle qu'aux TP : autorisés, à condition de relire, tester et comprendre chaque ligne. Dites
dans votre note de conception comment vous les avez utilisés ; `RENDU.md` peut y renvoyer.
