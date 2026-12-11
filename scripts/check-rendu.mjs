/**
 * Vérifie votre rendu comme le fera la correction, sans rien modifier.
 *
 *   npm run rendu
 *
 * Sur GitHub, le workflow « Rendu » lance la même vérification à chaque tag de version
 * (npm run rendu -- --ci). Chaque ligne est expliquée dans docs/guide-git-npm.md, section 8.
 */
import { spawnSync } from 'node:child_process';
import { appendFileSync, existsSync, readFileSync } from 'node:fs';

const CI = process.argv.includes('--ci');
const TEMPLATE = 'jkhenkit/design-system-template';
const RAW = `https://raw.githubusercontent.com/${TEMPLATE}`;

// Les trois rendus : série de versions, heure limite et captures attendues dans l'application
const RENDUS = {
  tp1: {
    nom: 'TP 1',
    serie: '0.1',
    limite: 'mardi 23 mars 2027 à 23 h 59',
    captures: ['captures/tp1-carte.png'],
  },
  tp2: {
    nom: 'TP 2',
    serie: '0.2',
    limite: 'la veille de la séance 3 à 23 h 59',
    captures: ['captures/tp2-formulaire.png'],
  },
  projet: {
    nom: 'projet final',
    serie: '1',
    limite: 'la fin de la séance 4',
    captures: ['captures/agenda-mobile.png', 'captures/agenda-ordinateur.png'],
  },
};
// Tests de contrat officiels, et branche du template qui fait foi
const TESTS_OFFICIELS = {
  button: 'main',
  text: 'main',
  chip: 'main',
  divider: 'main',
  'text-field': 'tp2',
  checkbox: 'tp2',
  switch: 'tp2',
  alert: 'tp2',
};
const COMPOSANTS_PROJET = [
  'card',
  'tabs',
  'dialog',
  'select',
  'pagination',
  'avatar',
  'badge',
  'toast',
];
const THEMES_PROJET = ['contraste-eleve', 'seconde-marque'];

// ---------- affichage ----------
const lignes = [];
const ICONES = { ok: '✅', attention: '⚠️ ', erreur: '❌' };
function noter(niveau, texte) {
  lignes.push({ niveau, texte });
  console.log(`${ICONES[niveau]} ${texte}`);
}
const ok = (texte) => noter('ok', texte);
const attention = (texte) => noter('attention', texte);
const erreur = (texte) => noter('erreur', texte);

// ---------- outils ----------
function lancer(commande, args) {
  const r = spawnSync(commande, args, {
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
    // Sous Windows, npm est un script (npm.cmd) qui ne se lance qu'à travers le shell
    shell: process.platform === 'win32' && commande === 'npm',
  });
  return {
    code: r.status ?? 1,
    sortie: (r.stdout || '').trimEnd(),
    erreurs: (r.stderr || '').trimEnd(),
  };
}
const git = (...args) => lancer('git', args);
const npm = (...args) => lancer('npm', args);

async function recuperer(url, methode = 'GET') {
  try {
    const reponse = await fetch(url, { method: methode, signal: AbortSignal.timeout(10_000) });
    const texte = methode === 'GET' && reponse.ok ? await reponse.text() : '';
    return { statut: reponse.status, texte };
  } catch {
    return { statut: 0, texte: '' }; // pas de réseau, proxy…
  }
}

const normaliser = (texte) => texte.replace(/\r\n/g, '\n').trimEnd();
const dateFr = (iso) =>
  new Date(iso).toLocaleString('fr-FR', {
    timeZone: 'Europe/Paris',
    dateStyle: 'long',
    timeStyle: 'short',
  });
// Dernières lignes d'une sortie, sans les codes de couleur du terminal
const COULEURS = new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g');
const fin = (texte, n = 15) =>
  texte
    .replace(COULEURS, '')
    .split('\n')
    .filter((l) => l.trim())
    .slice(-n)
    .map((l) => `     ${l}`)
    .join('\n');

