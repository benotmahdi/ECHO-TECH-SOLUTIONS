import {
  ACESFilmicToneMapping,
  AmbientLight,
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  Group,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  SRGBColorSpace,
  Scene,
  ShaderMaterial,
  TextureLoader,
  Timer,
  WebGLRenderer,
} from "three";

/** True when the browser can give us a WebGL context (checked first, so three.js logs nothing). */
export function canRenderWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

// The scene's colours are theme tokens (--scene-* in styles.css), read again when the theme changes.
function token(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(`--scene-${name}`).trim();
}

// Twinkling points drifting slowly (the look of drei's Sparkles, without the library).
const sparkleVertex = /* glsl */ `
  uniform float time;
  uniform float pixelRatio;
  uniform float size;
  uniform float speed;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    world.y += sin(time * speed + world.x * 100.0) * 0.2;
    world.z += cos(time * speed + world.x * 100.0) * 0.2;
    world.x += cos(time * speed + world.x * 100.0) * 0.2;
    vec4 view = viewMatrix * world;
    gl_Position = projectionMatrix * view;
    gl_PointSize = size * 25.0 * pixelRatio * (1.0 / -view.z);
  }
`;
const sparkleFragment = /* glsl */ `
  uniform vec3 color;
  uniform float opacity;
  void main() {
    float d = distance(gl_PointCoord, vec2(0.5));
    gl_FragColor = vec4(color, (0.05 / d - 0.1) * opacity);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

function sparkles(count: number, spread: number, size: number, speed: number, opacity: number) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < positions.length; i++) positions[i] = MathUtils.randFloatSpread(spread);
  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new BufferAttribute(positions, 3));
  const material = new ShaderMaterial({
    uniforms: {
      time: { value: 0 },
      pixelRatio: { value: 1 },
      size: { value: size },
      speed: { value: speed },
      opacity: { value: opacity },
      color: { value: new Color() },
    },
    vertexShader: sparkleVertex,
    fragmentShader: sparkleFragment,
    transparent: true,
    depthWrite: false,
  });
  return new Points(geometry, material);
}

/**
 * Mounts the POS terminal scene into `host`. Calls onReady after the first frame with the logo
 * drawn, onLost if the GPU drops the context. Returns a function that removes everything.
 */
export function mountHeroScene(
  host: HTMLElement,
  { onReady, onLost }: { onReady: () => void; onLost: () => void },
): () => void {
  const renderer = new WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.8);
  renderer.setPixelRatio(pixelRatio);
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.domElement.style.display = "block";
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0.6, 6);
  camera.lookAt(0, 0, 0);

  const ambient = new AmbientLight(0xffffff, 0.6);
  const key = new DirectionalLight(0xffffff, 2.1);
  key.position.set(4, 6, 5);
  const fill = new DirectionalLight(0xffffff, 0.7);
  fill.position.set(-5, -2, -3);
  scene.add(ambient, key, fill);

  const gold = sparkles(200, 12, 1.5, 0.4, 0.3);
  const white = sparkles(150, 10, 1.2, 0.2, 0.2);
  for (const s of [gold, white]) s.material.uniforms["pixelRatio"]!.value = pixelRatio;
  scene.add(gold, white);

  const metal = new MeshStandardMaterial({ metalness: 0.9, roughness: 0.35 });
  const metal2 = new MeshStandardMaterial({ metalness: 0.85, roughness: 0.4 });
  const bezel = new MeshStandardMaterial({ metalness: 0.7, roughness: 0.3 });
  const reader = new MeshStandardMaterial({ metalness: 0.9, roughness: 0.3 });
  const screen = new MeshPhysicalMaterial({
    emissiveIntensity: 0.45,
    metalness: 0.9,
    roughness: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  });
  const logo = new MeshBasicMaterial({ transparent: true });

  const terminal = new Group();
  const part = (
    geometry: BoxGeometry | PlaneGeometry,
    material: MeshStandardMaterial | MeshBasicMaterial,
    pos: [number, number, number],
    rot: [number, number, number] = [0, 0, 0],
  ) => {
    const mesh = new Mesh(geometry, material);
    mesh.position.set(...pos);
    mesh.rotation.set(...rot);
    terminal.add(mesh);
    return mesh;
  };
  part(new BoxGeometry(2.4, 0.18, 1.6), metal, [0, -1.05, 0]); // base
  part(new BoxGeometry(0.5, 0.9, 0.3), metal2, [0, -0.6, -0.1], [0.18, 0, 0]); // stand
  part(new BoxGeometry(3.1, 2, 0.16), bezel, [0, 0.35, 0], [-0.08, 0, 0]); // screen body
  part(new PlaneGeometry(2.86, 1.78), screen, [0, 0.35, 0.085], [-0.08, 0, 0]); // gold screen
  part(new PlaneGeometry(2.86, 1.78), logo, [0, 0.35, 0.09], [-0.08, 0, 0]); // logo on it
  part(new BoxGeometry(0.75, 1.1, 0.12), reader, [1.9, -0.65, 0.35], [0.35, -0.5, 0]); // card reader
  part(new PlaneGeometry(0.55, 0.42), logo, [1.9, -0.5, 0.42], [0.35, -0.5, 0]); // its logo
  scene.add(terminal);

  const applyColors = () => {
    metal.color.set(token("metal"));
    reader.color.set(token("metal"));
    metal2.color.set(token("metal-2"));
    bezel.color.set(token("bezel"));
    screen.color.set(token("screen"));
    screen.emissive.set(token("screen"));
    key.color.set(token("key-light"));
    fill.color.set(token("fill-light"));
    (gold.material.uniforms["color"]!.value as Color).set(token("spark-1"));
    (white.material.uniforms["color"]!.value as Color).set(token("spark-2"));
  };
  applyColors();
  const themeWatch = new MutationObserver(applyColors);
  themeWatch.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const sizeWatch = new ResizeObserver(resize);
  sizeWatch.observe(host);

  // Pointer over the hero tilts the terminal, as before (-1..1, y up).
  const pointer = { x: 0, y: 0 };
  const onPointer = (event: PointerEvent) => {
    const rect = host.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  };
  host.addEventListener("pointermove", onPointer);

  const timer = new Timer();
  timer.connect(document);
  let frame = 0;
  let readySent = false;
  let logoLoaded = false;
  const render = (now?: number) => {
    timer.update(now);
    const t = timer.getElapsed();
    terminal.rotation.y = -0.5 + pointer.x * 0.45 + Math.sin(t * 0.3) * 0.08;
    terminal.rotation.x = 0.22 - pointer.y * 0.25;
    terminal.position.y = Math.sin(t * 0.8) * 0.12;
    gold.material.uniforms["time"]!.value = t;
    white.material.uniforms["time"]!.value = t;
    renderer.render(scene, camera);
    if (logoLoaded && !readySent) {
      readySent = true;
      onReady();
    }
  };
  const loop = (now: number) => {
    render(now);
    frame = requestAnimationFrame(loop);
  };

  // Only animate while the hero is on screen.
  let running = false;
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

  new TextureLoader().load("/logo-texture.webp", (texture) => {
    texture.colorSpace = SRGBColorSpace;
    logo.map = texture;
    logo.needsUpdate = true;
    logoLoaded = true;
    if (!running) render();
  });

  const onContextLost = (event: Event) => {
    event.preventDefault();
    onLost();
  };
  renderer.domElement.addEventListener("webglcontextlost", onContextLost);

  return () => {
    cancelAnimationFrame(frame);
    visibility.disconnect();
    sizeWatch.disconnect();
    themeWatch.disconnect();
    host.removeEventListener("pointermove", onPointer);
    renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
    timer.dispose();
    scene.traverse((object) => {
      if (object instanceof Mesh || object instanceof Points) {
        object.geometry.dispose();
        (object.material as MeshBasicMaterial).map?.dispose();
        (object.material as MeshBasicMaterial).dispose();
      }
    });
    renderer.dispose();
    renderer.domElement.remove();
  };
}
