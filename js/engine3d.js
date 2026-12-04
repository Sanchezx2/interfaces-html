let initialized = false;
let initializing = false;
let isRunning = false;
let rafId = null;

let sceneApi = null;

function updateRpmReadout(rpmSlider, rpmReadout) {
  if (!rpmSlider || !rpmReadout) return;
  const rpm = Number(rpmSlider.value);
  rpmReadout.textContent = `${rpm} RPM`;
  rpmReadout.classList.toggle("is-redline", rpm >= 7500);
}

async function initThreeScene(container, rpmSlider) {
  if (initialized || initializing) return;
  initializing = true;
  container.innerHTML = '<div class="engine-status">Cargando motor bóxer 3D...</div>';

  try {
    const [THREE, { OrbitControls }] = await Promise.all([
      import("three"),
      import("three/addons/controls/OrbitControls.js")
    ]);

    container.innerHTML = "";

    const scene = new THREE.Scene();
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 360;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(5.2, 3.4, 5.8);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 11;

    const ambientLight = new THREE.AmbientLight(0xf3ede2, 0.9);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
    keyLight.position.set(5, 8, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xe5a93b, 1.15);
    rimLight.position.set(-6, 3, -5);
    scene.add(rimLight);

    const engineGroup = new THREE.Group();
    scene.add(engineGroup);

    const blockMat = new THREE.MeshStandardMaterial({
      color: 0x262421,
      metalness: 0.78,
      roughness: 0.34
    });

    const cylinderMat = new THREE.MeshStandardMaterial({
      color: 0x524e48,
      metalness: 0.6,
      roughness: 0.4,
      transparent: true,
      opacity: 0.45
    });

    const pistonMat = new THREE.MeshStandardMaterial({
      color: 0xd6d0c4,
      metalness: 0.55,
      roughness: 0.28
    });

    const crankMat = new THREE.MeshStandardMaterial({
      color: 0xec4e20,
      metalness: 0.62,
      roughness: 0.32
    });

    const crankcase = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.1, 1.1), blockMat);
    engineGroup.add(crankcase);

    const crankshaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.14, 3.8, 20),
      crankMat
    );
    crankshaft.rotation.z = Math.PI / 2;
    engineGroup.add(crankshaft);

    const xPositions = [-1.1, 0, 1.1];
    const pistons = [];

    xPositions.forEach((xPos, idx) => {
      const phase = idx * ((Math.PI * 2) / 3);

      const cylFront = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 1.35, 24, 1, true),
        cylinderMat
      );
      cylFront.rotation.x = Math.PI / 2;
      cylFront.position.set(xPos, 0.1, 1.15);
      engineGroup.add(cylFront);

      const pistonFront = new THREE.Mesh(
        new THREE.CylinderGeometry(0.31, 0.31, 0.28, 24),
        pistonMat
      );
      pistonFront.rotation.x = Math.PI / 2;
      pistonFront.position.set(xPos, 0.1, 1.15);
      engineGroup.add(pistonFront);
      pistons.push({ mesh: pistonFront, side: 1, phase });

      const cylBack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.36, 0.36, 1.35, 24, 1, true),
        cylinderMat
      );
      cylBack.rotation.x = Math.PI / 2;
      cylBack.position.set(xPos, 0.1, -1.15);
      engineGroup.add(cylBack);

      const pistonBack = new THREE.Mesh(
        new THREE.CylinderGeometry(0.31, 0.31, 0.28, 24),
        pistonMat
      );
      pistonBack.rotation.x = Math.PI / 2;
      pistonBack.position.set(xPos, 0.1, -1.15);
      engineGroup.add(pistonBack);
      pistons.push({ mesh: pistonBack, side: -1, phase });
    });

    const resize = () => {
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", resize);

    let crankAngle = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      if (!isRunning) {
        rafId = null;
        return;
      }

      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const rpmValue = rpmSlider ? Number(rpmSlider.value) : 2500;
      const angularSpeed = (rpmValue / 9000) * 24;
      crankAngle += angularSpeed * dt;

      crankshaft.rotation.x = crankAngle;

      pistons.forEach(({ mesh, side, phase }) => {
        const stroke = Math.sin(crankAngle + phase) * 0.34;
        mesh.position.z = side * (1.15 + stroke);
      });

      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    sceneApi = {
      resize,
      start: () => {
        if (isRunning) return;
        isRunning = true;
        lastTime = performance.now();
        resize();
        rafId = requestAnimationFrame(animate);
      },
      pause: () => {
        isRunning = false;
        if (rafId !== null) {
          cancelAnimationFrame(rafId);
          rafId = null;
        }
      }
    };

    initialized = true;
    initializing = false;
    sceneApi.start();
  } catch {
    initializing = false;
    container.innerHTML =
      '<div class="engine-status">No se pudo cargar Three.js desde el CDN. Revisa tu conexión a internet para ver el motor 3D.</div>';
  }
}

export function isEngineModalOpen() {
  const modal = document.getElementById("engineModal");
  return Boolean(modal && !modal.hidden);
}

export function closeEngineModal() {
  const modal = document.getElementById("engineModal");
  if (!modal) return;
  modal.hidden = true;
  sceneApi?.pause();
}

export function initEngineModal() {
  const openBtn = document.getElementById("openEngineBtn");
  const modal = document.getElementById("engineModal");
  const closeBtn = document.getElementById("closeEngineModal");
  const container = document.getElementById("motor-canvas");
  const rpmSlider = document.getElementById("rpmSlider");
  const rpmReadout = document.getElementById("rpmReadout");

  if (!openBtn || !modal || !container) return;

  updateRpmReadout(rpmSlider, rpmReadout);

  rpmSlider?.addEventListener("input", () => {
    updateRpmReadout(rpmSlider, rpmReadout);
  });

  openBtn.addEventListener("click", () => {
    modal.hidden = false;
    if (initialized) {
      sceneApi?.start();
    } else {
      initThreeScene(container, rpmSlider);
    }
  });

  closeBtn?.addEventListener("click", closeEngineModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeEngineModal();
  });
}
