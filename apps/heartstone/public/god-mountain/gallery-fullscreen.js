export function bindGalleryFullscreen(button, controlsButton, sidePanel, signal, canEscape) {
  const { documentElement: root, body } = document;
  let expanded = false;
  let controlsOpen = false;
  let pending = false;
  const listen = (node, event, handler) => node.addEventListener(event, handler, { signal });

  function paint() {
    const full = document.fullscreenElement === root || expanded;
    body.classList.toggle('gallery-fullscreen', full);
    body.classList.toggle('gallery-controls-open', full && controlsOpen);
    button.setAttribute('aria-pressed', String(full));
    button.textContent = full ? 'Exit full screen' : 'Full screen';
    sidePanel.inert=full&&!controlsOpen;
    controlsButton.hidden = !full;
    controlsButton.setAttribute('aria-expanded', String(full && controlsOpen));
    controlsButton.textContent = controlsOpen ? 'Hide controls' : 'Show controls';
  }

  async function toggle() {
    if (pending) return;
    pending = true;
    try {
      if (document.fullscreenElement === root) {
        await document.exitFullscreen();
      } else if (expanded) {
        expanded = false;
        controlsOpen = false;
      } else {
        controlsOpen = false;
        try {
          if (document.fullscreenEnabled && root.requestFullscreen) await root.requestFullscreen();
          else expanded = true;
        } catch {
          expanded = true;
        }
      }
    } finally {
      pending = false;
      paint();
    }
  }

  listen(button, 'click', () => void toggle().catch(paint));
  listen(controlsButton, 'click', () => {
    controlsOpen = !controlsOpen;
    paint();
  });
  listen(document, 'fullscreenchange', () => {
    if (!document.fullscreenElement && !expanded) controlsOpen = false;
    paint();
  });
  listen(document, 'keydown', event => {
    if (event.key !== 'Escape' || !expanded || !canEscape()) return;
    event.preventDefault();
    event.stopPropagation();
    if (controlsOpen) controlsOpen = false;
    else expanded = false;
    paint();
    (expanded ? controlsButton : button).focus({preventScroll:true});
  });
  paint();

  return {
    showControls() {
      if (!body.classList.contains('gallery-fullscreen')) return;
      controlsOpen = true;
      paint();
    },
    hideControls() {
      if (!body.classList.contains('gallery-fullscreen')) return;
      controlsOpen = false;
      paint();
      controlsButton.focus({preventScroll:true});
    },
  };
}
