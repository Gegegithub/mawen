# 🏡 Mawen - Landing Page

**"Celui qui aide"** - La première application qui met en relation des étudiants vérifiés avec des seniors pour des services à domicile en toute confiance.

## 🎨 Design & Charte Graphique

### Palette de couleurs marocaine
- **Terracotta** : `#C03221` - Couleur principale, chaleureuse et énergique
- **Bleu Zellige** : `#1A5E63` - Couleur secondaire, confiance et sérénité
- **Blanc Cassé** : `#F6EFE7` - Background doux et apaisant

### Typographie
- **Titres** : Police Serif (Georgia) pour un aspect chaleureux et rassurant
- **Corps** : Police Sans-Serif système pour une lisibilité optimale
- **Tailles** : Grandes polices adaptées aux seniors (clamp responsive)

## 🚀 Technologies

- **React 18** - Bibliothèque UI moderne
- **Vite** - Build tool ultra-rapide
- **CSS3** avec Custom Properties (variables CSS)
- **React Icons** - Icônes Font Awesome et autres

## 📁 Structure du Projet

```
mawen-landing/
├── src/
│   ├── components/
│   │   ├── HeroSection.jsx/css      # Section d'accueil avec CTA
│   │   ├── ValuesSection.jsx/css    # Nos valeurs (3 colonnes)
│   │   ├── HowItWorksSection.jsx/css # Comment ça marche (3 étapes)
│   │   ├── SecuritySection.jsx/css   # Section sécurité
│   │   ├── TestimonialsSection.jsx/css # Témoignages clients
│   │   └── Footer.jsx/css            # Footer avec liens app
│   ├── App.jsx                       # Composant principal
│   ├── App.css                       # Styles globaux App
│   └── index.css                     # Variables CSS & reset
├── package.json
└── README.md
```

## 🛠️ Installation

```bash
# Installation des dépendances
npm install

# Lancement du serveur de développement
npm run dev

# Build de production
npm run build

# Prévisualisation du build
npm run preview
```

## 🎯 Sections de la Landing Page

### 1. Hero Section
- Titre accrocheur : "Mawen : Le lien qui change le quotidien"
- Sous-titre explicatif
- 2 CTA : "Je cherche de l'aide" / "Je veux devenir Helper"
- Indicateurs de confiance (500+ Helpers, 98% satisfaction)
- Animations flottantes avec cartes "Confiance" et "Proximité"

### 2. Values Section (Nos Valeurs)
- **Confiance Totale** : Identité et casier judiciaire vérifiés
- **Proximité** : Des étudiants du quartier
- **Solidarité** : Aider les étudiants à financer leurs études
- Animation au scroll avec décalage par carte

### 3. How It Works Section
- **Étape 1** : Postez votre besoin (courses, informatique, etc.)
- **Étape 2** : Choisissez votre Mawen (profils vérifiés)
- **Étape 3** : Payez en sécurité après la prestation
- Connecteurs animés entre les étapes (desktop)

### 4. Security Section
- Message rassurant : "Votre sécurité, notre priorité"
- 3 critères de vérification :
  - Pièce d'identité
  - Extrait de casier judiciaire
  - Entretien personnel
- Cartes flottantes avec badges de vérification

### 5. Testimonials Section
- Témoignage de Malika, 72 ans (aide informatique)
- Témoignage d'Omar, 21 ans (étudiant Helper)
- Témoignage de Khadija, 68 ans (aide à domicile)
- Statistiques : 4.9/5 étoiles, 1200+ avis, 98% recommandent

### 6. Footer
- Téléchargement App Store / Google Play
- Navigation rapide
- Informations de contact
- Liens sociaux (Facebook, Instagram, LinkedIn)
- Mentions légales

## ✨ Animations & Interactions

- **Scroll animations** : IntersectionObserver pour animations au défilement
- **Hover effects** : Transform et box-shadow sur les cartes
- **Floating animations** : Cartes flottantes dans Hero
- **Icon bounce** : Animations des icônes au survol
- **Pattern movement** : Background animé dans Hero
- **Heartbeat** : Animation du cœur dans le footer

## 📱 Responsive Design

- **Desktop** : 1200px+ (3 colonnes, tous les détails)
- **Tablet** : 768px-1199px (2 colonnes, layout adapté)
- **Mobile** : <768px (1 colonne, touch-optimized)

### Breakpoints principaux
- 1200px : Passage de 3 à 2 colonnes
- 968px : Hero en 1 colonne, grille simplifiée
- 768px : Mobile-first, boutons full-width
- 640px : Footer 1 colonne, petites polices
- 480px : Espacements réduits

## 🎨 Personnalisation

### Changer les couleurs
Modifiez les variables CSS dans `src/index.css` :

```css
:root {
  --terracotta: #C03221;
  --bleu-zellige: #1A5E63;
  --blanc-casse: #F6EFE7;
}
```

### Modifier les animations
Ajustez les keyframes et transitions dans `src/index.css`

## ♿ Accessibilité

- Tailles de police adaptatives (clamp)
- Contraste de couleurs respecté (WCAG AA)
- Focus visible pour navigation clavier
- Support prefers-reduced-motion
- Labels ARIA sur les liens sociaux
- Structure sémantique HTML5

## 🌐 Navigation

Smooth scroll vers les sections via les ancres :
- `#values` - Section valeurs
- `#how-it-works` - Comment ça marche
- `#security` - Sécurité
- `#testimonials` - Témoignages

## 📊 Performances

- Vite pour un build optimisé
- Lazy loading des animations
- CSS-in-CSS (pas de runtime JS pour les styles)
- React Icons tree-shakeable
- Images remplacées par placeholders (à customiser)

## 🔜 Prochaines Étapes

1. Remplacer les placeholders d'images par de vraies photos
2. Connecter les boutons CTA à votre backend/forms
3. Ajouter Google Analytics ou tracking
4. Implémenter un système de formulaire de contact
5. Optimiser les images (WebP, lazy loading)
6. Ajouter des meta tags SEO
7. Configurer PWA (Progressive Web App)

## 📝 Licence

Propriété de Mawen © 2025

---

**Développé avec ❤️ au Maroc**

Pour toute question : contact@mawen.ma
