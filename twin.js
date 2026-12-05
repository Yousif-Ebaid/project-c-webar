// PLC Project (C) — Procedural Three.js PBR Digital Twin Engine
// Engineered by Yousif Mohamed Elsayed (3baid) | ERU Mechatronics

window.PLC = {
  m0: false,
  homing: false,
  eStop: false,
  autoStarted: false,
  start() {
    if (!this.eStop && !this.homing) this.m0 = true;
  },
  stopHome() {
    if (this.m0 && !this.eStop) {
      this.homing = true;
      this.m0 = false;
    }
  },
  toggleEStop() {
    this.eStop = !this.eStop;
    if (this.eStop) {
      this.m0 = false;
      this.homing = false;
    }
  }
};

function makeBeltTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#1b1f24";
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 1400; i++) {
    const v = 22 + Math.floor(Math.random() * 18);
    g.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
  }
  for (let y = 0; y < 256; y += 32) {
    g.fillStyle = "#2b313a";
    g.fillRect(10, y, 236, 5);
    g.fillStyle = "#101317";
    g.fillRect(10, y + 5, 236, 2);
  }
  g.fillStyle = "rgba(255,255,255,0.06)";
  g.fillRect(0, 0, 12, 256);
  g.fillRect(244, 0, 12, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeTSlotTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 128;
  const g = c.getContext("2d");
  const grad = g.createLinearGradient(0, 0, 0, 128);
  grad.addColorStop(0, "#eef2f6");
  grad.addColorStop(0.5, "#cfd8e3");
  grad.addColorStop(1, "#e2e8f0");
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 128);
  for (const y of [34, 82]) {
    g.fillStyle = "#334155";
    g.fillRect(0, y, 256, 14);
    g.fillStyle = "#0f172a";
    g.fillRect(0, y + 3, 256, 8);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.repeat.set(4, 1);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeCardboardTextures() {
  const sideC = document.createElement("canvas");
  sideC.width = 256; sideC.height = 256;
  const sg = sideC.getContext("2d");
  sg.fillStyle = "#c99663";
  sg.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 600; i++) {
    sg.fillStyle = i % 2 ? "rgba(92,58,28,0.08)" : "rgba(255,235,205,0.08)";
    sg.fillRect(Math.random() * 256, Math.random() * 256, 18, 2);
  }
  sg.strokeStyle = "#8a5c30";
  sg.lineWidth = 4;
  sg.strokeRect(4, 4, 248, 248);
  sg.fillStyle = "#f8fafc";
  sg.fillRect(150, 24, 84, 58);
  sg.fillStyle = "#1e293b";
  for (let x = 158; x < 226; x += 5) {
    sg.fillRect(x, 42, (x % 3 === 0) ? 3 : 1.5, 30);
  }
  sg.fillRect(158, 30, 52, 5);
  sg.fillStyle = "#3b2310";
  sg.fillRect(22, 198, 22, 26);
  sg.fillRect(52, 198, 22, 26);
  sg.fillRect(82, 198, 22, 26);

  const topC = document.createElement("canvas");
  topC.width = 256; topC.height = 256;
  const tg = topC.getContext("2d");
  tg.fillStyle = "#d19f6b";
  tg.fillRect(0, 0, 256, 256);
  tg.strokeStyle = "#8a5c30";
  tg.lineWidth = 4;
  tg.strokeRect(4, 4, 248, 248);
  tg.fillStyle = "#7c4e24";
  tg.fillRect(0, 126, 256, 4);
  tg.fillStyle = "rgba(245, 222, 179, 0.55)";
  tg.fillRect(0, 108, 256, 40);

  const sideTex = new THREE.CanvasTexture(sideC);
  const topTex = new THREE.CanvasTexture(topC);
  sideTex.colorSpace = THREE.SRGBColorSpace;
  topTex.colorSpace = THREE.SRGBColorSpace;
  return { sideTex, topTex };
}

