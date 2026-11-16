// The caller controls routing and authorization. This adapter acts only on the active standing viewer.
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const pointIdentity = selected => selected ? {code: selected.code, side: selected.side} : null;
const camera = viewer => ({
  position: viewer.camera.position.toArray(),
  target: viewer.controls.target.toArray(),
  up: viewer.camera.up.toArray(),
});
const channels = viewer => [...viewer.channelIds].sort();
const otherStudy = viewer => !!(viewer.selectedStructure || viewer.actionSelection || viewer.mineralSelection ||
  viewer.root.querySelector('[data-b3-region-note]'));
const close = (a, b) => a.length === 3 && b.length === 3 && a.every((value, i) =>
  Number.isFinite(value) && Number.isFinite(b[i]) && Math.abs(value - b[i]) < 1e-8);
const isReady = viewer => !!viewer && !viewer.disposed && viewer.ready && viewer.active;
const snapshot = viewer => ({point: pointIdentity(viewer.selected), side: viewer.side, channels: channels(viewer), camera: camera(viewer),
  markerMode: viewer.markerMode, guideHighlights: [...(viewer.guidePointHighlights || [])],
  guideCards: [...viewer.root.querySelectorAll('[data-b3-guide-card]')].map(card => card.dataset.b3GuideCard),
  cameraHistory: viewer.previous.map(item => ({position: [...item.position], target: [...item.target], up: [...item.up]})),
  otherStudy: otherStudy(viewer)});

function restore(viewer, before) {
  viewer.select(before.point.code, before.point.side, {focus: false, notifyStudy: false});
  viewer.side = before.side;
  const sideControl = viewer.root.querySelector('[data-b3-side]');
  if (sideControl) sideControl.value = before.side;
  viewer.channelIds = new Set(before.channels);
  viewer.markerMode = before.markerMode;
  viewer.guidePointHighlights = new Set(before.guideHighlights);
  if (before.guideHighlights.length) {
    const points = before.guideHighlights.map(key => viewer.points.find(p => p.code + ':' + p.side === key));
    if (points.some(point => !point)) throw Error('The previous Body point group is unavailable.');
    showGuideCards(viewer, points);
  }
  const markerControl = viewer.root.querySelector('[data-b3-markers]');
  if (markerControl) markerControl.value = before.markerMode;
  viewer.root.querySelectorAll('[data-b3-channel]').forEach(control => {control.checked = viewer.channelIds.has(control.dataset.b3Channel);});
  viewer.rebuildOverlays();
  viewer.restore(before.camera);
  viewer.previous = before.cameraHistory.map(item => ({position: [...item.position], target: [...item.target], up: [...item.up]}));
  return same(snapshot(viewer), before);
}

function showGuideCards(viewer, points) {
  const notes = viewer.root.querySelector('[data-b3-notes]');
  if (!notes) throw Error('The Body study panel is unavailable.');
  notes.querySelector('[data-b3-guide-group]')?.remove();
  const document = notes.ownerDocument;
  const section = document.createElement('section');
  section.dataset.b3GuideGroup = '';
  const heading = document.createElement('h4');
  heading.textContent = 'Svobo-Guide · selected points';
  section.append(heading);
  for (const point of points) {
    const card = document.createElement('article');
    card.className = 'b3-guide-point-card';
    card.dataset.b3GuideCard = point.code + ':' + point.side;
    const title = document.createElement('strong');
    title.textContent = point.code + ' · ' + (point.englishName || point.name || point.code) + ' · ' + point.side;
    const location = document.createElement('p');
    location.textContent = point.location || 'Location description unavailable.';
    card.append(title, location);
    section.append(card);
  }
  notes.prepend(section);
}

