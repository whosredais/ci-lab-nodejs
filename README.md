# Lab : intégration continue avec GitHub Actions

Projet réalisé à partir des 11 étapes du support MLIAEdu fourni.

## Application et tests

`index.js` exporte `add(a, b)` et `multiply(a, b)`. Les tests vérifient les exemples du cours : `add(2, 3) === 5` et `multiply(4, 5) === 20`.

Depuis ce dossier :

```sh
npm install
npm test
```

Sous PowerShell, utiliser `npm.cmd` si la stratégie d'exécution bloque `npm.ps1`.
Le projet utilise uniquement les modules intégrés à Node.js ; aucun paquet tiers n'est nécessaire.

## Pipeline

Le fichier `.github/workflows/ci.yml` déclenche le workflow sur :

- un push sur `main` ;
- une pull request qui cible `main` ;
- un lancement manuel avec **Actions > CI Pipeline > Run workflow**.

Le job `build` utilise `ubuntu-latest`. Ses étapes récupèrent le code, configurent Node.js, installent les dépendances, affichent les versions et exécutent les tests.

`package-lock.json` est inclus pour permettre le cache npm. Le cache de `setup-node` conserve les données du gestionnaire de paquets, pas le dossier `node_modules` ; l'installation reste nécessaire. Dans un projet avec dépendances, `npm ci` permet une installation reproductible à partir du verrouillage ; `npm install` est conservé ici comme dans le cours.

## Versions du support

Le lab conserve Node.js 18 et les actions `@v4` pour correspondre aux captures et aux révisions du QCM. Ce sont les versions des exemples du support, pas une affirmation sur les versions les plus récentes. Node.js 18 est en fin de support ; pour un nouveau projet destiné à la production, choisir une version LTS encore maintenue.

Sources officielles : [versions Node.js](https://nodejs.org/en/about/previous-releases), [checkout](https://github.com/actions/checkout), [setup-node et cache](https://github.com/actions/setup-node).

## Vérification sur GitHub

Après publication, ouvrir **Actions**, sélectionner **CI Pipeline**, puis consulter le job `build`. Les deux tests doivent réussir. Un code de sortie non nul fait échouer l'étape ; les suivantes sont ignorées par défaut.

Le dossier `.github` doit être placé à la racine du dépôt. Le nom du job `build` est un identifiant : ce petit projet JavaScript ne nécessite pas de commande de compilation.

## Correspondance avec les étapes

1. Prérequis : Git, compte GitHub et Node.js.
2. Concepts : workflow > jobs > steps > commande ou action.
3. Application : `package.json`, `index.js`, `index.test.js`.
4. Dossier : `.github/workflows`.
5. Workflow YAML : `ci.yml`.
6. Déclencheurs : `push`, `pull_request`, `workflow_dispatch`.
7. Job `build`, étapes ordonnées, actions avec `uses`, commandes avec `run`.
8. Récupération du code : `actions/checkout@v4`.
9. Environnement : `actions/setup-node@v4`, Node.js 18.
10. Installation : `npm install` avec cache npm.
11. Tests automatiques : `npm test`.