function makePanelFaceTexture() {
  const c = document.createElement("canvas");
  c.width = 256; c.height = 320;
  const g = c.getContext("2d");
  g.fillStyle = "#e2e8f0";
  g.fillRect(0, 0, 256, 320);
  g.strokeStyle = "#64748b";
  g.lineWidth = 8;
  g.strokeRect(6, 6, 244, 308);
  g.fillStyle = "#0f172a";
  g.fillRect(22, 18, 212, 36);
  g.fillStyle = "#38bdf8";
  g.font = "bold 15px monospace";
  g.textAlign = "center";
  g.fillText("PROJECT (C) · 3BAID", 128, 41);
  g.fillStyle = "#1e293b";
  g.font = "bold 13px sans-serif";
  g.fillText("PB1 START", 76, 134);
  g.fillText("PB2 STOP", 180, 134);
  g.fillStyle = "#facc15";
  g.beginPath(); g.arc(128, 232, 34, 0, Math.PI * 2); g.fill();
  g.strokeStyle = "#0f172a"; g.lineWidth = 3; g.stroke();
  g.fillStyle = "#0f172a";
  g.font = "bold 11px sans-serif";
  g.fillText("E-STOP", 128, 282);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function applyStudioEnv(sceneEl) {
  const renderer = sceneEl.renderer;
  if (!renderer) return;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x283244);

  const addPanel = (w, h, pos, rot, color) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    m.position.set(...pos);
    m.rotation.set(...rot);
    envScene.add(m);
  };
  addPanel(10, 10, [0, 6, 0], [Math.PI / 2, 0, 0], 0xffffff);
  addPanel(8, 5, [6, 2, 3], [0, -Math.PI / 2, 0], 0xfff3e0);
  addPanel(8, 5, [-6, 2, -2], [0, Math.PI / 2, 0], 0xbae6fd);
  addPanel(10, 10, [0, -5, 0], [-Math.PI / 2, 0, 0], 0x475569);

  const envRT = pmrem.fromScene(envScene, 0.04);
  sceneEl.object3D.environment = envRT.texture;
  pmrem.dispose();
}

