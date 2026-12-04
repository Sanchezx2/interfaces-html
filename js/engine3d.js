/* ============================================================================
   MOTOR PORSCHE 911 FLAT-6 (M64 3.6L AIR-COOLED) — CORTE TÉCNICO ANIMADO
   ============================================================================
   Incluye simulación cinemática real (orden de encendido 1-6-2-4-3-5, bielas
   articuladas, válvulas, ignición por chispa y turbina axial de 11 aspas).

   CARGA OPCIONAL DE MODELO 3D REAL (.GLB / .GLTF):
   Si descargas un modelo `.glb` de Sketchfab / GrabCAD y lo guardas en
   `assets/models/porsche-flat6.glb`, solo pon esa ruta aquí debajo y el
   visor cargará automáticamente el modelo 3D real con iluminación PBR:
   ============================================================================ */
const CUSTOM_GLB_MODEL = "";

let initialized = false;
let initializing = false;
let isRunning = false;
let rafId = null;
let engineApi = null;

function updateRpmReadout(rpmSlider, rpmReadout) {
  if (!rpmSlider || !rpmReadout) return;
  const rpm = Number(rpmSlider.value);
  rpmReadout.textContent = `${rpm} RPM`;
  rpmReadout.classList.toggle("is-redline", rpm >= 7500);
}

/* --- CARGADOR 3D GLTF/GLB OPCIONAL (SI SE CONFIGURA CUSTOM_GLB_MODEL) --- */
async function mountCustomGlbEngine(container, rpmSlider, rpmReadout) {
  container.innerHTML = '<div class="engine-status">Cargando modelo 3D Porsche Flat-6...</div>';

  const [THREE, { OrbitControls }, { GLTFLoader }, { RoomEnvironment }] = await Promise.all([
    import("three"),
    import("three/addons/controls/OrbitControls.js"),
    import("three/addons/loaders/GLTFLoader.js"),
    import("three/addons/environments/RoomEnvironment.js")
  ]);

  container.innerHTML = "";
  const width = container.clientWidth || 760;
  const height = container.clientHeight || 350;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.05, 200);
  camera.position.set(3.2, 2.1, 3.6);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;

  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(CUSTOM_GLB_MODEL);
  const model = gltf.scene;

  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const scale = 2.6 / maxDim;
  model.scale.setScalar(scale);
  model.position.sub(center.multiplyScalar(scale));
  scene.add(model);

  const rotatingNodes = [];
  model.traverse((obj) => {
    const n = (obj.name || "").toLowerCase();
    if (n.includes("fan") || n.includes("pulley") || n.includes("crank") || n.includes("turbine")) {
      rotatingNodes.push(obj);
    }
  });

  const resize = () => {
    const w = container.clientWidth || 760;
    const h = container.clientHeight || 350;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };
  window.addEventListener("resize", resize);

  let lastTime = performance.now();
  const animate = (now) => {
    if (!isRunning) {
      rafId = null;
      return;
    }
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const rpm = rpmSlider ? Number(rpmSlider.value) : 2500;
    const spin = (rpm / 9000) * 14 * dt;

    if (rotatingNodes.length > 0) {
      rotatingNodes.forEach((node) => {
        node.rotation.z += spin;
      });
    } else {
      model.rotation.y += dt * (0.25 + (rpm / 9000) * 0.9);
    }

    updateRpmReadout(rpmSlider, rpmReadout);
    controls.update();
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(animate);
  };

  return {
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
}

