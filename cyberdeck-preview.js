(() => {
  const art = document.querySelector('.deck-hero');
  if (!art) return;
  const hero = art.closest('.deck-intro');
  const heading = hero.querySelector('#headline');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const canvas = art.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const count = 16;
  let loaded = false, loading = false, sprite, index = 0, pointer = null;
  let originX = 0, originFrame = 0, dragged = false, auto = null, manual = false;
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
  function stopAuto() {
    if (auto !== null) { clearInterval(auto); auto = null; }
  }
  function startAuto() {
    if (auto !== null || reducedMotion.matches || document.hidden) return;
    activate();
    auto = setInterval(() => { if (loaded) seek(index + 1); }, 340);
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
  art.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    stopAuto();
    pointer = event.pointerId;
    dragged = false;
    originX = event.clientX;
    originFrame = index;
    art.setPointerCapture(pointer);
  });
  art.addEventListener('pointermove', event => {
    if (event.pointerId === pointer) {
      if (Math.abs(event.clientX - originX) > 5) dragged = true;
      if (dragged) { manual = true; activate(); seek(originFrame + steps(event.clientX - originX)); }
    }
  });
  for (const type of ['pointerup','lostpointercapture','pointercancel']) {
    art.addEventListener(type, event => {
      if (event.pointerId === pointer) {
        pointer = null;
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
    stopAuto();
    manual = true;
    activate();
    seek(event.key === 'Home' ? 0 : index + (event.key === 'ArrowLeft' ? -1 : 1));
  });
})();
