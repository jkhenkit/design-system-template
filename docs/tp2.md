# TP 2 — Formulaires et retours : le parcours d'inscription

|                         |                                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------- |
| **Rendu**               | **la veille de la séance 3, à 23 h 59** (la date vous sera communiquée)            |
| **Modalité**            | individuel, dans votre dépôt `agora-ds` du TP 1                                    |
| **Temps estimé**        | 10 à 12 heures, à répartir sur plusieurs semaines                                  |
| **Maquette**            | [Figma — Agora](https://www.figma.com/design/5c44d5hwQoM2AZDqHAXRkQ/Design-System) |
| **Application de test** | votre dépôt `agora-app` du TP 1                                                    |
| **Aide**                | [Git et npm, pas à pas](guide-git-npm.md)                                          |

## Objectifs

À la fin de ce TP, vous saurez :

1. construire des **champs de formulaire accessibles** : libellé relié, aide, message d'erreur ;
2. choisir entre une **case à cocher** et un **interrupteur**, et donner à chacun le bon rôle ;
3. annoncer un **message de retour** sans interrompre inutilement l'utilisateur ;
4. écrire des **tests d'interaction** dans Storybook ;
5. publier une **version mineure** avec son journal des modifications (`CHANGELOG.md`).

> **Prérequis.** Votre TP 1 est terminé : `npm run check` est vert et la version 0.1.0 est publiée.
> Si ce n'est pas le cas, terminez-le d'abord : ce TP s'appuie sur Button et Text.

---

## Étape 0 — Récupérer le kit du TP 2 (30 min)

Le kit contient les squelettes des quatre composants, leurs **tests de contrat**, ce sujet et celui
du [projet final](projet-final.md).

1. Partez d'un `main` à jour, sans modification en cours : `git status` doit répondre « nothing to
   commit ».

   ```bash
   git switch main
   git pull
   git status
   ```

2. Créez les quatre composants avec le générateur : il crée les fichiers et les ajoute aux exports.

   ```bash
   npm run generate -- text-field
   npm run generate -- checkbox
   npm run generate -- switch
   npm run generate -- alert
   ```

3. Remplacez leur contenu par celui du kit, publié sur la branche `tp2` du template :

   ```bash
   git remote add template https://github.com/jkhenkit/design-system-template.git
   git fetch template tp2
   git checkout template/tp2 -- src/components/text-field src/components/checkbox src/components/switch src/components/alert src/patterns docs/tp2.md docs/projet-final.md
   ```

4. Lancez `npm run test` : les tests du TP 1 passent, ceux des quatre nouveaux composants échouent.
   Committez et poussez le kit :

   ```bash
   git add .
   git commit -m "chore: récupérer le kit du TP 2"
   git push
   ```

## Étape 1 — Lire les contrats (30 min)

Lisez les quatre fichiers `*.test.tsx`. Repérez les notions nouvelles :

| Notion                    | Où                  | Ce qu'elle garantit                                                        |
| ------------------------- | ------------------- | -------------------------------------------------------------------------- |
| `<label for>` et `id`     | TextField, Checkbox | Cliquer sur le libellé active le champ ; le lecteur d'écran lit le libellé |
| `aria-describedby`        | TextField, Checkbox | L'aide et l'erreur sont lues avec le champ                                 |
| `aria-invalid`            | TextField           | Le champ est annoncé comme invalide, pas seulement coloré en rouge         |
| `role="switch"`           | Switch              | L'interrupteur est annoncé « activé » ou « désactivé »                     |
| `role="status"`/`"alert"` | Alert               | Un succès est annoncé poliment, une erreur interrompt                      |
| `useId()`                 | TextField, Checkbox | Chaque champ a un identifiant unique, même sans `id` fourni                |

Comme au TP 1, ne modifiez pas ces tests : faites-les passer.

## Étape 2 — TextField (2 h)

Le champ le plus utilisé de tout design system. Travaillez dans le même ordre qu'au TP 1 : `.tsx`,
puis `.css`, puis les tests au vert.

- Sortez `label`, `hint` et `error` des props : ce ne sont pas des attributs HTML.
- Générez un identifiant avec `useId()` quand le développeur n'en fournit pas.
- Construisez `aria-describedby` avec les identifiants de l'aide **puis** de l'erreur.
- Un champ obligatoire affiche une astérisque, masquée aux lecteurs d'écran (`aria-hidden`) :
  l'attribut `required` suffit à l'annoncer.
- La classe passée par le développeur va sur le **conteneur** ; les autres props vont sur `<input>`.

**États à styler** : repos, survol, `:focus-visible`, invalide, désactivé. L'erreur ne repose pas
que sur la couleur : le message dit quoi corriger.

Dès que les tests de TextField sont verts, committez
([guide, section 4](guide-git-npm.md#4-écrire-un-bon-message-de-commit)) :

```bash
git add src/components/text-field
git commit -m "feat(text-field): relier le libellé, l'aide et l'erreur"
git push
```

## Étape 3 — Checkbox et Switch (2 h)

Les deux composants utilisent une case à cocher native `<input type="checkbox">`, ce qui vous donne
gratuitement le clavier (Espace) et l'envoi dans les formulaires.

|             | Checkbox                                  | Switch                                      |
| ----------- | ----------------------------------------- | ------------------------------------------- |
| **Quand**   | Un choix validé à l'envoi d'un formulaire | Une option qui prend effet immédiatement    |
| **Exemple** | « J'accepte le règlement »                | « Recevoir un rappel la veille »            |
| **Annoncé** | « case à cocher, cochée »                 | « interrupteur, activé »                    |
| **API**     | `onChange` natif                          | `onCheckedChange(checked: boolean)` en plus |

- `type="checkbox"` (et `role="switch"`) se placent **après** `{...props}` : personne ne doit pouvoir
  les remplacer.
- Pour dessiner la case et l'interrupteur, `appearance: none` retire le style du navigateur.
  La coche et le curseur sont des pseudo-éléments `::before`.
- Pensez à `@media (prefers-reduced-motion: reduce)` pour l'animation de l'interrupteur.

Un commit par composant : `feat(checkbox): …`, puis `feat(switch): …`.

## Étape 4 — Alert (1 h)

- `role="status"` pour `info` et `success` ; `role="alert"` pour `warning` et `danger`.
- Le bouton « Fermer » n'apparaît que si `onClose` est fourni. C'est un `<button type="button">`
  avec `aria-label="Fermer"` ; le symbole × est masqué aux lecteurs d'écran.
- Le titre porte le sens (« Inscription confirmée ») : la couleur ne suffit jamais.

Puis committez : `feat(alert): …`.

## Étape 5 — Stories et tests d'interaction (2 h)

1. Pour chaque composant, une story par état, plus une story qui réunit tous les états.
2. Complétez le pattern **Formulaire d'inscription** (`src/patterns/inscription.stories.tsx`) avec deux
   stories qui ont une fonction `play` : une adresse incomplète, puis une inscription réussie.
   Ouvrez l'onglet **Interactions** de Storybook : chaque étape doit être verte.
3. Onglet **Accessibility** : zéro violation, en thème clair comme en thème sombre.

```tsx
export const AdresseIncomplete: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.type(canvas.getByRole('textbox', { name: 'Adresse e-mail' }), 'ada@');
    // … à vous : envoyer le formulaire, puis vérifier aria-invalid avec expect
  },
};
```

Committez les stories, par exemple avec `test(inscription): ajouter les deux parcours du formulaire`.

## Étape 6 — Publier la version 0.2.0 (45 min)

Quatre composants ajoutés, rien de cassé : c'est une version **mineure**. Son tag `v0.2.0` sera votre
rendu. Chaque commande est détaillée dans le
[guide, section 6](guide-git-npm.md#6-publier-une-version--le-tag-et-npm).

1. Créez `CHANGELOG.md` à la racine, au format [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) :

   ```markdown
   ## [0.2.0] - AAAA-MM-JJ

   ### Ajouté

   - TextField : champ de saisie avec libellé, aide et message d'erreur.
   - Checkbox, Switch et Alert.
   ```

2. Ajoutez `CHANGELOG.md` au tableau `files` de `package.json` pour qu'il parte avec le package.
3. Mettez à jour `RENDU.md` pour le TP 2 : ce qui manque, ce que vous avez fait en plus, votre usage de l'IA.
4. Committez ces trois fichiers :

   ```bash
   git add CHANGELOG.md package.json RENDU.md
   git commit -m "docs(changelog): préparer la 0.2.0"
   git push
   ```

5. Vérifiez, créez la version, construisez et contrôlez le contenu du package, qui contient
   maintenant `CHANGELOG.md` :

   ```bash
   npm run check
   git status
   npm version minor
   npm run build
   npm pack --dry-run
   ```

6. Publiez, puis poussez le commit et le tag. Si `npm whoami` n'affiche pas votre pseudo, lancez
   `npm login` avant `npm publish`.

   ```bash
   npm whoami
   npm publish
   git push --follow-tags
   ```

7. Vérifiez votre rendu, puis corrigez chaque ligne ❌ :

   ```bash
   npm run rendu
   ```

## Étape 7 — Le formulaire dans l'application de test (1 h 30)

Dans votre dossier `agora-app` (`cd ../agora-app`), mettez à jour le design system, puis reproduisez
le **formulaire d'inscription** de la maquette, ouvert depuis le bouton « S'inscrire » de la carte
événement.

- **React** : `npm install @<pseudo>/agora-ds@latest`, puis composez le formulaire avec vos composants.
- **HTML** : changez la version dans l'adresse jsDelivr (`@0.2.0`), écrivez le balisage avec les classes
  du design system et les mêmes attributs que vos composants (`for`, `aria-describedby`,
  `aria-invalid`), puis une petite validation en JavaScript à l'envoi.

Comme au TP 1 : si un style manque, ne le codez pas dans l'application ; notez-le pour le projet final.

Enregistrez une capture du formulaire sous `captures/tp2-formulaire.png`, affichez-la dans le README,
puis committez et poussez :

```bash
git add .
git commit -m "feat(app): ajouter le formulaire d'inscription"
git push
```

## Rendu

Rien à déposer : comme au TP 1, votre rendu, c'est votre dépôt au tag de la version, avec votre
application.

|                               |                                                                                                                               |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| **Heure limite**              | **la veille de la séance 3, à 23 h 59** (heure de Paris, date communiquée en séance 2)                                        |
| **Ce qui est pris en compte** | Le tag `v0.2.…` le plus récent sur GitHub à l'heure limite, la même version sur npm, et `main` d'`agora-app` à l'heure limite |
| **Adresses**                  | Les mêmes qu'au TP 1, ou celles indiquées dans l'en-tête de `RENDU.md`                                                        |
| **Dernière vérification**     | `npm run rendu` : aucune ligne ❌                                                                                             |

Les dates prises en compte sont celles de GitHub et de npm. Ce qui est poussé après l'heure limite
n'est pas pris en compte. Sans tag, c'est l'état de `main` à l'heure limite qui est pris en compte.

### Liste de vérification

- [ ] `npm run rendu` n'affiche aucune ligne ❌
- [ ] `npm run check` est entièrement vert
- [ ] Aucun `#hex`, `px` ou `rem` dans le CSS des composants
- [ ] Le libellé, l'aide et l'erreur sont lus avec chaque champ
- [ ] La case à cocher et l'interrupteur fonctionnent au clavier, focus visible
- [ ] Les deux stories du formulaire passent dans l'onglet Interactions
- [ ] Zéro violation dans l'onglet Accessibility, en clair et en sombre
- [ ] `CHANGELOG.md` et `RENDU.md` sont à jour, la version 0.2.0 est publiée et son tag poussé
- [ ] Le formulaire d'inscription fonctionne dans `agora-app`, avec sa capture `captures/tp2-formulaire.png`

### Pour aller plus loin

- Ajoutez un composant **Textarea** qui réutilise le contrat de TextField.
- Affichez une icône par statut dans Alert (masquée aux lecteurs d'écran).
- Ajoutez au formulaire un résumé des erreurs, avec un lien vers chaque champ.

Signalez ce que vous avez fait en plus dans `RENDU.md`.

## Assistants IA

Même règle qu'au TP 1 : vous pouvez vous faire aider par un assistant IA. Vous restez responsable de
ce que vous rendez : relisez, testez et comprenez chaque ligne. Dites dans `RENDU.md` comment vous
l'avez utilisé.

## Problèmes fréquents

| Symptôme                                                 | Solution                                                                                                                |
| -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `git checkout` : « pathspec did not match »              | Lancez d'abord `git fetch template tp2`, puis recopiez la commande en entier                                            |
| `git remote add` : « remote template already exists »    | Le remote existe déjà : passez directement à `git fetch template tp2`                                                   |
| Le libellé ne coche pas la case                          | `htmlFor` du `<label>` doit valoir exactement l'`id` de l'`<input>`                                                     |
| `toHaveAccessibleDescription` échoue                     | Vérifiez l'ordre et les espaces dans `aria-describedby` : l'aide puis l'erreur                                          |
| L'onglet Interactions ne montre rien                     | La story n'a pas de fonction `play`, ou elle a levé une erreur : lisez la console                                       |
| `npm version` refuse de s'exécuter                       | Des fichiers ne sont pas committés : committez, puis relancez                                                           |
| `npm run rendu` : « CHANGELOG.md : ajoutez la section… » | La section se crée **avant** `npm version` ; version déjà publiée : passez à la version patch suivante, avec sa section |
| jsDelivr sert encore l'ancienne version                  | Indiquez la version dans l'adresse : `…/agora-ds@0.2.0/dist/styles.css`                                                 |
| Un autre problème avec Git ou npm                        | Voir le [guide, section 10](guide-git-npm.md#10-problèmes-fréquents)                                                    |
