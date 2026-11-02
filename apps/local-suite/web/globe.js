import * as THREE from "./vendor/three.module.min.js";
import {createEarthLayers} from "./earth-layers.js";
import { OrbitControls } from "./vendor/OrbitControls.js";

let globeApi = null;
const atlas = window.ATLAS_DATA;
const globeData = window.LAPIDIS_GLOBE_DATA;
const stage = document.querySelector("#globe-stage");
const canvas = document.querySelector("#lapidis-globe-canvas");
const detail = document.querySelector("#globe-detail");
const tooltip = document.querySelector("#globe-tooltip");
const statsNode = document.querySelector("#globe-stats");
const searchInput = document.querySelector("#globe-search");
const rotateButton = document.querySelector("#globe-auto-rotate");
const resetButton = document.querySelector("#globe-reset");
const zoomOutButton = document.querySelector("#globe-zoom-out");
const zoomInButton = document.querySelector("#globe-zoom-in");
const zoomLevel = document.querySelector("#globe-zoom-level");
const starFieldButton = document.querySelector("#globe-star-field");
const skyBodiesButton = document.querySelector("#globe-sky-bodies");
const skyBeltButton = document.querySelector("#globe-sky-belt");
const symbolicSkyButton = document.querySelector("#globe-symbolic-sky");
const skyStatus = document.querySelector("#globe-sky-status");
const skyBeltStatus = document.querySelector("#globe-sky-belt-status");
const fullscreenButton = document.querySelector("#globe-fullscreen");
const searchResults = document.querySelector("#globe-search-results");
const fullscreenTarget = stage?.closest(".lapidis-globe-panel") || stage;

