# Préparer son poste — module Design System

BUT3 MMI · IUT de Marne-la-Vallée, Université Gustave Eiffel · Julien Khenkitisak

## En bref

Préparez votre ordinateur avant le cours du mercredi 13 janvier 2027 : comptez environ une heure. Le
TP 1 se fait chez vous juste après cette séance, il doit donc fonctionner sur votre machine.

À la fin de cette notice, vous aurez :

- trois comptes : GitHub, npm (avec double authentification) et Figma Education ;
- quatre outils : Node.js 22.12 ou plus récent, Git, VS Code et GitHub CLI ;
- le template du TP qui s'ouvre dans Storybook sur votre machine.

Utilisez de préférence votre ordinateur personnel : il faut les droits d'installation et environ 2 Go
d'espace libre. L'étape 2 existe en trois versions (macOS, Windows, Linux) : suivez seulement celle
de votre système. Un blocage ? Copiez le message d'erreur complet et envoyez-le à votre intervenant
avant le cours.

## Étape 1 — Créer vos comptes

Trois comptes gratuits suffisent ; choisissez des pseudos sobres, ils apparaîtront dans vos URL et
dans le nom de votre package. Prenez si possible le même pseudo sur GitHub et sur npm.

| Compte                                                   | À quoi il sert                                      | Point d'attention                                                                               |
| -------------------------------------------------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [GitHub](https://github.com/signup)                      | Héberger votre dépôt et publier votre Storybook     | Adresse e-mail personnelle durable ; activez la double authentification quand GitHub la demande |
| [npm](https://www.npmjs.com/signup)                      | Publier votre package `@pseudo/agora-ds`            | Pseudo en minuscules ; double authentification obligatoire pour publier                         |
| [Figma Education](https://www.figma.com/education/apply) | Ouvrir la maquette du cours et concevoir vos écrans | Gratuit (plan Professional) ; demande avec votre adresse e-mail universitaire                   |

**npm : activez la double authentification dès maintenant.** Sur npmjs.com, ouvrez Account, puis
Two-Factor Authentication, puis Enable 2FA. Choisissez une clé de sécurité : Touch ID, Windows Hello,
votre téléphone ou une clé USB.

- Rangez les codes de récupération ailleurs que sur l'appareil qui sert de clé (gestionnaire de mots
  de passe, papier).
- N'utilisez un code de récupération qu'en dernier recours : il bloque la publication pendant
  72 heures.

**Figma : faites vérifier votre statut d'étudiant.** Connectez-vous à Figma avec votre adresse
universitaire, ouvrez [figma.com/education/apply](https://www.figma.com/education/apply), choisissez
« Higher ed » et suivez la vérification SheerID. En attendant la validation, le plan gratuit Starter
suffit pour consulter la maquette du cours.

Sources :
[npm — configurer la double authentification](https://docs.npmjs.com/configuring-two-factor-authentication),
[Figma for Education](https://help.figma.com/hc/en-us/articles/360041061214).

## Étape 2 sur macOS — Installer les outils

Sur Mac, quatre installations suffisent ; ouvrez l'application Terminal pour les commandes.

1. **Git** : installez les outils en ligne de commande d'Apple, qui fournissent Git.

   ```sh
   xcode-select --install
   ```

2. **Node.js** : téléchargez l'installeur macOS de la version LTS sur
   [nodejs.org](https://nodejs.org/fr/download) et lancez-le. Vous utilisez déjà nvm ou Homebrew ?
   `nvm install --lts` ou `brew install node` conviennent aussi.
3. **VS Code** : téléchargez-le sur [code.visualstudio.com](https://code.visualstudio.com) et
   glissez-le dans Applications. Dans VS Code, ouvrez la palette (Cmd+Maj+P) et lancez « Shell
   Command: Install 'code' command in PATH ».
4. **GitHub CLI** : avec Homebrew, lancez la commande ci-dessous ; sinon, prenez l'installeur sur
   [cli.github.com](https://cli.github.com).

   ```sh
   brew install gh
   ```

Fermez puis rouvrez le Terminal, et passez à l'étape 3.

## Étape 2 sur Windows — Installer les outils

Sur Windows 10 ou 11, le gestionnaire winget installe les quatre outils en quatre commandes. Ouvrez
Terminal (ou PowerShell) et lancez :

```powershell
winget install --id Git.Git -e
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Microsoft.VisualStudioCode -e
winget install --id GitHub.cli -e
```

Acceptez les demandes d'autorisation, puis fermez et rouvrez le terminal pour que les commandes
soient reconnues. Sans winget, prenez les installeurs sur
[git-scm.com](https://git-scm.com/download/win), [nodejs.org](https://nodejs.org/fr/download)
(version LTS), [code.visualstudio.com](https://code.visualstudio.com) et
[cli.github.com](https://cli.github.com), en gardant les options par défaut.

Si `npm` répond que l'exécution de scripts est désactivée, autorisez-la pour votre compte :

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

## Étape 2 sur Linux — Installer les outils

Sur Linux, installez Node.js avec nvm plutôt qu'avec le paquet de votre distribution, souvent trop
ancien. Les exemples ci-dessous visent Debian et Ubuntu ; sur Fedora, remplacez `apt` par `dnf`.

1. **Git** :

   ```sh
   sudo apt install git
   ```

2. **Node.js** : installez nvm avec la commande indiquée sur
   [nodejs.org](https://nodejs.org/fr/download) (choisissez Linux, puis nvm), rouvrez le terminal,
   puis :

   ```sh
   nvm install --lts
   ```

3. **VS Code** : installez le paquet .deb ou .rpm de
   [code.visualstudio.com](https://code.visualstudio.com).
4. **GitHub CLI** : suivez les
   [instructions pour votre distribution](https://github.com/cli/cli/blob/trunk/docs/install_linux.md),
   qui ajoutent le dépôt officiel.

N'utilisez jamais `sudo` avec `npm` : avec nvm, ce n'est pas nécessaire.

## Étape 3 — Configurer Git, GitHub, npm et VS Code

Cette étape est identique sur les trois systèmes et prend dix minutes.

**Git** — donnez votre identité. Utilisez l'adresse de votre compte GitHub, ou l'adresse noreply
affichée dans GitHub, Settings, Emails si vous gardez votre e-mail privé.

```sh
git config --global user.name "Prénom Nom"
git config --global user.email "votre-adresse@exemple.fr"
git config --global init.defaultBranch main
```

**GitHub** — connectez le terminal à votre compte. Répondez GitHub.com, HTTPS, oui pour authentifier
Git, puis « Login with a web browser ». Aucune clé SSH n'est nécessaire pour ce module.

```sh
gh auth login
```

**npm** — connectez-vous ; le navigateur s'ouvre et vous validez avec votre clé de sécurité. La
session expire au bout de quelques heures : vous referez `npm login` juste avant de publier.

```sh
npm login
```

**VS Code** — installez les cinq extensions utilisées par le template (VS Code les proposera aussi
à l'ouverture du projet) :

```sh
code --install-extension dbaeumer.vscode-eslint
code --install-extension stylelint.vscode-stylelint
code --install-extension esbenp.prettier-vscode
code --install-extension vitest.explorer
code --install-extension figma.figma-vscode-extension
```

Source :
[GitHub Changelog — sessions npm login](https://github.blog/changelog/2025-12-09-npm-classic-tokens-revoked-session-based-auth-and-cli-token-management-now-available/).

## Étape 4 — Vérifier et lancer le template

Votre poste est prêt quand ces cinq commandes répondent comme prévu et que Storybook s'ouvre.

| Commande         | Résultat attendu                                 |
| ---------------- | ------------------------------------------------ |
| `node -v`        | v22.12.0 ou plus récent (par exemple v24 ou v26) |
| `npm -v`         | Un numéro de version                             |
| `git --version`  | Un numéro de version                             |
| `gh auth status` | « Logged in to github.com » avec votre pseudo    |
| `npm whoami`     | Votre pseudo npm                                 |

Lancez ensuite le template du TP :

```sh
git clone https://github.com/jkhenkit/design-system-template.git test-ds
cd test-ds
npm install
npm run storybook
```

Storybook s'ouvre sur <http://localhost:6006> avec « Agora DS », l'introduction et les fondations.
Arrêtez-le avec Ctrl+C, puis supprimez le dossier `test-ds` : le 13 janvier, vous créerez votre
propre dépôt, `agora-ds`, avec le bouton « Use this template », puis vous vous inscrirez au module
avec vos pseudos GitHub et npm.

Peu habitué à Git ? Le guide [Git et npm, pas à pas](guide-git-npm.md) reprend chaque commande du
module : ajouter des fichiers, committer, créer une branche, publier une version avec son tag,
lancer les commandes npm.

## En cas de problème

La plupart des blocages viennent d'une version de Node.js trop ancienne ou d'un terminal ouvert
avant l'installation : rouvrez-le d'abord.

| Symptôme                                                                  | Solution                                                                                          |
| ------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| `node -v` affiche une version inférieure à 22.12                          | Installez la version LTS ; avec nvm, lancez `nvm install --lts` puis `nvm alias default lts/*`    |
| « command not found » ou commande non reconnue juste après l'installation | Fermez et rouvrez le terminal (sous Windows, parfois la session)                                  |
| Windows : l'exécution de scripts est désactivée                           | `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` dans PowerShell, puis rouvrez le terminal   |
| Windows : « The token '&&' is not a valid statement separator »           | Tapez les commandes une par une, sans les enchaîner avec `&&`                                     |
| `EACCES` ou permission refusée avec npm                                   | N'utilisez pas `sudo` ; sur macOS ou Linux, installez Node.js avec nvm                            |
| `npm install` signale des scripts d'installation non exécutés             | Normal avec les versions récentes de npm : le template fonctionne sans, ne forcez rien            |
| `git push` refusé avec le code GH007                                      | Votre e-mail est privé : mettez l'adresse noreply de GitHub dans `git config --global user.email` |
| `npm publish` répond 401 ou 403                                           | Session expirée : refaites `npm login`, puis vérifiez la double authentification                  |
| Le port 6006 est déjà utilisé                                             | Acceptez le port proposé par Storybook, ou fermez l'autre Storybook                               |
| Clone ou installation bloqués sur le réseau de l'IUT                      | Réessayez en partage de connexion ; utilisez HTTPS, pas SSH                                       |
| Vérification Figma Education refusée                                      | Vérifiez que vous utilisez l'adresse universitaire ; le plan Starter suffit en attendant          |
