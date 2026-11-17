import { bindViewportDrag } from './orbit.js';
import { addSpecimenReferences } from './temple-art.js';

const quartzReference = 'https://www.handbookofmineralogy.org/pdfs/quartz.pdf';
const records = new Map([
  ['Clear Quartz', {
    formula: 'SiO₂', system: 'Trigonal', hardness: '7', habit: 'Six-sided prism with a pointed termination',
    rgb: [151, 209, 235], kind: 'quartz', source: quartzReference,
  }],
  ['Amethyst', {
    formula: 'SiO₂', system: 'Trigonal', hardness: '7', habit: 'Violet quartz with the same prism habit',
    rgb: [169, 111, 246], kind: 'quartz', source: 'https://www.gia.edu/amethyst',
  }],
  ['Fluorite', {
    formula: 'CaF₂', system: 'Cubic', hardness: '4', habit: 'Cubic habit shown. Fluorite can also form octahedra.',
    rgb: [89, 219, 185], kind: 'cube', source: 'https://www.handbookofmineralogy.org/pdfs/fluorite.pdf',
  }],
]);

const defaultPose = { yaw: -.48, pitch: .32, zoom: 100 };
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const turnY = ([x, y, z], theta) => [x*Math.cos(theta) + z*Math.sin(theta), y, z*Math.cos(theta) - x*Math.sin(theta)];
const turnX = ([x, y, z], theta) => [x, y*Math.cos(theta) - z*Math.sin(theta), z*Math.cos(theta) + y*Math.sin(theta)];

function prism(radius, height, base, tilt) {
  const ring = (y, r) => Array.from({ length: 6 }, (_, i) => {
    const angle = i * Math.PI / 3;
    return [r*Math.cos(angle), y, r*Math.sin(angle)];
  });
  const foot = ring(0, radius*.92);
  const shoulder = ring(height*.72, radius);
  const tip = [.11*radius, height, -.14*radius];
  const faces = [foot];
  for (let i = 0; i < 6; i++) {
    const next = (i + 1) % 6;
    faces.push([foot[i], shoulder[i], shoulder[next], foot[next]]);
    faces.push([shoulder[i], tip, shoulder[next]]);
  }
  return faces.map(face => face.map(point => turnX(point, tilt).map((n, i) => n + base[i])));
}

function cube(size, center, turn) {
  const a = size / 2;
  const vertices = [[-a,-a,-a],[a,-a,-a],[a,a,-a],[-a,a,-a],
    [-a,-a,a],[a,-a,a],[a,a,a],[-a,a,a]];
  const sides = [[0,3,2,1],[4,5,6,7],[0,1,5,4],[1,2,6,5],[2,3,7,6],[3,0,4,7]];
  return sides.map(side => side.map(i => turnY(vertices[i], turn).map((n, axis) => n + center[axis])));
}

const models = {
  quartz: [
    ...prism(.60, 2.48, [.02,-1.25,0], .04),
    ...prism(.39, 1.38, [-.47,-1.24,.28], -.28).map(face => face.map(([x,y,z]) => [x-(y+1.24)*.19,y,z])),
    ...prism(.33, 1.12, [.45,-1.24,.41], .32).map(face => face.map(([x,y,z]) => [x+(y+1.24)*.24,y,z])),
  ],
  cube: [
    ...cube(1.44, [.10,.27,.02], -.26),
    ...cube(.86, [-.66,-.47,.37], .04),
    ...cube(.69, [.62,-.53,.64], -.50),
  ],
};

function faceNormal([a, b, c]) {
  const [ux,uy,uz] = b.map((n, i) => n - a[i]);
  const [vx,vy,vz] = c.map((n, i) => n - a[i]);
  const x = uy*vz - uz*vy;
  const y = uz*vx - ux*vz;
  const z = ux*vy - uy*vx;
  const length = Math.hypot(x, y, z);
  return [x/length, y/length, z/length];
}

