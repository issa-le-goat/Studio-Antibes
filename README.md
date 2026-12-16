# Studio Antibes : site vitrine et prise de commandes

Astro + Tailwind 4, site statique avec une Netlify Function (`/api/commande`) qui transforme chaque commande en issue GitHub.

```
src/data/        ← TOUT le contenu modifiable : site.ts (infos, SIRET), offres.ts (tarifs), realisations.ts, faq.ts
src/components/  ← sections de l'accueil (Hero, About, Offres, Realisations, Methode, Faq, Contact)
src/pages/       ← accueil, /commander, /merci, /mentions-legales, /confidentialite
src/scripts/     ← compression des photos côté navigateur
netlify/functions/commande.mjs  ← réception de commande → commit des fichiers + issue GitHub (+ e-mail)
public/images/portrait.svg      ← à remplacer par ta photo
public/demos/                   ← démos HTML (ex. demo-fleuriste.html)
```

## Lancer en local

```bash
npm install
npm run dev              # http://localhost:4321
npm run test:function    # teste la fonction de commande (GitHub simulé)
```

`npm run dev` ne fait pas tourner la Netlify Function : l'envoi du formulaire y échoue, c'est normal. Pour tester le circuit complet en local : `cp .env.example .env`, remplis-le, puis lance `npx netlify-cli dev`.

## À compléter

- [ ] **Photo** : dépose `public/images/portrait.jpg`, puis remplace `portrait.svg` par `portrait.jpg` dans `src/components/About.astro`.
- [ ] **Tarifs** : remplace la grille provisoire de `src/data/offres.ts` par `studio-tarifs/grille-tarifaire.md`. Garde les `id` ou adapte `FORMULES` dans `netlify/functions/commande.mjs`. Si le prix d'entrée change, mets aussi à jour le « dès 490 € » du Hero et de l'image de partage (`og:image:alt` dans `Base.astro`).
- [ ] **Démo fleuriste** : copie `studio-tarifs/demo-fleuriste.html` vers `public/demos/demo-fleuriste.html`. Le bouton « Voir la démo » apparaît tout seul.
- [ ] **Infos** : e-mail, téléphone et SIRET dans `src/data/site.ts`. Relis aussi le texte « Qui je suis » dans `About.astro`.
- [ ] **Domaine** : quand tu l'as, change `site` dans `astro.config.mjs` et l'URL dans `public/robots.txt`.

## Mise en ligne, pas à pas

### 1. Créer le dépôt privé des commandes
1. Sur GitHub : **New repository**, nom `studio-commandes`, **Private**, coche **Add a README** (le dépôt ne doit pas être vide).
2. Envoie le dossier `../studio-commandes` dedans :
   ```bash
   cd ../studio-commandes
   git init -b main && git add . && git commit -m "Template et CLAUDE.md"
   git remote add origin https://github.com/<toi>/studio-commandes.git
   git pull origin main --allow-unrelated-histories --no-edit && git push -u origin main
   ```
3. **Issues → Labels** : crée les labels `commande` et `en-cours`.

### 2. Créer le jeton GitHub (fine-grained)
GitHub → **Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token**
- Repository access : **Only select repositories** → `studio-commandes`
- Permissions : **Contents : Read and write**, **Issues : Read and write** (Metadata en lecture est ajouté d'office)
- Expiration : 1 an (note la date de renouvellement)

Copie le jeton : il n'apparaît qu'une fois. Ne le mets **jamais** dans le code.

### 3. Pousser ce site sur GitHub
Crée un dépôt `studio-antibes` (public ou privé), puis :
```bash
cd studio-antibes
git init -b main && git add . && git commit -m "Site Studio Antibes"
git remote add origin https://github.com/<toi>/studio-antibes.git && git push -u origin main
```

### 4. Déployer sur Netlify (gratuit)
1. app.netlify.com → **Add new site → Import an existing project → GitHub** → `studio-antibes`. Netlify lit `netlify.toml` (build `npm run build`, dossier `dist`).
2. **Site configuration → Environment variables** :
   | Variable | Valeur |
   |---|---|
   | `GITHUB_TOKEN` | le jeton de l'étape 2 (coche « Contains secret values ») |
   | `GITHUB_OWNER` | ton pseudo GitHub |
   | `GITHUB_REPO` | `studio-commandes` |
3. **Site configuration → Site details → Change site name** → `studio-antibes` (si le nom est libre ; sinon, adapte l'URL dans `astro.config.mjs`).
4. Relance un déploiement, puis passe une commande de test sur `/commander` : une issue doit apparaître dans `studio-commandes`.

### 5. E-mail de confirmation au client (optionnel)
1. Crée un compte sur resend.com (gratuit jusqu'à 3 000 e-mails par mois) et vérifie ton domaine. Il faut un nom de domaine : sans domaine, Resend n'envoie qu'à ta propre adresse.
2. Ajoute `RESEND_API_KEY` et `MAIL_FROM` (ex. `Studio Antibes <contact@ton-domaine.fr>`) dans Netlify.

Sans ces variables, la commande fonctionne quand même : seul l'e-mail n'est pas envoyé, et la page de confirmation ne l'annonce pas.

### 6. Nom de domaine (plus tard)
Netlify → **Domain management → Add a domain**. Change ensuite l'URL dans `astro.config.mjs` et `public/robots.txt`. Pense à créer ta fiche **Google Business Profile** (Antibes) avec le lien du site : c'est le levier numéro un du SEO local.

## Protections du formulaire
- Champ piège invisible (honeypot) et rejet des envois faits en moins de 4 s : les robots reçoivent un faux succès.
- Photos compressées dans le navigateur (1 600 px, JPEG). Limites : 2,5 Mo par fichier côté client, 3 Mo côté serveur, 4,5 Mo au total, 8 photos. Images uniquement.
- Validation côté serveur de tous les champs et du consentement RGPD. Textes tronqués, mentions `@` neutralisées dans l'issue.
- Tous les fichiers d'une commande partent dans **un seul commit** (API Git Data) : rapide et sans conflit.
