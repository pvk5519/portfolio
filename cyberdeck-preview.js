(() => {
  const art = document.querySelector('.deck-hero');
  if (!art) return;
  const canvas = art.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const count = 16;
  let loaded = false, loading = false, sprite, index = 0, pointer = null;
  let originX = 0, originFrame = 0, dragged = false, hoverX = null, hoverFrame = 0;
  function paint() {
    if (!loaded) return;
    const w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(sprite, (index % 4) * w, Math.floor(index / 4) * h, w, h, 0, 0, w, h);
    canvas.hidden = false;
    art.dataset.spun = '';
  }
  function activate() {
    if (loading) return;
    loading = true;
    sprite = new Image();
    sprite.onload = () => { loaded = true; paint(); };
    sprite.onerror = () => { loading = false; };
    sprite.src = art.dataset.angles;
  }
  function seek(frame) {
    const next = ((frame % count) + count) % count;
    if (next === index) return;
    index = next;
    paint();
  }
  const steps = delta => Math.round(delta / Math.max(8, art.clientWidth / 22));
  art.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse') return;
    hoverX = event.clientX;
    hoverFrame = index;
  });
  art.addEventListener('pointerleave', () => { hoverX = null; });
  art.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    pointer = event.pointerId;
    dragged = false;
    originX = event.clientX;
    originFrame = index;
    art.setPointerCapture(pointer);
  });
  art.addEventListener('pointermove', event => {
    if (event.pointerId === pointer) {
      if (Math.abs(event.clientX - originX) > 5) dragged = true;
      if (dragged) { activate(); seek(originFrame + steps(event.clientX - originX)); }
    } else if (pointer === null && hoverX !== null && event.pointerType === 'mouse'
               && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const dx = event.clientX - hoverX;
      if (Math.abs(dx) > 5) { activate(); seek(hoverFrame + steps(dx)); }
    }
  });
  for (const type of ['pointerup','lostpointercapture','pointercancel']) {
    art.addEventListener(type, event => {
      if (event.pointerId === pointer) {
        pointer = null;
        if (event.pointerType === 'mouse') { hoverX = event.clientX; hoverFrame = index; }
      }
    });
  }
  art.addEventListener('click', event => {
    if (dragged && event.detail !== 0) event.preventDefault();
    dragged = false;
  });
  art.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home'].includes(event.key)) return;
    event.preventDefault();
    activate();
    seek(event.key === 'Home' ? 0 : index + (event.key === 'ArrowLeft' ? -1 : 1));
  });
})();
