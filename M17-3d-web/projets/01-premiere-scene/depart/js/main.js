// M17 · Exercice 1 — Ma première scène 3D
// Suivez l'énoncé : une étape = un bloc de code, écrit sous le bon commentaire.
import * as THREE from 'three';

const conteneur = document.querySelector('#scene');

// Étape 2 — Le moteur de rendu

const rendu = new THREE.WebGLRenderer({ antialias: true });
rendu.setPixelRatio(Math.min(window.devicePixelRatio, 2));
rendu.setSize(conteneur.clientWidth, conteneur.clientHeight);
conteneur.appendChild(rendu.domElement);

// Étape 3 — La scène et la caméra
const scene = new THREE.Scene();
scene.background = new THREE.Color('#dcd6c8');
const camera = new THREE.PerspectiveCamera(45, conteneur.clientWidth / conteneur.clientHeight, 
0.1, 100);
camera.position.set(0, 1.2, 5);
camera.lookAt(0, 0, 0);

// Étape 4 — Le maillage
const geometrie = new THREE.TorusKnotGeometry(0.8, 0.3, 160, 24);
const materiau = new THREE.MeshStandardMaterial({ color: '#3f7d6b', roughness: 0.5 });
const cube = new THREE.Mesh(geometrie, materiau);
cube.rotation.x = 0.4;
scene.add(cube);

// Étape 5 — Les lumières
const ciel = new THREE.HemisphereLight('#ffffff', '#8a7f6a', 0.8);
scene.add(ciel);
const soleil = new THREE.DirectionalLight('#ffffff', 2.5);
soleil.position.set(2, 4, 5);
scene.add(soleil);


// Étape 6 — La boucle
const minuteur = new THREE.Timer();
minuteur.connect(document);
function boucle(instant) {
 minuteur.update(instant);
 const delta = minuteur.getDelta();
 cube.rotation.y += 0.6 * delta;
 rendu.render(scene, camera);
}
rendu.setAnimationLoop(boucle);

// Étape 7 — Le redimensionnement
window.addEventListener('resize', () => {
camera.aspect = conteneur.clientWidth / conteneur.clientHeight;
 camera.updateProjectionMatrix();
 rendu.setSize(conteneur.clientWidth, conteneur.clientHeight);
});
// Ligne provisoire (étapes 3 à 5) : le calcul d'une seule image.
// Elle reste tout en bas du fichier ; vous la supprimerez à l'étape 6.




