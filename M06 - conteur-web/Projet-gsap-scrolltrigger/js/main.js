/* =========================================================
   La Descente — animations
   GSAP et ScrollTrigger sont chargés avant ce fichier.
   ========================================================= */

/* On déclare le plugin à GSAP. Sans cette ligne, ScrollTrigger est ignoré. */
gsap.registerPlugin(ScrollTrigger);

/* Est-ce que le système demande de réduire les animations ? */
const mouvementsReduits = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


/* ---------------------------------------------------------
   1. La barre de progression
   Elle se remplit du haut de la page jusqu'en bas.

   end: "max" = le point de scroll maximum, recalculé tout seul.
   Important ici : les scènes épinglées rallongent la page, donc
   on ne peut pas mesurer la hauteur une fois pour toutes.

   scrub: true = la barre suit le scroll exactement, sans retard.
   --------------------------------------------------------- */

gsap.to(".progress__bar", {
  scaleX: 1,
  ease: "none",
  scrollTrigger: {
    start: 0,
    end: "max",
    scrub: true
  }
});


/* ---------------------------------------------------------
   2. Le récit : une seule timeline pour toutes les scènes

   Le plateau (.story__stage) reste épinglé pendant tout le récit, et les
   8 scènes sont empilées dedans, au même endroit. Le scroll fait avancer
   une timeline maîtresse qui les révèle l'une après l'autre en fondu.

   L'astuce qui simplifie tout : les scènes sont empilées dans l'ordre du
   HTML, donc une scène qui apparaît recouvre la précédente. Il suffit de
   la faire APPARAÎTRE — jamais besoin de faire disparaître celle d'en
   dessous. C'est ce qui supprime toute jointure entre deux images.

   L'unité de la timeline est le « temps ». data-duree dit combien de
   temps chaque scène occupe, et un temps vaut un écran de défilement.
   --------------------------------------------------------- */

const scenes = gsap.utils.toArray(".scene");
const durees = scenes.map((scene) => Number(scene.dataset.duree) || 1);

/* Durée totale du récit, et moment où chaque scène commence. */
const dureeTotale = durees.reduce((somme, d) => somme + d, 0);
const departs = durees.map((_, i) =>
  durees.slice(0, i).reduce((somme, d) => somme + d, 0)
);

/* Durée du fondu entre deux scènes, en temps. */
const FONDU = 0.35;


function construireRecit() {

  const recit = gsap.timeline({
    scrollTrigger: {
      trigger: ".story__stage",
      start: "top top",

      /* Longueur de défilement : un écran par temps de récit. */
      end: () => "+=" + (dureeTotale * window.innerHeight),

      scrub: 1,
      pin: true,
      invalidateOnRefresh: true
      // markers: true              /* décommentez pour voir les repères */
    }
  });

  scenes.forEach((scene, i) => {
    const debut = departs[i];
    const duree = durees[i];

    const contenu       = scene.querySelector(".scene__content");
    const fond          = scene.querySelector(".scene__background");
    const calques       = scene.querySelectorAll(".scene__layer");
    const avertissement = scene.querySelector(".scene__warning");

    /* --- L'arrivée en fondu. La première scène est déjà visible. --- */
    if (i > 0) {
      recit.fromTo(scene,
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: FONDU, ease: "power1.inOut" },
        debut - FONDU / 2
      );
    }

    /* --- Le fond zoome pendant toute la scène : impression d'avancer. --- */
    if (fond) {
      recit.to(fond, { scale: 1.15, ease: "none", duration: duree }, debut);
    }

    /* --- Les calques, chacun à sa vitesse et dans son sens.

       data-vitesse : plus le nombre est grand, plus le calque paraît proche.
       data-direction : absent = il monte, "gauche" ou "droite" = il glisse.

       Attention : xPercent et yPercent sont des pourcentages de la taille
       du calque, pas de l'écran. Un calque plein écran étant plus large
       que haut, les valeurs horizontales doivent être plus petites. --- */
    calques.forEach((calque) => {
      const vitesse   = Number(calque.dataset.vitesse) || 10;
      const direction = calque.dataset.direction;

      const mouvement = { ease: "none", duration: duree };

      if (direction === "gauche")      mouvement.xPercent = -vitesse;
      else if (direction === "droite") mouvement.xPercent =  vitesse;
      else                             mouvement.yPercent = -vitesse;

      recit.to(calque, mouvement, debut);
    });

    /* --- Le texte. Quand la scène contient un avertissement, il part
       plus tôt pour lui laisser la place. --- */
    const sortieTexte = avertissement ? 0.42 : 0.68;

    if (i === 0) {
      /* La première scène est déjà à l'écran au chargement : son texte
         apparaît tout seul, sans attendre un scroll qui ne viendrait pas. */
      gsap.from(contenu, {
        autoAlpha: 0, y: 30, duration: 1.4, ease: "power2.out", delay: 0.3
      });
    } else {
      recit.fromTo(contenu,
        { autoAlpha: 0, y: 50 },
        { autoAlpha: 1, y: 0, duration: duree * 0.28, ease: "power2.out" },
        debut + duree * 0.10
      );
    }

    /* La dernière scène garde son texte : c'est l'écran final. Le faire
       disparaître laisserait le visiteur devant une image muette, sans
       l'indice qui lui dit que le récit reboucle. */
    if (i < scenes.length - 1) {
      recit.to(contenu,
        { autoAlpha: 0, y: -35, duration: duree * 0.22, ease: "power2.in" },
        debut + duree * sortieTexte
      );
    }

    /* --- L'avertissement gravé, moment fort de la grotte. --- */
    if (avertissement) {
      recit.fromTo(avertissement,
        { autoAlpha: 0, scale: 0.92 },
        { autoAlpha: 1, scale: 1, duration: duree * 0.3, ease: "power2.out" },
        debut + duree * 0.62
      );
    }

    /* --- Préchargement.

       Les scènes sont toutes empilées dans la fenêtre, donc le navigateur
       les considère toutes comme visibles : loading="lazy" ne différerait
       rien, les 3 Mo d'images partiraient au chargement de la page.

       Les fonds profonds n'ont donc pas de src, mais un data-src. C'est la
       timeline qui pose l'adresse, un temps avant l'arrivée de la scène —
       et c'est poser le src qui déclenche le téléchargement. --- */
    const image = scene.querySelector("img[data-src]");
    if (image) {
      recit.call(
        () => {
          if (!image.src) image.src = image.dataset.src;
        },
        null,
        Math.max(0.01, debut - 1)
      );
    }
  });

  return recit;
}


