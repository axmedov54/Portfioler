import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { khatam, type Point } from "@/lib/star";

export type StackScene = {
  setProgress: (p: number) => void;
  setPointer: (x: number, y: number) => void;
  setTheme: (theme: "dark" | "light") => void;
  resize: () => void;
  playIntro: () => void;
  dispose: () => void;
};

const NEON = 0x3bff9e;
const BLUE = 0x3f7dff;
const PLATE = 0.13;
const LAYERS = 4;
const CLOSED_GAP = 0.64;
const OPEN_GAP = 1.22;
const FOV = 28;

const clamp = (v: number) => Math.min(1, Math.max(0, v));
/** Smooth 0 to 1 ramp while p moves from a to b. */
const beat = (p: number, a: number, b: number) => {
  const t = clamp((p - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

function shapeFrom(points: Point[]) {
  return new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
}

function pathFrom(points: Point[]) {
  return new THREE.Path(points.map(([x, y]) => new THREE.Vector2(x, y)));
}

function flat(shape: THREE.Shape, depth: number, bevel = 0) {
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 28,
  });
  geometry.rotateX(-Math.PI / 2);
  return geometry;
}

function roundedRect(w: number, h: number, r: number) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y).quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r).quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h).quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r).quadraticCurveTo(x, y, x + r, y);
  return s;
}

/** Text and model side by side. Matches the `wide` variant in globals.css. */
const isWide = (w: number, h: number) => w >= 1024 || (w >= 640 && w >= h);

