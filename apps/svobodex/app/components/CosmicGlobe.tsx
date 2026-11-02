"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from "react";
// three r185 does not publish TypeScript declarations in this project. The
// runtime import is intentionally isolated here so @types/three can be added
// later without an application-wide ambient shim.
// @ts-expect-error -- runtime dependency is present; local package has no declarations.
import * as THREE from "three";
// @ts-expect-error -- OrbitControls ships as runtime JavaScript with three r185.
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import {
  familyLocations,
  type FamilyLocation,
} from "@/app/lib/family-locations";
import {
  calculateEarthSkyState,
  latitudeLongitudeToEarthFixed,
  type EarthSkyState,
  type UnitVector3,
} from "@/app/lib/astronomy/earth-sky";

import {Vector, GeoVector, Body, MakeTime} from "astronomy-engine";
import brightStars from "@/app/data/bright-stars.json";
import {equatorialVectorToEarthFixed} from "@/app/lib/astronomy/earth-sky";

const EARTH_TEXTURE_URL = "/assets/earth/nasa-blue-marble-2048.png";
// The Earth remains smooth at this rate while leaving more CPU/GPU headroom
// for the family board, local image work, and lower-power laptops.
const TARGET_FRAME_INTERVAL_MS = 1000 / 16;
const MAX_DEVICE_PIXEL_RATIO = 1;

export type CosmicGlobeCameraPreset = "world" | "arizona" | "selected";

export type CosmicGlobeProps = {
  /** Pauses all animation and drawing while this globe is not the active view. */
  active: boolean;
  selected: FamilyLocation | null;
  /** Enables the very slow ambient camera orbit; manual controls always work. */
  motionEnabled: boolean;
  cameraPreset?: CosmicGlobeCameraPreset;
  /** Increment to replay the current camera preset, including world reset. */
  resetSignal?: number;
  onSelectFamily?: (id: FamilyLocation["id"]) => void;
  className?: string;
};

type RenderState =
  | "initializing"
  | "live"
  | "texture-fallback"
  | "webgl-fallback";

type GlobeRuntime = {
  setActive: (active: boolean) => void;
  setMotion: (motionEnabled: boolean) => void;
  updateAstronomy: (state: EarthSkyState) => void;
  focus: (
    member: FamilyLocation | null,
    preset: CosmicGlobeCameraPreset,
  ) => void;
  scheduleResize: () => void;
};

type Disposable = { dispose?: () => void };
type RenderObject = {
  geometry?: Disposable;
  material?: Disposable | Disposable[];
};

function earthFixedToScene(vector: UnitVector3, radius = 1) {
  // Three SphereGeometry maps the equirectangular texture's Greenwich meridian
  // to +X, east to -Z, and geographic north to +Y.
  return new THREE.Vector3(
    vector.x * radius,
    vector.z * radius,
    -vector.y * radius,
  );
}

function locationToScene(member: Pick<FamilyLocation, "latitude" | "longitude">, radius = 1) {
  return earthFixedToScene(
    latitudeLongitudeToEarthFixed(member.latitude, member.longitude),
    radius,
  );
}

function createCatalogStarDome() {
 const positions=new Float32Array(brightStars.stars.length*3),colors=new Float32Array(positions.length);
 const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.BufferAttribute(positions,3));geometry.setAttribute('color',new THREE.BufferAttribute(colors,3));
 const points=new THREE.Points(geometry,new THREE.PointsMaterial({size:1.7,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:.9,depthWrite:false}));
 points.name='512 HYG v4.1 catalog stars · J2000 directions transformed for now';
 points.userData.update=(date:Date)=>{brightStars.stars.forEach((star,i)=>{const ra=star.raDeg*Math.PI/180,dec=star.decDeg*Math.PI/180,v=equatorialVectorToEarthFixed(new Vector(Math.cos(dec)*Math.cos(ra),Math.cos(dec)*Math.sin(ra),Math.sin(dec),MakeTime(date)),date).vector,pos=earthFixedToScene(v,16),brightness=Math.max(.28,Math.min(1,Math.pow(10,-.12*star.visualMagnitude))),bv=star.bvColorIndex??.4,c=new THREE.Color(bv>.8?'#ffe0b0':bv<0?'#c8dcff':'#f4f6ff');positions.set([pos.x,pos.y,pos.z],i*3);colors.set([c.r*brightness,c.g*brightness,c.b*brightness],i*3);});geometry.attributes.position.needsUpdate=true;geometry.attributes.color.needsUpdate=true;};return points;
}

