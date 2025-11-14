# Application Next.js avec intégration Osmow

Application Next.js configurée pour intégrer le blog et les articles Osmow via des scripts d'embed dynamiques.

## 📋 Table des matières

- [Présentation](#présentation)
- [Architecture du projet](#architecture-du-projet)
- [Installation](#installation)
- [Configuration](#configuration)
- [Structure détaillée des fichiers](#structure-détaillée-des-fichiers)
- [Fonctionnement de l'intégration Osmow](#fonctionnement-de-lintégration-osmow)
- [Routes et navigation](#routes-et-navigation)
- [Commandes disponibles](#commandes-disponibles)
- [Dépannage](#dépannage)

---

## 🎯 Présentation

Cette application Next.js permet d'intégrer facilement le contenu Osmow (blog et articles) dans votre site web. Elle utilise l'App Router de Next.js pour gérer la navigation et charge dynamiquement les scripts d'embed Osmow selon la route visitée.

### Technologies utilisées

- **Next.js 15+** - Framework React avec App Router
- **React 19+** - Bibliothèque JavaScript pour les interfaces utilisateur
- **TypeScript 5+** - Typage statique
- **Osmow** - Plateforme de gestion de contenu

---

## 📁 Architecture du projet

```
client-site-next/
│
├── 📄 package.json               # Dépendances et scripts npm
├── 📄 next.config.js             # Configuration Next.js
├── 📄 tsconfig.json              # Configuration TypeScript
├── 📄 README.md                  # Documentation (ce fichier)
│
├── 📂 app/                       # App Router (Next.js 13+)
│   │
│   ├── 📄 layout.tsx             # Layout racine de l'application
│   ├── 📄 page.tsx               # Page d'accueil (redirige vers /blog)
│   │
│   ├── 📂 blog/                  # Routes du blog
│   │   ├── 📄 page.tsx           # Page blog (/blog)
│   │   └── 📂 [...slug]/         # Route dynamique pour les articles
│   │       └── 📄 page.tsx       # Page article (/blog/:slug)
│   │
│   └── 📂 osmow/                 # Composants d'intégration Osmow
│       ├── 📄 BlogEmbed.tsx      # Composant pour la page blog
│       ├── 📄 ArticleEmbed.tsx   # Composant pour les articles
│       └── 📄 loadScript.ts      # Utilitaires pour charger les scripts
│
├── 📂 public/                    # Fichiers statiques
├── 📂 .next/                     # Build de production (généré)
├── 📂 node_modules/              # Dépendances npm (généré)
└── 📄 .env.local                 # Variables d'environnement (à créer)
```

---

## 🚀 Installation

### Prérequis

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

### Étapes d'installation

1. **Créer un nouveau projet Next.js**
   ```bash
   npx create-next-app@latest client-site-next
   cd client-site-next
   ```
   
   Lors de la création, choisissez :
   - TypeScript : **Oui**
   - ESLint : **Oui**
   - Tailwind CSS : **Oui** (optionnel, mais recommandé)
   - App Router : **Oui** (obligatoire)
   - `src/` directory : **Non** (on utilise `app/` directement)
   - Import alias : **@/** (par défaut)

2. **Installer les dépendances** (si ce n'est pas fait automatiquement)
   ```bash
   npm install
   ```

3. **Créer le fichier `.env.local`**
   ```bash
   touch .env.local
   ```

4. **Configurer les variables d'environnement** (voir section [Configuration](#configuration))

5. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```

L'application sera accessible sur `http://localhost:3000` (port par défaut de Next.js).

---

## ⚙️ Configuration

### Variables d'environnement

Créez un fichier `.env.local` à la racine du projet avec les variables suivantes :

```env
# ID du site Osmow (obligatoire)
# Récupérez-le depuis Sites web ▸ Code d'intégration
NEXT_PUBLIC_OSMOW_SITE_ID=019a8211-6055-7732-a155-8c4c3dc00dda

# URL de votre site (obligatoire)
NEXT_PUBLIC_OSMOW_SITE_URL=http://localhost:3000

# Signature de sécurité Osmow (obligatoire)
# Récupérez-la depuis Sites web ▸ Code d'intégration
NEXT_PUBLIC_OSMOW_SIGNATURE=23b01cac9f39b36b571faaf353fe42ba158ee2f0d94286f4018cf40f9a5b904a

# URL de base des scripts Osmow (optionnel, valeur par défaut)
NEXT_PUBLIC_OSMOW_SCRIPT_BASE=https://app.osmow.com
```

> **Note** : Les variables doivent commencer par `NEXT_PUBLIC_` pour être accessibles dans le code client via `process.env.NEXT_PUBLIC_*`.

### Configuration Next.js

Le fichier `next.config.js` peut être laissé par défaut ou configuré selon vos besoins :

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  // Configuration par défaut suffit pour l'intégration Osmow
};

module.exports = nextConfig;
```

### Configuration TypeScript

Le fichier `tsconfig.json` est généré automatiquement par `create-next-app`. Assurez-vous qu'il contient :

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [
      {
        "name": "next"
      }
    ],
    "paths": {
      "@/*": ["./*"]
    }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

---

## 📄 Structure détaillée des fichiers

### `app/layout.tsx`

Layout racine de l'application Next.js. Définit la structure HTML de base.

```tsx
// app/layout.tsx
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Site Next.js',
  description: 'Site client avec intégration Osmow',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
```

**Rôle** : Définit la structure HTML de base et les métadonnées de l'application.

### `app/page.tsx`

Page d'accueil qui redirige vers `/blog`.

```tsx
// app/page.tsx
import { redirect } from 'next/navigation';

export default function Home() {
  redirect('/blog');
}
```

**Fonction** : Redirige automatiquement vers la page blog.

### `app/osmow/loadScript.ts`

Utilitaires pour charger et supprimer les scripts Osmow dynamiquement.

```ts
// app/osmow/loadScript.ts
export function loadScript(
  id: string,
  src: string,
  dataset: Record<string, string>
) {
  // Vérifier si le script existe déjà (évite les doublons)
  if (typeof document !== 'undefined' && document.getElementById(id)) {
    return;
  }

  if (typeof document === 'undefined') {
    console.warn('loadScript: document is not available');
    return;
  }

  const script = document.createElement('script');
  script.id = id;
  script.src = src;
  script.async = true;
  script.defer = true;

  // Utiliser setAttribute pour les attributs data-* avec tirets
  // dataset ne supporte que camelCase, mais Osmow nécessite des tirets
  Object.entries(dataset).forEach(([key, value]) => {
    script.setAttribute(`data-${key}`, value);
  });

  document.body.appendChild(script);
}

export function removeScript(id: string) {
  if (typeof document === 'undefined') {
    return;
  }

  const node = document.getElementById(id);
  if (node) {
    node.remove();
  }
}
```

**Fonction `loadScript`** :
- Vérifie si le script existe déjà (évite les doublons)
- Vérifie que `document` est disponible (SSR-safe)
- Crée un élément `<script>` avec les attributs requis
- Utilise `setAttribute` pour créer les attributs `data-*` (support des tirets)
- Ajoute le script au `<body>`

**Fonction `removeScript`** :
- Supprime le script du DOM lors du démontage du composant
- Évite les fuites mémoire et les conflits
- Vérifie que `document` est disponible (SSR-safe)

**Pourquoi `setAttribute` au lieu de `dataset` ?**
- `dataset` ne supporte que le camelCase (`dataSiteId`)
- Osmow nécessite des attributs avec tirets (`data-site-id`)
- `setAttribute` permet de créer n'importe quel attribut

### `app/osmow/BlogEmbed.tsx`

Composant client pour afficher la page blog Osmow.

```tsx
// app/osmow/BlogEmbed.tsx
'use client';

import { useEffect } from 'react';
import { loadScript, removeScript } from './loadScript';

interface BlogEmbedProps {
  siteId: string;
  siteUrl: string;
  signature: string;
  embedGridOnly?: boolean;
}

export default function BlogEmbed({
  siteId,
  siteUrl,
  signature,
  embedGridOnly = false,
}: BlogEmbedProps) {
  const scriptId = 'osmow-blog-script';
  const scriptBaseUrl =
    process.env.NEXT_PUBLIC_OSMOW_SCRIPT_BASE ?? 'https://app.osmow.com';

  useEffect(() => {
    loadScript(scriptId, `${scriptBaseUrl}/blog-embed.js`, {
      sign: signature,
      'site-id': siteId,
      url: siteUrl,
      embed: embedGridOnly ? 'true' : 'false',
    });

    // Nettoyage lors du démontage
    return () => {
      removeScript(scriptId);
    };
  }, [siteId, siteUrl, signature, embedGridOnly, scriptBaseUrl]);

  return <div id="my-blog" />;
}
```

**Fonctionnement** :
1. Reçoit les props : `siteId`, `siteUrl`, `signature`, `embedGridOnly`
2. Dans `useEffect`, charge le script `blog-embed.js` avec les attributs data requis
3. Le script Osmow injecte le contenu dans `<div id="my-blog" />`
4. Dans le cleanup de `useEffect`, supprime le script pour éviter les fuites mémoire

**Attributs data passés au script** :
- `data-sign` : Signature de sécurité
- `data-site-id` : ID du site
- `data-url` : URL du site
- `data-embed` : `"true"` pour grille seule, `"false"` pour page complète

**Note** : Le composant doit être marqué `'use client'` car il utilise `useEffect` et manipule le DOM.

### `app/osmow/ArticleEmbed.tsx`

Composant client pour afficher un article Osmow spécifique.

```tsx
// app/osmow/ArticleEmbed.tsx
'use client';

import { useEffect } from 'react';
import { useParams } from 'next/navigation';
import { loadScript, removeScript } from './loadScript';

interface ArticleEmbedProps {
  siteId: string;
  siteUrl: string;
  signature: string;
}

export default function ArticleEmbed({
  siteId,
  siteUrl,
  signature,
}: ArticleEmbedProps) {
  const params = useParams();
  const slug = params?.slug;

  // Gérer les slugs avec plusieurs segments (ex: /blog/categorie/article)
  const slugString = Array.isArray(slug) ? slug.join('/') : (slug as string);

  const scriptId = `osmow-article-${slugString ?? 'unknown'}`;
  const scriptBaseUrl =
    process.env.NEXT_PUBLIC_OSMOW_SCRIPT_BASE ?? 'https://app.osmow.com';

  useEffect(() => {
    if (!slugString) {
      console.error('data-article-slug est requis');
      return;
    }

    loadScript(scriptId, `${scriptBaseUrl}/article-embed.js`, {
      sign: signature,
      'site-id': siteId,
      url: siteUrl,
      'article-slug': slugString,
    });

    // Nettoyage lors du démontage
    return () => {
      removeScript(scriptId);
    };
  }, [siteId, siteUrl, signature, slugString, scriptId, scriptBaseUrl]);

  return <div id="my-article" />;
}
```

**Fonctionnement** :
1. Extrait le slug depuis `useParams()` de Next.js
2. Reçoit les props : `siteId`, `siteUrl`, `signature`
3. Dans `useEffect`, charge le script `article-embed.js` avec le slug
4. Le script Osmow injecte l'article dans `<div id="my-article" />`
5. Dans le cleanup de `useEffect`, supprime le script

**Attributs data passés au script** :
- `data-sign` : Signature de sécurité
- `data-site-id` : ID du site
- `data-url` : URL du site
- `data-article-slug` : Slug de l'article (extrait de l'URL)

**Gestion du slug** :
- Supporte les slugs simples : `/blog/mon-article`
- Supporte les slugs avec slashes : `/blog/categorie/mon-article`
- Vérifie que le slug existe avant de charger le script

**Note** : Le composant doit être marqué `'use client'` car il utilise `useEffect` et `useParams`.

### `app/blog/page.tsx`

Page blog qui affiche le composant `BlogEmbed`.

```tsx
// app/blog/page.tsx
import BlogEmbed from '@/app/osmow/BlogEmbed';

export default function BlogPage() {
  const siteId = process.env.NEXT_PUBLIC_OSMOW_SITE_ID!;
  const siteUrl = process.env.NEXT_PUBLIC_OSMOW_SITE_URL!;
  const signature = process.env.NEXT_PUBLIC_OSMOW_SIGNATURE!;

  if (!siteId || !siteUrl || !signature) {
    return (
      <div>
        <h1>Configuration manquante</h1>
        <p>
          Veuillez configurer les variables d'environnement NEXT_PUBLIC_OSMOW_*
          dans le fichier .env.local
        </p>
      </div>
    );
  }

  return (
    <BlogEmbed
      siteId={siteId}
      siteUrl={siteUrl}
      signature={signature}
      embedGridOnly={false} // true pour grille seule, false pour page complète
    />
  );
}
```

**Fonction** : Page serveur qui récupère les variables d'environnement et passe les props au composant client `BlogEmbed`.

### `app/blog/[...slug]/page.tsx`

Page article avec route dynamique qui affiche le composant `ArticleEmbed`.

```tsx
// app/blog/[...slug]/page.tsx
import ArticleEmbed from '@/app/osmow/ArticleEmbed';

export default function ArticlePage() {
  const siteId = process.env.NEXT_PUBLIC_OSMOW_SITE_ID!;
  const siteUrl = process.env.NEXT_PUBLIC_OSMOW_SITE_URL!;
  const signature = process.env.NEXT_PUBLIC_OSMOW_SIGNATURE!;

  if (!siteId || !siteUrl || !signature) {
    return (
      <div>
        <h1>Configuration manquante</h1>
        <p>
          Veuillez configurer les variables d'environnement NEXT_PUBLIC_OSMOW_*
          dans le fichier .env.local
        </p>
      </div>
    );
  }

  return (
    <ArticleEmbed
      siteId={siteId}
      siteUrl={siteUrl}
      signature={signature}
    />
  );
}
```

**Fonction** : Page serveur qui récupère les variables d'environnement et passe les props au composant client `ArticleEmbed`. La route `[...slug]` capture tous les segments d'URL après `/blog/`.

---

## 🔧 Fonctionnement de l'intégration Osmow

### Principe général

L'intégration Osmow fonctionne en chargeant dynamiquement des scripts JavaScript externes qui injectent le contenu dans des conteneurs spécifiques.

### Flux d'exécution

#### Pour la page blog (`/blog`) :

1. L'utilisateur navigue vers `/blog`
2. Next.js charge la page serveur `app/blog/page.tsx`
3. La page serveur rend le composant client `BlogEmbed`
4. `BlogEmbed.useEffect()` s'exécute côté client
5. `loadScript()` crée un `<script>` avec :
   ```html
   <script 
     id="osmow-blog-script"
     src="https://app.osmow.com/blog-embed.js"
     data-sign="..."
     data-site-id="..."
     data-url="..."
     data-embed="false"
     async
     defer
   ></script>
   ```
6. Le script Osmow s'exécute et injecte le contenu dans `<div id="my-blog" />`
7. Lors de la navigation, le cleanup de `useEffect()` supprime le script

#### Pour un article (`/blog/mon-article`) :

1. L'utilisateur navigue vers `/blog/mon-article`
2. Next.js charge la page serveur `app/blog/[...slug]/page.tsx`
3. La page serveur rend le composant client `ArticleEmbed`
4. `ArticleEmbed` extrait le slug depuis `useParams()`
5. `loadScript()` crée un `<script>` avec :
   ```html
   <script 
     id="osmow-article-mon-article"
     src="https://app.osmow.com/article-embed.js"
     data-sign="..."
     data-site-id="..."
     data-url="..."
     data-article-slug="mon-article"
     async
     defer
   ></script>
   ```
6. Le script Osmow charge l'article correspondant au slug
7. Le contenu est injecté dans `<div id="my-article" />`

### Gestion des erreurs

- **Slug manquant** : Le composant `ArticleEmbed` vérifie que le slug existe avant de charger le script
- **Script déjà chargé** : `loadScript` vérifie l'existence du script avant de le créer
- **Nettoyage** : Les scripts sont supprimés dans le cleanup de `useEffect()` pour éviter les fuites mémoire
- **SSR-safe** : Tous les accès à `document` sont vérifiés pour éviter les erreurs côté serveur

---

## 🧭 Routes et navigation

### Routes disponibles

| Route | Page | Description |
|-------|------|-------------|
| `/` | `app/page.tsx` | Redirige vers `/blog` |
| `/blog` | `app/blog/page.tsx` | Page blog complète ou grille |
| `/blog/:slug` | `app/blog/[...slug]/page.tsx` | Article spécifique |
| `/blog/categorie/article` | `app/blog/[...slug]/page.tsx` | Article avec chemin |

### Exemples d'URLs

- `http://localhost:3000/` → Redirige vers `/blog`
- `http://localhost:3000/blog` → Page blog
- `http://localhost:3000/blog/mon-premier-article` → Article
- `http://localhost:3000/blog/categorie/article` → Article avec chemin

### Navigation programmatique

```tsx
'use client';

import { useRouter } from 'next/navigation';

export default function NavigationExample() {
  const router = useRouter();

  // Naviguer vers le blog
  const goToBlog = () => {
    router.push('/blog');
  };

  // Naviguer vers un article
  const goToArticle = () => {
    router.push('/blog/mon-article');
  };

  return (
    <div>
      <button onClick={goToBlog}>Aller au blog</button>
      <button onClick={goToArticle}>Voir l'article</button>
    </div>
  );
}
```

---

## 📦 Commandes disponibles

### Développement

```bash
npm run dev
```

Lance le serveur de développement Next.js avec :
- Hot Module Replacement (HMR)
- Rechargement automatique
- Port : 3000 (par défaut)

### Build de production

```bash
npm run build
```

Génère les fichiers optimisés dans le dossier `.next/` :
- Minification du code
- Optimisation des assets
- Tree-shaking (suppression du code inutilisé)
- Optimisation des images
- Code splitting automatique

### Démarrer le serveur de production

```bash
npm run start
```

Lance un serveur de production pour tester le build avant le déploiement.

### Linter

```bash
npm run lint
```

Vérifie le code avec ESLint.

---

## 🐛 Dépannage

### Erreur : "data-article-slug est requis"

**Cause** : Le slug n'est pas correctement extrait de l'URL.

**Solutions** :
1. Vérifiez que l'URL contient bien un slug : `/blog/mon-article`
2. Vérifiez la console pour voir les logs de débogage
3. Assurez-vous que la route est bien configurée dans `app/blog/[...slug]/page.tsx`
4. Vérifiez que `useParams()` retourne bien le slug

### Erreur : "document is not defined"

**Cause** : Tentative d'accès à `document` côté serveur (SSR).

**Solutions** :
1. Assurez-vous que les composants qui utilisent `document` sont marqués `'use client'`
2. Vérifiez que `loadScript` et `removeScript` vérifient `typeof document !== 'undefined'`
3. Utilisez `useEffect` pour exécuter le code uniquement côté client

### Le contenu Osmow ne s'affiche pas

**Vérifications** :
1. Les variables d'environnement sont-elles correctement définies dans `.env.local` ?
2. Les variables commencent-elles par `NEXT_PUBLIC_` ?
3. Le script est-il bien chargé ? (vérifiez dans l'onglet Network des DevTools)
4. Les attributs `data-*` sont-ils présents sur le script ? (vérifiez dans l'onglet Elements)
5. Y a-t-il des erreurs dans la console du navigateur ?
6. Le composant est-il bien marqué `'use client'` ?

### Le script se charge plusieurs fois

**Cause** : Le script n'est pas supprimé lors de la navigation ou les dépendances de `useEffect` sont incorrectes.

**Solutions** :
1. Vérifiez que le cleanup de `useEffect()` appelle bien `removeScript()`
2. Vérifiez que toutes les dépendances sont incluses dans le tableau de dépendances de `useEffect`
3. Vérifiez que `loadScript` vérifie bien l'existence du script avant de le créer

### Erreurs TypeScript

**Solutions** :
1. Vérifiez que `tsconfig.json` est présent et correctement configuré
2. Vérifiez que les types Next.js sont installés : `npm install --save-dev @types/node @types/react @types/react-dom`
3. Redémarrez le serveur TypeScript dans votre IDE
4. Vérifiez que les variables d'environnement sont bien typées dans `next-env.d.ts` (généré automatiquement)

### Erreur : "useParams must be used within a Client Component"

**Cause** : `useParams()` est utilisé dans un composant serveur.

**Solutions** :
1. Assurez-vous que le composant est marqué `'use client'`
2. Vérifiez que `useParams` est importé depuis `'next/navigation'` et non `'next/router'`

---

## 📚 Ressources supplémentaires

- [Documentation Next.js](https://nextjs.org/docs)
- [Documentation React](https://react.dev/)
- [Documentation TypeScript](https://www.typescriptlang.org/)
- [Documentation Osmow](https://app.osmow.com)

---

## 📝 Notes importantes

- Les variables d'environnement doivent commencer par `NEXT_PUBLIC_` pour être accessibles côté client
- Le fichier `.env.local` ne doit **jamais** être commité dans Git (ajoutez-le au `.gitignore`)
- Les scripts Osmow sont chargés de manière asynchrone (`async defer`)
- Chaque composant gère son propre cycle de vie de script (chargement/déchargement)
- Les composants qui utilisent `useEffect` ou manipulent le DOM doivent être marqués `'use client'`
- Next.js utilise le Server Components par défaut, pensez à marquer les composants clients explicitement
- La route `[...slug]` capture tous les segments d'URL, permettant des slugs avec plusieurs niveaux

---

## 👤 Auteur

Application créée pour l'intégration Osmow avec Next.js.

---

## 📄 Licence

MIT

