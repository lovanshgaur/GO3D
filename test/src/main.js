import "./style.css";
import * as THREE from "three";

// Scene
const scene = new THREE.Scene();

// Mesh - Geometry + Material
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const mesh = new THREE.Mesh(geometry, material);

// Camera
const camera = new THREE.PerspectiveCamera(
  75, //FOV
  window.innerWidth / window.innerHeight, // Aspect Ratio
  0.1, // Near
  100 // Far
);
// Setting Camera position
camera.position.z = 10;

// Mesh Position
mesh.position.set(1, 2, 1); // position
mesh.scale.set(2, 3, 1); // scale
mesh.rotation.y = Math.PI / 3; // rotation

// Adding Mesh to the Scene
scene.add(mesh);

// Canvas
const canvas = document.querySelector("#canvas");

// Renderer
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Rendering

// Clock
// const clock = new THREE.Clock();

//Timer
const timer = new THREE.Timer();

// animataion
function animate() {
  timer.update();
  const delta = timer.getDelta();
  mesh.rotation.y += delta * 0.1;
  mesh.rotation.x += delta;
  renderer.render(scene, camera);

  requestAnimationFrame(animate);
}
animate();
