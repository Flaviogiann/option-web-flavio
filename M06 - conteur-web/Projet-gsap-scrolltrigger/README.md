# La Descente

Expérience web narrative verticale : le défilement de la page devient le mouvement de la caméra.
Le cahier des charges complet est dans [histoire.md](histoire.md).

Réalisé en HTML, CSS et JavaScript avec **GSAP 3.13** et **ScrollTrigger**.

## Lancer le projet

Double-cliquez sur `index.html`, ou lancez un serveur local :

```bash
npx serve
```

## Arborescence

```
Projet-gsap-scrolltrigger/
├── index.html          les 7 scènes
├── histoire.md         le cahier des charges
├── README.md
├── css/
│   └── style.css
├── images/
│   ├── scenes/         les 6 arrière-plans (.webp affiché, .jpg source)
│   └── calques/        brume, arbres, poussière
└── js/
    ├── main.js         toutes les animations
    └── vendor/
        ├── gsap.min.js
        └── ScrollTrigger.min.js
```

## Les 7 scènes

| # | Scène | Classe | `data-duree` |
| --: | --- | --- | ---: |
| 1 | Prologue | `scene--intro` | 0,8 |
| 2 | La forêt | `scene--forest` | 1,2 |
| 3 | L'entrée | `scene--entrance` | 0,9 |
| 4 | Le passage + l'avertissement | `scene--cave` | 1,5 |
| 5 | La cité souterraine | `scene--city` | 1,3 |
| 6 | Les ruines englouties | `scene--water` | 1,2 |
| 7 | Le fond | `scene--light` | 1 |

Les 7 scènes sont **empilées au même endroit** dans `.story__stage`, qui reste
épinglé à l'écran pendant tout le récit. On ne fait donc jamais défiler une image
hors de l'écran : le scroll enchaîne les scènes en fondu, l'une par-dessus l'autre.

## Les images

Générées avec Adobe Firefly en 2688 × 1536, puis converties en WebP.
Les `.jpg` d'origine sont conservés à côté comme fichiers sources.

| | JPG d'origine | WebP affiché |
| --- | ---: | ---: |
| Total | 11,0 Mo | **3,4 Mo** |

### Le détourage des calques, sans Photoshop

Firefly ne produit pas de transparence. Les calques ont donc été générés sur un
fond uni, et c'est le CSS qui rend ce fond invisible :

| Calque | Généré sur | Mode de fusion | Opacité |
| --- | --- | --- | ---: |
| brume | noir | `screen` — le noir disparaît | .18 |
| poussière | noir | `screen` — le noir disparaît | .45 |
| arbres | blanc | `multiply` — le blanc disparaît | .85 |

Chaque calque a sa propre classe (`.scene__layer--brume`, etc.) pour être dosé
séparément : la brume est une nappe très dense, la poussière des points fins.

Ça marche parce que `.scene` porte `isolation: isolate` : le mélange reste
enfermé dans sa scène et ne déborde pas sur le reste de la page.

Un piège avec `multiply` : le blanc de Firefly n'est pas pur (rgb 248,248,246).
Empiler trois calques assombrissait donc la scène de 9 %. Les images ont été
corrigées au blanc pur avant conversion, ce qui ramène l'effet à 0,4 % par calque.

### La profondeur de la forêt

La scène de la forêt superpose quatre plans, chacun à sa propre vitesse :

| Plan | Fichier | Vitesse | Direction |
| --- | --- | ---: | --- |
| brouillard, tout au fond | `brume.webp` | 8 | monte |
| arbre lointain (à gauche) | `arbre-loin.webp` | 5 | gauche |
| arbre moyen (au centre) | `arbre-milieu.webp` | 10 | droite |
| arbre proche (à droite) | `arbre-proche.webp` | 18 | droite |

Les arbres s'écartent vers l'extérieur du cadre pendant que le fond zoome :
c'est ce qu'on voit en avançant entre des troncs, les plus proches sortent par
les côtés. L'arbre de premier plan quitte à moitié l'écran en fin d'épinglage.

Un seul fichier contenant tous les arbres n'aurait donné qu'une vitesse, donc
un décor plat qui glisse. Trois fichiers séparés donnent trois vitesses : c'est
la différence entre les vitesses qui crée la sensation de relief.

### Le chargement

Les 7 scènes étant empilées dans la fenêtre, le navigateur les considère
**toutes** comme visibles : `loading="lazy"` ne différerait rien du tout, les
3,2 Mo partiraient au chargement de la page.

