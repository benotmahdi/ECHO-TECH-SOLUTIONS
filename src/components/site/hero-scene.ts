import {
  ACESFilmicToneMapping,
  AmbientLight,
  BoxGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  ExtrudeGeometry,
  Group,
  HemisphereLight,
  LinearFilter,
  LinearMipmapLinearFilter,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PMREMGenerator,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  SRGBColorSpace,
  Scene,
  Shape,
  TextureLoader,
  Timer,
  WebGLRenderer,
  type Texture,
} from "three";

export type HeroSceneUpdate = {
  textureUrl: string;
  accentHex: string;
};

export type HeroSceneHandle = {
  dispose: () => void;
  update: (next: HeroSceneUpdate) => void;
};

/** True when the browser can give us a WebGL context (checked first, so three.js logs nothing). */
export function canRenderWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

function token(name: string, fallback: string) {
  const val = getComputedStyle(document.documentElement).getPropertyValue(`--scene-${name}`).trim();
  return val || fallback;
}

function roundedRectShape(width: number, height: number, radius: number) {
  const shape = new Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

function roundedFrameShape(
  outerW: number,
  outerH: number,
  outerR: number,
  innerW: number,
  innerH: number,
  innerR: number,
) {
  const outer = roundedRectShape(outerW, outerH, outerR);
  const hole = new Shape();
  const x = -innerW / 2;
  const y = -innerH / 2;
  hole.moveTo(x + innerR, y);
  hole.lineTo(x, y + innerR);
  hole.lineTo(x, y + innerH - innerR);
  hole.quadraticCurveTo(x, y + innerH, x + innerR, y + innerH);
  hole.lineTo(x + innerW - innerR, y + innerH);
  hole.quadraticCurveTo(x + innerW, y + innerH, x + innerW, y + innerH - innerR);
  hole.lineTo(x + innerW, y + innerR);
  hole.quadraticCurveTo(x + innerW, y, x + innerW - innerR, y);
  hole.lineTo(x + innerR, y);
  outer.holes.push(hole);
  return outer;
}

/**
 * Generates an in-memory procedural studio reflection map (overhead softbox + warm/cool edge panels)
 * with zero external HDR requests so brushed aluminum chamfers catch clean architectural highlights.
 */
function buildStudioEnvironment(renderer: WebGLRenderer) {
  const pmrem = new PMREMGenerator(renderer);
  const envScene = new Scene();
  envScene.background = new Color(0x111216);

  const panels: Array<{
    pos: [number, number, number];
    rot: [number, number, number];
    size: [number, number];
    color: number;
  }> = [
    // Overhead linear softbox
    { pos: [0, 6.2, 0.8], rot: [Math.PI / 2, 0, 0], size: [10, 3.2], color: 0xffffff },
    // Warm left architectural kicker
    { pos: [-6.5, 2.2, 1.5], rot: [0, Math.PI / 2, 0], size: [5, 7], color: 0xffe4b3 },
    // Crisp cool right rim
    { pos: [6.8, 1.8, -1.2], rot: [0, -Math.PI / 2, 0], size: [5, 6], color: 0xd6e2ff },
    // Low silver counter bounce card
    { pos: [0, -5.0, 2.5], rot: [-Math.PI / 2, 0, 0], size: [9, 6], color: 0x45474f },
  ];

  const disposable: Array<{ geo: PlaneGeometry; mat: MeshBasicMaterial }> = [];
  for (const p of panels) {
    const geo = new PlaneGeometry(p.size[0], p.size[1]);
    const mat = new MeshBasicMaterial({ color: p.color });
    const mesh = new Mesh(geo, mat);
    mesh.position.set(...p.pos);
    mesh.rotation.set(...p.rot);
    envScene.add(mesh);
    disposable.push({ geo, mat });
  }

  const renderTarget = pmrem.fromScene(envScene, 0.04);
  for (const item of disposable) {
    item.geo.dispose();
    item.mat.dispose();
  }
  pmrem.dispose();
  return renderTarget;
}

/** Soft procedural ambient pad under hardware fading seamlessly to alpha 0. */
function buildPlinthDiscTexture(): CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    const half = size / 2;
    const outer = ctx.createRadialGradient(half, half, 24, half, half, half * 0.94);
    outer.addColorStop(0, "rgba(0, 0, 0, 0.56)");
    outer.addColorStop(0.45, "rgba(0, 0, 0, 0.24)");
    outer.addColorStop(0.78, "rgba(0, 0, 0, 0.05)");
    outer.addColorStop(1, "rgba(0, 0, 0, 0)");
    ctx.fillStyle = outer;
    ctx.fillRect(0, 0, size, size);
  }
  const tex = new CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Mounts an architectural CNC-machined counter POS setup: wide unibody 16:9 ECHO display,
 * wireless barcode scanner cradle, and offline local PC node with interactive drag orbit and
 * edition-synced studio rim lighting. Zero inline DOM styles are mutated so strict CSP holds.
 */