function createLabelSprite(
  label: string,
  color: string,
  options: { celestial?: boolean; depthTest?: boolean } = {},
) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 192;
  const context = canvas.getContext("2d");

  if (context) {
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.shadowColor = color;
    context.shadowBlur = options.celestial ? 36 : 22;
    context.fillStyle = color;
    context.beginPath();
    context.arc(82, 96, options.celestial ? 42 : 23, 0, Math.PI * 2);
    context.fill();
    context.shadowBlur = 0;
    context.strokeStyle = "rgba(255,255,255,0.9)";
    context.lineWidth = 4;
    context.stroke();
    context.font = options.celestial
      ? "700 56px system-ui, sans-serif"
      : "800 44px system-ui, sans-serif";
    context.textBaseline = "middle";
    context.fillStyle = "#ffffff";
    context.shadowColor = "rgba(3,4,22,0.95)";
    context.shadowBlur = 8;
    context.fillText(label, 136, 98);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: options.depthTest ?? true,
    depthWrite: false,
    toneMapped: false,
  });
  const sprite = new THREE.Sprite(material);
  sprite.scale.set(options.celestial ? 0.74 : 0.31, options.celestial ? 0.278 : 0.116, 1);
  sprite.renderOrder = options.celestial ? 90 : 20;
  return sprite;
}

function addFamilyMarkers(scene: { add: (object: unknown) => void }) {
  const locationGroups = new Map<string, FamilyLocation[]>();
  for (const member of familyLocations) {
    const key = `${member.latitude.toFixed(4)},${member.longitude.toFixed(4)}`;
    locationGroups.set(key, [...(locationGroups.get(key) ?? []), member]);
  }

  for (const member of familyLocations) {
    const key = `${member.latitude.toFixed(4)},${member.longitude.toFixed(4)}`;
    const colocated = locationGroups.get(key) ?? [member];
    const colocatedIndex = colocated.findIndex((candidate) => candidate.id === member.id);
    const spread = (colocatedIndex - (colocated.length - 1) / 2) * 0.072;
    const base = locationToScene(member, 1.008);
    const normal = base.clone().normalize();
    const tangent = new THREE.Vector3(-normal.z, 0, normal.x);
    if (tangent.lengthSq() < 0.0001) tangent.set(1, 0, 0);
    tangent.normalize();

    // The stem begins at the exact georeferenced point. Closely colocated
    // Phoenix labels fan out only above the surface so all four remain legible.
    const labelAnchor = normal.clone().multiplyScalar(1.085).addScaledVector(tangent, spread);
    const lineGeometry = new THREE.BufferGeometry().setFromPoints([base, labelAnchor]);
    const lineMaterial = new THREE.LineBasicMaterial({
      color: member.color,
      transparent: true,
      opacity: 0.72,
      depthTest: true,
    });
    const stem = new THREE.Line(lineGeometry, lineMaterial);
    stem.name = `${member.name} georeferenced stem`;

    const label = createLabelSprite(member.initials, member.color, { depthTest: true });
    label.position.copy(labelAnchor.clone().addScaledVector(normal, 0.055));
    label.name = `${member.name} location label`;

    scene.add(stem);
    scene.add(label);
  }
}

function disposeMaterial(material: unknown) {
  if (Array.isArray(material)) {
    for (const entry of material) disposeMaterial(entry);
    return;
  }
  if (material && typeof material === "object" && "dispose" in material) {
    const disposableMaterial = material as Disposable & { map?: Disposable | null };
    disposableMaterial.map?.dispose?.();
    disposableMaterial.dispose?.();
  }
}

function formatLatitude(value: number) {
  return `${Math.abs(value).toFixed(1)}\u00b0${value >= 0 ? "N" : "S"}`;
}

function formatLongitude(value: number) {
  return `${Math.abs(value).toFixed(1)}\u00b0${value >= 0 ? "E" : "W"}`;
}

function renderStateLabel(state: RenderState) {
  if (state === "live") return "Live 3D Earth";
  if (state === "texture-fallback") return "Live Earth \u00b7 simplified surface";
  if (state === "webgl-fallback") return "Accessible Earth fallback";
  return "Preparing live Earth";
}