/* ---------------------------------------------------------
   3. On lance le récit

   Sous « mouvements réduits », on ne construit rien : le CSS a déjà
   remis les scènes à la suite, en page normale. Il reste juste à rendre
   les textes visibles, puisque c'est le JavaScript qui les cache.
   --------------------------------------------------------- */

if (!mouvementsReduits) {
  /* Toutes les scènes sauf la première partent invisibles.
     C'est fait ici et pas en CSS : sinon elles resteraient cachées
     quand les animations sont désactivées. */
  gsap.set(scenes.slice(1), { autoAlpha: 0 });

  construireRecit();
} else {
  gsap.set(".scene__content, .scene__warning", { autoAlpha: 1 });

  /* Sans timeline, personne ne poserait les adresses des images :
     on les met toutes en place, le navigateur gère le reste. */
  document.querySelectorAll("img[data-src]").forEach((image) => {
    image.src = image.dataset.src;
    image.loading = "lazy";
  });
}


/* ---------------------------------------------------------
   4. Le rebouclage : arrivé en bas, on repart au début

   Le retour se fait sous un voile noir. Ce n'est pas décoratif :
   avec scrub: 1, ramener le scroll en haut fait revenir la timeline
   de la fin au début en une seconde — donc tout le récit rejoué à
   l'envers en accéléré. Le voile couvre ce rembobinage.

   Le prologue est sur fond noir, donc la couture se voit à peine —
   c'est le voile qui fait l'essentiel du travail.
   --------------------------------------------------------- */

const voile = document.querySelector(".voile");
let retourEnCours = false;

function recommencer() {
  if (retourEnCours) return;
  retourEnCours = true;

  if (mouvementsReduits) {
    window.scrollTo(0, 0);
    retourEnCours = false;
    return;
  }

  gsap.timeline()
    .to(voile, { autoAlpha: 1, duration: 0.4, ease: "power1.in" })
    .add(() => window.scrollTo(0, 0))
    /* on laisse au scrub le temps de ramener la timeline à zéro */
    .to(voile, { autoAlpha: 0, duration: 0.6, ease: "power1.out" }, "+=1.2")
    .add(() => { retourEnCours = false; elan = 0; });
}

/* On exige un geste SUPPLÉMENTAIRE une fois tout en bas : sans ça, on
   renverrait le visiteur au début dès qu'il atteint la dernière scène,
   sans lui laisser le temps de la regarder. Il faut donc insister. */

let elan = 0;   /* ce qu'on a tenté de défiler alors qu'on était déjà en bas */

function toutEnBas() {
  return window.scrollY >= ScrollTrigger.maxScroll(window) - 2;
}

function pousser(quantite, seuil) {
  if (!toutEnBas() || quantite <= 0) { elan = 0; return; }
  elan += quantite;
  if (elan > seuil) recommencer();
}

window.addEventListener("wheel", (e) => pousser(e.deltaY, 400), { passive: true });

/* Au clavier. Les touches de défilement ne produisent pas d'événement
   « wheel » : sans ce bloc, un visiteur au clavier serait bloqué en bas,
   sans aucun moyen de relancer le récit. */
window.addEventListener("keydown", (e) => {
  const toucheQuiDescend = ["ArrowDown", "PageDown", "End", " ", "Spacebar"];
  if (toucheQuiDescend.includes(e.key) && toutEnBas()) recommencer();
});

/* Même chose au doigt : on mesure le glissement vers le haut. */
let doigtY = 0;
window.addEventListener("touchstart", (e) => { doigtY = e.touches[0].clientY; }, { passive: true });
window.addEventListener("touchmove", (e) => {
  const y = e.touches[0].clientY;
  pousser(doigtY - y, 200);
  doigtY = y;
}, { passive: true });


/* ---------------------------------------------------------
   5. Recalcul après le chargement des images
   Les images peuvent changer la hauteur de la page ;
   refresh() remet les repères de ScrollTrigger au bon endroit.
   --------------------------------------------------------- */

window.addEventListener("load", () => ScrollTrigger.refresh());
