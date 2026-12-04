# Projet final — Agora DS 1.0 et la page Agenda

|                |                                                                                  |
| -------------- | -------------------------------------------------------------------------------- |
| **Modalité**   | en binôme                                                                        |
| **Calendrier** | lancé à la séance 2, travaillé aux séances 3 et 4, rendu à la fin de la séance 4 |
| **Dates**      | les dates des séances 3 et 4 vous seront communiquées                            |
| **Poids**      | c'est la note la plus pondérée du module                                         |
| **Soutenance** | aucune : votre dépôt, votre Storybook et votre note de conception suffisent      |

## L'objectif

Faire passer votre design system en **version 1.0** et l'utiliser pour livrer la page **Agenda**
d'Agora : la liste des événements, leurs filtres, le détail d'un événement et l'inscription.

Vous travaillez comme une petite équipe design system : vous décidez, vous documentez vos décisions,
vous relisez le code de votre binôme et vous publiez une version stable.

## Organisation du binôme

1. Choisissez **un** des deux dépôts du TP 2 comme base. Ajoutez votre binôme comme collaborateur
   (_Settings → Collaborators_).
2. Protégez la branche `main` (_Settings → Branches_) : toute modification passe par une
   **pull request** relue par l'autre membre, avec les vérifications GitHub au vert.
3. Publiez le package sous le scope npm du propriétaire du dépôt, et ajoutez l'autre membre comme
   mainteneur si vous le souhaitez (`npm owner add`).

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

Cette fois, **c'est vous qui écrivez les tests de contrat**, avant le composant.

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

Publiée sur npm. Si vous avez cassé une API depuis la 0.2.0, le CHANGELOG explique comment migrer.

### 5. La page Agenda

Dans l'application de test : la liste des événements, des filtres, le détail d'un événement et le
formulaire d'inscription du TP 2. Uniquement avec votre design system, et responsive du mobile au
grand écran.

### 6. La note de conception

Deux pages au maximum, dans `docs/note-de-conception.md`. Elle remplace la soutenance :

- les trois décisions les plus importantes et ce que vous avez écarté ;
- votre audit d'accessibilité : ce que vous avez vérifié, ce qui reste à corriger ;
- la répartition du travail dans le binôme ;
- ce que vous feriez ensuite.

## Calendrier conseillé

| Quand                    | Quoi                                                                     |
| ------------------------ | ------------------------------------------------------------------------ |
| Avant la séance 3        | Former le binôme, choisir le dépôt de base, choisir les trois composants |
| Séance 3                 | Écrire les contrats, construire les composants, poser le thème           |
| Entre les séances 3 et 4 | Documentation, page Agenda, revue de code croisée                        |
| Séance 4                 | Revue croisée entre binômes, corrections, version 1.0.0, rendu           |

La **revue croisée** de la séance 4 n'est pas notée : chaque binôme teste le travail d'un autre
binôme pendant vingt minutes et lui laisse ses remarques dans une issue GitHub.

## Rendu

À la fin de la séance 4, un seul dépôt de rendu par binôme, avec ces liens dans son README :

1. le dépôt GitHub du design system ;
2. le Storybook en ligne ;
3. le package 1.0.0 sur npmjs.com ;
4. la page Agenda en ligne (GitHub Pages, Netlify ou Vercel) ;
5. la note de conception.

### Barème indicatif (/20)

| Critère                                                           | Points |
| ----------------------------------------------------------------- | ------ |
| Trois composants : contrats écrits par vous, tests verts, stories | 6      |
| Page Agenda : fidélité, responsive, uniquement le design system   | 4      |
| Thème supplémentaire par les tokens                               | 3      |
| Documentation et note de conception                               | 3      |
| Accessibilité : clavier, focus, contrastes, audit                 | 2      |
| Travail en équipe : pull requests, revues, historique, CI au vert | 2      |

La note est commune au binôme. L'historique Git et les revues de pull request permettent de vérifier
que chacun a contribué.

## Assistants IA

Même règle qu'aux TP : autorisés, à condition de relire, tester et comprendre chaque ligne. Dites
dans votre note de conception comment vous les avez utilisés.