const EARTH_VERTEX_SHADER = `
  varying vec2 vUv;
  varying vec3 vWorldNormal;

  void main() {
    vUv = uv;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const EARTH_FRAGMENT_SHADER = `
  uniform sampler2D earthMap;
  uniform float hasTexture;
  uniform vec3 sunDirection;
  varying vec2 vUv;
  varying vec3 vWorldNormal;

  void main() {
    vec3 normal = normalize(vWorldNormal);
    float solarDot = dot(normal, normalize(sunDirection));
    float daylight = smoothstep(-0.075, 0.14, solarDot);
    float directLight = max(solarDot, 0.0);

    vec3 textureColor = texture2D(earthMap, vUv).rgb;
    float latitudeColor = smoothstep(0.0, 0.9, abs(normal.y));
    vec3 proceduralColor = mix(
      vec3(0.025, 0.17, 0.25),
      vec3(0.11, 0.28, 0.31),
      latitudeColor
    );
    vec3 surface = mix(proceduralColor, textureColor, hasTexture);
    // Preserve a true night hemisphere while keeping coastlines and terrain
    // readable on ordinary laptop displays. This is reflected ambient light,
    // not a second Sun, so the calculated terminator remains unambiguous.
    vec3 night = surface * vec3(0.82, 0.93, 1.16) + vec3(0.016, 0.052, 0.13);
    vec3 day = surface * (0.70 + 1.02 * directLight);
    vec3 twilight = vec3(0.13, 0.08, 0.22) * (1.0 - abs(solarDot) / 0.14);
    twilight *= 1.0 - step(0.14, abs(solarDot));

    gl_FragColor = vec4(mix(night, day, daylight) + twilight, 1.0);
  }
`;

const ATMOSPHERE_VERTEX_SHADER = `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec4 worldPosition = modelMatrix * vec4(position, 1.0);
    vWorldPosition = worldPosition.xyz;
    vWorldNormal = normalize(mat3(modelMatrix) * normal);
    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = `
  varying vec3 vWorldNormal;
  varying vec3 vWorldPosition;

  void main() {
    vec3 viewDirection = normalize(cameraPosition - vWorldPosition);
    float rim = pow(1.0 - abs(dot(normalize(vWorldNormal), viewDirection)), 2.55);
    vec3 cyan = vec3(0.10, 0.92, 1.0);
    vec3 violet = vec3(0.45, 0.16, 1.0);
    vec3 color = mix(violet, cyan, 0.48 + 0.35 * vWorldNormal.y);
    gl_FragColor = vec4(color * rim * 1.2, rim * 0.62);
  }
`;