Les cinq fonds profonds n'ont donc pas de `src` mais un `data-src`, et c'est la
timeline qui pose l'adresse un temps avant l'arrivée de la scène. Poser le `src`
est ce qui déclenche le téléchargement.

| Moment | Images chargées |
| --- | ---: |
| ouverture de la page | 9 / 14 (≈ 1,2 Mo) |
| milieu du récit | 12 / 14 |
| fin du récit | 14 / 14 (3,2 Mo) |

La forêt, première image visible, porte `fetchpriority="high"`.

## Comment marche le JavaScript

Le plateau `.story__stage` reste **épinglé pendant tout le récit**, et les 7 scènes
sont empilées dedans, au même endroit. Le scroll fait avancer une seule timeline
maîtresse qui les révèle l'une après l'autre en fondu.

L'astuce qui simplifie tout : les scènes sont empilées dans l'ordre du HTML, donc
une scène qui apparaît **recouvre** la précédente. Il suffit de la faire apparaître,
jamais besoin de faire disparaître celle d'en dessous — et il n'y a plus aucune
jointure entre deux images, puisque les images ne se croisent jamais.

### 1. `data-duree` donne le rythme

```html
<section class="scene scene--cave" data-duree="1.5">
```

L'unité de la timeline est le « temps », et **un temps vaut un écran de défilement**.
La somme des durées donne donc la longueur de la page.

| Scène | `data-duree` |
| --- | ---: |
| prologue | 0,8 |
| la forêt | 1,2 |
| l'entrée | 0,9 |
| le passage + l'avertissement | 1,5 |
| la cité | 1,3 |
| les ruines | 1,2 |
| le fond | 1 |
| **total** | **7,9** → page de 890 vh |

C'est ce qui permet le rythme demandé au §3 du cahier des charges : lent au début,
appuyé sur l'avertissement, respiration sur la cité.

### 2. `data-vitesse` et `data-direction` créent la profondeur

```html
<img class="scene__layer scene__layer--brume"  src="images/calques/brume.webp"        data-vitesse="8">
<img class="scene__layer scene__layer--arbres" src="images/calques/arbre-loin.webp"   data-vitesse="5"  data-direction="gauche">
<img class="scene__layer scene__layer--arbres" src="images/calques/arbre-proche.webp" data-vitesse="18" data-direction="droite">
```

Chaque calque bouge à sa propre vitesse. Plus le nombre est grand, plus le calque
semble proche : c'est la parallaxe. Le JavaScript lit les attributs, il n'y a rien à
modifier dans le code pour ajouter un calque.

`data-direction` choisit le sens :

| Valeur | Mouvement |
| --- | --- |
| absent | le calque monte (`yPercent`) |
| `gauche` | il part vers la gauche (`xPercent` négatif) |
| `droite` | il part vers la droite (`xPercent` positif) |

**Un piège** : `xPercent` et `yPercent` sont des pourcentages de la taille du
calque, pas de l'écran. Un calque plein écran est plus large que haut, donc les
valeurs horizontales doivent être bien plus petites — 18 à l'horizontale déplace
autant que 38 à la verticale.

### 3. Ce qui se passe dans une scène

Chaque scène occupe une tranche de la timeline. Les animations sont placées en
proportion de sa durée, pour que le rythme reste le même quelle que soit `data-duree` :

| Moment dans la scène | Ce qui se passe |
| --- | --- |
| −0,17 temps | la scène arrive en fondu par-dessus la précédente |
| 0 → fin | le fond zoome de 1 à 1,15 et les calques bougent |
| 10 % → 38 % | le texte apparaît |
| 62 % → 92 % | l'avertissement gravé apparaît (grotte) |
| 68 % → 90 % | le texte repart |

Deux exceptions, et elles comptent :

- **La première scène** est déjà à l'écran au chargement. Son texte s'anime tout
  seul, sans ScrollTrigger : un déclencheur au scroll ne se déclencherait jamais.
- **La dernière scène garde son texte.** C'est l'écran final : le faire
  disparaître laisserait le visiteur devant une image muette, sans l'indice
  qui lui dit que le récit reboucle.

### 4. Le rebouclage

Arrivé tout en bas, si le visiteur **continue** de défiler vers le bas, le récit
repart au début.

Le geste supplémentaire est volontaire : sans lui, on renverrait le visiteur à
l'accueil dès qu'il atteint la dernière scène, sans lui laisser le temps de la
regarder. Il faut donc insister — 400 px à la molette, 200 px au doigt.

