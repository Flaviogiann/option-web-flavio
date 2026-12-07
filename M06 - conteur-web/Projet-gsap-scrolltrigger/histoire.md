# La Descente

> Projet scolaire — expérience web narrative verticale avec **GSAP** et **ScrollTrigger**.

## 1. Concept

**La Descente** est une histoire interactive dans laquelle le défilement de la page devient le mouvement de la caméra. Le visiteur suit un personnage qui quitte une forêt nocturne, découvre une entrée souterraine et s'enfonce dans un monde de plus en plus vaste, étrange et silencieux.

Le projet prend la forme d'une **longue scène verticale unique** : on ne passe pas simplement d'une page à une autre, on traverse un même voyage visuel. Chaque portion du scroll révèle un décor, un texte et une ambiance sonore. La progression doit raconter une histoire même si le visiteur ne lit pas tout.

### Intention

- Créer une expérience immersive et cinématographique.
- Utiliser le scroll comme outil narratif.
- Montrer une maîtrise des animations web, de la composition visuelle et de l'accessibilité.
- Privilégier l'atmosphère : peu de texte, mais des moments forts et lisibles.

### Pitch

> « Je ne sais pas depuis combien de temps je descends. »

Dans une forêt plongée dans la nuit, une personne trouve un escalier qui disparaît sous terre. Malgré un avertissement gravé dans la roche, elle descend. Elle découvre une cité oubliée, puis les ruines d'un ancien monde englouti. Au fond, une lumière semble attendre son arrivée.

## 2. Public, format et objectifs

| Élément | Choix |
| --- | --- |
| Public | Visiteurs du site, enseignants et élèves |
| Format | Site web one-page / scène verticale longue |
| Durée idéale | 2 à 4 minutes d'exploration |
| Navigation | Souris, trackpad, clavier et tactile |
| Niveau technique | HTML, CSS, JavaScript, GSAP + ScrollTrigger |
| Livrable final | Site responsive hébergé + code source documenté |

## 3. Déroulé narratif des scènes

La page peut mesurer environ **700 à 1 000 vh**. Cela ne signifie pas que chaque image doit être très grande : une section peut être épinglée (`pin`) tandis que le scroll fait évoluer ses éléments.

| Étape | Portion indicative | Décor et narration | Animations principales |
| --- | ---: | --- | --- |
| Prologue | 0–5 % | Écran noir, titre, première phrase. | Fondu du texte, grain léger, son de vent. |
| La forêt | 5–18 % | Forêt sombre ; une lueur révèle un sentier. | Calques d'arbres en parallaxe, brouillard, caméra qui avance. |
| L'entrée | 18–27 % | Un trou ou un escalier apparaît dans le sol. | La lumière de lune disparaît ; cadrage qui s'incline vers le bas. |
| Le passage | 27–42 % | Grotte étroite, parois humides, traces sur la roche. | Défilement vertical simulant la descente, gouttes, texte gravé révélé. |
| L'avertissement | 42–47 % | « NE DESCENDS PAS PLUS LOIN ». | Apparition progressive des lettres, léger tremblement, silence bref. |
| La cité souterraine | 47–68 % | Grande cavité contenant une cité abandonnée. | Zoom arrière pour révéler l'échelle, lumières lointaines qui s'allument. |
| Les ruines englouties | 68–84 % | Eau noire, statues et bâtiments partiellement immergés. | Reflets, particules, ondulations lentes ; palette bleue profonde. |
| Le fond | 84–95 % | Une lumière chaude appelle le personnage. | Contraste de couleur, mouvement lent vers la source, montée sonore. |
| Épilogue | 95–100 % | Blanc ou noir ; question finale et crédits. | Fondu, arrêt du son, bouton « Recommencer ». |

### Rythme recommandé

1. Commencer lentement pour installer le mystère.
2. Accélérer légèrement dans le passage étroit.
3. Créer une respiration visuelle lors de la révélation de la cité.
4. Ralentir de nouveau au fond : le visiteur doit pouvoir contempler la fin.

## 4. Direction artistique

### Ambiance