const COSMIC_GLOBE_STYLES = `
  .cosmic-globe-v4 {
    --cosmic-ink: #030416;
    --cosmic-cyan: #32e9f2;
    --cosmic-violet: #8b5cff;
    position: relative;
    isolation: isolate;
    width: 100%;
    min-height: clamp(34rem, 72dvh, 58rem);
    overflow: hidden;
    border: 1px solid rgba(105, 224, 244, 0.22);
    border-radius: 28px;
    color: #f7fbff;
    background:
      radial-gradient(circle at 52% 48%, rgba(47, 115, 188, 0.14), transparent 36%),
      radial-gradient(circle at 74% 12%, rgba(125, 50, 210, 0.14), transparent 31%),
      #030416;
    box-shadow:
      inset 0 0 80px rgba(35, 216, 240, 0.055),
      0 28px 90px rgba(0, 0, 0, 0.42);
  }

  .cosmic-globe-v4:fullscreen {
    width: 100vw;
    height: 100vh;
    min-height: 100vh;
    border: 0;
    border-radius: 0;
  }

  .cosmic-globe-v4__canvas,
  .cosmic-globe-v4__fallback {
    position: absolute;
    inset: 0;
  }

  .cosmic-globe-v4__canvas canvas {
    display: block;
    width: 100% !important;
    height: 100% !important;
    touch-action: none;
    cursor: grab;
  }

  .cosmic-globe-v4__canvas canvas:active { cursor: grabbing; }

  .cosmic-globe-v4__fallback {
    display: grid;
    place-items: center;
    background:
      radial-gradient(circle at center, rgba(21, 130, 170, 0.16), transparent 42%),
      radial-gradient(circle at 24% 16%, rgba(82, 45, 185, 0.2), transparent 28%);
  }

  .cosmic-globe-v4__fallback-earth {
    width: min(68vw, 33rem);
    aspect-ratio: 1;
    border-radius: 50%;
    background-image:
      linear-gradient(102deg, rgba(0, 0, 15, 0.82) 0 37%, transparent 59%),
      url("${EARTH_TEXTURE_URL}");
    background-position: center;
    background-size: cover;
    border: 1px solid rgba(105, 234, 255, 0.8);
    box-shadow:
      0 0 32px rgba(50, 233, 242, 0.48),
      0 0 80px rgba(139, 92, 255, 0.28);
  }

  .cosmic-globe-v4__hud {
    position: absolute;
    z-index: 4;
    inset: 0;
    pointer-events: none;
  }

  .cosmic-globe-v4__controls {
    position: absolute;
    z-index: 6;
    top: 1rem;
    right: 1rem;
    display: flex;
    gap: 0.5rem;
    pointer-events: auto;
  }

  .cosmic-globe-v4__control,
  .cosmic-globe-v4__family-button {
    appearance: none;
    border: 1px solid rgba(139, 201, 231, 0.28);
    color: #eef7ff;
    background: rgba(7, 11, 37, 0.8);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.22);
    backdrop-filter: blur(14px);
    cursor: pointer;
  }

  .cosmic-globe-v4__control {
    min-height: 2.75rem;
    padding: 0.68rem 0.8rem;
    border-radius: 14px;
    font: inherit;
    font-size: 0.75rem;
    font-weight: 750;
  }

  .cosmic-globe-v4__control:hover,
  .cosmic-globe-v4__control:focus-visible,
  .cosmic-globe-v4__family-button:hover,
  .cosmic-globe-v4__family-button:focus-visible {
    border-color: rgba(81, 235, 244, 0.9);
    outline: none;
    box-shadow: 0 0 0 3px rgba(50, 233, 242, 0.17), 0 14px 34px rgba(0, 0, 0, 0.3);
  }

  .cosmic-globe-v4__family-dock {
    position: absolute;
    z-index: 6;
    left: 1rem;
    top: 50%;
    display: grid;
    gap: 0.48rem;
    transform: translateY(-18%);
    pointer-events: auto;
  }

  .cosmic-globe-v4__family-button {
    display: grid;
    grid-template-columns: 2.15rem 1fr;
    align-items: center;
    min-width: 9.5rem;
    padding: 0.42rem 0.7rem 0.42rem 0.42rem;
    border-radius: 15px;
    text-align: left;
    font: inherit;
  }

  .cosmic-globe-v4__family-button[aria-pressed="true"] {
    border-color: var(--member-color);
    background: color-mix(in srgb, var(--member-color) 19%, rgba(7, 11, 37, 0.88));
  }

  .cosmic-globe-v4__family-initials {
    display: grid;
    place-items: center;
    width: 2.05rem;
    aspect-ratio: 1;
    border: 1px solid color-mix(in srgb, var(--member-color) 72%, white);
    border-radius: 11px;
    color: white;
    background: color-mix(in srgb, var(--member-color) 38%, #09102c);
    font-size: 0.67rem;
    font-weight: 900;
    box-shadow: 0 0 16px color-mix(in srgb, var(--member-color) 33%, transparent);
  }

  .cosmic-globe-v4__family-copy { display: grid; padding-left: 0.55rem; }
  .cosmic-globe-v4__family-copy strong { font-size: 0.73rem; }
  .cosmic-globe-v4__family-copy small {
    color: rgba(220, 235, 250, 0.61);
    font-size: 0.61rem;
  }

  .cosmic-globe-v4__boundary {
    position: absolute;
    z-index: 5;
    right: 1rem;
    bottom: 1rem;
    max-width: min(29rem, calc(100% - 2rem));
    margin: 0;
    padding: 0.66rem 0.8rem;
    border: 1px solid rgba(132, 112, 232, 0.22);
    border-radius: 13px;
    color: rgba(222, 228, 250, 0.64);
    background: rgba(5, 7, 26, 0.72);
    font-size: 0.64rem;
    line-height: 1.4;
    letter-spacing: 0.02em;
    backdrop-filter: blur(12px);
    pointer-events: none;
  }

  .cosmic-globe-v4__sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
  }

  @media (max-width: 760px) {
    .cosmic-globe-v4 { min-height: 42rem; border-radius: 21px; }
    .cosmic-globe-v4__controls { top: 0.75rem; right: 0.75rem; }
    .cosmic-globe-v4__control { min-height: 2.45rem; padding: 0.55rem 0.64rem; font-size: 0.66rem; }
    .cosmic-globe-v4__family-dock {
      right: 0.75rem;
      bottom: 4rem;
      left: 0.75rem;
      top: auto;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      transform: none;
    }
    .cosmic-globe-v4__family-button {
      display: grid;
      grid-template-columns: 1fr;
      min-width: 0;
      padding: 0.38rem;
      text-align: center;
    }
    .cosmic-globe-v4__family-initials { margin: auto; }
    .cosmic-globe-v4__family-copy { display: none; }
    .cosmic-globe-v4__boundary { right: 0.75rem; bottom: 0.75rem; left: 0.75rem; max-width: none; }
  }

  @media (prefers-reduced-motion: reduce) {
    .cosmic-globe-v4 * { scroll-behavior: auto !important; }
  }
`;

