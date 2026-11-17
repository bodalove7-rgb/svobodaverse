import * as T from './vendor/three.module.min.js';

export const rotundaUrl = './art/gemini-lotus-rotunda.webp';
export function makeStone() {
  const canvas = document.createElement('canvas');
  const size = 384;
  canvas.width = canvas.height = size;
  const context = canvas.getContext('2d');
  const pixels = context.createImageData(size, size);
  function value(x, y, grid) {
    return (((Math.imul(x, 1812433253) ^ Math.imul(y, 117362681) ^ grid) >>> 0) % 521) / 520;
  }
  function noise(x, y, grid) {
    const ix = Math.floor(x), iy = Math.floor(y);
    let fx = x - ix, fy = y - iy;
    fx *= fx * (3 - 2 * fx);
    fy *= fy * (3 - 2 * fy);
    const a = T.MathUtils.lerp(value(ix,iy,grid),value(ix+1,iy,grid),fx);
    const b = T.MathUtils.lerp(value(ix,iy+1,grid),value(ix+1,iy+1,grid),fx);
    return T.MathUtils.lerp(a,b,fy);
  }
  for (let y=0; y<size; y++) for (let x=0; x<size; x++) {
    const u = x / size, v = y / size;
    const cloudy = noise(u*5,v*5,36) - .5;
    const eddies = noise(u*4,v*5,83)*.74 + noise(u*9,v*13,11)*.19;
    const flow = u*.75 - v*.30 + eddies;
    const major = Math.exp(-((flow - .77)**2) / .00021);
    const wisps = Math.exp(-((flow - .798 + .025*noise(u*14,v*15,19))**2) / .000074);
    const grain = value(x,y,163) - .5;
    const base = 237 + cloudy*21 + grain*5 - major*26 - wisps*15;
    const i = (y*size+x)*4;
    pixels.data[i] = base+1;
    pixels.data[i+1] = base-2;
    pixels.data[i+2] = base-7-major*2;
    pixels.data[i+3] = 255;
  }
  context.putImageData(pixels, 0, 0);
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
}

export function daylightReflection() {
  const canvas = document.createElement('canvas');
  canvas.width = 128; canvas.height = 64;
  const context = canvas.getContext('2d');
  const horizon = context.createLinearGradient(0, 2, 0, 64);
  horizon.addColorStop(0, '#719bc6');
  horizon.addColorStop(.48, '#e2eaf2');
  horizon.addColorStop(.64, '#bcae9a');
  horizon.addColorStop(1, '#605a51');
  context.fillStyle = horizon;
  context.fillRect(0, 0, 128, 64);
  context.fillStyle = '#fffff5';
  for (let i = 19; i <= 49; i += 5) context.fillRect(i, 10, 2.7, 14);
  context.fillRect(17, 16, 37, 2);
  const texture = new T.CanvasTexture(canvas);
  texture.mapping = T.EquirectangularReflectionMapping;
  texture.colorSpace = T.SRGBColorSpace;
  return texture;
}

export function contactShadows() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(32, 32, 2, 32, 32, 31);
  gradient.addColorStop(0, 'rgba(29,30,34,.43)');
  gradient.addColorStop(.56, 'rgba(27,31,34,.21)');
  gradient.addColorStop(1, 'rgba(27,31,34,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, 64, 64);
  const map = new T.CanvasTexture(canvas);
  const material = new T.MeshBasicMaterial({ map, transparent:true, depthWrite:false, toneMapped:false });
  const geometry = new T.PlaneGeometry(1, 1);
  return function shadow(x, z, w, depth) {
    const item = new T.Mesh(geometry, material);
    item.name = 'Contact shadow';
    item.rotation.x = -Math.PI / 2;
    item.position.set(x, .005, z);
    item.scale.set(w, depth, 1);
    return item;
  };
}

export function bindPhotoStudy(stage, life, onChange) {
  const figure = stage.querySelector('.photo-study');
  const img = figure.querySelector('img');
  const open = document.querySelector('#reference');
  const close = figure.querySelector('button');
  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const listener = { signal: life.signal };
  const reset = () => { img.style.setProperty('--px','0px'); img.style.setProperty('--py','0px'); };
  const change = visible => {
    figure.hidden = !visible;
    open.setAttribute('aria-expanded', String(visible));
    reset();
    onChange(visible);
    if (visible) close.focus();
    else open.focus();
  };
  img.src = rotundaUrl;
  open.addEventListener('click', () => change(true), listener);
  close.addEventListener('click', () => change(false), listener);
  figure.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); change(false); } }, listener);
  figure.addEventListener('pointerleave', reset, listener);
  figure.addEventListener('pointermove', e => {
    if (media.matches || e.pointerType === 'touch') return;
    const bounds = figure.getBoundingClientRect();
    img.style.setProperty('--px', `${(e.clientX - bounds.x - bounds.width / 2) / Math.max(1, bounds.width) * 34}px`);
    img.style.setProperty('--py', `${(e.clientY - bounds.y - bounds.height / 2) / Math.max(1, bounds.height) * 23}px`);
  }, listener);
}