// En-tête YAML de RENDU.md : clés simples et listes [a, b], sans dépendance
function lireEnTete(texte) {
  const bloc = texte.match(/^---\n([\s\S]*?)\n---/);
  const infos = {};
  if (!bloc) return infos;
  for (const brut of bloc[1].split('\n')) {
    const ligne = brut.replace(/\s+#.*$/, '').trim();
    const paire = ligne.match(/^([a-z_]+):\s*(.*)$/);
    if (!paire) continue;
    const valeur = paire[2].trim();
    const sansGuillemets = (v) => v.trim().replace(/^["']|["']$/g, '');
    infos[paire[1]] =
      valeur.startsWith('[') && valeur.endsWith(']')
        ? valeur.slice(1, -1).split(',').map(sansGuillemets).filter(Boolean)
        : sansGuillemets(valeur) || null;
  }
  return infos;
}

console.log('\nVérification du rendu\n');

// ---------- dépôt et package.json ----------
let depot = null;
if (CI && process.env.GITHUB_REPOSITORY) {
  const [compte, nom] = process.env.GITHUB_REPOSITORY.split('/');
  depot = { compte, nom };
} else {
  const origine = git('config', '--get', 'remote.origin.url');
  const m = origine.sortie.match(/github\.com[/:]([^/]+)\/(.+?)(?:\.git)?\/?$/);
  if (origine.code === 0 && m) depot = { compte: m[1], nom: m[2] };
}
if (!depot)
  erreur('Dépôt GitHub introuvable : clonez votre dépôt avec git clone (guide, section 2).');
else if (depot.nom !== 'agora-ds')
  attention(
    `Votre dépôt s'appelle « ${depot.nom} » : le nom attendu est agora-ds (Settings → General).`,
  );
else ok(`Dépôt GitHub : ${depot.compte}/${depot.nom}`);

const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const nomPackage = pkg.name || '';
const placeholder = nomPackage.startsWith('@votre-pseudo/');
if (placeholder)
  erreur('Nom du package : remplacez @votre-pseudo par votre pseudo npm dans package.json.');
else if (!/^@[a-z0-9][a-z0-9._~-]*\/agora-ds$/.test(nomPackage))
  attention(`Nom du package « ${nomPackage} » : le nom attendu est @<votre-pseudo-npm>/agora-ds.`);
else ok(`Nom du package : ${nomPackage}`);

const pages = depot ? `https://${depot.compte.toLowerCase()}.github.io/${depot.nom}/` : null;
if (depot) {
  const urlDepot = typeof pkg.repository === 'string' ? pkg.repository : pkg.repository?.url || '';
  const attendu = `github.com/${depot.compte}/${depot.nom}`.toLowerCase();
  if (!urlDepot.toLowerCase().includes(attendu))
    attention(
      `package.json, champ repository : indiquez git+https://github.com/${depot.compte}/${depot.nom}.git`,
    );
  else ok('package.json : champ repository renseigné');
  if ((pkg.homepage || '').replace(/\/?$/, '/').toLowerCase() !== pages)
    attention(`package.json, champ homepage : indiquez ${pages}`);
  else ok('package.json : champ homepage renseigné');
}
if (!pkg.author || /votre nom/i.test(JSON.stringify(pkg.author)))
  attention('package.json, champ author : indiquez votre nom.');

// ---------- version et rendu ----------
const version = pkg.version || '0.0.0';
const [majeure, mineure] = version.split('.').map(Number);
const etape = majeure >= 1 ? 'projet' : mineure >= 2 ? 'tp2' : mineure === 1 ? 'tp1' : null;
const rendu = etape ? RENDUS[etape] : null;
if (!rendu) erreur(`Version ${version} : créez et publiez d'abord la 0.1.0 (guide, section 6).`);
else if (majeure === 0 && mineure > 2)
  attention(`Version ${version} inattendue : le TP 2 se rend en 0.2.x, le projet final en 1.x.`);
else ok(`Version ${version} : rendu du ${rendu.nom}`);

// ---------- Git ----------
const tag = `v${version}`;
if (!CI) {
  const etat = git('status', '--porcelain');
  if (etat.sortie) {
    const fichiers = etat.sortie.split('\n').map((l) => l.slice(3));
    const liste = fichiers.slice(0, 3).join(', ') + (fichiers.length > 3 ? '…' : '');
    attention(`Fichiers non committés, absents du rendu : ${liste}`);
  } else ok('Tout est committé');
  const branche = git('rev-parse', '--abbrev-ref', 'HEAD').sortie;
  if (branche !== 'main') attention(`Vous êtes sur « ${branche} » : le rendu se fait depuis main.`);
  const enAvance = git('rev-list', '--count', '@{u}..HEAD');
  if (enAvance.code !== 0) attention('Branche non reliée à GitHub : git push -u origin main');
  else if (Number(enAvance.sortie) > 0)
    attention(`${enAvance.sortie} commit(s) pas encore poussé(s) : git push --follow-tags`);
  else ok('Tout est poussé sur GitHub');
}
if (rendu) {
  if (CI && process.env.GITHUB_REF_TYPE === 'tag') {
    const ref = process.env.GITHUB_REF_NAME;
    if (ref !== tag)
      erreur(`Le tag ${ref} ne correspond pas à la version ${version} : utilisez npm version.`);
    else ok(`Tag ${tag}`);
  } else {
    const local = git('rev-parse', '--verify', '--quiet', `refs/tags/${tag}`);
    if (local.code !== 0) erreur(`Le tag ${tag} n'existe pas : créez la version avec npm version.`);
    else {
      const distant = git('ls-remote', '--tags', 'origin', `refs/tags/${tag}`);
      if (distant.code !== 0)
        attention(`Impossible de joindre GitHub pour vérifier le tag ${tag}.`);
      else if (!distant.sortie)
        erreur(`Le tag ${tag} n'est pas sur GitHub : git push --follow-tags`);
      else if (!distant.sortie.startsWith(local.sortie))
        erreur(`Le tag ${tag} de GitHub diffère du vôtre : passez à la version patch suivante.`);
      else ok(`Tag ${tag} poussé sur GitHub`);
      const apres = Number(git('rev-list', '--count', `${tag}..HEAD`).sortie);
      if (apres > 0)
        attention(`${apres} commit(s) après ${tag} : ils compteront avec la prochaine version.`);
    }
  }
}

// ---------- npm ----------
if (rendu && !placeholder) {
  const vue = npm('view', nomPackage, 'time', '--json');
  if (vue.code !== 0) {
    if (/E404/.test(vue.sortie + vue.erreurs))
      erreur(`Le package ${nomPackage} n'est pas sur npm : npm publish (guide, section 6).`);
    else attention('Impossible de joindre npm : publication non vérifiée.');
  } else {
    // npm 12 répond par un tableau d'objets, les versions précédentes par un objet
    const brut = JSON.parse(vue.sortie || '{}');
    const dates = Array.isArray(brut) ? Object.assign({}, ...brut) : brut;
    if (!dates[version])
      erreur(`La version ${version} n'est pas publiée : npm publish (guide, section 6).`);
    else ok(`Version ${version} publiée sur npm le ${dateFr(dates[version])}`);
  }
}

// ---------- tests de contrat officiels ----------
let intacts = 0;
let horsLigne = false;
for (const [composant, branche] of Object.entries(TESTS_OFFICIELS)) {
  const fichier = `src/components/${composant}/${composant}.test.tsx`;
  if (!existsSync(fichier) || horsLigne) continue;
  const officiel = await recuperer(`${RAW}/${branche}/${fichier}`);
  if (officiel.statut !== 200) {
    horsLigne = true;
    attention('Impossible de récupérer les tests officiels : comparaison non faite.');
    continue;
  }
  if (normaliser(readFileSync(fichier, 'utf8')) === normaliser(officiel.texte)) intacts++;
  else
    attention(
      `Test de contrat modifié : ${fichier}. La correction utilise la version officielle : https://github.com/${TEMPLATE}/blob/${branche}/${fichier}`,
    );
}
if (intacts) ok(`Tests de contrat officiels intacts : ${intacts}`);

// ---------- documents du rendu ----------
if (etape === 'tp1' && existsSync('docs/inventaire.md')) {
  const modele = await recuperer(`${RAW}/main/docs/inventaire.md`);
  const inventaire = normaliser(readFileSync('docs/inventaire.md', 'utf8'));
  if (modele.statut === 200 && inventaire === normaliser(modele.texte))
    attention("docs/inventaire.md n'est pas complété (TP 1, étape 2).");
  else ok('docs/inventaire.md complété');
}
if (etape === 'tp2' || etape === 'projet') {
  if (!existsSync('CHANGELOG.md')) erreur('CHANGELOG.md manquant (TP 2, étape 6).');
  else {
    if (!readFileSync('CHANGELOG.md', 'utf8').includes(`## [${version}]`))
      erreur(`CHANGELOG.md : ajoutez la section « ## [${version}] - AAAA-MM-JJ ».`);
    else ok(`CHANGELOG.md : section ${version} présente`);
    if (!(pkg.files || []).includes('CHANGELOG.md'))
      attention('package.json : ajoutez CHANGELOG.md au tableau files.');
  }
}
if (etape === 'projet')
  for (const fichier of ['CONTRIBUTING.md', 'docs/note-de-conception.md'])
    if (!existsSync(fichier)) attention(`${fichier} manquant (projet final, livrables).`);

let infos = {};
if (!existsSync('RENDU.md')) erreur('RENDU.md manquant : reprenez le modèle du template.');
else {
  const texte = normaliser(readFileSync('RENDU.md', 'utf8'));
  infos = lireEnTete(texte);
  if (texte.includes('À compléter'))
    attention('RENDU.md : complétez les rubriques « À compléter ».');
  else ok('RENDU.md complété');
  for (const cle of ['storybook', 'application', 'application_en_ligne'])
    if (infos[cle] && !infos[cle].startsWith('https://'))
      attention(`RENDU.md : l'adresse ${cle} doit commencer par https://`);
  if (etape === 'projet') {
    const binome = Array.isArray(infos.binome) ? infos.binome : [];
    const composants = Array.isArray(infos.composants) ? infos.composants : [];
    const inconnus = composants.filter((c) => !COMPOSANTS_PROJET.includes(c));
    if (binome.length !== 2) erreur('RENDU.md : indiquez vos deux comptes GitHub (binome).');
    if (composants.length !== 3 || inconnus.length)
      erreur(`RENDU.md : indiquez trois composants parmi ${COMPOSANTS_PROJET.join(', ')}.`);
    if (!THEMES_PROJET.includes(infos.theme))
      erreur(`RENDU.md : indiquez votre thème, ${THEMES_PROJET.join(' ou ')}.`);
  }
}

// ---------- en ligne : Storybook, application ----------
const liens = {};
if (depot) {
  liens.depot = `https://github.com/${depot.compte}/${depot.nom}`;
  liens.storybook = infos.storybook || pages;
  if (!placeholder) liens.npm = `https://www.npmjs.com/package/${nomPackage}`;
  liens.application = infos.application || `https://github.com/${depot.compte}/agora-app`;
  if (infos.application_en_ligne || etape === 'projet')
    liens.enLigne =
      infos.application_en_ligne || `https://${depot.compte.toLowerCase()}.github.io/agora-app/`;

  const storybook = await recuperer(liens.storybook, 'HEAD');
  if (storybook.statut === 200) ok(`Storybook en ligne : ${liens.storybook}`);
  else if (storybook.statut === 0) attention('Impossible de vérifier le Storybook en ligne.');
  else
    erreur(`Storybook introuvable sur ${liens.storybook} : activez GitHub Pages (TP 1, étape 0).`);

  const app = liens.application.match(/github\.com\/([^/]+)\/([^/#?]+)/);
  if (rendu && !app) attention("RENDU.md : l'adresse application doit être un dépôt GitHub.");
  if (rendu && app)
    for (const capture of rendu.captures) {
      const url = `https://raw.githubusercontent.com/${app[1]}/${app[2]}/main/${capture}`;
      const reponse = await recuperer(url, 'HEAD');
      if (reponse.statut === 200) ok(`Capture de l'application : ${capture}`);
      else if (reponse.statut === 0)
        attention("Impossible de vérifier les captures de l'application.");
      else attention(`Capture absente de ${app[1]}/${app[2]} : ajoutez ${capture} sur main.`);
    }
  if (etape === 'projet') {
    const agenda = await recuperer(liens.enLigne, 'HEAD');
    if (agenda.statut === 200) ok(`Page Agenda en ligne : ${liens.enLigne}`);
    else if (agenda.statut === 0) attention('Impossible de vérifier la page Agenda en ligne.');
    else
      erreur(`Page Agenda introuvable sur ${liens.enLigne} : indiquez son adresse dans RENDU.md.`);
  }
}

// ---------- code : check, build, contenu du package ----------
console.log('\nnpm run check, puis npm run build : une à deux minutes…\n');
const check = npm('run', 'check');
if (check.code !== 0)
  erreur(
    `npm run check échoue ; relancez-le pour le détail.\n${fin(check.sortie + '\n' + check.erreurs)}`,
  );
else ok('npm run check : lint, types et tests au vert');
const build = npm('run', 'build');
if (build.code !== 0) erreur(`npm run build échoue.\n${fin(build.sortie + '\n' + build.erreurs)}`);
else {
  ok('npm run build : package construit');
  const pack = npm('pack', '--dry-run', '--json');
  let fichiers = [];
  try {
    // npm 10 et 11 répondent par un tableau, npm 12 par un objet indexé par le nom du package
    const donnees = JSON.parse(pack.sortie.slice(pack.sortie.search(/^[[{]/m)));
    const paquet = Array.isArray(donnees) ? donnees[0] : Object.values(donnees)[0];
    fichiers = paquet.files.map((f) => f.path);
  } catch {
    attention('Contenu du package illisible : lancez npm pack --dry-run.');
  }
  if (fichiers.length) {
    const requis = ['dist/index.js', 'dist/index.d.ts', 'dist/styles.css', 'dist/tokens.css'];
    const manquants = requis.filter((f) => !fichiers.includes(f));
    const intrus = fichiers.filter((f) => f.startsWith('src/') || /\.(test|stories)\./.test(f));
    if (manquants.length) erreur(`Contenu du package : il manque ${manquants.join(', ')}.`);
    else if (intrus.length)
      erreur(`Contenu du package : fichiers en trop (${intrus.slice(0, 3).join(', ')}…).`);
    else ok(`Contenu du package : ${fichiers.length} fichiers, dist/ complet`);
  }
}

// ---------- bilan ----------
const nb = (niveau) => lignes.filter((l) => l.niveau === niveau).length;
const adresses = [
  ['Dépôt', liens.depot],
  ['Storybook', liens.storybook],
  ['Package npm', liens.npm],
  ['Application', liens.application],
  ['Application en ligne', liens.enLigne],
].filter(([, url]) => url);
const bilan = `${nb('erreur')} erreur(s), ${nb('attention')} point(s) à vérifier`;
const regle = rendu
  ? `Le ${rendu.nom} est corrigé sur le tag v${rendu.serie}.… le plus récent présent sur GitHub à l'heure limite : ${rendu.limite}.`
  : '';

console.log('\nAdresses corrigées :');
for (const [etiquette, url] of adresses) console.log(`  ${etiquette.padEnd(22)}${url}`);
console.log(`\nBilan : ${bilan}.`);
if (regle) console.log(regle);
console.log('');

if (CI && process.env.GITHUB_STEP_SUMMARY) {
  const cellule = (t) => t.replace(/\|/g, '\\|').replace(/\n\s*/g, '<br>');
  const resume = [
    `## Rendu${rendu ? ` du ${rendu.nom}` : ''} — version ${version}`,
    '',
    '| | Vérification |',
    '| --- | --- |',
    ...lignes.map((l) => `| ${ICONES[l.niveau].trim()} | ${cellule(l.texte)} |`),
    '',
    ...adresses.map(([etiquette, url]) => `- ${etiquette} : ${url}`),
    '',
    `**Bilan** : ${bilan}. ${regle}`,
    '',
  ].join('\n');
  appendFileSync(process.env.GITHUB_STEP_SUMMARY, resume);
}

process.exitCode = nb('erreur') ? 1 : 0;