export function createStackScene(host: HTMLElement, onReady: () => void): StackScene {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 80);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const environment = pmrem.fromScene(room, 0.04);
  scene.environment = environment.texture;
  room.dispose();
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xdfe9ff, 1.6);
  key.position.set(4, 7, 5);
  const rim = new THREE.DirectionalLight(BLUE, 3.2);
  rim.position.set(-6, 2, -4);
  scene.add(key, rim);

  // Materials. `body` and `part` are recoloured when the theme changes.
  const body = new THREE.MeshPhysicalMaterial({ roughness: 0.32, metalness: 0.55, clearcoat: 0.8, clearcoatRoughness: 0.25 });
  const part = new THREE.MeshPhysicalMaterial({ roughness: 0.26, metalness: 0.5, clearcoat: 1, clearcoatRoughness: 0.2 });
  const glow = Array.from({ length: LAYERS }, () => new THREE.MeshStandardMaterial({ color: 0x05070c, emissive: BLUE, roughness: 0.5 }));

  const rig = new THREE.Group();
  scene.add(rig);

  // Shared plate: an eight-point star with a round shaft through the middle.
  const plateShape = shapeFrom(khatam(1.72));
  plateShape.holes.push(new THREE.Path().absarc(0, 0, 0.2, 0, Math.PI * 2, true));
  const plateGeometry = flat(plateShape, PLATE, 0.03);

  // Inlaid tile lines: two star outlines and a ring around the shaft.
  const outline = (radius: number, width: number) => {
    const shape = shapeFrom(khatam(radius));
    shape.holes.push(pathFrom(khatam(radius - width).reverse()));
    return flat(shape, 0.02);
  };
  const ringShape = new THREE.Shape().absarc(0, 0, 0.27, 0, Math.PI * 2, false) as unknown as THREE.Shape;
  ringShape.holes.push(new THREE.Path().absarc(0, 0, 0.235, 0, Math.PI * 2, true));
  const inlays = [outline(1.62, 0.035), outline(1.28, 0.018), flat(ringShape, 0.02)];

  const layers = Array.from({ length: LAYERS }, (_, i) => {
    const group = new THREE.Group();
    group.add(new THREE.Mesh(plateGeometry, body));
    for (const geometry of inlays) {
      const line = new THREE.Mesh(geometry, glow[i]);
      line.position.y = PLATE + 0.025;
      group.add(line);
    }
    rig.add(group);
    return group;
  });
  const surface = PLATE + 0.03;

  // Layer 0, interface: a phone with a chat on both faces.
  {
    const phone = new THREE.Group();
    const shell = new THREE.Mesh(
      new THREE.ExtrudeGeometry(roundedRect(0.62, 1.12, 0.1), { depth: 0.07, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 3 }),
      part,
    );
    shell.position.z = -0.035;
    phone.add(shell);
    const bubbles: [number, number, number, boolean][] = [
      [-0.08, 0.36, 0.34, false], [0.1, 0.18, 0.28, true], [-0.05, 0, 0.4, false],
      [-0.13, -0.3, 0.22, true], [0.13, -0.3, 0.22, true],
    ];
    for (const [x, y, w, mine] of bubbles) {
      const geometry = new THREE.ExtrudeGeometry(roundedRect(w, 0.12, 0.045), { depth: 0.015, bevelEnabled: false });
      for (const side of [0, Math.PI]) {
        const face = new THREE.Group();
        const bubble = new THREE.Mesh(geometry, mine ? glow[0] : part);
        bubble.position.set(x, y, 0.056);
        face.rotation.y = side;
        face.add(bubble);
        phone.add(face);
      }
    }
    phone.position.set(0, surface + 0.6, -0.5);
    phone.rotation.x = -0.1;
    layers[0].add(phone);
  }

  // Layer 1, API: four pointed gates, like the portals of Ichan Kala.
  {
    const gate = new THREE.Shape([new THREE.Vector2(-0.3, 0), new THREE.Vector2(0.3, 0), new THREE.Vector2(0.3, 0.42), new THREE.Vector2(-0.3, 0.42)]);
    const opening = new THREE.Path();
    opening.moveTo(-0.17, 0).lineTo(-0.17, 0.17).quadraticCurveTo(-0.15, 0.29, 0, 0.35);
    opening.quadraticCurveTo(0.15, 0.29, 0.17, 0.17).lineTo(0.17, 0).lineTo(-0.17, 0);
    gate.holes.push(opening);
    const geometry = new THREE.ExtrudeGeometry(gate, { depth: 0.1, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 2 });
    const sill = new THREE.BoxGeometry(0.3, 0.012, 0.05);
    for (let i = 0; i < 4; i++) {
      const holder = new THREE.Group();
      const arch = new THREE.Mesh(geometry, part);
      arch.position.set(0, surface, 0.82);
      const light = new THREE.Mesh(sill, glow[1]);
      light.position.set(0, surface + 0.006, 1.0);
      holder.add(arch, light);
      holder.rotation.y = (i * Math.PI) / 2;
      layers[1].add(holder);
    }
  }

  // Layer 2, logic: one large star gear driving four small ones.
  const gears: { mesh: THREE.Object3D; ratio: number }[] = [];
  {
    const bigShape = shapeFrom(khatam(0.62));
    bigShape.holes.push(new THREE.Path().absarc(0, 0, 0.33, 0, Math.PI * 2, true));
    const big = new THREE.Mesh(flat(bigShape, 0.16, 0.015), part);
    big.position.y = surface + 0.02;
    layers[2].add(big);
    gears.push({ mesh: big, ratio: 1 });

    const smallShape = shapeFrom(khatam(0.31));
    smallShape.holes.push(new THREE.Path().absarc(0, 0, 0.1, 0, Math.PI * 2, true));
    const geometry = flat(smallShape, 0.2, 0.012);
    const hub = new THREE.CylinderGeometry(0.07, 0.07, 0.26, 24);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2 + Math.PI / 4;
      const gear = new THREE.Group();
      const pin = new THREE.Mesh(hub, glow[2]);
      pin.position.y = 0.13;
      gear.add(new THREE.Mesh(geometry, part), pin);
      gear.position.set(Math.cos(angle) * 0.98, surface + 0.02, Math.sin(angle) * 0.98);
      layers[2].add(gear);
      gears.push({ mesh: gear, ratio: -2 });
    }
  }

  // Layer 3, database: four drums of stacked discs.
  {
    const disc = new THREE.CylinderGeometry(0.29, 0.29, 0.11, 48);
    const band = new THREE.CylinderGeometry(0.275, 0.275, 0.03, 48);
    for (let i = 0; i < 4; i++) {
      const angle = (i * Math.PI) / 2;
      const drum = new THREE.Group();
      for (let j = 0; j < 3; j++) {
        const slab = new THREE.Mesh(disc, part);
        slab.position.y = 0.055 + j * 0.14;
        drum.add(slab);
        if (j < 2) {
          const light = new THREE.Mesh(band, glow[3]);
          light.position.y = 0.125 + j * 0.14;
          drum.add(light);
        }
      }
      drum.position.set(Math.cos(angle) * 0.9, surface, Math.sin(angle) * 0.9);
      layers[3].add(drum);
    }
  }

  // The request: a small bright star falling through the shaft.
  const packet = new THREE.Group();
  const coreMaterial = new THREE.MeshBasicMaterial({ color: NEON, toneMapped: false });
  const core = new THREE.Mesh(new THREE.OctahedronGeometry(0.1), coreMaterial);
  const haloCanvas = document.createElement("canvas");
  haloCanvas.width = haloCanvas.height = 128;
  const ctx = haloCanvas.getContext("2d");
  if (ctx) {
    const gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(255,255,255,0.95)");
    gradient.addColorStop(0.25, "rgba(255,255,255,0.35)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
  }
  const haloTexture = new THREE.CanvasTexture(haloCanvas);
  const haloMaterial = new THREE.SpriteMaterial({ map: haloTexture, color: NEON, depthWrite: false, transparent: true });
  const halo = new THREE.Sprite(haloMaterial);
  halo.scale.setScalar(1.3);
  const lamp = new THREE.PointLight(NEON, 5, 4, 1.6);
  packet.add(core, halo, lamp);
  rig.add(packet);

  const beamMaterial = new THREE.MeshBasicMaterial({ color: NEON, transparent: true, opacity: 0.3, depthWrite: false });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1, 8), beamMaterial);
  rig.add(beam);

  // State
  const blue = new THREE.Color(BLUE);
  const green = new THREE.Color(NEON);
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  const size = { w: 1, h: 1 };
  let progress = 0;
  let intro = 1;
  let introStart = 0;
  let baseGlow = 0.55;
  let frame = 0;
  let ready = false;
  let disposed = false;

  /** Every value is computed from `progress`, so the same scroll position always gives the same pose. */
  function pose() {
    const p = progress;
    const { w, h } = size;
    const narrow = !isWide(w, h);

    const open = beat(p, 0.1, 0.26) - beat(p, 0.88, 0.98);
    const settle = 1 - Math.pow(1 - intro, 3);
    const gap = mix(CLOSED_GAP, OPEN_GAP, open) + (1 - settle) * 0.75;

    // Which layer the request is at, 0 (top) to 3 (bottom), then back up.
    const down = beat(p, 0.32, 0.42) + beat(p, 0.52, 0.62) + beat(p, 0.72, 0.8);
    const at = down * (1 - beat(p, 0.87, 0.98));
    const yOf = (layer: number) => (1.5 - layer) * gap;
    const focus = open * -yOf(at) * 0.4;

    layers.forEach((layer, i) => {
      layer.position.y = yOf(i);
      layer.rotation.y = (1 - settle) * (i % 2 ? 0.5 : -0.5);
      const active = beat(p, 0.06, 0.16) * clamp(1 - Math.abs(at - i) * 1.4);
      const material = glow[i];
      material.emissive.lerpColors(blue, green, Math.max(active, i === 0 ? 1 - beat(p, 0.1, 0.3) : 0));
      material.emissiveIntensity = baseGlow + active * 1.1;
    });
    for (const { mesh, ratio } of gears) mesh.rotation.y = (p * 5 + settle * 0.6) * ratio;

    const packetY = yOf(at) + 0.36 + (1 - beat(p, 0.08, 0.3)) * 0.1;
    packet.position.set(0, packetY, 0);
    core.rotation.set(0, p * 14, 0);
    const top = yOf(0) + 0.2;
    beam.position.y = (top + packetY) / 2;
    beam.scale.y = Math.max(0.001, Math.abs(top - packetY));

    rig.position.y = focus - 0.15;
    rig.rotation.y = 0.32 + 2.4 * p + pointer.x * 0.16;
    rig.rotation.x = pointer.y * 0.06;

    // Frame the model beside the text on wide screens, below or above it on narrow ones.
    const story = beat(p, 0.08, 0.24);
    const closeUp = beat(p, 0.4, 0.55) * (1 - beat(p, 0.84, 0.98)) * 0.1;
    const unit = narrow
      ? mix(Math.min(w / 4.2, h * 0.11), Math.min(w / 3.9, h * 0.118), story)
      : mix(Math.min(h * 0.182, w * 0.118), Math.min(h * 0.165, w * 0.115), story);
    const distance = h / (unit * (1 + closeUp) * 2 * Math.tan((FOV * Math.PI) / 360));
    const pitch = mix(0.5, 0.42, story);
    camera.position.set(0, Math.sin(pitch) * distance, Math.cos(pitch) * distance);
    camera.lookAt(0, 0, 0);

    const cx = narrow ? 0.5 : mix(0.755, 0.7, story);
    const cy = narrow ? mix(0.86, 0.36, story) : 0.555;
    camera.setViewOffset(w, h, (0.5 - cx) * w, (0.5 - cy) * h, w, h);
  }

  function render(now: number) {
    frame = 0;
    if (disposed) return;
    let again = false;

    if (intro < 1) {
      introStart ||= now;
      intro = clamp((now - introStart) / 1400);
      again = intro < 1;
    }
    pointer.x += (pointer.tx - pointer.x) * 0.09;
    pointer.y += (pointer.ty - pointer.y) * 0.09;
    if (Math.abs(pointer.tx - pointer.x) + Math.abs(pointer.ty - pointer.y) > 0.002) again = true;

    pose();
    renderer.render(scene, camera);
    if (!ready) {
      ready = true;
      onReady();
    }
    if (again) request();
  }

  function request() {
    if (!frame && !disposed) frame = requestAnimationFrame(render);
  }

  function resize() {
    size.w = Math.max(1, host.clientWidth);
    size.h = Math.max(1, host.clientHeight);
    camera.aspect = size.w / size.h;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, size.w < 900 ? 1.75 : 1.5));
    renderer.setSize(size.w, size.h, false);
    request();
  }

  function setTheme(theme: "dark" | "light") {
    const light = theme === "light";
    body.color.set(light ? 0xc9d8f2 : 0x0e1a38);
    part.color.set(light ? 0xf4f8ff : 0x2b3d63);
    body.metalness = light ? 0.15 : 0.35;
    part.metalness = light ? 0.1 : 0.5;
    scene.environmentIntensity = light ? 0.85 : 0.42;
    key.intensity = light ? 1.9 : 1.6;
    rim.intensity = light ? 1 : 3.2;
    green.set(light ? 0x00b86e : NEON);
    coreMaterial.color.copy(green);
    haloMaterial.color.copy(green);
    haloMaterial.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    haloMaterial.opacity = light ? 0.55 : 0.9;
    haloMaterial.needsUpdate = true;
    beamMaterial.color.copy(green);
    baseGlow = light ? 0.75 : 0.6;
    request();
  }

  return {
    setProgress(p) {
      progress = clamp(p);
      request();
    },
    setPointer(x, y) {
      pointer.tx = x;
      pointer.ty = y;
      request();
    },
    setTheme,
    resize,
    playIntro() {
      intro = 0;
      introStart = 0;
      request();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) object.geometry.dispose();
      });
      for (const material of [body, part, coreMaterial, haloMaterial, beamMaterial, ...glow]) material.dispose();
      haloTexture.dispose();
      environment.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      renderer.domElement.remove();
    },
  };
}