function paint(ctx, width, height, record, pose, outlines) {
  const centerX = width/2;
  const centerY = height*.49;
  const scale = Math.min(width, height)*.28*pose.zoom/100;
  const backdrop = ctx.createRadialGradient(width*.49, height*.45, 2, centerX, centerY, Math.max(width, height)*.63);
  backdrop.addColorStop(0, '#203752');
  backdrop.addColorStop(.63, '#101f35');
  backdrop.addColorStop(1, '#071220');
  ctx.fillStyle = backdrop;
  ctx.fillRect(0, 0, width, height);
  const rings = Math.min(width, height)*.115;
  ctx.lineWidth = 1;
  ctx.strokeStyle = 'rgba(158,198,226,.12)';
  for (let i = 1; i <= 3; i++) {
    ctx.beginPath();
    ctx.arc(centerX, centerY, rings*i, 0, Math.PI*2);
    ctx.stroke();
  }
  const cameraDistance = 6;
  const faces = models[record.kind].map(face => {
    const points = face.map(point => turnX(turnY(point, pose.yaw), pose.pitch));
    const normal = faceNormal(points);
    const [x,y,z] = points[0];
    const facing = normal[0]*-x + normal[1]*-y + normal[2]*(cameraDistance-z);
    return { points, normal, facing, depth: points.reduce((sum, point) => sum+point[2], 0)/points.length };
  }).filter(face => face.facing > 0).sort((a, b) => a.depth - b.depth);
  for (const { points, normal } of faces) {
    const projected = points.map(([x,y,z]) => {
      const magnification = scale * cameraDistance/(cameraDistance-z);
      return [centerX+x*magnification, centerY-y*magnification];
    });
    const light = Math.max(0, -.48*normal[0] + .63*normal[1] + .56*normal[2]);
    const mid = .51 + .48*light;
    const [r,g,b] = record.rgb;
    const tone = (base, pearl) => 'rgb(' + [r,g,b].map(n => Math.round(clamp(base*n+pearl, 0, 255))).join(',') + ')';
    const [first, second, third] = projected;
    const sheen = ctx.createLinearGradient(first[0], first[1], (second[0]+third[0])/2, (second[1]+third[1])/2);
    sheen.addColorStop(0, tone(mid*.66, 11));
    sheen.addColorStop(.34, tone(mid, light*53+10));
    sheen.addColorStop(.48, tone(mid*.79, light*24+8));
    sheen.addColorStop(.55, tone(mid*1.13, light*76+24));
    sheen.addColorStop(.65, tone(mid*.92, light*40+13));
    sheen.addColorStop(1, tone(mid*.71, 7));
    ctx.beginPath();
    for (const [i, [x,y]] of projected.entries()) {
      if (i === 0) ctx.moveTo(x,y);
      else ctx.lineTo(x,y);
    }
    ctx.closePath();
    ctx.fillStyle = sheen;
    ctx.fill();
    if (!outlines && points.length===4) {
      // Draw faint growth bands along the face so they turn with the specimen.
      const [a,b,c,d] = projected;
      ctx.save();
      ctx.clip();
      for (let band=1; band<15; band++) {
        const fraction=(band+.28*Math.sin(band*2.4))/15;
        ctx.beginPath();
        ctx.moveTo(a[0]+(b[0]-a[0])*fraction,a[1]+(b[1]-a[1])*fraction);
        ctx.lineTo(d[0]+(c[0]-d[0])*fraction,d[1]+(c[1]-d[1])*fraction);
        ctx.strokeStyle=band%4===0?'rgba(226,246,255,.22)':'rgba(6,20,42,.11)';
        ctx.lineWidth=band%4===0?1.4:.65;
        ctx.stroke();
      }
      ctx.restore();
      ctx.beginPath();
      ctx.moveTo(...a);
      ctx.lineTo(...b);
      ctx.lineTo(...c);
      ctx.lineTo(...d);
      ctx.closePath();
    }
    ctx.strokeStyle = outlines ? '#f6fcff' : 'rgba(231,248,255,.44)';
    ctx.lineWidth = outlines ? 1.65 : .65;
    ctx.stroke();
  }
}

