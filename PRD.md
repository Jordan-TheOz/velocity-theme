# Product Requirement Document (PRD) : Projet "Velocity Shell"

## 1. Vision du Produit
Créer le thème Shopify le plus performant et le plus extensible du marché. "Velocity Shell" n'est pas un thème visuel (visant le marchand débutant), mais une infrastructure technique (visant les développeurs, agences et marchands avancés) conçue pour accueillir des applications tierces sans dégrader les Core Web Vitals.

**Slogan interne** : "The Operating System for Shopify Apps."

## 2. Le Problème (Pain Points 2026)
*   **Fragilité** : Les thèmes actuels "cassent" visuellement dès qu'on installe 3 ou 4 apps (avis, upsell, bundle).
*   **Bloatware** : Les thèmes premium embarquent trop de JS natif (sliders, animations) qui entrent en conflit avec les apps.
*   **Performance instable** : Le score Lighthouse chute drastiquement après la configuration du marchand.
*   **Maintenance** : Difficile pour un développeur de reprendre le code d'un thème commercial obfusqué ou mal structuré.

## 3. Cible (Personas)
*   **Primaire** : Les Agences Shopify et Freelances Fullstack. Ils utiliseront Velocity Shell comme "Starter Theme" pour tous leurs projets clients.
*   **Secondaire** : Les marchands "Power Users" (CA > 1M€) qui ont une équipe technique interne et veulent migrer depuis un setup Headless trop coûteux vers un Liquid performant.

## 4. Spécifications Fonctionnelles (MVP)

### A. Architecture "App-First"
*   **App Block Zones** : Création de 20+ zones JSON statiques stratégiques (Header, Product Page, Cart Drawer) spécifiquement stylisées pour accueillir n'importe quel App Block standard.
*   **Sandbox CSS** : Isolation stricte des styles. Le CSS du thème ne doit jamais être écrasé par le CSS d'une app, et inversement (utilisation agressive de `:where()` et des Layers CSS modernes).

### B. Performance & Tech Stack
*   **Zero Dependencies** : Aucun jQuery, aucun Lodash, aucun Slider library lourd.
*   **Vanilla JS & Web Components** : Utilisation de Custom Elements natifs pour l'interactivité (ex: `<cart-drawer>`, `<product-gallery>`).
*   **Tailwind CSS (Configurable)** : Le thème est livré avec une build chain permettant au développeur de changer tout le branding via un fichier config (`theme.config.js`).
*   **Image Optimization** : Support natif de AVIF/WebP et gestion intelligente du `fetchpriority="high"` pour le LCP (Largest Contentful Paint).

### C. Design System "Neutre"
*   **Un design "Invisible"** : Typographie propre, espacements parfaits, grilles fluides, mais aucun choix artistique fort (pas de couleurs vives, pas de formes excentriques). Le design doit s'effacer derrière le produit et les apps.
*   **Accessibilité (a11y)** : Conformité WCAG 2.2 stricte native (navigation clavier, ARIA labels dynamiques).

## 5. Business Model & Distribution
*   **Modèle** : Licence unique (One-off) pour utilisation à vie + Abonnement optionnel pour accès au repo GitHub privé et mises à jour de sécurité.
*   **Canal** : Vente directe (propre site) + Shopify Theme Store (version "Lite").

## 6. Critères de Succès (KPIs)
*   Score Lighthouse Mobile constant > 95/100 (même avec 5 apps installées en test).
*   Temps d'intégration pour une agence réduit de 40% par rapport à un thème classique (Dawn).
*   Taux de remboursement < 1%.

## Concepts Clés (ADN)
*   **"Zero-Layout Shift"** : Espaces (placeholders) rigides pour les apps pour éviter le CLS.
*   **Architecture "Hook-Based"** : Zones prédéfinies et documentées optimisées pour les App Blocks.
*   **Developer Experience (DX)** : Repo GitHub, intégration CLI Shopify, Tailwind CSS/CSS Variables, pipeline de build.

## 7. Architecture Technique

