// A small tilted felt nib. The damp rim, broken fibres at the edge and
// translucent centre let ink accumulate naturally as the pen moves.
function makeNib() {
  const nib = document.createElement('canvas');
  nib.width = nib.height = 32;
  const ctx = nib.getContext('2d')!;
  const pixels = ctx.createImageData(32, 32);
  for (let i = 0; i < 32 * 32; i++) {
    const x = (i % 32 - 15.5) / 16;
    const y = (Math.floor(i / 32) - 15.5) / 16;
    const r = Math.hypot(.87 * x - .5 * y, 1.18 * (.5 * x + .87 * y));
    const edge = Math.max(0, Math.min(1, (.86 - r + .13 * (Math.random() - .5)) / .22));
    const alpha = edge * (r > .57 ? 83 : 61) * (.6 + .8 * Math.random());
    pixels.data.set([26, 54, 93, alpha], i * 4);
  }
  ctx.putImageData(pixels, 0, 0);
  return nib;
}

interface Point {
  x: number;
  y: number;
  width: number;
}

function midpoint(a: Point, b: Point): Point {
  return {x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, width: (a.width + b.width) / 2};
}

export function attachPen(paper: HTMLElement) {
  const nib = makeNib();
  const live = document.createElement('canvas');
  live.style.cssText = 'position:absolute; inset:0; width:100%; height:100%';
  const ctx = live.getContext('2d')!;
  let scale = 1;
  let pointer: number | undefined;
  let previous: Point, tip: Point;
  let lastTime: number, distanceToStamp: number;
  let left: number, top: number, right: number, bottom: number;

  function dab(x: number, y: number, size: number) {
    const w = size * (.94 + .12 * Math.random());
    const sx = x - w / 2 + (Math.random() - .5) * .52;
    const sy = y - w / 2 + (Math.random() - .5) * .52;
    ctx.drawImage(nib, sx, sy, w, w);
    left = Math.min(left, sx);
    top = Math.min(top, sy);
    right = Math.max(right, sx + w);
    bottom = Math.max(bottom, sy + w);
  }

  // Space deposits by travel along the curve, independent of event rate.
  function segment(end: Point) {
    const dx = end.x - tip.x;
    const dy = end.y - tip.y;
    const length = Math.hypot(dx, dy);
    while (distanceToStamp < length) {
      const t = distanceToStamp / length;
      const size = tip.width + (end.width - tip.width) * t;
      dab(tip.x + dx * t, tip.y + dy * t, size);
      distanceToStamp += .54;
    }
    distanceToStamp -= length;
    tip = end;
  }

  function pressure(event: PointerEvent) {
    return event.pointerType === 'pen' ? .57 + .86 * event.pressure : 1;
  }

  function move(event: PointerEvent) {
    const x = event.pageX, y = event.pageY;
    const length = Math.hypot(x - previous.x, y - previous.y);
    if (!length) return;
    const dt = Math.max(1, event.timeStamp - lastTime);
    const speed = length / dt;
    const target = (7.6 - 2.6 * speed / (speed + .65)) * pressure(event);
    const width = previous.width + (target - previous.width) * (1 - Math.exp(-dt / 22));
    const point = {x, y, width};

    // Connect sample midpoints with a quadratic through the previous sample.
    const end = midpoint(previous, point);
    const start = tip;
    const steps = Math.ceil((Math.hypot(previous.x - start.x, previous.y - start.y) + length / 2) / 2);
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const u = 1 - t;
      segment({
        x: u*u*start.x + 2*u*t*previous.x + t*t*end.x,
        y: u*u*start.y + 2*u*t*previous.y + t*t*end.y,
        width: start.width + (end.width - start.width) * t,
      });
    }
    previous = point;
    lastTime = event.timeStamp;
  }

  function finish() {
    if (pointer === undefined) return;
    pointer = undefined;
    segment(previous);
    dab(previous.x, previous.y, previous.width * .9);

    // Keep just the ink's bounding box for its fade, not a viewport per stroke.
    const x = Math.max(0, Math.floor(left * scale) - 1);
    const y = Math.max(0, Math.floor(top * scale) - 1);
    const stroke = document.createElement('canvas');
    stroke.width = Math.min(live.width, Math.ceil(right * scale) + 1) - x;
    stroke.height = Math.min(live.height, Math.ceil(bottom * scale) + 1) - y;
    stroke.style.cssText = `position:absolute; left:${x/scale}px; top:${y/scale}px;
      width:${stroke.width/scale}px; height:${stroke.height/scale}px`;
    stroke.getContext('2d')!.drawImage(live, x, y, stroke.width, stroke.height,
      0, 0, stroke.width, stroke.height);
    live.replaceWith(stroke);
    stroke.animate([{opacity: 1}, {opacity: 0}], {
      delay: 30000, duration: 12000, fill: 'forwards',
    }).onfinish = () => stroke.remove();
  }

  document.addEventListener('pointerdown', event => {
    if (pointer !== undefined || !event.isPrimary || event.button !== 0) return;
    if ((event.target as Element).closest('a,button')) return;
    pointer = event.pointerId;
    document.body.setPointerCapture(pointer);
    scale = Math.min(2, devicePixelRatio);
    const w = Math.ceil(paper.clientWidth * scale);
    const h = Math.ceil(paper.clientHeight * scale);
    if (live.width !== w || live.height !== h) {
      live.width = w;
      live.height = h;
    } else {
      ctx.clearRect(0, 0, w / scale, h / scale);
    }
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    paper.append(live);
    left = right = event.pageX;
    top = bottom = event.pageY;
    lastTime = event.timeStamp;
    distanceToStamp = .54;
    tip = previous = {x: left, y: top, width: 7 * pressure(event)};
    // Even a tap leaves a small pool of ink.
    for (let i = 0; i < 5; i++) dab(tip.x, tip.y, tip.width);
  });

  document.addEventListener('pointermove', event => {
    if (event.pointerId !== pointer) return;
    for (const sample of event.getCoalescedEvents?.() ?? []) move(sample);
    move(event);
  });
  document.addEventListener('pointerup', event => {
    if (event.pointerId !== pointer) return;
    move(event);
    finish();
  });
  document.addEventListener('pointercancel', event => {
    if (event.pointerId === pointer) finish();
  });
  document.addEventListener('lostpointercapture', event => {
    if (event.pointerId === pointer) finish();
  });
  window.addEventListener('blur', finish);

  return () => {
    pointer = undefined;
    for (const animation of paper.getAnimations({subtree: true})) animation.cancel();
    paper.replaceChildren();
  };
}