export function CosmicGlobe({
  active,
  selected,
  motionEnabled,
  cameraPreset = "selected",
  resetSignal = 0,
  onSelectFamily,
  className = "",
}: CosmicGlobeProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const runtimeRef = useRef<GlobeRuntime | null>(null);
  const initialActiveRef = useRef(active);
  const initialMotionRef = useRef(motionEnabled);
  const [renderState, setRenderState] = useState<RenderState>("initializing");
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [skyState, setSkyState] = useState<EarthSkyState>(() =>
    calculateEarthSkyState(),
  );

  const scienceSummary = useMemo(() => {
    const moonText = skyState.moon
      ? `${skyState.moon.phaseName}, ${Math.round(skyState.moon.illuminatedFraction * 100)}% lit`
      : "Moon position temporarily unavailable";
    return {
      sun: `${formatLatitude(skyState.sun.latitudeDeg)} \u00b7 ${formatLongitude(skyState.sun.longitudeDeg)}`,
      moon: moonText,
      accessible: `${renderStateLabel(renderState)}. Subsolar point ${formatLatitude(skyState.sun.latitudeDeg)}, ${formatLongitude(skyState.sun.longitudeDeg)}. ${moonText}.`,
    };
  }, [renderState, skyState]);

  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return;

    let disposed = false;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      const fallbackTimer = window.setTimeout(
        () => setRenderState("webgl-fallback"),
        0,
      );
      return () => window.clearTimeout(fallbackTimer);
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.31;
    renderer.setClearColor(0x030416, 1);
    renderer.domElement.setAttribute("aria-hidden", "true");
    renderer.domElement.setAttribute("tabindex", "-1");
    host.replaceChildren(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 50);
    camera.position.set(0.02, 0.24, 4.25);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.075;
    controls.enablePan = false;
    controls.minDistance = 1.48;
      controls.maxDistance = 7.5;
    controls.rotateSpeed = 0.48;
    controls.zoomSpeed = 0.72;
    controls.autoRotateSpeed = 0.22;
    controls.target.set(0, 0, 0);

    const aestheticStars=createCatalogStarDome();scene.add(aestheticStars);
    const mineralMode=()=>{const enabled=document.body.dataset.mineralGlobe==='true';aestheticStars.visible=!enabled;renderer.setClearColor(0x030416,enabled?0:1);};
    window.addEventListener('svo:mineral-globe',mineralMode);mineralMode();

    const placeholderTexture = new THREE.DataTexture(
      new Uint8Array([18, 84, 118, 255]),
      1,
      1,
    );
    placeholderTexture.needsUpdate = true;
    placeholderTexture.colorSpace = THREE.SRGBColorSpace;
    const trackedTextures = new Set<Disposable>([placeholderTexture]);
    let textureAvailable = false;

    const initialSunDirection = earthFixedToScene(skyState.sun.vector).normalize();
    const earthMaterial = new THREE.ShaderMaterial({
      uniforms: {
        earthMap: { value: placeholderTexture },
        hasTexture: { value: 0 },
        sunDirection: { value: initialSunDirection.clone() },
      },
      vertexShader: EARTH_VERTEX_SHADER,
      fragmentShader: EARTH_FRAGMENT_SHADER,
    });
    const earth = new THREE.Mesh(
      new THREE.SphereGeometry(1, 64, 40),
      earthMaterial,
    );
    earth.name = "Live Earth with real solar terminator";
    scene.add(earth);

    const atmosphere = new THREE.Mesh(
      new THREE.SphereGeometry(1.042, 48, 30),
      new THREE.ShaderMaterial({
        vertexShader: ATMOSPHERE_VERTEX_SHADER,
        fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
        transparent: true,
        depthWrite: false,
        side: THREE.BackSide,
        blending: THREE.AdditiveBlending,
      }),
    );
    atmosphere.name = "Cyan-violet Fresnel atmosphere";
    scene.add(atmosphere);

    const sunMarker = createLabelSprite("SUN", "#ffd56a", {
      celestial: true,
      depthTest: false,
    });
    const moonMarker = createLabelSprite("MOON", "#c8c6ff", {
      celestial: true,
      depthTest: false,
    });
    scene.add(sunMarker);
    scene.add(moonMarker);
    addFamilyMarkers(scene);

    const loader = new THREE.TextureLoader();
    loader.load(
      EARTH_TEXTURE_URL,
      (texture: Disposable & { colorSpace: unknown; anisotropy: number }) => {
        if (disposed) {
          texture.dispose?.();
          return;
        }
        texture.colorSpace = THREE.SRGBColorSpace;
        texture.anisotropy = Math.min(
          8,
          renderer.capabilities.getMaxAnisotropy(),
        );
        trackedTextures.add(texture);
        earthMaterial.uniforms.earthMap.value = texture;
        earthMaterial.uniforms.hasTexture.value = 1;
        textureAvailable = true;
        setRenderState("live");
      },
      undefined,
      () => {
        if (!disposed) setRenderState("texture-fallback");
      },
    );

    const loopState = {
      active: initialActiveRef.current,
      motionEnabled: initialMotionRef.current,
      intersecting: true,
      documentVisible: !document.hidden,
      contextAvailable: true,
    };
    let animationFrame = 0;
    let lastRenderTime = 0;
    let cameraGoal = camera.position.clone();
    let firstResizeFrame = 0;
    let secondResizeFrame = 0;

    const canRender = () =>
      !disposed &&
      loopState.active &&
      loopState.intersecting &&
      loopState.documentVisible &&
      loopState.contextAvailable;

    const needsAnimation = () =>
      canRender() && (loopState.motionEnabled || cameraGoal !== null);

    const renderCurrentFrame = () => {
      if (!canRender()) return;
      controls.autoRotate = loopState.motionEnabled && cameraGoal === null;
      controls.update();
      renderer.render(scene, camera);
    };

    const frame = (timestamp: number) => {
      animationFrame = 0;
      if (!canRender()) return;
      if (!needsAnimation()) {
        renderCurrentFrame();
        return;
      }
      animationFrame = window.requestAnimationFrame(frame);
      if (timestamp - lastRenderTime < TARGET_FRAME_INTERVAL_MS) return;
      lastRenderTime = timestamp;

      if (cameraGoal) {
        camera.position.lerp(cameraGoal, 0.085);
        if (camera.position.distanceToSquared(cameraGoal) < 0.00002) {
          camera.position.copy(cameraGoal);
          cameraGoal = null;
        }
      }
      renderCurrentFrame();
    };

    const syncLoop = () => {
      if (needsAnimation() && animationFrame === 0) {
        animationFrame = window.requestAnimationFrame(frame);
      } else if ((!canRender() || !needsAnimation()) && animationFrame !== 0) {
        window.cancelAnimationFrame(animationFrame);
        animationFrame = 0;
      }
      if (canRender() && !needsAnimation()) renderCurrentFrame();
    };

    const resize = () => {
      if (disposed) return;
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      if (width <= 1 || height <= 1) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(
        Math.min(window.devicePixelRatio || 1, MAX_DEVICE_PIXEL_RATIO),
      );
      renderer.setSize(width, height, false);
      if (
        loopState.contextAvailable &&
        loopState.active &&
        loopState.intersecting &&
        loopState.documentVisible
      ) {
        renderer.render(scene, camera);
      }
    };

    const scheduleResize = () => {
      window.cancelAnimationFrame(firstResizeFrame);
      window.cancelAnimationFrame(secondResizeFrame);
      firstResizeFrame = window.requestAnimationFrame(() => {
        secondResizeFrame = window.requestAnimationFrame(resize);
      });
    };

    const updateAstronomy = (nextState: EarthSkyState) => {
      aestheticStars.userData.update(nextState.calculatedAt);
      const sunDirection = earthFixedToScene(nextState.sun.vector).normalize();
      earthMaterial.uniforms.sunDirection.value.copy(sunDirection);
      sunMarker.position.copy(sunDirection.clone().multiplyScalar(1.54));

      if (nextState.moon) {
        const moonDirection = earthFixedToScene(nextState.moon.vector).normalize();
        moonMarker.position.copy(moonDirection.multiplyScalar(1.46));
        moonMarker.visible = true;
      } else {
        moonMarker.visible = false;
      }
      syncLoop();
    };

    const focus = (
      member: FamilyLocation | null,
      preset: CosmicGlobeCameraPreset,
    ) => {
      let direction;
      if (preset === "selected" && member) {
        direction = locationToScene(member).normalize();
      } else if (preset === "arizona") {
        direction = familyLocations
          .map((candidate) => locationToScene(candidate).normalize())
          .reduce(
            (sum, candidate) => sum.add(candidate),
            new THREE.Vector3(),
          )
          .normalize();
      }

      if (direction) {
        cameraGoal = direction.multiplyScalar(2.62);
        cameraGoal.y += 0.13;
      } else {
        cameraGoal = new THREE.Vector3(0.02, 0.24, 4.25);
      }
      controls.target.set(0, 0, 0);
      syncLoop();
    };

    const handleControlStart = () => {
      cameraGoal = null;
    };
    const handleControlChange = () => {
      if (!needsAnimation()) renderCurrentFrame();
    };
    controls.addEventListener("start", handleControlStart);
    controls.addEventListener("change", handleControlChange);

    const handleWindowResize = () => scheduleResize();
    const handleVisibilityChange = () => {
      loopState.documentVisible = !document.hidden;
      if (loopState.documentVisible) scheduleResize();
      syncLoop();
    };
    const handleFullscreenChange = () => scheduleResize();
    const handleContextLost = (event: Event) => {
      event.preventDefault();
      loopState.contextAvailable = false;
      syncLoop();
      if (!disposed) setRenderState("webgl-fallback");
    };
    const handleContextRestored = () => {
      loopState.contextAvailable = true;
      if (!disposed) {
        setRenderState(textureAvailable ? "live" : "texture-fallback");
      }
      scheduleResize();
      syncLoop();
    };

    renderer.domElement.addEventListener("webglcontextlost", handleContextLost);
    renderer.domElement.addEventListener(
      "webglcontextrestored",
      handleContextRestored,
    );
    window.addEventListener("resize", handleWindowResize, { passive: true });
    window.visualViewport?.addEventListener("resize", handleWindowResize, {
      passive: true,
    });
    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    const resizeObserver =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(scheduleResize);
    resizeObserver?.observe(host);

    const intersectionObserver =
      typeof IntersectionObserver === "undefined"
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              loopState.intersecting = Boolean(entry?.isIntersecting);
              syncLoop();
            },
            { threshold: 0.01, rootMargin: "120px" },
          );
    intersectionObserver?.observe(host);

    runtimeRef.current = {
      setActive(nextActive) {
        loopState.active = nextActive;
        if (nextActive) scheduleResize();
        syncLoop();
      },
      setMotion(nextMotionEnabled) {
        loopState.motionEnabled = nextMotionEnabled;
        syncLoop();
      },
      updateAstronomy,
      focus,
      scheduleResize,
    };

    updateAstronomy(skyState);
    scheduleResize();
    syncLoop();

    return () => {
      disposed = true;
      runtimeRef.current = null;
      window.cancelAnimationFrame(animationFrame);
      window.cancelAnimationFrame(firstResizeFrame);
      window.cancelAnimationFrame(secondResizeFrame);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener("resize", handleWindowResize);
      window.visualViewport?.removeEventListener("resize", handleWindowResize);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      renderer.domElement.removeEventListener(
        "webglcontextrestored",
        handleContextRestored,
      );
      window.removeEventListener("svo:mineral-globe",mineralMode);
      controls.removeEventListener("start", handleControlStart);
      controls.removeEventListener("change", handleControlChange);
      controls.dispose();
      scene.traverse((object: RenderObject) => {
        object.geometry?.dispose?.();
        disposeMaterial(object.material);
      });
      for (const texture of trackedTextures) texture.dispose?.();
      renderer.dispose();
      renderer.forceContextLoss();
      host.replaceChildren();
    };
    // The renderer is intentionally created once. Prop changes are routed
    // through runtimeRef so WebGL resources and controls are preserved.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    runtimeRef.current?.setActive(active);
  }, [active]);

  useEffect(() => {
    runtimeRef.current?.setMotion(motionEnabled);
  }, [motionEnabled]);

  useEffect(() => {
    runtimeRef.current?.focus(selected, cameraPreset);
  }, [cameraPreset, resetSignal, selected]);

  useEffect(() => {
    runtimeRef.current?.updateAstronomy(skyState);
  }, [skyState]);

  useEffect(() => {
    const refreshAstronomy = () => {
      if (!document.hidden) setSkyState(calculateEarthSkyState());
    };
    const interval = window.setInterval(refreshAstronomy, 60_000);
    document.addEventListener("visibilitychange", refreshAstronomy);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", refreshAstronomy);
    };
  }, []);

  useEffect(() => {
    const updateFullscreen = () => {
      setIsFullscreen(document.fullscreenElement === rootRef.current);
      runtimeRef.current?.scheduleResize();
    };
    document.addEventListener("fullscreenchange", updateFullscreen);
    return () => document.removeEventListener("fullscreenchange", updateFullscreen);
  }, []);

  const focusFamilyMember = (member: FamilyLocation) => {
    runtimeRef.current?.focus(member, "selected");
    onSelectFamily?.(member.id);
  };

  const toggleFullscreen = async () => {
    const root = rootRef.current;
    if (!root) return;
    try {
      if (document.fullscreenElement === root) {
        await document.exitFullscreen();
      } else {
        await root.requestFullscreen();
      }
    } catch {
      // The embedded-host/browser may decline fullscreen. The globe remains
      // fully usable in-place and the ResizeObserver continues to protect it.
    }
  };

  return (
    <section
      ref={rootRef}
      className={`cosmic-globe-v4 cosmic-globe-v4--${renderState} ${className}`.trim()}
      aria-label="Interactive real-time family Earth"
      aria-busy={renderState === "initializing"}
    >
      <style>{COSMIC_GLOBE_STYLES}</style>
      <div ref={canvasHostRef} className="cosmic-globe-v4__canvas" />

      {renderState === "webgl-fallback" && (
        <div className="cosmic-globe-v4__fallback" aria-hidden="true">
          <div className="cosmic-globe-v4__fallback-earth" />
        </div>
      )}

      <div className="cosmic-globe-v4__hud">
        <div className="cosmic-globe-v4__controls" aria-label="Globe view controls">
          <button
            type="button"
            className="cosmic-globe-v4__control"
            onClick={() => runtimeRef.current?.focus(null, "world")}
          >
            Reset view
          </button>
          <button
            type="button"
            className="cosmic-globe-v4__control"
            onClick={toggleFullscreen}
          >
            {isFullscreen ? "Exit full screen" : "Full screen"}
          </button>
        </div>

        <div className="cosmic-globe-v4__family-dock" aria-label="Family locations">
          {familyLocations.map((member) => (
            <button
              key={member.id}
              type="button"
              className="cosmic-globe-v4__family-button"
              style={{ "--member-color": member.color } as CSSProperties}
              aria-pressed={selected?.id === member.id}
              aria-label={`Focus the globe on ${member.name}, ${member.region}`}
              onClick={() => focusFamilyMember(member)}
            >
              <span className="cosmic-globe-v4__family-initials">{member.initials}</span>
              <span className="cosmic-globe-v4__family-copy">
                <strong>{member.name}</strong>
                <small>{member.region}</small>
              </span>
            </button>
          ))}
        </div>

      </div>

      <p className="cosmic-globe-v4__sr-only" aria-live="polite">
        {scienceSummary.accessible}
        {selected ? ` Globe focused on ${selected.name}, ${selected.region}.` : ""}
      </p>
    </section>
  );
}
