# Goododo Web

Socle Nuxt 4 pour la page d’accueil Goododo. La page `/` est prérendue au build. Le preset Nitro `node-server` permet aussi d’ajouter des pages SSR et CSR.

## Démarrage local

Utiliser Node.js **26** et pnpm **12.28.0**. Depuis la racine du projet, dans PowerShell ou un terminal Unix :

```bash
npm install --global pnpm@12.28.0
pnpm install --frozen-lockfile
pnpm dev
```

Ouvrir <http://localhost:3000>. Arrêter le serveur avec `Ctrl+C`.

Pour tester le formulaire d’inscription en local, copier `.env.example` vers
`.env` et renseigner l’URL de ta base PostgreSQL. Appliquer le schéma avec
`pnpm db:migrate` depuis la racine du projet. Drizzle compare le schéma
TypeScript de `server/database/schema.ts` avec la table `waitlist_subscriptions`.

## Ajouter une route

Créer le composant Vue sous `app/pages/`, puis ajouter une entrée au tableau de `routes.js` :

```js
{
  name: 'account',
  path: '/compte',
  component: 'app/pages/account.vue',
  render: 'ssr',
}
```

Les chemins des composants sont relatifs à la racine. Le hook Nuxt `pages:extend` remplace les routes découvertes automatiquement et les règles Nitro dérivent du même tableau. Déclarer les noms, URL et modes de rendu uniquement dans `routes.js`. Redémarrer le serveur de développement après une modification de ce fichier.

| Mode  | Rendu                                                                    |
| ----- | ------------------------------------------------------------------------ |
| `ssg` | HTML généré au build et servi depuis `.output/public`.                   |
| `ssr` | HTML produit par Nitro à chaque requête, sans cache de rendu par défaut. |
| `csr` | HTML initial minimal, puis rendu de la page dans le navigateur.          |

Utiliser des segments d’URL fixes en minuscules ou, en SSR et CSR, des paramètres obligatoires occupant un segment entier, comme `/historique/:id`. Nuxt reçoit le chemin Vue Router et Nitro 2 reçoit `/historique/*`. Le build signale les syntaxes sans traduction prise en charge (paramètres optionnels, contraintes regex, segments mixtes et catch-all), les collisions de règles et les modes incompatibles qui se chevauchent. Pour le SSG, déclarer les URL concrètes à générer.

## Vérifier et construire

```bash
pnpm lint
pnpm format:check
pnpm typecheck
pnpm build
pnpm preview
```

`pnpm lint:fix` applique les corrections ESLint et `pnpm format` lance Prettier. Le build produit `.output/public/index.html` et le point d’entrée de production `.output/server/index.mjs`. `pnpm preview` sert ce build en local.

Pour tester le conteneur :

```bash
docker build -t goododo-web .
docker run --rm -p 3000:3000 goododo-web
```

Ouvrir <http://localhost:3000>, puis arrêter le conteneur avec `Ctrl+C`.

## Coolify

### Liste d’attente

Définir `DATABASE_URL` comme variable d’environnement serveur de l’application.
Pour initialiser une nouvelle base, exécuter `pnpm db:migrate` depuis un
checkout du dépôt qui peut joindre PostgreSQL et dont les dépendances sont
installées. Fournir l’URL de production dans la variable d’environnement
`DATABASE_URL` de ce terminal, avec un compte habilité à créer la table.
Appliquer le schéma avant le déploiement de l’application.

Le compte d’exécution a besoin du droit `INSERT` sur `waitlist_subscriptions` et du droit `SELECT` sur sa colonne `email` pour identifier les doublons. Le formulaire enregistre uniquement l’adresse e-mail. Une adresse déjà enregistrée est acceptée sans créer de doublon.

Pour activer l’e-mail de confirmation, définir `BREVO_API_KEY` et
`BREVO_SENDER_EMAIL` dans le `.env` local ou dans les variables serveur de
Coolify. Utiliser une clé API autorisée à envoyer des e-mails transactionnels
et l’adresse d’un expéditeur configuré dans Brevo. `BREVO_SENDER_NAME` permet
de choisir le nom affiché, qui vaut `Goododo` par défaut.

Le modèle HTML se trouve dans `server/assets/email-1-bienvenue.html`. Le lien
de désinscription renvoie au formulaire « Gérer mes données ».

Seule une nouvelle inscription déclenche une tentative d’envoi. En cas d’échec
Brevo, l’inscription reste enregistrée et le serveur journalise l’erreur.

Connecter le dépôt GitHub et la branche à déployer, puis renseigner les paramètres suivants.

| Paramètre           | Valeur        |
| ------------------- | ------------- |
| Build Pack          | Dockerfile    |
| Base Directory      | `/`           |
| Dockerfile Location | `/Dockerfile` |
| Ports Exposes       | `3000`        |
| Health Check Path   | `/`           |
| Health Check Port   | `3000`        |
| Auto Deploy         | Activé        |

Le Dockerfile utilise Node.js 26 pour le build et l’exécution. Il définit `NODE_ENV=production`, `HOST=0.0.0.0` et `PORT=3000`, puis exécute `node .output/server/index.mjs` avec l’utilisateur `node`. Le contrôle de santé intégré effectue un GET sur `/`. Configurer le domaine et HTTPS dans Coolify.

Laisser le contrôle de santé du tableau de bord Coolify désactivé pour utiliser celui du Dockerfile, qui couvre déjà le chemin et le port indiqués. Le contrôle HTTP du tableau de bord remplace celui de l’image et requiert `curl` ou `wget`. [Documentation Coolify sur les contrôles de santé](https://coolify.io/docs/applications/configuration/health-checks).

### Cache des ressources de la landing

Nitro sert `/landing/**` avec `Cache-Control: public, max-age=2592000` (30 jours). Le déploiement Docker applique cette règle au prochain build. Après déploiement, vérifier l’en-tête avec `curl -I https://goododo.mattisbabin.fr/landing/InterVariable.woff2`. Renommer une ressource si le navigateur doit récupérer immédiatement sa nouvelle version.
