(() => {
  const art = document.querySelector('.deck-hero');
  if (!art) return;
  const hero = art.closest('.deck-intro');
  const heading = hero.querySelector('#headline');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = art.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const count = 36, perSheet = 9, columns = 3;
  const sheetURLs = art.dataset.angles.split(/\s+/).filter(Boolean);
  const sprites = new Array(sheetURLs.length);
  const pending = new Set();
  let activated = false, index = 0, pointer = null;
  let originX = 0, originFrame = 0, dragged = false, auto = null, manual = false;
  function paint() {
    const sprite = sprites[Math.floor(index / perSheet)];
    if (!sprite) return;
    const f = index % perSheet, w = canvas.width, h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(sprite, (f % columns) * w, Math.floor(f / columns) * h, w, h, 0, 0, w, h);
    canvas.hidden = false;
    art.dataset.spun = '';
  }
  function loadSheet(i) {
    if (sprites[i] || pending.has(i) || !sheetURLs[i]) return;
    pending.add(i);
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => { pending.delete(i); sprites[i] = image; paint(); };
    image.onerror = () => { pending.delete(i); };
    image.src = sheetURLs[i];
  }
  function activate() {
    if (activated) return;
    activated = true;
    loadSheet(0);
    sheetURLs.forEach((_, i) => { if (i !== 0) loadSheet(i); });
  }
  function seek(frame) {
    const next = ((frame % count) + count) % count;
    if (next === index) return;
    index = next;
    loadSheet(Math.floor(index / perSheet));
    paint();
  }
  const steps = delta => Math.round(delta / Math.max(6, art.clientWidth / 40));
  function stopAuto() {
    if (auto !== null) { clearInterval(auto); auto = null; }
  }
  function startAuto() {
    if (auto !== null || reducedMotion.matches || document.hidden) return;
    activate();
    auto = setInterval(() => {
      const next = (index + 1) % count, sheet = Math.floor(next / perSheet);
      if (sprites[sheet]) seek(next);
      else loadSheet(sheet);
    }, 150);
  }
  hero.addEventListener('pointermove', event => {
    if (event.pointerType !== 'mouse' || pointer !== null) return;
    const r = heading.getBoundingClientRect();
    const inside = event.clientX >= r.left && event.clientX <= r.right
                && event.clientY >= r.top && event.clientY <= r.bottom;
    if (!inside) { stopAuto(); manual = false; }
    else if (!manual) startAuto();
  });
  hero.addEventListener('pointerleave', () => { stopAuto(); manual = false; });
  window.addEventListener('blur', stopAuto);
  window.addEventListener('scroll', stopAuto, {passive: true});
  document.addEventListener('visibilitychange', stopAuto);
  reducedMotion.addEventListener?.('change', stopAuto);
  function stepBy(delta) {
    stopAuto();
    manual = true;
    activate();
    seek(index + delta);
  }
  hero.querySelectorAll('[data-rotate-step]').forEach(button => {
    button.addEventListener('click', () => stepBy(Number(button.dataset.rotateStep)));
  });
  const hint = hero.querySelector('.rotate-indicator');
  [art, hint].filter(Boolean).forEach(surface => {
    surface.addEventListener('pointerdown', event => {
      if (pointer !== null || !event.isPrimary || event.button !== 0 || event.target.closest('[data-rotate-step]')) return;
      stopAuto();
      pointer = event.pointerId;
      dragged = false;
      originX = event.clientX;
      originFrame = index;
      surface.setPointerCapture(pointer);
    });
    surface.addEventListener('pointermove', event => {
      if (event.pointerId === pointer) {
        if (Math.abs(event.clientX - originX) > 5) dragged = true;
        if (dragged) { manual = true; activate(); seek(originFrame + steps(event.clientX - originX)); }
      }
    });
    for (const type of ['pointerup','lostpointercapture','pointercancel']) {
      surface.addEventListener(type, event => {
        if (event.pointerId === pointer) {
          pointer = null;
        }
      });
    }
  });
  art.addEventListener('keydown', event => {
    if (!['ArrowLeft','ArrowRight','Home'].includes(event.key)) return;
    event.preventDefault();
    stopAuto();
    manual = true;
    activate();
    seek(event.key === 'Home' ? 0 : index + (event.key === 'ArrowLeft' ? -1 : 1));
  });
})();