/* --- CORTE TÉCNICO ANIMADO PORSCHE 911 M64 FLAT-6 --- */
function mountTechnicalCutawayEngine(container, rpmSlider, rpmReadout) {
  container.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-label", "Diagrama técnico animado del motor bóxer 6 cilindros Porsche 911");
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let logicalW = container.clientWidth || 820;
  let logicalH = container.clientHeight || 350;

  const resize = () => {
    logicalW = container.clientWidth || 820;
    logicalH = container.clientHeight || 350;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(logicalW * dpr);
    canvas.height = Math.round(logicalH * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  window.addEventListener("resize", resize);
  resize();

  // Orden de encendido real Porsche 911 Flat-6: 1 - 6 - 2 - 4 - 3 - 5
  const CYLINDERS = [
    { num: 1, bank: -1, col: 0, fireDeg: 0 },
    { num: 2, bank: -1, col: 1, fireDeg: 240 },
    { num: 3, bank: -1, col: 2, fireDeg: 480 },
    { num: 4, bank: 1, col: 0, fireDeg: 360 },
    { num: 5, bank: 1, col: 1, fireDeg: 600 },
    { num: 6, bank: 1, col: 2, fireDeg: 120 }
  ];
  const FIRING_SEQUENCE = [1, 6, 2, 4, 3, 5];

  let crankAngle = 0;
  let fanAngle = 0;
  let displayedRpm = rpmSlider ? Number(rpmSlider.value) : 2500;
  let lastTime = performance.now();

  const drawGrid = (w, h) => {
    ctx.fillStyle = "#100F0E";
    ctx.fillRect(0, 0, w, h);

    ctx.strokeStyle = "rgba(236, 230, 218, 0.035)";
    ctx.lineWidth = 1;
    const step = 20;
    ctx.beginPath();
    for (let x = step; x < w; x += step) {
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
    }
    for (let y = step; y < h; y += step) {
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
    }
    ctx.stroke();

    // Marcas técnicas de registro en esquinas
    ctx.strokeStyle = "rgba(236, 78, 32, 0.45)";
    ctx.lineWidth = 1.5;
    const m = 10;
    const arm = 12;
    ctx.beginPath();
    ctx.moveTo(m, m + arm); ctx.lineTo(m, m); ctx.lineTo(m + arm, m);
    ctx.moveTo(w - m - arm, m); ctx.lineTo(w - m, m); ctx.lineTo(w - m, m + arm);
    ctx.moveTo(m, h - m - arm); ctx.lineTo(m, h - m); ctx.lineTo(m + arm, h - m);
    ctx.moveTo(w - m - arm, h - m); ctx.lineTo(w - m, h - m); ctx.lineTo(w - m, h - m - arm);
    ctx.stroke();
  };

  const drawFrame = (now) => {
    if (!isRunning) {
      rafId = null;
      return;
    }

    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    const targetRpm = rpmSlider ? Number(rpmSlider.value) : 2500;
    displayedRpm += (targetRpm - displayedRpm) * Math.min(1, dt * 8);

    // Velocidad angular visual escalada para distinguir el ciclo 4T incluso a altas RPM
    const visualRadPerSec = 2.6 + (displayedRpm / 9000) * 19.5;
    crankAngle += visualRadPerSec * dt;
    fanAngle += visualRadPerSec * 1.65 * dt;

    const w = logicalW;
    const h = logicalH;
    drawGrid(w, h);

    const isRedline = displayedRpm >= 7500;
    const vibX = isRedline ? (Math.random() - 0.5) * 1.4 : 0;
    const vibY = isRedline ? (Math.random() - 0.5) * 1.4 : 0;

    // Cabecera técnica
    ctx.fillStyle = "#9A9287";
    ctx.font = "600 10px 'IBM Plex Mono', Consolas, monospace";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillText("PORSCHE 911 // M64 3.6L AIR-COOLED FLAT-6 · CORTE TRANSVERSAL", 24, 22);

    ctx.textAlign = "right";
    ctx.fillStyle = isRedline ? "#EC4E20" : "#E5A93B";
    ctx.fillText(isRedline ? "REDLINE · 7500+ RPM" : "FIRING ORDER · 1-6-2-4-3-5", w - 24, 22);

    ctx.strokeStyle = "#2D2A26";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(24, 34);
    ctx.lineTo(w - 24, 34);
    ctx.stroke();

    // Distribución en el lienzo: bloque bóxer a la izquierda, turbina axial + telemetría a la derecha
    const splitX = Math.round(w * 0.65);
    ctx.strokeStyle = "#24211D";
    ctx.beginPath();
    ctx.moveTo(splitX, 42);
    ctx.lineTo(splitX, h - 18);
    ctx.stroke();

    ctx.save();
    ctx.translate(vibX, vibY);

    const boxCenterY = Math.round(h * 0.53);
    const scale = Math.min((splitX - 50) / 450, (h - 70) / 260);
    const colSpacing = 128 * scale;
    const colStartX = Math.round(splitX * 0.5) - colSpacing;
    const crankRadius = 15 * scale;
    const rodLen = 58 * scale;
    const boreHalf = 26 * scale;
    const pistonHeight = 20 * scale;
    const cylOuterTop = crankRadius + rodLen + pistonHeight * 0.5 + 16 * scale;
    const crankcaseHalfH = 27 * scale;

    // Cárter central de aluminio mecanizado
    const crankLeft = colStartX - 66 * scale;
    const crankW = colSpacing * 2 + 132 * scale;
    const crankGrad = ctx.createLinearGradient(0, boxCenterY - crankcaseHalfH, 0, boxCenterY + crankcaseHalfH);
    crankGrad.addColorStop(0, "#272420");
    crankGrad.addColorStop(0.5, "#191715");
    crankGrad.addColorStop(1, "#272420");
    ctx.fillStyle = crankGrad;
    ctx.strokeStyle = "#48423B";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(crankLeft, boxCenterY - crankcaseHalfH, crankW, crankcaseHalfH * 2, 4);
    ctx.fill();
    ctx.stroke();

    // Eje principal del cigüeñal
    ctx.strokeStyle = "#7D756B";
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(crankLeft + 8, boxCenterY);
    ctx.lineTo(crankLeft + crankW - 8, boxCenterY);
    ctx.stroke();

    // Pernos de bancada en el cárter
    ctx.fillStyle = "#524B43";
    for (let b = 0; b <= 3; b++) {
      const bx = crankLeft + 26 * scale + b * ((crankW - 52 * scale) / 3);
      ctx.beginPath();
      ctx.arc(bx, boxCenterY - crankcaseHalfH + 7 * scale, 2.2 * scale, 0, Math.PI * 2);
      ctx.arc(bx, boxCenterY + crankcaseHalfH - 7 * scale, 2.2 * scale, 0, Math.PI * 2);
      ctx.fill();
    }

    const cylFiringLevels = new Map();

    // Dibujar los 6 cilindros opuestos
    CYLINDERS.forEach((cyl) => {
      const dir = cyl.bank; // -1 arriba, +1 abajo
      const offsetX = dir === -1 ? -11 * scale : 11 * scale;
      const cx = colStartX + cyl.col * colSpacing + offsetX;
      const fireRad = (cyl.fireDeg * Math.PI) / 180;
      const rawCycle = crankAngle - fireRad;
      const cycle = ((rawCycle % (Math.PI * 4)) + Math.PI * 4) % (Math.PI * 4);

      // Cinemática exacta biela-manivela
      const sinC = Math.sin(cycle);
      const cosC = Math.cos(cycle);
      const pinX = cx + dir * crankRadius * sinC;
      const pinY = boxCenterY + dir * crankRadius * cosC;
      const dist = crankRadius * cosC + Math.sqrt(Math.max(1, rodLen * rodLen - Math.pow(crankRadius * sinC, 2)));
      const wristX = cx;
      const wristY = boxCenterY + dir * dist;
      const pistonCrownY = wristY + dir * (pistonHeight * 0.5);
      const headY = boxCenterY + dir * cylOuterTop;

      // Fases del ciclo 4T (0..4π, TDC encendido en 0):
      // [0, π] Expansión | [π, 2π] Escape | [2π, 3π] Admisión | [3π, 4π] Compresión
      const sparkFlash = cycle < 0.42 ? 1 - cycle / 0.42 : 0;
      const powerGlow = cycle < Math.PI ? Math.max(0, 1 - cycle / (Math.PI * 0.85)) : 0;
      const compGlow = cycle > Math.PI * 3 ? (cycle - Math.PI * 3) / Math.PI : 0;
      const intakeMist = cycle >= Math.PI * 2 && cycle <= Math.PI * 3 ? Math.sin(cycle - Math.PI * 2) : 0;
      const exhaustLift = cycle >= Math.PI && cycle <= Math.PI * 2 ? Math.sin(cycle - Math.PI) : 0;
      const intakeLift = cycle >= Math.PI * 2 && cycle <= Math.PI * 3 ? Math.sin(cycle - Math.PI * 2) : 0;

      cylFiringLevels.set(cyl.num, Math.max(sparkFlash, powerGlow * 0.7));

      // Aletas de refrigeración por aire (típicas de 911 refrigerado por aire)
      const linerStart = boxCenterY + dir * (crankcaseHalfH + 2 * scale);
      const linerLen = cylOuterTop - (crankcaseHalfH + 2 * scale);
      const finCount = 6;
      ctx.strokeStyle = "#3B3630";
      ctx.lineWidth = 2 * scale;
      for (let f = 0; f < finCount; f++) {
        const fy = linerStart + dir * ((f + 0.5) * (linerLen / finCount));
        ctx.beginPath();
        ctx.moveTo(cx - boreHalf - 11 * scale, fy);
        ctx.lineTo(cx - boreHalf - 1 * scale, fy);
        ctx.moveTo(cx + boreHalf + 1 * scale, fy);
        ctx.lineTo(cx + boreHalf + 11 * scale, fy);
        ctx.stroke();
      }

      // Camisa del cilindro
      const cylTopY = dir === -1 ? headY : linerStart;
      ctx.fillStyle = "#161513";
      ctx.strokeStyle = "#4D463D";
      ctx.lineWidth = 1.4;
      ctx.fillRect(cx - boreHalf, cylTopY, boreHalf * 2, linerLen);
      ctx.strokeRect(cx - boreHalf, cylTopY, boreHalf * 2, linerLen);

      // Carga / combustión dentro de la cámara (entre cabeza del pistón y culata)
      const chamberTopY = dir === -1 ? headY : pistonCrownY;
      const chamberH = Math.abs(headY - pistonCrownY);
      if (chamberH > 1) {
        if (powerGlow > 0.02) {
          ctx.fillStyle = `rgba(236, 78, 32, ${(0.18 + powerGlow * 0.62).toFixed(2)})`;
        } else if (intakeMist > 0.02) {
          ctx.fillStyle = `rgba(110, 168, 220, ${(intakeMist * 0.25).toFixed(2)})`;
        } else if (compGlow > 0.02) {
          ctx.fillStyle = `rgba(229, 169, 59, ${(compGlow * 0.28).toFixed(2)})`;
        } else {
          ctx.fillStyle = "rgba(180, 120, 75, 0.14)";
        }
        ctx.fillRect(cx - boreHalf + 1.5, chamberTopY, boreHalf * 2 - 3, chamberH);
      }

      // Culata y válvulas
      const valveHeadW = 9 * scale;
      const intakeX = cx - 10 * scale;
      const exhaustX = cx + 10 * scale;
      const heatGlow = Math.max(0, (displayedRpm - 5000) / 4000);

      // Colector lateral de escape (brilla suavemente arriba de 5000 RPM)
      ctx.strokeStyle = heatGlow > 0.1
        ? `rgba(236, 78, 32, ${(0.35 + heatGlow * 0.55).toFixed(2)})`
        : "#4A433B";
      ctx.lineWidth = 4 * scale;
      ctx.beginPath();
      ctx.moveTo(exhaustX, headY + dir * 2 * scale);
      ctx.lineTo(exhaustX + 12 * scale, headY + dir * 10 * scale);
      ctx.stroke();

      // Válvula de admisión (izquierda) y escape (derecha)
      const drawValve = (vx, lift, strokeCol) => {
        const travel = -dir * lift * 6.5 * scale;
        ctx.strokeStyle = strokeCol;
        ctx.lineWidth = 2 * scale;
        ctx.beginPath();
        ctx.moveTo(vx, headY + dir * 10 * scale);
        ctx.lineTo(vx, headY + travel);
        ctx.moveTo(vx - valveHeadW * 0.5, headY + travel);
        ctx.lineTo(vx + valveHeadW * 0.5, headY + travel);
        ctx.stroke();
      };
      drawValve(intakeX, intakeLift, intakeLift > 0.1 ? "#8CBCE8" : "#8A8277");
      drawValve(exhaustX, exhaustLift, exhaustLift > 0.1 ? "#EC4E20" : "#8A8277");

      // Bujía central + chispa de encendido
      ctx.strokeStyle = "#ECE6DA";
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(cx, headY + dir * 9 * scale);
      ctx.lineTo(cx, headY - dir * 2 * scale);
      ctx.stroke();

      if (sparkFlash > 0.05) {
        const grad = ctx.createRadialGradient(cx, headY - dir * 3 * scale, 1, cx, headY - dir * 3 * scale, 18 * scale * sparkFlash);
        grad.addColorStop(0, "#FFFFFF");
        grad.addColorStop(0.35, "#FFD166");
        grad.addColorStop(1, "rgba(236, 78, 32, 0)");
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, headY - dir * 3 * scale, 18 * scale * sparkFlash, 0, Math.PI * 2);
        ctx.fill();
      }

      // Contrapeso y muñequilla del cigüeñal
      ctx.strokeStyle = "#EC4E20";
      ctx.lineWidth = 3 * scale;
      ctx.beginPath();
      ctx.moveTo(cx, boxCenterY);
      ctx.lineTo(pinX, pinY);
      ctx.stroke();

      // Biela articulada (acero cepillado)
      ctx.strokeStyle = "#C9C1B4";
      ctx.lineWidth = 4.2 * scale;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(pinX, pinY);
      ctx.lineTo(wristX, wristY);
      ctx.stroke();

      // Pistón mecanizado con segmentos
      const pW = boreHalf * 2 - 4 * scale;
      const pTop = dir === -1 ? pistonCrownY : wristY - pistonHeight * 0.5;
      const pistonGrad = ctx.createLinearGradient(cx - pW * 0.5, 0, cx + pW * 0.5, 0);
      pistonGrad.addColorStop(0, "#7E776D");
      pistonGrad.addColorStop(0.5, "#ECE6DA");
      pistonGrad.addColorStop(1, "#7E776D");
      ctx.fillStyle = pistonGrad;
      ctx.strokeStyle = "#2E2B26";
      ctx.lineWidth = 1;
      ctx.fillRect(cx - pW * 0.5, pTop, pW, pistonHeight);
      ctx.strokeRect(cx - pW * 0.5, pTop, pW, pistonHeight);

      // Segmentos del pistón + bulón
      ctx.strokeStyle = "#1F1D1A";
      ctx.lineWidth = 1.3;
      const ringY = pistonCrownY - dir * 4 * scale;
      ctx.beginPath();
      ctx.moveTo(cx - pW * 0.48, ringY);
      ctx.lineTo(cx + pW * 0.48, ringY);
      ctx.stroke();

      ctx.fillStyle = "#EC4E20";
      ctx.beginPath();
      ctx.arc(wristX, wristY, 3 * scale, 0, Math.PI * 2);
      ctx.arc(pinX, pinY, 3.2 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Etiqueta de cilindro (#1..#6)
      ctx.fillStyle = sparkFlash > 0.15 ? "#EC4E20" : "#9A9287";
      ctx.font = "600 9px 'IBM Plex Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(`#${cyl.num}`, cx, headY + dir * 18 * scale);
    });

    ctx.restore();

    // PANEL DERECHO: TURBINA AXIAL DE 11 ASPAS + SECUENCIA + TELEMETRÍA
    const rightCenterX = Math.round(splitX + (w - splitX) * 0.5);
    const fanCenterY = Math.round(h * 0.42);
    const fanRadius = Math.min((w - splitX) * 0.34, h * 0.25);

    // Carcasa de turbina
    ctx.strokeStyle = "#3E3932";
    ctx.lineWidth = 2;
    ctx.fillStyle = "#161513";
    ctx.beginPath();
    ctx.arc(rightCenterX, fanCenterY, fanRadius + 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.strokeStyle = "#6B6459";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(rightCenterX, fanCenterY, fanRadius + 1, 0, Math.PI * 2);
    ctx.stroke();

    // 11 aspas características del Porsche 911 refrigerado por aire
    const bladeCount = 11;
    ctx.save();
    ctx.translate(rightCenterX, fanCenterY);
    ctx.rotate(fanAngle);
    for (let i = 0; i < bladeCount; i++) {
      const a = (i / bladeCount) * Math.PI * 2;
      ctx.save();
      ctx.rotate(a);
      ctx.fillStyle = i % 2 === 0 ? "#DCD5C6" : "#BFB6A4";
      ctx.beginPath();
      ctx.moveTo(fanRadius * 0.28, -3);
      ctx.quadraticCurveTo(fanRadius * 0.68, -7, fanRadius * 0.94, -1.5);
      ctx.lineTo(fanRadius * 0.94, 4.5);
      ctx.quadraticCurveTo(fanRadius * 0.62, 1, fanRadius * 0.28, 3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Cubo central del alternador + tuerca roja/naranja
    ctx.fillStyle = "#24211D";
    ctx.strokeStyle = "#ECE6DA";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, fanRadius * 0.32, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#EC4E20";
    ctx.beginPath();
    ctx.arc(0, 0, fanRadius * 0.11, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#9A9287";
    ctx.font = "500 9px 'IBM Plex Mono', Consolas, monospace";
    ctx.textAlign = "center";
    ctx.fillText("TURBINA AXIAL · 11 ASPAS", rightCenterX, fanCenterY + fanRadius + 22);

    // Barra de secuencia de encendido en vivo (1 · 6 · 2 · 4 · 3 · 5)
    const seqY = fanCenterY + fanRadius + 46;
    const chipW = 24;
    const chipGap = 5;
    const seqTotalW = FIRING_SEQUENCE.length * chipW + (FIRING_SEQUENCE.length - 1) * chipGap;
    const seqStartX = rightCenterX - seqTotalW * 0.5;

    FIRING_SEQUENCE.forEach((cylNum, i) => {
      const x = seqStartX + i * (chipW + chipGap);
      const level = cylFiringLevels.get(cylNum) || 0;
      ctx.fillStyle = level > 0.25 ? "#EC4E20" : "#1C1A17";
      ctx.strokeStyle = level > 0.25 ? "#EC4E20" : "#35302A";
      ctx.lineWidth = 1;
      ctx.fillRect(x, seqY, chipW, 20);
      ctx.strokeRect(x, seqY, chipW, 20);

      ctx.fillStyle = level > 0.25 ? "#121211" : "#ECE6DA";
      ctx.font = "600 10px 'IBM Plex Mono', Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText(String(cylNum), x + chipW * 0.5, seqY + 10.5);
    });

    // Datos de telemetría instantánea
    const pistonMs = ((displayedRpm / 60) * 2 * 0.0764).toFixed(1);
    const oilTemp = Math.round(86 + (displayedRpm / 9000) * 26);
    ctx.fillStyle = "#E5A93B";
    ctx.font = "600 10px 'IBM Plex Mono', Consolas, monospace";
    ctx.textAlign = "center";
    ctx.fillText(
      `PISTÓN ${pistonMs} m/s  ·  ACEITE ${oilTemp}°C`,
      rightCenterX,
      Math.min(h - 16, seqY + 38)
    );

    updateRpmReadout(rpmSlider, rpmReadout);
    rafId = requestAnimationFrame(drawFrame);
  };

  return {
    resize,
    start: () => {
      if (isRunning) return;
      isRunning = true;
      lastTime = performance.now();
      resize();
      rafId = requestAnimationFrame(drawFrame);
    },
    pause: () => {
      isRunning = false;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
}

export async function mountEngine3D(container, rpmSlider, rpmReadout) {
  if (!container) return;

  updateRpmReadout(rpmSlider, rpmReadout);
  if (!container.dataset.rpmBound && rpmSlider) {
    container.dataset.rpmBound = "1";
    rpmSlider.addEventListener("input", () => updateRpmReadout(rpmSlider, rpmReadout));
  }

  if (initialized) {
    startEngineLoop();
    return;
  }
  if (initializing) return;

  initializing = true;

  try {
    if (CUSTOM_GLB_MODEL) {
      engineApi = await mountCustomGlbEngine(container, rpmSlider, rpmReadout);
    } else {
      engineApi = mountTechnicalCutawayEngine(container, rpmSlider, rpmReadout);
    }
    initialized = true;
    initializing = false;
    engineApi.start();
  } catch {
    initializing = false;
    container.innerHTML =
      '<div class="engine-status">No se pudo iniciar la inspección técnica del motor Flat-6.</div>';
  }
}

export function startEngineLoop() {
  engineApi?.start();
}

export function pauseEngineLoop() {
  engineApi?.pause();
}