if (!atlas || !globeData || !stage || !canvas) {
  console.warn("LAPIDIS Earth Globe could not initialize because required atlas elements are missing.");
} else {
  const markerBuild = globeData.buildMarkers(atlas.lapidis.minerals);
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(0.2, 1.0, 7.4);

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.98;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.35));

  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = true;
  controls.dampingFactor = 0.065;
  controls.enablePan = false;
  controls.minDistance = 3.35;
  controls.maxDistance = 11.5;
  controls.rotateSpeed = 0.48;
  controls.zoomSpeed = 0.78;
  controls.autoRotate = true;
  controls.autoRotateSpeed = 0.42;

  scene.add(new THREE.HemisphereLight(0xbfeaff, 0x12051f, 1.28));
  const sunLight = new THREE.DirectionalLight(0xfff4d1, 2.2);
  sunLight.position.set(-5, 3, 6);
  scene.add(sunLight);
  const rim = new THREE.DirectionalLight(0xff35a8, 0.72);
  rim.position.set(5, -1, -4);
  scene.add(rim);

  const earthRadius = 2.35;
  const earthGeometry = new THREE.SphereGeometry(earthRadius, 96, 64);
  const earthMaterial = new THREE.MeshPhongMaterial({
    color: 0xffffff,
    specular: new THREE.Color(0x142943),
    shininess: 3,
    bumpScale: 0.006
  });
  const earth = new THREE.Mesh(earthGeometry, earthMaterial);
  earth.rotation.y = 0; // Align equirectangular longitude with marker and Earth-layer coordinates.
  scene.add(earth);

  new THREE.TextureLoader().load(
    "./assets/earth/nasa-blue-marble-2048.png",
    (texture) => {
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
      earthMaterial.map = texture;
      earthMaterial.bumpMap = null; // RGB reflectance imagery is not a measured elevation map.
      earthMaterial.needsUpdate = true;
      stage.classList.add("is-texture-ready");
    },
    undefined,
    () => stage.classList.add("is-texture-error")
  );

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(earthRadius * 1.045, 96, 64),
    new THREE.ShaderMaterial({
      transparent: true,
      side: THREE.FrontSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      uniforms: {
        glowColor: { value: new THREE.Color(0x42dcff) },
        roseColor: { value: new THREE.Color(0x8d45ff) }
      },
      vertexShader: `varying vec3 vNormal; varying vec3 vWorldPosition; void main(){vNormal=normalize(normalMatrix*normal);vec4 world=modelMatrix*vec4(position,1.0);vWorldPosition=world.xyz;gl_Position=projectionMatrix*viewMatrix*world;}`,
      fragmentShader: `uniform vec3 glowColor;uniform vec3 roseColor;varying vec3 vNormal;varying vec3 vWorldPosition;void main(){vec3 viewDirection=normalize(cameraPosition-vWorldPosition);float facing=clamp(dot(normalize(vNormal),viewDirection),0.0,1.0);float fresnel=pow(1.0-facing,4.5);vec3 color=mix(glowColor,roseColor,fresnel*.3);gl_FragColor=vec4(color,fresnel*.22);}`
    })
  );
  scene.add(atmosphere);

  const starGeometry = new THREE.BufferGeometry();
  const starPositions = [];
  const starColors = [];
  const starPalette = [new THREE.Color(0xffffff), new THREE.Color(0xffffff), new THREE.Color(0x9feeff), new THREE.Color(0xff8fd8), new THREE.Color(0xffe783), new THREE.Color(0xc7b6ff)];
  function starRandom(index, salt = 0) {
    const value = Math.sin(index * 12.9898 + salt * 78.233) * 43758.5453;
    return value - Math.floor(value);
  }
  const baseStarCount = 4608;
  for (let index = 0; index < baseStarCount; index += 1) {
    const radius = 15 + starRandom(index, 1) * 27;
    const theta = starRandom(index, 2) * Math.PI * 2;
    const phi = Math.acos(2 * starRandom(index, 3) - 1);
    starPositions.push(radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
    const color = starPalette[index % starPalette.length];
    starColors.push(color.r, color.g, color.b);
  }
  starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
  starGeometry.setAttribute("color", new THREE.Float32BufferAttribute(starColors, 3));
  const starMaterial = new THREE.PointsMaterial({ size: 1.95, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 1, depthWrite: false, toneMapped: false });
  const starDome = new THREE.Points(starGeometry, starMaterial);
  scene.add(starDome);

  const majorStarCount = 144;
  const majorStarGeometry = new THREE.BufferGeometry();
  const majorStarPositions = [];
  const majorStarColors = [];
  for (let index = 0; index < majorStarCount; index += 1) {
    const radius = 14 + starRandom(index + baseStarCount, 5) * 22;
    const theta = starRandom(index + baseStarCount, 6) * Math.PI * 2;
    const phi = Math.acos(2 * starRandom(index + baseStarCount, 7) - 1);
    majorStarPositions.push(radius * Math.sin(phi) * Math.cos(theta), radius * Math.cos(phi), radius * Math.sin(phi) * Math.sin(theta));
    const color = starPalette[(index * 5) % starPalette.length];
    majorStarColors.push(color.r, color.g, color.b);
  }
  majorStarGeometry.setAttribute("position", new THREE.Float32BufferAttribute(majorStarPositions, 3));
  majorStarGeometry.setAttribute("color", new THREE.Float32BufferAttribute(majorStarColors, 3));
  const majorStarMaterial = new THREE.PointsMaterial({ size: 3.1, sizeAttenuation: false, vertexColors: true, transparent: true, opacity: 0.98, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
  const majorStarDome = new THREE.Points(majorStarGeometry, majorStarMaterial);
  scene.add(majorStarDome);

  function latLonToVector(lat, lon, radius) {
    const latitude = THREE.MathUtils.degToRad(lat);
    const longitude = THREE.MathUtils.degToRad(lon);
    return new THREE.Vector3(
      radius * Math.cos(latitude) * Math.cos(longitude),
      radius * Math.sin(latitude),
      -radius * Math.cos(latitude) * Math.sin(longitude)
    );
  }

  function glowTexture() {
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 96;
    glowCanvas.height = 96;
    const context = glowCanvas.getContext("2d");
    const gradient = context.createRadialGradient(48, 48, 1, 48, 48, 46);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.14, "rgba(255,255,255,.95)");
    gradient.addColorStop(0.36, "rgba(255,255,255,.48)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    context.fillStyle = gradient;
    context.fillRect(0, 0, 96, 96);
    return new THREE.CanvasTexture(glowCanvas);
  }

  const markerGroup = new THREE.Group();
  const markerMeshes = [];
  const markerGlowSprites = [];
  const glowMap = glowTexture();
  const skyBodyGroup = new THREE.Group();
  const sunDisc = new THREE.Mesh(new THREE.SphereGeometry(0.5, 36, 24), new THREE.MeshBasicMaterial({ color: 0xfff36a, toneMapped: false }));
  const moonMaterial = new THREE.MeshPhongMaterial({ color: 0xdce7f5, emissive: 0x29384c, shininess: 8 });
  const moonDisc = new THREE.Mesh(new THREE.SphereGeometry(0.28, 32, 22), moonMaterial);
  const sunHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, color: 0xffd84c, transparent: true, opacity: 0.78, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  const moonHalo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, color: 0xa9cfff, transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  sunHalo.scale.setScalar(2.2);
  moonHalo.scale.setScalar(0.9);
  skyBodyGroup.add(sunHalo, sunDisc, moonHalo, moonDisc);
  scene.add(skyBodyGroup);
  const TROPICAL_SIGNS = [
    { name: "Aries", color: 0xff3158 },
    { name: "Taurus", color: 0x00bf68 },
    { name: "Gemini", color: 0xffc928 },
    { name: "Cancer", color: 0x69e1ff },
    { name: "Leo", color: 0xff8a21 },
    { name: "Virgo", color: 0x21d98f },
    { name: "Libra", color: 0xff8fd8 },
    { name: "Scorpio", color: 0x8d45ff },
    { name: "Sagittarius", color: 0xffcf38 },
    { name: "Capricorn", color: 0x8fb3ff },
    { name: "Aquarius", color: 0x22d3ee },
    { name: "Pisces", color: 0xc7b6ff }
  ];
  const skyCategories = atlas.heartField144?.categories || [];
  const skyBeltGroup = new THREE.Group();
  const skyBeltRingGroup = new THREE.Group();
  const skyBeltSymbolicGroup = new THREE.Group();
  const zodiacRadius = earthRadius * 1.72;
  const zodiacLabelRadius = earthRadius * 1.95;
  scene.add(skyBeltGroup);
  skyBeltGroup.add(skyBeltRingGroup, skyBeltSymbolicGroup);

  function normalizeDegrees(value) {
    return ((value % 360) + 360) % 360;
  }

  function eclipticPoint(longitude, radius = zodiacRadius, z = 0) {
    const angle = THREE.MathUtils.degToRad(90 - longitude);
    return new THREE.Vector3(radius * Math.cos(angle), radius * Math.sin(angle), z);
  }

  function makeLabelSprite(text, color, scale = 0.42) {
    const labelCanvas = document.createElement("canvas");
    labelCanvas.width = 256;
    labelCanvas.height = 80;
    const context = labelCanvas.getContext("2d");
    context.clearRect(0, 0, labelCanvas.width, labelCanvas.height);
    context.fillStyle = "rgba(5,6,27,0.62)";
    context.strokeStyle = "rgba(255,255,255,0.72)";
    context.lineWidth = 3;
    context.roundRect?.(8, 10, 240, 58, 18);
    if (context.roundRect) { context.fill(); context.stroke(); }
    else { context.fillRect(8, 10, 240, 58); context.strokeRect(8, 10, 240, 58); }
    context.font = "900 26px Arial";
    context.textAlign = "center";
    context.textBaseline = "middle";
    context.fillStyle = color;
    context.shadowColor = color;
    context.shadowBlur = 13;
    context.fillText(text, 128, 40);
    const texture = new THREE.CanvasTexture(labelCanvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture, transparent: true, depthWrite: false, toneMapped: false }));
    sprite.scale.set(1.75 * scale, 0.55 * scale, 1);
    return sprite;
  }

  function makeSkyMarker(label, color, size) {
    const group = new THREE.Group();
    const marker = new THREE.Mesh(new THREE.SphereGeometry(size, 32, 20), new THREE.MeshBasicMaterial({ color, toneMapped: false }));
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, color, transparent: true, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    const text = makeLabelSprite(label, color === 0xfff36a ? "#fff8a8" : "#dbeafe", 0.33);
    halo.scale.setScalar(size * 8.8);
    text.position.set(0, size * 3.6, 0);
    group.add(halo, marker, text);
    return group;
  }

  for (let index = 0; index < 12; index += 1) {
    const sign = TROPICAL_SIGNS[index];
    const material = new THREE.LineBasicMaterial({ color: sign.color, transparent: true, opacity: 0.82, blending: THREE.AdditiveBlending, depthWrite: false });
    const points = [];
    for (let step = 0; step <= 12; step += 1) points.push(eclipticPoint(index * 30 + step * 2.5, zodiacRadius, 0.02));
    skyBeltRingGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material));
    const tickMaterial = new THREE.LineBasicMaterial({ color: sign.color, transparent: true, opacity: 0.38, blending: THREE.AdditiveBlending, depthWrite: false });
    skyBeltRingGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([eclipticPoint(index * 30, earthRadius * 1.53, 0.01), eclipticPoint(index * 30, earthRadius * 1.88, 0.01)]), tickMaterial));
    const signLabel = makeLabelSprite(sign.name, `#${sign.color.toString(16).padStart(6, "0")}`, 0.36);
    signLabel.position.copy(eclipticPoint(index * 30 + 15, zodiacLabelRadius, 0.04));
    skyBeltRingGroup.add(signLabel);
    const category = skyCategories[index];
    if (category) {
      const categoryLabel = makeLabelSprite(`${String(category.number).padStart(2, "0")} ${category.name}`, category.color || "#fffdf4", 0.3);
      categoryLabel.position.copy(eclipticPoint(index * 30 + 15, earthRadius * 1.33, 0.06));
      skyBeltSymbolicGroup.add(categoryLabel);
    }
  }

  const skySunMarker = makeSkyMarker("SUN", 0xfff36a, 0.105);
  const skyMoonMarker = makeSkyMarker("MOON", 0xbfdcff, 0.078);
  skyBeltRingGroup.add(skySunMarker, skyMoonMarker);

  function julianDay(date) {
    return date.getTime() / 86400000 + 2440587.5;
  }

  function sunEclipticLongitude(date) {
    const jd = julianDay(date);
    const t = (jd - 2451545.0) / 36525;
    const l0 = normalizeDegrees(280.46646 + 36000.76983 * t + 0.0003032 * t * t);
    const m = normalizeDegrees(357.52911 + 35999.05029 * t - 0.0001537 * t * t);
    const mr = THREE.MathUtils.degToRad(m);
    const c = (1.914602 - 0.004817 * t - 0.000014 * t * t) * Math.sin(mr) + (0.019993 - 0.000101 * t) * Math.sin(2 * mr) + 0.000289 * Math.sin(3 * mr);
    const omega = THREE.MathUtils.degToRad(125.04 - 1934.136 * t);
    return normalizeDegrees(l0 + c - 0.00569 - 0.00478 * Math.sin(omega));
  }

  function moonEclipticLongitude(date) {
    const d = julianDay(date) - 2451545.0;
    const l = normalizeDegrees(218.316 + 13.176396 * d);
    const mm = THREE.MathUtils.degToRad(normalizeDegrees(134.963 + 13.064993 * d));
    const ms = THREE.MathUtils.degToRad(normalizeDegrees(357.529 + 0.98560028 * d));
    const dd = THREE.MathUtils.degToRad(normalizeDegrees(297.85 + 12.190749 * d));
    const f = THREE.MathUtils.degToRad(normalizeDegrees(93.272 + 13.22935 * d));
    const lon = l + 6.289 * Math.sin(mm) + 1.274 * Math.sin(2 * dd - mm) + 0.658 * Math.sin(2 * dd) + 0.214 * Math.sin(2 * mm) - 0.186 * Math.sin(ms) - 0.114 * Math.sin(2 * f);
    return normalizeDegrees(lon);
  }

  function signReading(longitude) {
    const normalized = normalizeDegrees(longitude);
    const index = Math.floor(normalized / 30) % 12;
    return { sign: TROPICAL_SIGNS[index], degree: normalized % 30 };
  }

  function updateSkyBelt() {
    const now = new Date();
    const sunLongitude = sunEclipticLongitude(now);
    const moonLongitude = moonEclipticLongitude(now);
    const sunRead = signReading(sunLongitude);
    const moonRead = signReading(moonLongitude);
    skySunMarker.position.copy(eclipticPoint(sunLongitude, zodiacRadius, 0.12));
    skyMoonMarker.position.copy(eclipticPoint(moonLongitude, zodiacRadius * 0.94, 0.14));
    if (skyBeltStatus) {
      skyBeltStatus.innerHTML = `<span><b>Sun</b>${sunRead.sign.name} ${sunRead.degree.toFixed(1)} deg</span><span><b>Moon</b>${moonRead.sign.name} ${moonRead.degree.toFixed(1)} deg</span><small>Tropical 12-sector ecliptic reference. Educational and symbolic. Not sidereal zodiac, not IAU constellation boundary mapping, not predictive astrology.</small>`;
    }
  }
  updateSkyBelt();


  function horizonVector(position, distance) {
    const horizontal = Math.cos(position.altitude);
    return new THREE.Vector3(
      distance * horizontal * Math.sin(position.azimuth),
      distance * Math.sin(position.altitude),
      distance * horizontal * Math.cos(position.azimuth)
    );
  }

  function horizonLabel(altitude) {
    const degrees = THREE.MathUtils.radToDeg(altitude);
    return `${Math.abs(degrees).toFixed(1)} deg ${degrees >= 0 ? "above" : "below"} horizon`;
  }

  function updateSkyBodies() {
    if (!window.SunCalc) {
      if (skyStatus) skyStatus.textContent = "Sun/Moon calculation library unavailable";
      return;
    }
    const now = new Date();
    const latitude = 33.4484;
    const longitude = -112.074;
    const sunPosition = window.SunCalc.getPosition(now, latitude, longitude);
    const moonPosition = window.SunCalc.getMoonPosition(now, latitude, longitude);
    const moonLight = window.SunCalc.getMoonIllumination(now);
    const sunVector = horizonVector(sunPosition, 18);
    const moonVector = horizonVector(moonPosition, 12);
    sunDisc.position.copy(sunVector);
    sunHalo.position.copy(sunVector);
    moonDisc.position.copy(moonVector);
    moonHalo.position.copy(moonVector);
    const moonBrightness = 0.3 + moonLight.fraction * 0.7;
    moonMaterial.color.setRGB(0.72 * moonBrightness, 0.8 * moonBrightness, 0.92 * moonBrightness);
    if (skyStatus) skyStatus.innerHTML = `<span><b>Local Sun</b>${horizonLabel(sunPosition.altitude)}</span><span><b>Local Moon</b>${horizonLabel(moonPosition.altitude)}</span><span><b>Moonlight</b>${Math.round(moonLight.fraction * 100)}% illuminated</span><small>Phoenix local horizon layer / ${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small>`;
  }
  updateSkyBodies();

  const sharedMarkerGeometry = new THREE.SphereGeometry(1, 18, 14);
  const elementColors = { Wood: 0x00ef7f, Fire: 0xff3158, Earth: 0xffcf38, Metal: 0x9fe8ff, Water: 0x2b7cff };

  markerBuild.markers.forEach((marker, index) => {
    const point = latLonToVector(marker.lat, marker.lon, earthRadius * 1.018);
    const firstElement = marker.minerals[0]?.correspondences?.element || "Metal";
    const color = new THREE.Color(elementColors[firstElement] || 0xffffff);
    const size = Math.min(0.055, 0.018 + Math.log2(marker.minerals.length + 1) * 0.0048);
    const mesh = new THREE.Mesh(sharedMarkerGeometry, new THREE.MeshBasicMaterial({ color, toneMapped: false }));
    mesh.position.copy(point);
    mesh.scale.setScalar(size);
    mesh.userData.marker = marker;
    mesh.userData.baseScale = size;
    mesh.userData.phase = index * 0.41;
    markerGroup.add(mesh);
    markerMeshes.push(mesh);

    const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowMap, color, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false }));
    glow.position.copy(point.clone().multiplyScalar(1.012));
    glow.scale.setScalar(size * 3.2);
    glow.userData.markerGlowFor = mesh;
    markerGroup.add(glow);
    markerGlowSprites.push(glow);

    const lineGeometry = new THREE.BufferGeometry().setFromPoints([point.clone().multiplyScalar(0.99), point.clone().multiplyScalar(1.035)]);
    const line = new THREE.Line(lineGeometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.58, blending: THREE.AdditiveBlending }));
    line.userData.markerLineFor = mesh;
    markerGroup.add(line);
  });
  scene.add(markerGroup);

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let active = false;
  let stageVisible = true;
  let cameraGoal = null;
  let pointerStart = null;
  let selectedMarker = markerBuild.markers.find((marker) => marker.id === "arizona") || markerBuild.markers[0];

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" })[character]);
  }

  function visibleMarkers() {
    return markerMeshes.filter((mesh) => mesh.visible).map((mesh) => mesh.userData.marker);
  }

  function renderStats() {
    const markers = visibleMarkers();
    const minerals = new Set(markers.flatMap((marker) => marker.minerals.map((mineral) => mineral.id)));
    statsNode.innerHTML = `<strong>${markers.length}</strong><span>locality beacons</span><strong>${minerals.size}</strong><span>mapped minerals</span><small>${markerBuild.stats.mappedMentions} regional locality mentions anchored</small>`;
  }

  function mineralSearchText(mineral) {
    return [mineral.name, ...(mineral.aliases || []), mineral.classGroup, mineral.crystalSystem, mineral.chemistry, mineral.correspondences?.element, ...(mineral.localities || []), mineral.typeLocality].join(" ").toLowerCase();
  }

  function searchMinerals(query) {
    const found = new Map();
    visibleMarkers().forEach((marker) => {
      const localityMatch = !query || [marker.name, ...marker.localityLabels].join(" ").toLowerCase().includes(query);
      marker.minerals.forEach((mineral) => {
        if (localityMatch || mineralSearchText(mineral).includes(query)) found.set(mineral.id, mineral);
      });
    });
    return [...found.values()].sort((left, right) => left.name.localeCompare(right.name));
  }

  function renderSearchResults(query = "") {
    if (!searchResults) return;
    const minerals = searchMinerals(query);
    const shown = minerals.slice(0, 120);
    searchResults.innerHTML = `<div class="globe-results-meta"><strong>${minerals.length}</strong><span>${query ? `mineral result${minerals.length === 1 ? "" : "s"} for "${escapeHtml(query)}"` : "minerals at the visible locality field"}</span></div><div class="globe-result-grid">${shown.map((mineral) => `<button type="button" data-globe-mineral="${escapeHtml(mineral.id)}" style="--globe-mineral:${escapeHtml(mineral.colors[0])}"><i></i><span><strong>${escapeHtml(mineral.name)}</strong><small>${escapeHtml(mineral.classGroup)} / ${escapeHtml(mineral.correspondences.element)}</small></span></button>`).join("")}</div>${minerals.length > shown.length ? `<small class="globe-more">Showing 120 of ${minerals.length}; refine the search to narrow the field.</small>` : ""}`;
  }

  function renderDetail(marker) {
    selectedMarker = marker;
    const shown = marker.minerals.slice(0, 24);
    detail.innerHTML = `<p class="eyebrow">${escapeHtml(marker.lat.toFixed(2))}° / ${escapeHtml(marker.lon.toFixed(2))}°</p><h3>${escapeHtml(marker.name)}</h3><div class="globe-locality-labels">${marker.localityLabels.slice(0, 6).map((label) => `<span>${escapeHtml(label)}</span>`).join("")}</div><div class="globe-mineral-list">${shown.map((mineral) => `<button type="button" data-globe-mineral="${escapeHtml(mineral.id)}" style="--globe-mineral:${escapeHtml(mineral.colors[0])}"><i></i><span><strong>${escapeHtml(mineral.name)}</strong><small>${escapeHtml(mineral.classGroup)} / ${escapeHtml(mineral.correspondences.element)}</small></span></button>`).join("")}</div>${marker.minerals.length > shown.length ? `<small class="globe-more">+ ${marker.minerals.length - shown.length} more minerals at this regional anchor</small>` : ""}<span class="evidence-pill">Regional study anchor / source to verify</span>`;
  }

  function focusMarker(marker) {
    renderDetail(marker);
    controls.autoRotate = false;
    rotateButton.setAttribute("aria-pressed", "false");
    rotateButton.classList.remove("is-active");
    cameraGoal = latLonToVector(marker.lat, marker.lon, 5.15);
  }

  function pointerFromEvent(event) {
    const rectangle = canvas.getBoundingClientRect();
    pointer.x = ((event.clientX - rectangle.left) / rectangle.width) * 2 - 1;
    pointer.y = -((event.clientY - rectangle.top) / rectangle.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    return { rectangle, intersections: raycaster.intersectObjects([earth, ...markerMeshes.filter((mesh) => mesh.visible)], false) };
  }

  function markerAtEvent(event) {
    const { intersections } = pointerFromEvent(event);
    const first = intersections[0]?.object;
    return first?.userData?.marker || null;
  }

  canvas.addEventListener("pointerdown", (event) => {
    pointerStart = { x: event.clientX, y: event.clientY };
  });

  canvas.addEventListener("pointerup", (event) => {
    if (!pointerStart || Math.hypot(event.clientX - pointerStart.x, event.clientY - pointerStart.y) > 6) return;
    const marker = markerAtEvent(event);
    if (marker) focusMarker(marker);
  });

  canvas.addEventListener("pointermove", (event) => {
    const marker = markerAtEvent(event);
    canvas.style.cursor = marker ? "pointer" : "grab";
    if (!marker) {
      tooltip.hidden = true;
      return;
    }
    const rectangle = canvas.getBoundingClientRect();
    tooltip.hidden = false;
    tooltip.style.left = `${event.clientX - rectangle.left}px`;
    tooltip.style.top = `${event.clientY - rectangle.top}px`;
    tooltip.innerHTML = `<strong>${escapeHtml(marker.name)}</strong><span>${marker.minerals.length} mineral${marker.minerals.length === 1 ? "" : "s"}</span>`;
  });

  canvas.addEventListener("pointerleave", () => { tooltip.hidden = true; });

  function openMineralFromEvent(event) {
    const button = event.target.closest("[data-globe-mineral]");
    if (!button) return;
    window.dispatchEvent(new CustomEvent("lapidis-globe-open-mineral", { detail: { mineralId: button.dataset.globeMineral } }));
  }

  detail.addEventListener("click", openMineralFromEvent);
  searchResults?.addEventListener("click", openMineralFromEvent);

  searchInput.addEventListener("input", () => {
    const query = searchInput.value.trim().toLowerCase();
    let firstMatch = null;
    markerMeshes.forEach((mesh) => {
      const marker = mesh.userData.marker;
      const haystack = [marker.name, ...marker.localityLabels, ...marker.minerals.flatMap((mineral) => [mineral.name, mineral.classGroup, mineral.correspondences.element])].join(" ").toLowerCase();
      const visible = !query || haystack.includes(query);
      mesh.visible = visible;
      markerGroup.children.filter((child) => child.userData.markerGlowFor === mesh || child.userData.markerLineFor === mesh).forEach((child) => { child.visible = visible; });
      if (visible && !firstMatch) firstMatch = marker;
    });
    renderStats();
    if (firstMatch) renderDetail(firstMatch);
    renderSearchResults(query);
  });

  function setZoomDistance(distance) {
    const clamped = THREE.MathUtils.clamp(distance, controls.minDistance, controls.maxDistance);
    cameraGoal = camera.position.clone().normalize().multiplyScalar(clamped);
    controls.autoRotate = false;
    rotateButton.setAttribute("aria-pressed", "false");
    rotateButton.classList.remove("is-active");
  }

  zoomOutButton?.addEventListener("click", () => setZoomDistance(camera.position.length() + 1.15));
  zoomInButton?.addEventListener("click", () => setZoomDistance(camera.position.length() - 1.15));

  starFieldButton?.addEventListener("click", () => {
    starDome.visible = !starDome.visible;
    majorStarDome.visible = starDome.visible;
    starFieldButton.setAttribute("aria-pressed", String(starDome.visible));
    starFieldButton.classList.toggle("is-active", starDome.visible);
  });

  skyBeltButton?.addEventListener("click", () => {
    skyBeltGroup.visible = !skyBeltGroup.visible;
    skyBeltButton.setAttribute("aria-pressed", String(skyBeltGroup.visible));
    skyBeltButton.classList.toggle("is-active", skyBeltGroup.visible);
    if (skyBeltStatus) skyBeltStatus.hidden = !skyBeltGroup.visible;
  });

  symbolicSkyButton?.addEventListener("click", () => {
    skyBeltSymbolicGroup.visible = !skyBeltSymbolicGroup.visible;
    symbolicSkyButton.setAttribute("aria-pressed", String(skyBeltSymbolicGroup.visible));
    symbolicSkyButton.classList.toggle("is-active", skyBeltSymbolicGroup.visible);
  });

  skyBodiesButton?.addEventListener("click", () => {
    skyBodyGroup.visible = !skyBodyGroup.visible;
    skyBodiesButton.setAttribute("aria-pressed", String(skyBodyGroup.visible));
    skyBodiesButton.classList.toggle("is-active", skyBodyGroup.visible);
    if (skyStatus) skyStatus.hidden = !skyBodyGroup.visible;
  });

  fullscreenButton?.addEventListener("click", async () => {
    if (document.fullscreenElement === fullscreenTarget) await document.exitFullscreen();
    else await fullscreenTarget.requestFullscreen();
  });

  document.addEventListener("fullscreenchange", () => {
    const full = document.fullscreenElement === fullscreenTarget;
    fullscreenButton?.setAttribute("aria-pressed", String(full));
    fullscreenButton?.classList.toggle("is-active", full);
    if (fullscreenButton) fullscreenButton.textContent = full ? "Exit Full Screen" : "Full Screen";
    window.setTimeout(resize, 60);
  });

  rotateButton.addEventListener("click", () => {
    controls.autoRotate = !controls.autoRotate;
    rotateButton.setAttribute("aria-pressed", String(controls.autoRotate));
    rotateButton.classList.toggle("is-active", controls.autoRotate);
    cameraGoal = null;
  });

  resetButton.addEventListener("click", () => {
    cameraGoal = new THREE.Vector3(0.2, 1.0, 7.4);
    controls.target.set(0, 0, 0);
    controls.autoRotate = true;
    rotateButton.setAttribute("aria-pressed", "true");
    rotateButton.classList.add("is-active");
    searchInput.value = "";
    searchInput.dispatchEvent(new Event("input"));
  });

  function resize() {
    if(!active||!stageVisible||document.hidden)return;
    const width = Math.max(320, stage.clientWidth);
    const height = Math.max(560, Math.min(820, width * 0.58));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    stage.style.setProperty("--globe-height", `${height}px`);
  }

  new ResizeObserver(resize).observe(stage);

  function animate(timestamp) {
    const elapsed = timestamp / 1000;
    markerMeshes.forEach((mesh) => {
      const pulse = 1 + Math.sin(elapsed * 2.2 + mesh.userData.phase) * 0.16;
      const distanceFactor = camera.position.length() / 7.4;
      mesh.scale.setScalar(mesh.userData.baseScale * distanceFactor * pulse);
    });
    markerGlowSprites.forEach((child) => {
      const marker = child.userData.markerGlowFor;
      const distanceFactor = camera.position.length() / 7.4;
      child.scale.setScalar(marker.userData.baseScale * distanceFactor * 3.2);
      child.material.opacity = 0.32 + Math.sin(elapsed * 1.35 + marker.userData.phase) * 0.12;
    });
    if (cameraGoal) {
      camera.position.lerp(cameraGoal, 0.055);
      if (camera.position.distanceTo(cameraGoal) < 0.02) cameraGoal = null;
    }
    controls.update();
    const julianDate = Date.now() / 86400000 + 2440587.5;
    const siderealDegrees = (280.46061837 + 360.98564736629 * (julianDate - 2451545)) % 360;
    starDome.rotation.y = THREE.MathUtils.degToRad(siderealDegrees);
    majorStarDome.rotation.y = THREE.MathUtils.degToRad(siderealDegrees + 0.08);
    starMaterial.opacity = 0.9 + Math.sin(elapsed * 0.72) * 0.1;
    majorStarMaterial.opacity = 0.86 + Math.sin(elapsed * 0.46 + 0.9) * 0.14;
    const zoomPercent = Math.round((controls.maxDistance - camera.position.length()) / (controls.maxDistance - controls.minDistance) * 100);
    if (zoomLevel) zoomLevel.textContent = `${THREE.MathUtils.clamp(zoomPercent, 0, 100)}%`;
    renderer.render(scene, camera);
  }

  const earthLayers=createEarthLayers({scene,earth,earthMaterial,radius:earthRadius,stage,request(){if(active)renderer.render(scene,camera);}});
  const activity=window.SVO_GLOBE_RUNTIME.createActivityLoop({frame:animate,sky(){updateSkyBelt();updateSkyBodies();},error(error){console.error("Earth globe rendering paused:",error);const n=document.getElementById("globe-runtime-status");if(n){n.hidden=false;n.dataset.state="error";n.textContent="Globe rendering paused. Reopen the globe or reload if graphics recovery is needed. The mineral library remains available.";}}});
  function setActive(value) {
    const changed=active!==Boolean(value);active=Boolean(value);
    if(active){
      if(!detail.firstChild)renderDetail(selectedMarker);
      if(searchResults&&!searchResults.firstChild)renderSearchResults(searchInput.value.trim().toLowerCase());
      if(changed){resize();renderer.render(scene,camera);}
    } else {if(changed){controls.autoRotate=false;rotateButton.classList.remove("is-active");rotateButton.setAttribute("aria-pressed","false");}detail.replaceChildren();searchResults?.replaceChildren();tooltip.hidden=true;}
    activity.setActive(active);
  }
  document.addEventListener("visibilitychange",()=>{if(active&&!document.hidden)resize();activity.refresh();});

  const stageObserver = new IntersectionObserver((entries) => {
    stageVisible = entries[0]?.isIntersecting ?? true;
    activity.setVisible(stageVisible);
    if (active && stageVisible) {resize();renderer.render(scene, camera);}
  }, { rootMargin: "180px" });
  stageObserver.observe(stage);

  renderStats();
  renderDetail(selectedMarker);
  renderSearchResults("");
  rotateButton.classList.add("is-active");
  starFieldButton?.classList.add("is-active");
  skyBodiesButton?.classList.add("is-active");
  skyBeltButton?.classList.add("is-active");
  symbolicSkyButton?.classList.add("is-active");


  globeApi = {
    activate() { setActive(true); },
    setActive,
    pause(){controls.autoRotate=false;rotateButton.classList.remove("is-active");rotateButton.setAttribute("aria-pressed","false");},
    reset() { resetButton.click(); },
    stats: markerBuild.stats,
    diagnostics() {
      renderer.render(scene, camera);
      const gl = renderer.getContext();
      const pixel = new Uint8Array(4);
      const samples = [];
      const points = [[0.5, 0.5], [0.32, 0.5], [0.68, 0.5], [0.5, 0.3], [0.5, 0.7]];
      points.forEach(([x, y]) => {
        gl.readPixels(Math.floor(gl.drawingBufferWidth * x), Math.floor(gl.drawingBufferHeight * y), 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
        samples.push([...pixel]);
      });
      return {
        activity: activity.state(),
        canvasWidth: canvas.width,
        canvasHeight: canvas.height,
        renderCalls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        markers: markerMeshes.length,
        visibleMarkers: markerMeshes.filter((mesh) => mesh.visible).length,
        maxMarkerScale: Math.max(...markerMeshes.map((mesh) => mesh.scale.x)),
        starFieldVisible: starDome.visible,
        starPointSize: starMaterial.size,
        baseStarCount,
        majorStarCount,
        totalStarCount: baseStarCount + majorStarCount,
        skyBodiesVisible: skyBodyGroup.visible,
        skyBeltVisible: skyBeltGroup.visible,
        symbolicSkyVisible: skyBeltSymbolicGroup.visible,
        sunPosition: sunDisc.position.toArray(),
        moonPosition: moonDisc.position.toArray(),
        sampleMarkerPositions: Object.fromEntries(["arizona", "congo"].map((id) => {
          const marker = markerMeshes.find((mesh) => mesh.userData.marker.id === id);
          return [id, marker ? marker.position.toArray() : null];
        })),
        textureReady: stage.classList.contains("is-texture-ready"),
        canvasDataLength: canvas.toDataURL("image/png").length,
        litPixelSamples: samples.filter((sample) => sample[0] + sample[1] + sample[2] > 12).length,
        pixelSamples: samples
      };
    }
  };
  setActive(document.querySelector("#lapidis")?.classList.contains("is-active") && document.querySelector('[data-lapidis-panel="globe"]')?.hidden === false);
  window.dispatchEvent(new CustomEvent("lapidis-globe-ready", { detail: markerBuild.stats }));
}

export default globeApi;
