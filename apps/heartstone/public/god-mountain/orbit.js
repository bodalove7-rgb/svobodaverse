import { cameraBoundary } from './room-layout.js';

const turn = Math.PI * 2;
const vertical = Math.PI / 2;
export const walkPitch=.27;
export const suitPitch=.065;
export const zoomBounds={min:30,max:420};

export function wrapAngle(angle) {
  return ((angle % turn) + turn) % turn;
}

export function clampPitch(pitch) {
  return Math.max(-vertical,Math.min(vertical,pitch));
}

export function placeCamera(camera, target, position, yaw, pitch, studyView, rotunda=false, onMountain=false) {
  const dx=Math.sin(yaw);
  const dz=-Math.cos(yaw);
  const elevation=Math.max(-.22,Math.min(.98,pitch));
  const radius=(studyView?3.5:4.35)*Math.cos(elevation);
  const outward=position.x*dx+position.z*dz;
  const remaining=cameraBoundary**2-position.x**2-position.z**2;
  const rim=-outward+Math.sqrt(Math.max(0,outward**2+remaining));
  const distance=onMountain?radius:Math.min(radius,rim);
  const x=position.x+dx*distance,z=position.z+dz*distance;
  const minY=rotunda&&x*x+z*z<.97**2?1.81:.44;
  const height=Math.max(minY,(studyView?1.0:1.18)+radius*Math.tan(elevation));
  const y=position.y+height;
  camera.position.set(x,y,z);

  const lead=studyView?0:.95;
  const restingPitch=Math.atan2(height-(studyView?.94:1.35),distance+lead);
  const boundary=pitch<0?-.18:.70;
  const blend=Math.max(0,Math.min(1,(pitch-boundary)/(Math.sign(boundary)*vertical-boundary)));
  const lookPitch=restingPitch+(Math.sign(boundary)*vertical-restingPitch)*blend;
  const cos=Math.cos(lookPitch),sin=Math.sin(lookPitch);
  camera.up.set(-dx*sin,cos,-dz*sin);
  target.set(x-dx*cos,y-sin,z-dz*cos);
  camera.lookAt(target);
  return lookPitch;
}

export function bindViewportDrag(canvas, signal, change, zoomControl) {
  const active = new Map();
  let drag = null;
  let pinch = null;
  let pinched = false;
  let ignoreClick = false;
  const listen = (event, handler) => canvas.addEventListener(event, handler, { signal });
  const location = event => ({ x: event.clientX, y: event.clientY, type: event.pointerType });
  function pinchDistance(ids) {
    const [a, b] = ids.map(id => active.get(id));
    return Math.hypot(a.x-b.x, a.y-b.y);
  }

  listen('pointerdown', event => {
    if (event.button !== 0 || (event.pointerType !== 'touch' && !event.isPrimary)) return;
    if (!active.size) {
      ignoreClick = false;
      pinched = false;
      drag = { id:event.pointerId, x:event.clientX, y:event.clientY, moved:false, body:event.shiftKey };
    }
    canvas.focus({ preventScroll:true });
    canvas.setPointerCapture(event.pointerId);
    active.set(event.pointerId, location(event));
    if (!zoomControl || pinch || pinched) return;
    const touches = [...active].filter(([, pointer]) => pointer.type === 'touch').map(([id]) => id);
    if (touches.length < 2) return;
    const ids = touches.slice(0, 2);
    pinch = { ids, distance:Math.max(8, pinchDistance(ids)), zoom:zoomControl.read() };
    ignoreClick = true;
    pinched = true;
    drag = null;
    canvas.classList.remove('dragging');
  });

  listen('pointermove', event => {
    if (!active.has(event.pointerId)) return;
    active.set(event.pointerId, location(event));
    if (pinch?.ids.includes(event.pointerId)) {
      zoomControl.write(pinch.zoom * pinchDistance(pinch.ids) / pinch.distance);
      return;
    }
    if (drag?.id !== event.pointerId) return;
    const dx = event.clientX-drag.x, dy = event.clientY-drag.y;
    if (!drag.moved && Math.hypot(dx,dy) < 5) return;
    drag.moved = true;
    canvas.classList.add('dragging');
    change(dx,dy,drag.body);
    drag.x = event.clientX;
    drag.y = event.clientY;
  });

  function finish(event) {
    if (!active.delete(event.pointerId)) return;
    if (pinch?.ids.includes(event.pointerId)) pinch = null;
    if (drag?.id === event.pointerId) {
      ignoreClick = drag.moved || event.type !== 'pointerup';
      drag = null;
      canvas.classList.remove('dragging');
    }
  }
  listen('pointerup', finish);
  listen('pointercancel', finish);
  listen('lostpointercapture', finish);
  return () => ignoreClick;
}