export function bindSpecimenBench(dialog, signal, onVisibility) {
  const on = (node, event, handler, options) => node.addEventListener(event, handler, { signal, ...options });
  const linked = dialog.querySelector('#bench-link');
  const outlines = dialog.querySelector('#bench-facets');
  const comparison = dialog.querySelector('.bench-comparison');
  const holder = dialog.querySelector('.bench-panes');
  const template = dialog.querySelector('#bench-pane');
  const choices = [...records.keys()];
  const panes = ['Specimen', 'Compare with'].map(label => {
    const root = template.content.firstElementChild.cloneNode(true);
    const select = root.querySelector('select');
    root.querySelector('.bench-label span').textContent = label;
    for (const name of choices) select.add(new Option(name, name));
    const canvas = root.querySelector('canvas');
    const zoom = root.querySelector('input');
    zoom.setAttribute('aria-label', label + ' zoom');
    holder.append(root);
    return {
      root, select, canvas, zoom, ctx: canvas.getContext('2d'), output: root.querySelector('output'),
      facts: root.querySelectorAll('dd'), pose: { ...defaultPose },
    };
  });

  function render(pane) {
    if (!dialog.open || !pane.ctx) return;
    const { width, height } = pane.canvas.getBoundingClientRect();
    if (!width || !height) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(width*ratio);
    const pixelHeight = Math.round(height*ratio);
    if (pane.canvas.width !== pixelWidth) pane.canvas.width = pixelWidth;
    if (pane.canvas.height !== pixelHeight) pane.canvas.height = pixelHeight;
    pane.ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    paint(pane.ctx, width, height, records.get(pane.select.value), pane.pose, outlines.checked);
  }

  function readout(pane) {
    const name = pane.select.value;
    const record = records.get(name);
    pane.canvas.setAttribute('aria-label', 'Rotate ' + name + ' 3D model');
    for (const [i, value] of [record.formula, record.system, record.hardness].entries()) {
      pane.facts[i].textContent = value;
    }
    pane.root.querySelector('.bench-habit').textContent = record.habit;
    pane.root.querySelector('a').href = record.source;
    const references=pane.root.querySelector('.bench-references');
    references.replaceChildren();
    addSpecimenReferences(references,name,signal);
  }

  function updateComparison() {
    const [first, second] = panes.map(pane => pane.select.value);
    if (first === second) comparison.textContent = 'Both views show the same mineral. Rotate them independently to compare angles.';
    else if ([first, second].includes('Fluorite')) {
      comparison.textContent = 'Compare the square faces of the fluorite cube with the six sides of the quartz prism. The models show representative crystal habits.';
    } else comparison.textContent = 'Clear Quartz and Amethyst have the same formula and crystal system. Compare their color and matching six-sided habit.';
  }

  function syncRotation(pane) {
    if (linked.checked) {
      for (const other of panes) {
        if (other === pane) continue;
        other.pose.yaw = pane.pose.yaw;
        other.pose.pitch = pane.pose.pitch;
        render(other);
      }
    }
    render(pane);
  }

  function rotate(pane, dx, dy) {
    pane.pose.yaw = (pane.pose.yaw + dx) % (Math.PI*2);
    pane.pose.pitch = clamp(pane.pose.pitch + dy, -Math.PI/2, Math.PI/2);
    syncRotation(pane);
  }

  function setZoom(pane, value) {
    pane.pose.zoom = clamp(Math.round(value/5)*5, Number(pane.zoom.min), Number(pane.zoom.max));
    pane.zoom.value = pane.pose.zoom;
    pane.output.value = pane.pose.zoom + '%';
    render(pane);
  }

  for (const pane of panes) {
    on(pane.select, 'change', () => {
      readout(pane);
      updateComparison();
      render(pane);
    });
    on(pane.zoom, 'input', () => setZoom(pane, Number(pane.zoom.value)));
    on(pane.root.querySelector('button'), 'click', () => {
      Object.assign(pane.pose, defaultPose);
      setZoom(pane, defaultPose.zoom);
      syncRotation(pane);
    });
    bindViewportDrag(pane.canvas, signal, (dx,dy)=>rotate(pane,dx*.013,dy*.013), {
      read:()=>pane.pose.zoom,
      write:value=>setZoom(pane,value),
    });
    on(pane.canvas, 'wheel', event => {
      if (!event.deltaY || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      setZoom(pane, pane.pose.zoom - Math.sign(event.deltaY)*10);
    }, { passive: false });
    const directions = { ArrowLeft: [-.15,0], ArrowRight: [.15,0], ArrowUp: [0,-.15], ArrowDown: [0,.15] };
    on(pane.canvas, 'keydown', event => {
      const turn = directions[event.key];
      if (!Array.isArray(turn) || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      rotate(pane, ...turn);
    });
  }

  const observer = new ResizeObserver(() => panes.forEach(render));
  on(linked, 'change', () => syncRotation(panes[0]));
  on(outlines, 'change', () => panes.forEach(render));
  on(dialog, 'close', () => {
    observer.disconnect();
    onVisibility(false);
  });
  signal.addEventListener('abort', () => observer.disconnect(), { once: true });

  return {
    get visible() { return dialog.open; },
    has: name => records.has(name),
    open(name) {
      if (!records.has(name) || dialog.open) return;
      panes[0].select.value = name;
      panes[1].select.value = name === 'Clear Quartz' ? 'Amethyst' : 'Clear Quartz';
      dialog.showModal();
      dialog.scrollTop = 0;
      onVisibility(true);
      for (const pane of panes) {
        Object.assign(pane.pose, defaultPose);
        readout(pane);
        setZoom(pane, defaultPose.zoom);
        observer.observe(pane.canvas);
      }
      updateComparison();
    },
  };
}