export function createGuidePointAction({getViewer, validTarget}) {
  let pending = false;
  let last = null;

  return {
    async focusGroup(target) {
      if (pending) return {status: 'busy', reason: 'Another Body action is running.'};
      if (!target || target.kind !== 'point-group' || !Array.isArray(target.ids) || target.ids.length < 2 || target.ids.length > 6 ||
          new Set(target.ids).size !== target.ids.length || target.ids.some(id => typeof id !== 'string') ||
          !['left', 'right'].includes(target.side)) {
        return {status: 'invalid', reason: 'Choose two to six distinct named points on one side.'};
      }
      const viewer = getViewer();
      if (!isReady(viewer)) return {status: 'unavailable', reason: 'Open the standing 3D Body first.'};
      if (!viewer.selected || otherStudy(viewer)) return {status: 'unavailable', reason: 'Return to a point study before changing the selected points.'};
      const before = snapshot(viewer);
      pending = true;
      let changed = false;
      try {
        const valid = await Promise.all(target.ids.map(id => validTarget({kind:'point',id,side:target.side})));
        if (!valid.every(Boolean)) return {status:'invalid',reason:'At least one point is absent from the Body directory.'};
        if (getViewer() !== viewer || !isReady(viewer) || !same(snapshot(viewer),before)) return {status:'stale',reason:'The Body changed while the request was checked.'};
        const points = target.ids.map(id => viewer.points?.find(p => p.code === id && p.side === target.side));
        if (points.some(p => !p?.registration?.valid || !p.position?.toArray)) return {status:'unavailable',reason:'At least one point has no registered position on that side.'};
        if (points.some(p => p.channel !== points[0].channel)) return {status:'invalid',reason:'Choose points from the same meridian.'};
        last = null;
        changed = true;
        viewer.select(points[0].code, target.side, {focus:false,notifyStudy:false});
        viewer.markerMode = 'channel';
        const control = viewer.root.querySelector('[data-b3-markers]');
        if (control) control.value = 'channel';
        viewer.guidePointHighlights = new Set(points.map(p => p.code + ':' + p.side));
        viewer.rebuildOverlays();
        showGuideCards(viewer, points);
        const expected = points.reduce((a,p) => {const x=p.position.toArray();return a.map((v,i)=>v+x[i]);}, [0,0,0]).map(v=>v/points.length);
        // frameGuidePoints uses the bounding-box midpoint, not the arithmetic centroid.
        const coords = points.map(p=>p.position.toArray());
        for (let i=0;i<3;i++) expected[i] = (Math.min(...coords.map(p=>p[i])) + Math.max(...coords.map(p=>p[i])))/2;
        viewer.frameGuidePoints(points);
        const after = snapshot(viewer);
        const markers = new Set((viewer.markerRecords || []).map(p=>p.code+':'+p.side));
        if (after.point?.code !== points[0].code || after.point.side !== target.side || !close(after.camera.target, expected) || points.some(p=>!markers.has(p.code+':'+p.side)) || !same(after.guideCards, points.map(p=>p.code+':'+p.side))) {
          restore(viewer,before);
          return {status:'failed',reason:'The viewer did not prepare the requested points and camera.'};
        }
        last={viewer,before,after};
        return {status:'completed',target:{...target,ids:[...target.ids]},previousPoint:before.point,focused:true,
          points:points.map(p=>({id:p.code,side:p.side,englishName:p.englishName||p.name||p.code,location:p.location||''})),
          visibility:'Markers are prepared; anatomy and viewpoint can occlude a point.'};
      } catch (error) {
        if (changed && getViewer() === viewer && isReady(viewer)) {try {restore(viewer,before);} catch (restoreError) {}}
        last=null;
        return {status:'failed',reason:'The Body point group could not be opened.'};
      } finally {pending=false;}
    },
    async focus(target) {
      if (pending) return {status: 'busy', reason: 'Another Body action is running.'};
      if (!target || target.kind !== 'point' || typeof target.id !== 'string' ||
          !['left', 'right'].includes(target.side)) {
        return {status: 'invalid', reason: 'Choose a named point and left or right side.'};
      }
      const viewer = getViewer();
      if (!isReady(viewer)) return {status: 'unavailable', reason: 'Open the standing 3D Body first.'};
      if (!viewer.selected || otherStudy(viewer)) {
        return {status: 'unavailable', reason: 'Return to a point study before changing the selected point.'};
      }
      const before = snapshot(viewer);
      pending = true;
      let changed = false;
      try {
        if (!await validTarget(target)) return {status: 'invalid', reason: 'This point is not in the current Body directory.'};
        if (getViewer() !== viewer || !isReady(viewer) || !same(snapshot(viewer), before)) {
          return {status: 'stale', reason: 'The Body changed while the request was being checked.'};
        }
        const point = viewer.points?.find(p => p.code === target.id && p.side === target.side);
        if (!point?.registration?.valid) return {status: 'unavailable', reason: 'This point has no visible registered position on that side.'};
        last = null;
        changed = true;
        viewer.select(target.id, target.side, {focus: true, notifyStudy: false});
        const after = snapshot(viewer);
        const position = point.position?.toArray?.() || [];
        if (after.point?.code !== target.id || after.point.side !== target.side || !close(after.camera.target, position)) {
          restore(viewer, before);
          return {status: 'failed', reason: 'The viewer did not select and focus the requested point.'};
        }
        last = {viewer, before, after};
        return {status: 'completed', target: {...target}, previousPoint: before.point, focused: true};
      } catch (error) {
        if (changed && getViewer() === viewer && isReady(viewer)) {
          try { restore(viewer, before); } catch (restoreError) { /* Report failure if rollback is unavailable. */ }
        }
        last = null;
        return {status: 'failed', reason: 'The Body request could not be completed.'};
      } finally {
        pending = false;
      }
    },
    undo() {
      if (pending) return {status: 'busy', reason: 'Another Body action is running.'};
      if (!last) return {status: 'unavailable', reason: 'No Guide Body selection is available to undo.'};
      const {viewer, before, after} = last;
      last = null;
      if (getViewer() !== viewer || !isReady(viewer) || !same(snapshot(viewer), after)) {
        return {status: 'stale', reason: 'The Body changed after this action; your current view was kept.'};
      }
      try {
        const restored = restore(viewer, before);
        return {status: restored ? 'completed' : 'failed', target: before.point};
      } catch (error) {
        return {status: 'failed', reason: 'The previous Body view could not be restored.'};
      }
    },
  };
}