- **Genre :** fantastique sombre, aventure, mystère ; éviter l'horreur trop explicite.
- **Point de vue :** caméra subjective ou personnage minuscule vu de dos.
- **Style :** photos réalistes cohérentes ou illustrations/concept art cohérentes. Ne pas mélanger les deux sans traitement commun.
- **Motifs :** brume, poussière, roche, eau, lumière lointaine, symboles anciens.

### Palette indicative

| Usage | Couleur |
| --- | --- |
| Noir de fond | `#07080A` |
| Nuit / forêt | `#101A1E` |
| Roche froide | `#26323A` |
| Eau profonde | `#0A2433` |
| Lueur mystérieuse | `#79D7D0` |
| Lumière finale | `#F1B66A` |
| Texte principal | `#F2F0E9` |

### Typographies

- Titres : une police expressive mais lisible (ex. **Cinzel**, **Cormorant Garamond**).
- Textes : une sans-serif lisible (ex. **Inter**, **Manrope**, **Atkinson Hyperlegible**).
- Limiter le texte à une ou deux courtes phrases par scène.

## 5. Architecture de la longue scène verticale

Le principe le plus simple est une page composée de scènes pleine hauteur, avec des images en arrière-plan et des calques au premier plan. Certaines scènes sont épinglées pendant plusieurs écrans de scroll pour animer les calques sans changer immédiatement de décor.

```text
body
└── main.story
    ├── section.scene.scene--intro
    ├── section.scene.scene--forest
    ├── section.scene.scene--entrance
    ├── section.scene.scene--cave
    ├── section.scene.scene--city
    ├── section.scene.scene--water
    ├── section.scene.scene--light
    └── section.scene.scene--outro
```

Chaque scène peut contenir :

- une image de fond (`.scene__background`) ;
- un ou plusieurs calques décoratifs (`.scene__layer`) ;
- un bloc de texte (`.scene__content`) ;
- un élément narratif (panneau, statue, lumière, silhouette) ;
- une description alternative utile si l'image porte une information.

Ne pas créer une seule image immense de toute l'histoire : elle serait lourde, peu flexible et difficile à adapter aux téléphones.

## 6. Stack recommandée

### Version attendue

- **HTML5** : structure sémantique des scènes.
- **CSS3** : mise en page, couleurs, responsive, effets simples.
- **JavaScript** : initialisation et logique d'interaction.
- **GSAP** : animations fluides.
- **ScrollTrigger** : association entre la position de scroll et les animations.

Installation possible avec un CDN pour un projet scolaire simple :

```html
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/gsap.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/gsap@3/dist/ScrollTrigger.min.js"></script>
```

Ou avec npm si le projet utilise Vite :

```bash
npm install gsap
```

```js
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);
```

## 7. Organisation des fichiers

```text
la-descente/
├── index.html
├── README.md
├── src/
│   ├── css/
│   │   ├── reset.css
│   │   ├── style.css
│   │   └── responsive.css
│   ├── js/
│   │   ├── main.js
│   │   ├── animations.js
│   │   └── audio.js
│   └── assets/
│       ├── images/
│       │   ├── forest/
│       │   ├── cave/
│       │   ├── city/
│       │   └── water/
│       ├── audio/
│       └── fonts/
└── public/
    └── favicon.svg
```

Donner des noms descriptifs aux fichiers : `forest-background.webp`, `cave-fog-01.webp`, `drip-ambience.mp3`. Éviter `image1.jpg`.

## 8. Exemples de structure

### HTML d'une scène

```html
<section class="scene scene--cave" aria-labelledby="cave-title">
  <img
    class="scene__background"
    src="src/assets/images/cave/cave-background.webp"
    alt="Un passage de grotte sombre éclairé par une faible lumière bleue"
  >
  <img class="scene__layer scene__fog" src="src/assets/images/cave/fog.webp" alt="" aria-hidden="true">

  <div class="scene__content">
    <p class="scene__eyebrow">Sous la surface</p>
    <h2 id="cave-title">Les murs se resserrent.</h2>
    <p>Quelqu'un est passé ici avant moi.</p>
  </div>
</section>
```

### CSS de base

```css
:root {
  --ink: #07080a;
  --paper: #f2f0e9;
  --accent: #79d7d0;
}

body { margin: 0; background: var(--ink); color: var(--paper); }
.scene { position: relative; min-height: 100svh; overflow: clip; isolation: isolate; }
.scene__background, .scene__layer { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.scene__layer { pointer-events: none; }
.scene__content { position: relative; z-index: 1; max-width: 34rem; padding: clamp(1.5rem, 6vw, 7rem); }
```

