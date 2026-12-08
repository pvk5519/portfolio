(() => {
  const deck = document.querySelector('#cyberdeck-preview');
  if (!deck) return;
  const stage = deck.querySelector('[data-deck-stage]');
  const controls = deck.querySelector('[data-deck-controls]');
  const parts = [...deck.querySelectorAll('[data-deck-part]')];
  const note = deck.querySelector('[data-deck-note]');
  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  let x = 10, y = -15, pointer = null, lastX = 0, lastY = 0;
  function draw() {
    stage.style.setProperty('--deck-x', x + 'deg');
    stage.style.setProperty('--deck-y', y + 'deg');
  }
  function select(part) {
    deck.dataset.activePart = part.dataset.deckPart;
    parts.forEach(button => button.setAttribute('aria-pressed', String(button === part)));
    note.textContent = part.dataset.note;
  }
  stage.addEventListener('pointerdown', event => {
    if (pointer !== null || !event.isPrimary || event.button !== 0) return;
    pointer = event.pointerId;
    lastX = event.clientX;
    lastY = event.clientY;
    stage.setPointerCapture(pointer);
  });
  stage.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer) return;
    y = clamp(y + (event.clientX - lastX) * .45, -54, 54);
    x = clamp(x - (event.clientY - lastY) * .32, -28, 35);
    lastX = event.clientX;
    lastY = event.clientY;
    draw();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(type => {
    stage.addEventListener(type, event => {
      if (event.pointerId === pointer) pointer = null;
    });
  });
  controls.addEventListener('click', event => {
    const rotate = event.target.closest('[data-deck-rotate]');
    const part = event.target.closest('[data-deck-part]');
    if (rotate) {
      const value = rotate.dataset.deckRotate;
      if (value === 'reset') { x = 10; y = -15; }
      else { y = clamp(y + Number(value), -54, 54); }
      draw();
    }
    if (part) select(part);
  });
  select(parts[0]);
  deck.dataset.ready = '';
  controls.hidden = false;
})();