AFRAME.registerComponent("pbr-factory-twin", {
  init() {
    const root = this.el.object3D;
    applyStudioEnv(this.el.sceneEl);

    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x334155, 0.95);
    root.add(hemi);

    const dir = new THREE.DirectionalLight(0xffffff, 1.5);
    dir.position.set(2.4, 4.2, 2.8);
    dir.castShadow = true;
    dir.shadow.mapSize.set(1024, 1024);
    dir.shadow.camera.near = 0.5;
    dir.shadow.camera.far = 10;
    const d = 2.6;
    dir.shadow.camera.left = -d; dir.shadow.camera.right = d;
    dir.shadow.camera.top = d; dir.shadow.camera.bottom = -d;
    dir.shadow.bias = -0.001;
    dir.target.position.set(1.0, 0.4, 1.0);
    root.add(dir);
    root.add(dir.target);

    const shadowFloor = new THREE.Mesh(
      new THREE.PlaneGeometry(6.5, 6.5),
      new THREE.ShadowMaterial({ opacity: 0.36 })
    );
    shadowFloor.rotation.x = -Math.PI / 2;
    shadowFloor.position.set(1.1, 0, 1.1);
    shadowFloor.receiveShadow = true;
    root.add(shadowFloor);

    this.beltATex = makeBeltTexture();
    this.beltBTex = makeBeltTexture();
    const tSlotTex = makeTSlotTexture();
    const { sideTex, topTex } = makeCardboardTextures();

    const mSteelDark = new THREE.MeshStandardMaterial({ color: 0x262c34, metalness: 0.72, roughness: 0.34 });
    const mAlum      = new THREE.MeshStandardMaterial({ color: 0xdbe4ee, metalness: 0.78, roughness: 0.26 });
    const mTSlot     = new THREE.MeshStandardMaterial({ map: tSlotTex, metalness: 0.55, roughness: 0.32 });
    const mChrome    = new THREE.MeshStandardMaterial({ color: 0xf1f5f9, metalness: 0.95, roughness: 0.12 });
    const mRedPowder = new THREE.MeshStandardMaterial({ color: 0xb91c1c, metalness: 0.32, roughness: 0.28 });
    const mRedDark   = new THREE.MeshStandardMaterial({ color: 0x881313, metalness: 0.38, roughness: 0.30 });
    const mMotorBlue = new THREE.MeshStandardMaterial({ color: 0x1d4ed8, metalness: 0.55, roughness: 0.35 });
    const mRubber    = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.05, roughness: 0.85 });

    const boxSideMat = new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.82, metalness: 0.02 });
    const boxTopMat  = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.72, metalness: 0.04 });
    const boxMats    = [boxSideMat, boxSideMat, boxTopMat, boxSideMat, boxSideMat, boxSideMat];

    const addMesh = (parent, geo, mat, pos, rot) => {
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(...pos);
      if (rot) mesh.rotation.set(...rot);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      return mesh;
    };

    const buildConveyor = (beltTex, zoneColor) => {
      const g = new THREE.Group();
      const L = 1.98, zMid = 1.67;
      addMesh(g, new THREE.BoxGeometry(0.44, 0.07, L), mSteelDark, [0, 0.43, zMid]);
      const beltMat = new THREE.MeshStandardMaterial({ map: beltTex, roughness: 0.78, metalness: 0.08 });
      const belt = new THREE.Mesh(new THREE.PlaneGeometry(0.43, L - 0.04), beltMat);
      belt.rotation.x = -Math.PI / 2;
      belt.position.set(0, 0.476, zMid);
      belt.receiveShadow = true;
      g.add(belt);
      addMesh(g, new THREE.BoxGeometry(0.045, 0.125, L + 0.04), mTSlot, [-0.245, 0.46, zMid]);
      addMesh(g, new THREE.BoxGeometry(0.045, 0.125, L + 0.04), mTSlot, [ 0.245, 0.46, zMid]);
      addMesh(g, new THREE.CylinderGeometry(0.042, 0.042, 0.45, 18), mChrome, [0, 0.435, zMid - L / 2], [0, 0, Math.PI / 2]);
      addMesh(g, new THREE.CylinderGeometry(0.042, 0.042, 0.45, 18), mChrome, [0, 0.435, zMid + L / 2], [0, 0, Math.PI / 2]);
      for (const zLeg of [0.92, 2.42]) {
        addMesh(g, new THREE.BoxGeometry(0.055, 0.40, 0.055), mAlum, [-0.21, 0.21, zLeg]);
        addMesh(g, new THREE.BoxGeometry(0.055, 0.40, 0.055), mAlum, [ 0.21, 0.21, zLeg]);
        addMesh(g, new THREE.BoxGeometry(0.42, 0.04, 0.04), mAlum, [0, 0.14, zLeg]);
        addMesh(g, new THREE.CylinderGeometry(0.036, 0.042, 0.024, 12), mRubber, [-0.21, 0.012, zLeg]);
        addMesh(g, new THREE.CylinderGeometry(0.036, 0.042, 0.024, 12), mRubber, [ 0.21, 0.012, zLeg]);
      }
      addMesh(g, new THREE.BoxGeometry(0.11, 0.12, 0.12), mSteelDark, [-0.31, 0.41, 2.52]);
      addMesh(g, new THREE.CylinderGeometry(0.068, 0.068, 0.22, 16), mMotorBlue, [-0.31, 0.41, 2.34], [Math.PI / 2, 0, 0]);
      const zoneEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(0.48, 0.28, 0.42));
      const zoneWire = new THREE.LineSegments(
        zoneEdges,
        new THREE.LineBasicMaterial({ color: zoneColor, transparent: true, opacity: 0.75 })
      );
      zoneWire.position.set(0, 0.62, 2.46);
      g.add(zoneWire);
      return g;
    };

    root.add(buildConveyor(this.beltATex, 0x22c55e));
    const convB = buildConveyor(this.beltBTex, 0xf97316);
    convB.rotation.y = Math.PI / 2;
    root.add(convB);

    const buildSensorPost = (x, z, height, ledY, beamDir) => {
      const g = new THREE.Group();
      g.position.set(x, 0, z);
      addMesh(g, new THREE.BoxGeometry(0.12, 0.024, 0.12), mSteelDark, [0, 0.012, 0]);
      addMesh(g, new THREE.BoxGeometry(0.045, height, 0.045), mAlum, [0, height / 2, 0]);
      addMesh(g, new THREE.BoxGeometry(0.08, 0.08, 0.08), mSteelDark, [0, ledY, 0]);
      const ledMat = new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x3b82f6, emissiveIntensity: 1.4 });
      const led = new THREE.Mesh(new THREE.SphereGeometry(0.026, 12, 12), ledMat);
      led.position.set(0, ledY + 0.048, 0);
      g.add(led);
      let beam = null;
      if (beamDir) {
        const beamMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.55 });
        beam = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.66, 8), beamMat);
        if (beamDir === "x") {
          beam.rotation.z = Math.PI / 2;
          beam.position.set(0.35, ledY, 0);
        } else {
          beam.rotation.x = Math.PI / 2;
          beam.position.set(0, ledY, 0.35);
        }
        g.add(beam);
      }
      root.add(g);
      return { ledMat, beam };
    };

    this.ph1Vis = buildSensorPost(-0.36, 1.05, 0.72, 0.58, "x");
    this.ls1Vis = buildSensorPost(-0.42, 1.05, 1.32, 1.24, null);
    this.ls2Vis = buildSensorPost(1.05, -0.42, 1.32, 1.24, null);

    // Robot Base & Mast
    addMesh(root, new THREE.BoxGeometry(0.38, 0.045, 0.38), mSteelDark, [0, 0.0225, 0]);
    for (const [bx, bz] of [[-0.14,-0.14],[0.14,-0.14],[-0.14,0.14],[0.14,0.14]]) {
      addMesh(root, new THREE.CylinderGeometry(0.018, 0.018, 0.06, 8), mChrome, [bx, 0.035, bz]);
    }
    addMesh(root, new THREE.BoxGeometry(0.17, 1.26, 0.17), mSteelDark, [0, 0.66, 0]);
    addMesh(root, new THREE.CylinderGeometry(0.115, 0.125, 0.09, 20), mAlum, [0, 1.28, 0]);

    // Rotary Arm & Linear Axes
    this.armPivot = new THREE.Group();
    this.armPivot.position.set(0, 1.32, 0);
    root.add(this.armPivot);

    addMesh(this.armPivot, new THREE.BoxGeometry(0.34, 0.23, 0.23), mRedPowder, [0.02, 0, 0]);
    addMesh(this.armPivot, new THREE.CylinderGeometry(0.075, 0.075, 0.18, 16), mSteelDark, [-0.21, 0, 0], [0, 0, Math.PI / 2]);
    addMesh(this.armPivot, new THREE.BoxGeometry(1.36, 0.085, 0.065), mAlum, [0.54, 0, 0]);
    addMesh(this.armPivot, new THREE.CylinderGeometry(0.018, 0.018, 1.36, 12), mChrome, [0.54,  0.062, 0], [0, 0, Math.PI / 2]);
    addMesh(this.armPivot, new THREE.CylinderGeometry(0.018, 0.018, 1.36, 12), mChrome, [0.54, -0.062, 0], [0, 0, Math.PI / 2]);
    addMesh(this.armPivot, new THREE.BoxGeometry(0.04, 0.17, 0.12), mSteelDark, [1.22, 0, 0]);

    this.xCarriage = new THREE.Group();
    this.xCarriage.position.set(0.62, 0, 0);
    this.armPivot.add(this.xCarriage);

    addMesh(this.xCarriage, new THREE.BoxGeometry(0.20, 0.36, 0.20), mRedDark, [0, -0.02, 0]);
    addMesh(this.xCarriage, new THREE.BoxGeometry(0.21, 0.04, 0.21), mSteelDark, [0,  0.16, 0]);
    addMesh(this.xCarriage, new THREE.BoxGeometry(0.21, 0.04, 0.21), mSteelDark, [0, -0.20, 0]);

    this.zRod = new THREE.Group();
    this.xCarriage.add(this.zRod);

    addMesh(this.zRod, new THREE.CylinderGeometry(0.028, 0.028, 0.78, 14), mChrome, [0, 0.09, 0]);
    addMesh(this.zRod, new THREE.CylinderGeometry(0.013, 0.013, 0.74, 10), mChrome, [0, 0.09,  0.065]);
    addMesh(this.zRod, new THREE.CylinderGeometry(0.013, 0.013, 0.74, 10), mChrome, [0, 0.09, -0.065]);
    addMesh(this.zRod, new THREE.BoxGeometry(0.08, 0.035, 0.17), mSteelDark, [0, 0.47, 0]);
    addMesh(this.zRod, new THREE.BoxGeometry(0.11, 0.045, 0.11), mAlum, [0, -0.275, 0]);
    this.cupMat = new THREE.MeshStandardMaterial({ color: 0x111827, emissive: 0x000000, roughness: 0.65 });
    addMesh(this.zRod, new THREE.CylinderGeometry(0.055, 0.085, 0.045, 18), this.cupMat, [0, -0.305, 0]);

    this.heldBox = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.26), boxMats);
    this.heldBox.position.set(0, -0.425, 0);
    this.heldBox.castShadow = true;
    this.heldBox.visible = false;
    this.zRod.add(this.heldBox);

    // Switchboard Cabinet (with engraved 3BAID nameplate)
    const panel = new THREE.Group();
    panel.position.set(1.06, 0, 1.06);
    panel.rotation.y = Math.PI / 4;
    addMesh(panel, new THREE.BoxGeometry(0.18, 0.03, 0.18), mSteelDark, [0, 0.015, 0]);
    addMesh(panel, new THREE.CylinderGeometry(0.042, 0.042, 0.68, 16), mAlum, [0, 0.35, 0]);
    const faceTex = makePanelFaceTexture();
    const panelSide = new THREE.MeshStandardMaterial({ color: 0xdbe2ea, metalness: 0.35, roughness: 0.42 });
    const panelFront = new THREE.MeshStandardMaterial({ map: faceTex, metalness: 0.2, roughness: 0.45 });
    const cab = new THREE.Mesh(
      new THREE.BoxGeometry(0.40, 0.50, 0.20),
      [panelSide, panelSide, panelSide, panelSide, panelFront, panelSide]
    );
    cab.position.set(0, 0.84, 0);
    cab.castShadow = true;
    panel.add(cab);

    this.lampStartMat = new THREE.MeshStandardMaterial({ color: 0x14532d, emissive: 0x22c55e, emissiveIntensity: 0.0 });
    this.lampStopMat  = new THREE.MeshStandardMaterial({ color: 0x7f1d1d, emissive: 0xef4444, emissiveIntensity: 1.3 });
    this.lampEstopMat = new THREE.MeshStandardMaterial({ color: 0x991b1b, emissive: 0xff1111, emissiveIntensity: 0.0 });
    addMesh(panel, new THREE.CylinderGeometry(0.028, 0.028, 0.024, 16), this.lampStartMat, [-0.08, 0.94, 0.105], [Math.PI / 2, 0, 0]);
    addMesh(panel, new THREE.CylinderGeometry(0.028, 0.028, 0.024, 16), this.lampStopMat,  [ 0.08, 0.94, 0.105], [Math.PI / 2, 0, 0]);
    addMesh(panel, new THREE.CylinderGeometry(0.036, 0.026, 0.042, 18), this.lampEstopMat, [ 0.00, 0.73, 0.115], [Math.PI / 2, 0, 0]);
    root.add(panel);

    const makeBox = (pos, visible = true) => {
      const b = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.20, 0.26), boxMats);
      b.position.set(...pos);
      b.castShadow = true;
      b.receiveShadow = true;
      b.visible = visible;
      root.add(b);
      return b;
    };
    this.boxA  = makeBox([0, 0.575, 1.75], true);
    this.boxA2 = makeBox([0, 0.575, 2.38], true);
    this.boxesB = [
      { mesh: makeBox([1.05, 0.575, 0], false), active: false, x: 1.05, y: 0.575, vy: 0 },
      { mesh: makeBox([1.05, 0.575, 0], false), active: false, x: 1.05, y: 0.575, vy: 0 }
    ];
    this.nextB = 0;

    this.tM0   = document.getElementById("t-m0");
    this.tLs1  = document.getElementById("t-ls1");
    this.tLs2  = document.getElementById("t-ls2");
    this.tPh1  = document.getElementById("t-ph1");
    this.tSol3 = document.getElementById("t-sol3");
    this.tHome = document.getElementById("t-home");
    this.tEs   = document.getElementById("t-es");

    this.armAngle = 0;
    this.xPos = 0.62;
    this.zPos = 0.0;
    this.sol3 = false;
    this.boxAZ = 1.75;
    this.boxAVisible = true;
    this.rotateDelay = 0;
    this.liftDelay = 0;
    this.homeDelay = 0;
  },

  spawnBoxB() {
    const b = this.boxesB[this.nextB];
    this.nextB = (this.nextB + 1) % this.boxesB.length;
    b.active = true;
    b.x = 1.05;
    b.y = 0.895;
    b.vy = 0;
    b.mesh.visible = true;
    b.mesh.position.set(b.x, b.y, 0);
  },

  tick(time, dtMs) {
    const PLC = window.PLC;
    const dt = Math.min(dtMs / 1000, 0.05);
    const HALF_PI = Math.PI / 2;

    const ls1 = Math.abs(this.armAngle + HALF_PI) < 0.025 && this.xPos > 0.99;
    const ls2 = Math.abs(this.armAngle) < 0.025 && this.xPos > 0.99;
    const ph1 = this.boxAVisible && this.boxAZ <= 1.06;

    if (PLC.m0 && !PLC.eStop) this.beltBTex.offset.y += 1.35 * dt;
    for (const b of this.boxesB) {
      if (!b.active) continue;
      if (!PLC.eStop) {
        if (b.y > 0.575) {
          b.vy -= 4.8 * dt;
          b.y = Math.max(0.575, b.y + b.vy * dt);
        } else if (PLC.m0) {
          b.x += 0.54 * dt;
          if (b.x > 2.46) {
            b.active = false;
            b.mesh.visible = false;
          }
        }
      }
      b.mesh.position.set(b.x, b.y, 0);
    }

    if (PLC.eStop) {
      this.rotateDelay = 0;
      this.liftDelay = 0;
      this.homeDelay = 0;
    } else if (PLC.homing) {
      if (this.sol3) {
        this.sol3 = false;
        this.heldBox.visible = false;
        if (ls2) this.spawnBoxB();
      }
      this.zPos = Math.min(0.0, this.zPos + 0.58 * dt);
      this.xPos = Math.min(1.05, this.xPos + 0.68 * dt);
      if (this.zPos >= -0.01) {
        this.homeDelay += dt;
        if (this.homeDelay >= 0.45) {
          this.armAngle = Math.min(0, this.armAngle + 1.35 * dt);
        }
      }
      if (Math.abs(this.armAngle) < 0.018) {
        this.armAngle = 0;
        this.homeDelay = 0;
        PLC.homing = false;
      }
    } else if (PLC.m0) {
      this.xPos = Math.min(1.05, this.xPos + 0.68 * dt);
      if (!this.boxAVisible) {
        this.boxAZ = 2.38;
        this.boxAVisible = true;
        this.boxA.visible = true;
      }
      if (!ph1 && ls1 && !this.sol3) {
        this.boxAZ = Math.max(1.05, this.boxAZ - 0.60 * dt);
        this.beltATex.offset.y -= 1.50 * dt;
      }
      const qz = Math.min(2.44, Math.max(1.70, this.boxAZ + 0.62));
      this.boxA.position.set(0, 0.575, this.boxAZ);
      this.boxA2.position.set(0, 0.575, qz);

      if (!ls1 && !this.sol3 && this.xPos >= 1.03) {
        this.rotateDelay += dt;
        if (this.rotateDelay >= 0.5) {
          this.armAngle = Math.max(-HALF_PI, this.armAngle - 1.35 * dt);
        }
      } else {
        this.rotateDelay = 0;
      }

      if (ls1 && ph1 && !this.sol3) {
        this.zPos = Math.max(-0.32, this.zPos - 0.58 * dt);
        if (this.zPos <= -0.315) {
          this.sol3 = true;
          this.boxAVisible = false;
          this.boxA.visible = false;
          this.heldBox.visible = true;
          this.liftDelay = 0;
        }
      } else {
        this.zPos = Math.min(0.0, this.zPos + 0.58 * dt);
      }

      if (this.sol3 && !ls2) {
        this.liftDelay += dt;
        if (this.liftDelay >= 0.6) {
          this.armAngle = Math.min(0, this.armAngle + 1.35 * dt);
        }
      } else if (this.sol3 && ls2) {
        this.sol3 = false;
        this.heldBox.visible = false;
        this.spawnBoxB();
        this.liftDelay = 0;
      }
    } else {
      this.zPos = Math.min(0.0, this.zPos + 0.58 * dt);
      this.xPos = Math.max(0.62, this.xPos - 0.68 * dt);
      this.rotateDelay = 0;
      this.liftDelay = 0;
    }

    this.armPivot.rotation.y = this.armAngle;
    this.xCarriage.position.x = this.xPos;
    this.zRod.position.y = this.zPos;
    this.cupMat.emissive.setHex(this.sol3 ? 0x22c55e : 0x000000);
    this.cupMat.emissiveIntensity = this.sol3 ? 0.9 : 0;

    this.ph1Vis.ledMat.color.setHex(ph1 ? 0x22c55e : 0xef4444);
    this.ph1Vis.ledMat.emissive.setHex(ph1 ? 0x22c55e : 0xef4444);
    if (this.ph1Vis.beam) this.ph1Vis.beam.material.opacity = ph1 ? 0.12 : 0.58;

    this.ls1Vis.ledMat.color.setHex(ls1 ? 0x22c55e : 0x3b82f6);
    this.ls1Vis.ledMat.emissive.setHex(ls1 ? 0x22c55e : 0x3b82f6);
    this.ls2Vis.ledMat.color.setHex(ls2 ? 0x22c55e : 0x3b82f6);
    this.ls2Vis.ledMat.emissive.setHex(ls2 ? 0x22c55e : 0x3b82f6);

    this.lampStartMat.emissiveIntensity = PLC.m0 ? 1.5 : 0.0;
    this.lampStopMat.emissiveIntensity  = !PLC.m0 ? 1.3 : 0.0;
    this.lampEstopMat.emissiveIntensity = PLC.eStop ? 2.0 : 0.0;

    if (this.tM0) {
      this.tM0.className   = PLC.m0 ? "tag on" : "tag";
      this.tLs1.className  = ls1 ? "tag on" : "tag";
      this.tLs2.className  = ls2 ? "tag on" : "tag";
      this.tPh1.className  = ph1 ? "tag on" : "tag";
      this.tSol3.className = this.sol3 ? "tag on" : "tag";
      this.tHome.className = PLC.homing ? "tag on" : "tag";
      this.tEs.className   = PLC.eStop ? "tag err" : "tag";
    }
  }
});