### JavaScript / ScrollTrigger

```js
gsap.registerPlugin(ScrollTrigger);

gsap.timeline({
  scrollTrigger: {
    trigger: ".scene--cave",
    start: "top top",
    end: "+=180%",
    scrub: 1,
    pin: true
  }
})
  .fromTo(".scene--cave .scene__content", { autoAlpha: 0, y: 60 }, { autoAlpha: 1, y: 0 })
  .to(".scene--cave .scene__fog", { yPercent: -18, ease: "none" }, 0)
  .to(".scene--cave .scene__background", { scale: 1.12, ease: "none" }, 0);
```

## 9. Principes d'animation

- Utiliser `scrub` pour lier les mouvements lents au scroll.
- Utiliser `pin` uniquement pour les moments narratifs importants ; trop de sections épinglées rendent la navigation fatigante.
- Créer la profondeur avec 2 à 4 calques déplacés à des vitesses différentes (parallaxe).
- Préférer `transform` et `opacity` aux propriétés coûteuses comme `top`, `left` ou des filtres animés en continu.
- Créer une timeline GSAP par scène plutôt qu'un très long script difficile à modifier.
- Prévoir des transitions simples : fondu, déplacement vertical, zoom lent, changement de couleur.
- Tester aussi le défilement rapide : les scènes doivent rester cohérentes sans dépendre d'un timing précis.

## 10. Assets à préparer

| Catégorie | Exemples | Quantité indicative |
| --- | --- | ---: |
| Arrière-plans | forêt, entrée, tunnel, cité, ruines, fond lumineux | 7–10 |
| Calques | brume, silhouettes d'arbres, poussières, rayons de lumière, reflets | 10–20 |
| Éléments narratifs | panneau gravé, statue, escalier, personnage | 4–8 |
| Sons | vent, pas, gouttes, grondement, ambiance aquatique, note finale | 5–8 |
| Interface | bouton son, bouton recommencer, icône de chargement | 3–5 |

### Où trouver les ressources