### 7.1 La "Hybrid Build Stack"
Nous utilisons une approche hybride : une compilation locale pour le développement (DX) et une utilisation native des standards web pour la production (Performance).
*   **Build Tool** : Vite.js (intégré via Shopify CLI).
*   **CSS Preprocessing** : Tailwind CSS v4 (ou version stable 2026).
*   **Contrainte Clé** : Tailwind ne doit pas être hardcodé. Il doit être mappé sur les CSS Variables générées par le `settings_schema.json` de Shopify.
    *   *Exemple* : `bg-primary` dans le code HTML → pointe vers `var(--color-primary)` → qui est défini par le marchand dans l'éditeur de thème.
*   **JavaScript** : 0% Framework (Pas de React/Vue dans le bundle client).
*   **Utilisation exclusive de Native Web Components** (Custom Elements v1).
*   **Pattern** : "HTML-First". Le JS ne sert qu'à hydrater l'interactivité (Progressive Enhancement).

### 7.2 Pattern de Composants (Island Architecture en Liquid)
Chaque section Shopify (`/sections`) fonctionne comme une "Île" isolée.
*   **Isolation du Scope** : Chaque composant Web (ex: `<velocity-product-card>`) gère son propre état interne et ses écouteurs d'événements.
*   **Lazy Hydration** : Les composants JS lourds (ex: Model 3D, Video Player) ne s'initialisent que lorsqu'ils entrent dans le viewport (IntersectionObserver natif).
*   **App Wrappers** : Les zones destinées aux apps sont entourées de conteneurs "Safe Mode".

```liquid
<!-- Exemple de structure "App-Ready" -->
<div class="app-zone" style="min-height: {{ estimated_height }}px">
  {%- for block in section.blocks -%}
    {%- case block.type -%}
      {%- when '@app' -%}
        {% render block %}
    {%- endcase -%}
  {%- endfor -%}
</div>
```

### 7.3 Gestion de l'État Global (The Event Bus)
Puisque nous n'utilisons pas React/Redux, nous avons besoin d'un moyen léger pour que les composants se parlent (ex: Ajouter au panier met à jour le compteur du header).
*   **Solution** : Pub/Sub Pattern via `window.CustomEvent`.
*   **Architecture** :
    *   Un fichier `global-state.js` ( < 1kb) expose des méthodes `subscribe()` et `publish()`.
    *   Le "Cart API" est découplé de l'UI. Le `CartDrawer` ne fait qu'écouter l'événement `cart:updated`.

### 7.4 Performance & "Predictive Loading"
Pour atteindre le score de 100/100 Core Web Vitals :
*   **Speculation Rules API** : Implémentation native pour précharger les pages au survol de la souris (hover) avant même le clic.
*   **AVIF First** : Le Liquid `image_tag` est surchargé pour forcer le format AVIF avec fallback WebP auto-géré.
*   **Font Loader** : Aucune police externe (Google Fonts) chargée via URL. Toutes les polices sont hébergées localement et préchargées (preload) dans le `<head>`.

### 7.5 Structure du Code (File Tree)
L'organisation des fichiers doit encourager la modularité pour les devs qui utiliseront le Shell.
```text
/src
  /scripts
    /components      # Web Components (ex: cart-drawer.js)
    /utils           # Helpers (currency formatter, fetch wrapper)
    global.js        # Point d'entrée unique (Orchestrateur)
  /styles
    /tailwind        # Config Tailwind
    theme.css        # CSS Critique inliné
/sections            # Liquid Sections
/snippets
  /atoms             # Boutons, Inputs, Icones (Atomic Design)
  /molecules         # Cartes produits, Lignes de panier
/layout              # theme.liquid (Coquille vide)
```

### 7.6 Pipeline CI/CD (GitHub Actions)
Le repo est livré avec des workflows pré-configurés :
*   **Lighthouse CI** : Bloque le commit si le score Performance descend sous 90.
*   **Theme Check** : Linter Liquid officiel pour empêcher les erreurs de syntaxe.
*   **Visual Regression Testing** : (Optionnel pour la version Pro) Vérifie que l'installation d'une app n'a pas cassé le layout CSS.

## 8. Contraintes de Sécurité & API
*   Utilisation stricte de l'API Storefront API (GraphQL) pour les opérations dynamiques (Search, Cart).
*   Pas de tokens exposés.
*   **CSP (Content Security Policy) compatible** : Le thème doit fonctionner même si le marchand active des règles de sécurité strictes.