**Au clavier**, les touches de défilement ne produisent pas d'événement
`wheel` : sans un écouteur dédié, un visiteur au clavier resterait bloqué en
bas sans aucun moyen de relancer. Flèche bas, Page suivante, Fin et Espace
déclenchent donc le retour quand on est déjà tout en bas.

**Pourquoi un voile noir.** Ce n'est pas décoratif. Avec `scrub: 1`, ramener le
scroll en haut fait revenir la timeline de la fin au début en une seconde : tout
le récit serait rejoué à l'envers en accéléré, barre de progression comprise. Le
voile couvre ce rembobinage.

| Temps | Ce qui se passe |
| --- | --- |
| 0 → 0,4 s | le voile noir se pose |
| 0,4 s | saut instantané en haut de page |
| 0,4 → 1,6 s | le scrub ramène la timeline à zéro, sous le voile |
| 1,6 → 2,2 s | le voile se retire sur le prologue |

Le prologue est sur fond noir, donc la couture se voit à peine — c'est le
voile qui fait l'essentiel du travail.

### Régler

- **Rythme d'une scène** : changez `data-duree` dans le HTML. Rien d'autre à toucher —
  la longueur de la page et les positions des autres scènes suivent toutes seules.
- **Durée du fondu** : la constante `FONDU` en haut de la section 2 de `main.js`.
- **Voir les repères** : décommentez `markers: true` dans `main.js`.
- **Insistance avant rebouclage** : les seuils 400 (molette) et 200 (doigt) en
  fin de section 4 de `main.js`.
- **Ajouter une scène** : copiez un `<section class="scene">`, donnez-lui une classe
  `scene--quelquechose`, une image et un `data-duree`. Le JavaScript la prend en
  charge sans modification.

## Trois pièges rencontrés (et corrigés)

Les trois valent la peine d'être connus, ils reviennent souvent avec ScrollTrigger.

**La barre de progression s'arrêtait au milieu.** Elle utilisait `end: "bottom bottom"`,
mesuré au chargement — c'est-à-dire *avant* que l'épinglage n'ait rallongé la page.
La solution est `end: "max"`, qui désigne le point de scroll maximum et se recalcule
tout seul.

**La première scène restait invisible.** Son animation attendait un déclenchement au
scroll, mais elle est déjà à l'écran au chargement : le déclencheur ne venait jamais.
Elle est donc animée directement, sans ScrollTrigger. La dernière scène pose le
problème inverse : son texte disparaissait en fin de récit, laissant un écran noir et
un bouton incliquable. Elle garde donc son texte.

**Le `loading="lazy"` ne différait plus rien.** Une fois les scènes empilées, le
navigateur les voit toutes dans la fenêtre et télécharge tout au chargement. C'est ce
qui a imposé le passage à `data-src`.

## Accessibilité

- Titres hiérarchisés (`h1` pour le prologue, `h2` pour les autres scènes).
- Les images de décor portent `alt=""` et `aria-hidden="true"` ; les images qui racontent
  quelque chose ont une vraie description.
- Un voile sombre est posé derrière chaque texte pour garantir le contraste.
- Le rebouclage est atteignable au clavier (flèche bas, Page suivante, Fin, Espace).
- `prefers-reduced-motion` est respecté deux fois : le CSS coupe les transitions, et le
  JavaScript n'initialise aucune animation ScrollTrigger — les textes sont simplement affichés.

## État du projet

Les étapes 3 à 6 du plan de développement (§13 du cahier des charges) sont faites :
structure HTML, CSS responsive, GSAP intégré, système d'animation réutilisable.

Reste à faire :

- [x] Remplacer les placeholders par les vrais visuels.
- [x] Exporter en WebP et différer le chargement des scènes profondes.
- [ ] Ajouter le son optionnel et son bouton d'activation (§11).
- [ ] Tester sur téléphone et sur plusieurs navigateurs.
- [ ] Écrire `CREDITS.md` avec les licences des ressources.

## Écarts assumés par rapport au cahier des charges

- **Dossiers** : le cahier des charges propose `src/css`, `src/js`, `src/assets`.
  J'ai gardé `css/`, `js/`, `images/` à la racine — plus simple pour un projet sans
  outil de build, et cohérent avec les autres exercices du cours.
- **Bibliothèques** : chargées depuis `js/vendor/` plutôt que par CDN, pour que le projet
  fonctionne hors ligne.
- **Longueur de page** : environ 890 vh, dans les 700–1000 vh visés.
  Pour la changer, ajustez les `data-duree` dans `index.html` : leur somme
  donne directement le nombre d'écrans de défilement.

---

Flavio Giannattasio · Option WEB · M06