- [Unsplash](https://unsplash.com/) : photographies ; vérifier les conditions d'utilisation de chaque ressource.
- [Pexels](https://www.pexels.com/) : photos et vidéos gratuites ; utile pour des textures ou boucles vidéo courtes.
- [Pixabay](https://pixabay.com/) : images, vidéos et sons ; vérifier la licence affichée.
- [Freesound](https://freesound.org/) : ambiances et effets sonores ; respecter l'attribution lorsqu'elle est demandée.
- [Google Fonts](https://fonts.google.com/) : polices web libres.

Pour une direction artistique cohérente, générer ou sélectionner tous les visuels avec la même palette, le même cadrage et le même niveau de réalisme. Garder un fichier `CREDITS.md` recensant les sources et licences.

## 11. Son

Le son doit enrichir l'expérience sans jamais être imposé.

- Le son est **désactivé au chargement** : les navigateurs bloquent souvent l'autoplay, et le visiteur doit garder le contrôle.
- Proposer un bouton clairement visible « Activer le son » / « Couper le son ».
- Utiliser des boucles courtes et légères ; éviter de lancer plusieurs pistes simultanées sans les gérer.
- Faire évoluer le volume selon la scène seulement après une action explicite de l'utilisateur.
- Fournir une expérience complète même sans audio : les informations importantes restent visuelles ou textuelles.

## 12. Responsive, accessibilité et performance

### Responsive

- Concevoir d'abord pour mobile : largeurs fluides, tailles avec `clamp()`, unités `svh` ou `dvh`.
- Prévoir un cadrage alternatif (`object-position`) pour les images portrait et paysage.
- Ne pas cacher les textes derrière des éléments décoratifs sur petit écran.
- Tester au minimum : 360 px, 768 px, 1024 px et 1440 px de large.

### Accessibilité

- Employer des titres hiérarchisés (`h1`, puis `h2`).
- Rédiger un texte alternatif pour les images qui apportent une information ; utiliser `alt=""` pour les décors purement décoratifs.
- Garantir un contraste suffisant entre texte et fond ; ajouter un voile sombre derrière un texte si nécessaire.
- Permettre l'utilisation au clavier et donner un focus visible aux boutons.
- Respecter la préférence système de réduction des mouvements :

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; scroll-behavior: auto !important; }
}
```

En JavaScript, ne pas initialiser les animations ScrollTrigger complexes lorsque cette préférence est active, ou les remplacer par de simples fondus.

### Performance

- Exporter les photos en **WebP** ou **AVIF** (avec solution de repli si nécessaire).
- Dimensionner les images selon leur taille réelle d'affichage ; ne pas charger une image 4K pour un téléphone.
- Compresser les sons en MP3/OGG et les charger seulement lorsqu'ils sont utiles.
- Charger en priorité l'introduction ; différer les assets des scènes profondes (`loading="lazy"`).
- Éviter les vidéos d'arrière-plan lourdes ; si elles sont utilisées, prévoir une image de remplacement.
- Mesurer le résultat avec Lighthouse et surveiller le poids total de la page.

## 13. Étapes de développement

1. Écrire le storyboard final et choisir les phrases de chaque scène.
2. Réunir les visuels de référence, définir palette et typographies.
3. Créer la structure HTML des huit scènes, sans animation.
4. Mettre en place le CSS responsive et vérifier la lisibilité sur mobile.
5. Intégrer GSAP/ScrollTrigger et animer une scène pilote (la grotte).
6. Reproduire un système d'animation réutilisable pour les autres scènes.
7. Ajouter les assets définitifs, puis optimiser leur poids.
8. Ajouter le son optionnel et les contrôles utilisateur.
9. Tester sur plusieurs navigateurs et appareils.
10. Corriger, documenter les crédits et préparer la présentation orale.

## 14. Objectifs pédagogiques

- Structurer une page HTML sémantique.
- Concevoir une interface responsive à partir d'une direction artistique.
- Comprendre la différence entre une animation déclenchée et une animation liée au scroll.
- Utiliser GSAP, les timelines et ScrollTrigger de manière organisée.
- Gérer des médias, leurs licences et leurs performances.
- Intégrer l'accessibilité dès la conception.
- Présenter un projet créatif en expliquant ses choix techniques et narratifs.

## 15. Critères de réussite

| Critère | Attendu |
| --- | --- |
| Narration | La progression est compréhensible et possède une montée dramatique. |
| Immersion | Images, textes, mouvements et sons éventuels forment un univers cohérent. |
| ScrollTrigger | Les animations sont fluides, utiles au récit et fonctionnent dans les deux sens du scroll. |
| Qualité visuelle | Hiérarchie claire, typographie lisible, composition soignée. |
| Technique | Code rangé, noms compréhensibles, pas d'erreurs dans la console. |
| Responsive | L'expérience reste lisible et utilisable sur mobile comme sur ordinateur. |
| Accessibilité | Contraste, clavier, alternatives textuelles et réduction des mouvements sont pris en compte. |
| Performance | Les médias sont optimisés et le chargement reste raisonnable. |
| Documentation | README, crédits des assets et explication des choix présents. |

## 16. Checklist avant rendu

- [ ] Chaque scène raconte une étape distincte de la descente.
- [ ] Le premier écran donne envie de faire défiler.
- [ ] Les textes restent lisibles sur toutes les tailles d'écran.
- [ ] Les boutons sont utilisables au clavier et sur tactile.
- [ ] L'expérience fonctionne sans son et avec les mouvements réduits.
- [ ] Les images et sons possèdent une licence compatible, documentée dans les crédits.
- [ ] Les animations restent fluides lors d'un scroll rapide.
- [ ] Le site a été testé sur téléphone et sur ordinateur.
- [ ] Le projet est prêt à être expliqué en une minute : concept, techniques, difficultés et solutions.

---

### Référence technique

- [Documentation GSAP](https://gsap.com/docs/v3/)
- [Documentation ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/)
- [MDN — Accessibilité web](https://developer.mozilla.org/fr/docs/Web/Accessibility)
- [MDN — Images responsives](https://developer.mozilla.org/fr/docs/Learn/HTML/Multimedia_and_embedding/Responsive_images)