export function mountHeroScene(
  host: HTMLElement,
  {
    initialTexture,
    initialAccent,
    onReady,
    onLost,
  }: {
    initialTexture: string;
    initialAccent: string;
    onReady: () => void;
    onLost: () => void;
  },
): HeroSceneHandle {
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  // Supersample >=2x (capped at 3x) so small UI text inside the 3D screen stays razor sharp even on 1x displays.
  const pixelRatio = Math.min(Math.max(window.devicePixelRatio || 1, 2), 3);
  renderer.setPixelRatio(pixelRatio);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.domElement.className = "block h-full w-full touch-none";
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const envTarget = buildStudioEnvironment(renderer);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.85;

  const camera = new PerspectiveCamera(33, 1, 0.1, 50);
  camera.position.set(0, 0.2, 6.28);
  camera.lookAt(0, -0.05, 0);

  // Studio 3-point rig + reactive edition under-glow kicker.
  const hemi = new HemisphereLight(0xfff9f0, 0x18191e, 0.8);
  const ambient = new AmbientLight(0xffffff, 0.25);
  const key = new DirectionalLight(0xfff1d4, 2.0);
  key.position.set(4.5, 5.8, 5.2);
  const rim = new DirectionalLight(0xd9e4ff, 1.85);
  rim.position.set(-5.0, 3.8, -4.4);
  const fill = new DirectionalLight(0xf4f1eb, 0.8);
  fill.position.set(-3.2, -0.8, 4.2);
  const editionLight = new PointLight(new Color(initialAccent), 2.4, 5.5, 1.6);
  editionLight.position.set(0, -0.45, 0.9);
  scene.add(hemi, ambient, key, rim, fill, editionLight);

  const chassisMat = new MeshStandardMaterial({ metalness: 0.88, roughness: 0.24 });
  const darkMetalMat = new MeshStandardMaterial({ metalness: 0.8, roughness: 0.36 });
  const baseMat = new MeshStandardMaterial({ metalness: 0.86, roughness: 0.28 });
  const bezelMat = new MeshStandardMaterial({ metalness: 0.22, roughness: 0.18, color: 0x0b0b0d });

  const targetAccent = new Color(initialAccent);
  const currentAccent = new Color(initialAccent);
  const accentMat = new MeshStandardMaterial({
    color: currentAccent.clone(),
    emissive: currentAccent.clone(),
    emissiveIntensity: 0.22,
    metalness: 0.9,
    roughness: 0.2,
  });
  const ledMat = new MeshBasicMaterial({ color: currentAccent.clone() });
  // Disable tone mapping on the UI plane so real screenshot colors, contrast, and text stay 1:1 faithful.
  const screenMat = new MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
  const glassMat = new MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.01,
    roughness: 0.04,
    metalness: 0,
    clearcoat: 0.35,
    clearcoatRoughness: 0.03,
    depthWrite: false,
  });

  const extraTextures: Texture[] = [];
  const plinthTex = buildPlinthDiscTexture();
  extraTextures.push(plinthTex);
  const plinthMat = new MeshBasicMaterial({
    map: plinthTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.9,
  });

  // Grounded reception ensemble
  const counterGroup = new Group();

  // Soft recessed studio pad beneath hardware
  const plinthPlane = new Mesh(new PlaneGeometry(7.2, 4.4), plinthMat);
  plinthPlane.rotation.x = -Math.PI / 2;
  plinthPlane.position.set(0, -1.28, -0.04);
  counterGroup.add(plinthPlane);

  // 1. Flagship ECHO Counter Terminal
  const terminal = new Group();

  const baseGeo = new ExtrudeGeometry(roundedRectShape(2.46, 1.32, 0.14), {
    depth: 0.055,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 4,
  });
  baseGeo.center();
  const baseMesh = new Mesh(baseGeo, baseMat);
  baseMesh.rotation.x = Math.PI / 2;
  baseMesh.position.set(0, -1.22, 0.05);
  terminal.add(baseMesh);

  // Recessed accent metallic plate inlay on stand base
  const baseInlayGeo = new ExtrudeGeometry(roundedRectShape(1.56, 0.62, 0.07), {
    depth: 0.012,
    bevelEnabled: true,
    bevelThickness: 0.006,
    bevelSize: 0.006,
    bevelSegments: 2,
  });
  baseInlayGeo.center();
  const baseInlay = new Mesh(baseInlayGeo, accentMat);
  baseInlay.rotation.x = Math.PI / 2;
  baseInlay.position.set(0, -1.168, 0.08);
  terminal.add(baseInlay);

  // Collar + billet pedestal spine
  const collar = new Mesh(new CylinderGeometry(0.24, 0.3, 0.06, 36), darkMetalMat);
  collar.position.set(0, -1.13, -0.2);
  terminal.add(collar);

  const armGeo = new ExtrudeGeometry(roundedRectShape(0.46, 1.06, 0.07), {
    depth: 0.12,
    bevelEnabled: true,
    bevelThickness: 0.022,
    bevelSize: 0.022,
    bevelSegments: 3,
  });
  armGeo.center();
  const armMesh = new Mesh(armGeo, darkMetalMat);
  armMesh.position.set(0, -0.62, -0.24);
  armMesh.rotation.x = 0.2;
  terminal.add(armMesh);

  // Machined cylindrical pivot hinge barrel
  const hingeBarrel = new Mesh(new CylinderGeometry(0.11, 0.11, 0.72, 32), darkMetalMat);
  hingeBarrel.rotation.z = Math.PI / 2;
  hingeBarrel.position.set(0, -0.1, -0.15);
  terminal.add(hingeBarrel);

  const hingeCapGeo = new CylinderGeometry(0.085, 0.085, 0.015, 24);
  for (const side of [-1, 1]) {
    const cap = new Mesh(hingeCapGeo, accentMat);
    cap.rotation.z = Math.PI / 2;
    cap.position.set(side * 0.365, -0.1, -0.15);
    terminal.add(cap);
  }

  // Tilted unibody 16:9 display head
  const head = new Group();
  head.position.set(0, 0.28, 0.05);
  head.rotation.x = -0.095;

  const shellGeo = new ExtrudeGeometry(roundedRectShape(4.06, 2.38, 0.13), {
    depth: 0.085,
    bevelEnabled: true,
    bevelThickness: 0.038,
    bevelSize: 0.038,
    bevelSegments: 5,
  });
  shellGeo.center();
  const shellMesh = new Mesh(shellGeo, chassisMat);
  shellMesh.position.set(0, 0, -0.048);
  head.add(shellMesh);

  // Flush dark obsidian display glass bezel
  const bezelGeo = new ExtrudeGeometry(roundedRectShape(3.9, 2.24, 0.08), {
    depth: 0.012,
    bevelEnabled: false,
  });
  bezelGeo.center();
  const bezelMesh = new Mesh(bezelGeo, bezelMat);
  bezelMesh.position.set(0, 0, 0.025);
  head.add(bezelMesh);

  // Machined inner accent fillet framing the UI capture
  const trimGeo = new ExtrudeGeometry(roundedFrameShape(3.78, 2.15, 0.06, 3.71, 2.09, 0.035), {
    depth: 0.01,
    bevelEnabled: true,
    bevelThickness: 0.004,
    bevelSize: 0.004,
    bevelSegments: 2,
  });
  trimGeo.center();
  const trimMesh = new Mesh(trimGeo, accentMat);
  trimMesh.position.set(0, 0, 0.033);
  head.add(trimMesh);

  // Crisp 16:9 ECHO desktop screenshot plane
  const screenW = 3.71;
  const screenH = screenW * (768 / 1366);
  const screenMesh = new Mesh(new PlaneGeometry(screenW, screenH), screenMat);
  screenMesh.position.set(0, 0, 0.04);
  head.add(screenMesh);

  const glassMesh = new Mesh(new PlaneGeometry(screenW + 0.015, screenH + 0.015), glassMat);
  glassMesh.position.set(0, 0, 0.043);
  head.add(glassMesh);

  terminal.add(head);
  counterGroup.add(terminal);

  // 2. Left Flank: Compact Local Windows Counter Cube (offline database host)
  const miniPc = new Group();
  miniPc.position.set(-2.22, -1.07, -0.22);
  miniPc.rotation.y = 0.34;

  const pcBodyGeo = new ExtrudeGeometry(roundedRectShape(0.68, 0.68, 0.09), {
    depth: 0.24,
    bevelEnabled: true,
    bevelThickness: 0.025,
    bevelSize: 0.025,
    bevelSegments: 3,
  });
  pcBodyGeo.center();
  const pcBody = new Mesh(pcBodyGeo, chassisMat);
  pcBody.rotation.x = Math.PI / 2;
  miniPc.add(pcBody);

  const pcBand = new Mesh(new BoxGeometry(0.69, 0.018, 0.69), accentMat);
  pcBand.position.set(0, -0.045, 0);
  miniPc.add(pcBand);

  const pcLed = new Mesh(new BoxGeometry(0.11, 0.014, 0.015), ledMat);
  pcLed.position.set(0, 0.04, 0.36);
  miniPc.add(pcLed);
  counterGroup.add(miniPc);

  // 3. Right Flank: Wireless Barcode Scanner on Weighted Cradle
  const scanner = new Group();
  scanner.position.set(2.12, -1.2, 0.26);
  scanner.rotation.y = -0.38;

  const dockBase = new Mesh(new CylinderGeometry(0.24, 0.28, 0.075, 32), darkMetalMat);
  dockBase.position.set(0, 0.025, 0);
  scanner.add(dockBase);

  const dockRing = new Mesh(new CylinderGeometry(0.18, 0.2, 0.016, 32), accentMat);
  dockRing.position.set(0, 0.068, 0);
  scanner.add(dockRing);

  const wandGroup = new Group();
  wandGroup.position.set(0, 0.22, -0.02);
  wandGroup.rotation.x = -0.42;

  const handle = new Mesh(new CylinderGeometry(0.055, 0.068, 0.48, 24), chassisMat);
  handle.position.set(0, 0.16, 0);
  wandGroup.add(handle);

  const headHousingGeo = new ExtrudeGeometry(roundedRectShape(0.2, 0.3, 0.06), {
    depth: 0.13,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 3,
  });
  headHousingGeo.center();
  const scanHead = new Mesh(headHousingGeo, baseMat);
  scanHead.rotation.x = Math.PI / 2 - 0.18;
  scanHead.position.set(0, 0.44, 0.06);
  wandGroup.add(scanHead);

  const scanCap = new Mesh(new BoxGeometry(0.18, 0.025, 0.26), darkMetalMat);
  scanCap.rotation.x = -0.18;
  scanCap.position.set(0, 0.515, 0.05);
  wandGroup.add(scanCap);

  const scanStrip = new Mesh(new BoxGeometry(0.13, 0.02, 0.018), ledMat);
  scanStrip.position.set(0, 0.42, 0.22);
  wandGroup.add(scanStrip);

  scanner.add(wandGroup);
  counterGroup.add(scanner);

  scene.add(counterGroup);

  const applyThemeColors = () => {
    const isLight = document.documentElement.dataset["theme"] === "light";
    chassisMat.color.set(token("chassis", "#2b2b30"));
    darkMetalMat.color.set(token("chassis-dark", "#1d1d21"));
    baseMat.color.set(token("base", "#232327"));
    key.color.set(token("key-light", "#fff1d4"));
    rim.color.set(token("rim-light", "#d9e4ff"));
    fill.color.set(token("fill-light", "#f4f1eb"));
    plinthMat.opacity = isLight ? 0.36 : 0.9;
    scene.environmentIntensity = isLight ? 1.05 : 0.85;
  };
  applyThemeColors();

  const themeWatch = new MutationObserver(applyThemeColors);
  themeWatch.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const sizeWatch = new ResizeObserver(resize);
  sizeWatch.observe(host);

  // Hover parallax + interactive grab-to-orbit inspection.
  const pointer = { targetX: 0, targetY: 0, x: 0, y: 0 };
  const drag = { active: false, startX: 0, startY: 0, baseYaw: 0, basePitch: 0, yaw: 0, pitch: 0 };
  let switchImpulse = 0;

  const onPointerDown = (event: PointerEvent) => {
    drag.active = true;
    drag.startX = event.clientX;
    drag.startY = event.clientY;
    drag.baseYaw = drag.yaw;
    drag.basePitch = drag.pitch;
    host.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    if (drag.active) {
      const dx = (event.clientX - drag.startX) / rect.width;
      const dy = (event.clientY - drag.startY) / rect.height;
      drag.yaw = MathUtils.clamp(drag.baseYaw + dx * 1.4, -0.52, 0.52);
      drag.pitch = MathUtils.clamp(drag.basePitch + dy * 0.65, -0.22, 0.22);
      return;
    }
    pointer.targetX = MathUtils.clamp(((event.clientX - rect.left) / rect.width) * 2 - 1, -1, 1);
    pointer.targetY = MathUtils.clamp(-(((event.clientY - rect.top) / rect.height) * 2 - 1), -1, 1);
  };

  const endDrag = () => {
    drag.active = false;
  };

  const onPointerLeave = () => {
    drag.active = false;
    pointer.targetX = 0;
    pointer.targetY = 0;
  };

  host.addEventListener("pointerdown", onPointerDown);
  host.addEventListener("pointermove", onPointerMove);
  host.addEventListener("pointerup", endDrag);
  host.addEventListener("pointercancel", endDrag);
  host.addEventListener("pointerleave", onPointerLeave);

  const loader = new TextureLoader();
  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();
  let currentUrl = "";
  let readySent = false;
  let running = false;
  let disposed = false;

  const timer = new Timer();
  timer.connect(document);
  let frame = 0;

  const renderFrame = (now?: number) => {
    if (disposed) return;
    timer.update(now);
    const t = timer.getElapsed();

    pointer.x = MathUtils.lerp(pointer.x, pointer.targetX, 0.08);
    pointer.y = MathUtils.lerp(pointer.y, pointer.targetY, 0.08);
    if (!drag.active) {
      drag.yaw = MathUtils.lerp(drag.yaw, 0, 0.045);
      drag.pitch = MathUtils.lerp(drag.pitch, 0, 0.045);
    }

    switchImpulse = MathUtils.lerp(switchImpulse, 0, 0.085);
    currentAccent.lerp(targetAccent, 0.085);
    accentMat.color.copy(currentAccent);
    accentMat.emissive.copy(currentAccent);
    accentMat.emissiveIntensity = 0.2 + Math.abs(switchImpulse) * 1.4;
    editionLight.color.copy(currentAccent);
    editionLight.intensity = 2.1 + Math.abs(switchImpulse) * 4.5 + Math.sin(t * 1.2) * 0.18;
    ledMat.color.copy(currentAccent);

    counterGroup.rotation.y =
      -0.18 + drag.yaw + pointer.x * 0.24 + Math.sin(t * 0.48) * 0.042 + switchImpulse * 0.42;
    counterGroup.rotation.x = 0.06 + drag.pitch - pointer.y * 0.11;
    terminal.position.y = Math.sin(t * 0.72) * 0.025;
    head.rotation.x = -0.095 + Math.abs(switchImpulse) * 0.14;

    renderer.render(scene, camera);
    if (!readySent && screenMat.map) {
      readySent = true;
      onReady();
    }
  };

  const loop = (now: number) => {
    renderFrame(now);
    frame = requestAnimationFrame(loop);
  };

  const visibility = new IntersectionObserver(([entry]) => {
    const visible = !!entry?.isIntersecting;
    if (visible && !running) {
      running = true;
      frame = requestAnimationFrame(loop);
    } else if (!visible && running) {
      running = false;
      cancelAnimationFrame(frame);
    }
  });
  visibility.observe(host);

  const loadTexture = (url: string) => {
    if (!url || url === currentUrl) return;
    currentUrl = url;
    loader.load(url, (tex) => {
      if (disposed || url !== currentUrl) {
        tex.dispose();
        return;
      }
      tex.colorSpace = SRGBColorSpace;
      tex.anisotropy = maxAnisotropy;
      tex.magFilter = LinearFilter;
      tex.minFilter = LinearMipmapLinearFilter;
      tex.generateMipmaps = true;
      tex.needsUpdate = true;
      const old = screenMat.map;
      screenMat.map = tex;
      screenMat.needsUpdate = true;
      old?.dispose();
      renderFrame();
    });
  };

  loadTexture(initialTexture);

  const onContextLost = (event: Event) => {
    event.preventDefault();
    onLost();
  };
  renderer.domElement.addEventListener("webglcontextlost", onContextLost);

  return {
    update({ textureUrl, accentHex }) {
      if (disposed) return;
      targetAccent.set(accentHex);
      if (textureUrl !== currentUrl) {
        switchImpulse = 0.22;
      }
      loadTexture(textureUrl);
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      visibility.disconnect();
      sizeWatch.disconnect();
      themeWatch.disconnect();
      host.removeEventListener("pointerdown", onPointerDown);
      host.removeEventListener("pointermove", onPointerMove);
      host.removeEventListener("pointerup", endDrag);
      host.removeEventListener("pointercancel", endDrag);
      host.removeEventListener("pointerleave", onPointerLeave);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      timer.dispose();
      for (const tex of extraTextures) tex.dispose();
      envTarget.dispose();
      scene.traverse((object) => {
        if (object instanceof Mesh) {
          object.geometry.dispose();
          const mat = object.material as MeshBasicMaterial | MeshStandardMaterial;
          if ("map" in mat) mat.map?.dispose();
          mat.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
