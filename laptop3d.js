import * as THREE from 'https://unpkg.com/three@0.168.0/build/three.module.js';

const canvas = document.querySelector('[data-laptop-canvas]');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (canvas) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(6, 4.2, 7);

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  camera.lookAt(0, 0.7, 0);

  const laptop = new THREE.Group();
  laptop.rotation.set(0.04, -0.24, 0);
  scene.add(laptop);

  const shellMaterial = new THREE.MeshStandardMaterial({ color: 0x303831, metalness: 0.72, roughness: 0.3 });
  const edgeMaterial = new THREE.MeshStandardMaterial({ color: 0x596259, metalness: 0.62, roughness: 0.26 });
  const darkMaterial = new THREE.MeshStandardMaterial({ color: 0x141814, metalness: 0.35, roughness: 0.48 });
  const keyMaterial = new THREE.MeshStandardMaterial({ color: 0x596359, metalness: 0.25, roughness: 0.5 });
  const accentMaterial = new THREE.MeshStandardMaterial({ color: 0xd7f36b, emissive: 0x4d5b1a, emissiveIntensity: 0.5, metalness: 0.2, roughness: 0.4 });

  const createBox = (size, material, position, parent = laptop) => {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
    mesh.position.set(...position);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  createBox([4.9, 0.2, 3.25], shellMaterial, [0, 0, 0]);
  createBox([4.72, 0.05, 3.05], darkMaterial, [0, 0.13, 0]);

  const keyboard = new THREE.Group();
  keyboard.position.set(0, 0.18, -0.18);
  laptop.add(keyboard);
  const rowWidths = [12, 12, 11, 10, 8];
  rowWidths.forEach((keyCount, row) => {
    const offset = row === 1 ? -0.05 : row === 2 ? 0.04 : row === 3 ? 0.13 : row === 4 ? 0.28 : 0;
    for (let column = 0; column < keyCount; column += 1) {
      const key = createBox([0.25, 0.045, 0.18], keyMaterial, [(column - (keyCount - 1) / 2) * 0.31 + offset, 0, row * 0.27 - 0.5], keyboard);
      key.castShadow = false;
    }
  });

  createBox([1.45, 0.035, 0.85], edgeMaterial, [0, 0.18, 0.92]);
  createBox([1.34, 0.02, 0.74], darkMaterial, [0, 0.205, 0.92]);
  createBox([0.7, 0.018, 0.018], accentMaterial, [0, 0.22, -1.22]);

  const screenGroup = new THREE.Group();
  screenGroup.position.set(0, 1.62, -1.48);
  laptop.add(screenGroup);
  createBox([4.9, 2.95, 0.14], shellMaterial, [0, 0, 0], screenGroup);
  createBox([4.62, 2.67, 0.05], darkMaterial, [0, 0, 0.095], screenGroup);

  const screenCanvas = document.createElement('canvas');
  screenCanvas.width = 900;
  screenCanvas.height = 540;
  const screenContext = screenCanvas.getContext('2d');
  screenContext.fillStyle = '#0b0e0b';
  screenContext.fillRect(0, 0, 900, 540);
  screenContext.fillStyle = '#252d25';
  screenContext.fillRect(0, 0, 900, 52);
  screenContext.fillStyle = '#d7f36b';
  screenContext.fillRect(32, 23, 10, 10);
  screenContext.fillStyle = '#788377';
  screenContext.font = '18px monospace';
  screenContext.fillText('AEDUS / WORKSPACE', 70, 32);
  screenContext.strokeStyle = '#263126';
  screenContext.lineWidth = 2;
  screenContext.beginPath();
  screenContext.moveTo(100, 52);
  screenContext.lineTo(100, 540);
  screenContext.stroke();
  screenContext.fillStyle = '#899688';
  screenContext.font = '16px monospace';
  screenContext.fillText('PROJECT / 01', 155, 125);
  screenContext.fillStyle = '#eef2e8';
  screenContext.font = '48px sans-serif';
  screenContext.fillText('Build clearly.', 155, 195);
  screenContext.fillStyle = '#647263';
  screenContext.fillRect(155, 245, 260, 8);
  screenContext.fillRect(155, 270, 190, 8);
  screenContext.fillRect(155, 295, 310, 8);
  screenContext.fillStyle = '#d7f36b';
  screenContext.fillRect(155, 410, 10, 10);
  screenContext.fillStyle = '#899688';
  screenContext.font = '15px monospace';
  screenContext.fillText('POSTGRESQL / ONLINE', 180, 420);
  const screenTexture = new THREE.CanvasTexture(screenCanvas);
  screenTexture.colorSpace = THREE.SRGBColorSpace;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 2.65), new THREE.MeshBasicMaterial({ map: screenTexture, roughness: 0.2 }));
  screen.position.set(0, 0, 0.125);
  screenGroup.add(screen);

  const cameraDot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 12, 8), new THREE.MeshBasicMaterial({ color: 0x050605 }));
  cameraDot.position.set(0, 1.18, 0.16);
  screenGroup.add(cameraDot);

  const hingeMaterial = new THREE.MeshStandardMaterial({ color: 0x111411, metalness: 0.7, roughness: 0.25 });
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 3.4, 20), hingeMaterial);
  hinge.rotation.z = Math.PI / 2;
  hinge.position.set(0, 0.32, -1.42);
  hinge.castShadow = true;
  laptop.add(hinge);

  const fillLight = new THREE.HemisphereLight(0xe8f0e5, 0x101310, 2.2);
  scene.add(fillLight);
  const keyLight = new THREE.DirectionalLight(0xf4f1df, 3.3);
  keyLight.position.set(4, 7, 5);
  keyLight.castShadow = true;
  scene.add(keyLight);
  const accentLight = new THREE.PointLight(0xd7f36b, 1.6, 8);
  accentLight.position.set(-3, 2, 3);
  scene.add(accentLight);

  const targetRotation = { x: 0.04, y: -0.24 };
  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    const width = Math.max(bounds.width, 1);
    const height = Math.max(bounds.height, 1);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  resize();

  if (!reducedMotion) {
    canvas.addEventListener('pointermove', (event) => {
      const bounds = canvas.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      targetRotation.y = -0.24 + x * 0.2;
      targetRotation.x = 0.04 - y * 0.12;
    });
    canvas.addEventListener('pointerleave', () => {
      targetRotation.x = 0.04;
      targetRotation.y = -0.24;
    });
  }

  const render = () => {
    laptop.rotation.x += (targetRotation.x - laptop.rotation.x) * 0.08;
    laptop.rotation.y += (targetRotation.y - laptop.rotation.y) * 0.08;
    renderer.render(scene, camera);
    if (!reducedMotion || Math.abs(laptop.rotation.x - targetRotation.x) > 0.001 || Math.abs(laptop.rotation.y - targetRotation.y) > 0.001) requestAnimationFrame(render);
  };
  render();
}
