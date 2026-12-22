import { attachPen } from './felt-tip';
import { doodles, passes, pens, type Drawing, type Subject } from './doodles';

const ns = 'http://www.w3.org/2000/svg';
const page = document.querySelector<HTMLElement>('#margin-sketches')!;
const clearInk = attachPen(document.querySelector<HTMLElement>('#marker-drawer')!);
const motion = document.querySelector<HTMLButtonElement>('#motion-sketches')!;
const clear = document.querySelector<HTMLButtonElement>('#clear-sketches')!;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const random = (min: number, max: number) => min + Math.random() * (max - min);
const subjects = Object.keys(doodles) as Subject[];
const onPage = new Set<Subject>();
const unseen = new Set(subjects);
const firstStudies = new Set(Object.keys(passes) as Subject[]);
let paused = reduced.matches;
let clearedWhilePaused = false;

function nextSubject() {
  if (!unseen.size) {
    for (const name of subjects) if (!onPage.has(name)) unseen.add(name);
  }
  const pool = firstStudies.size ? firstStudies : unseen;
  return [...pool][Math.floor(Math.random() * pool.size)];
}

interface Slot {
  x: number;
  y: number;
  width: number;
  first: Subject;
  drift: number;
}

// Base the margins on the actual typeset lines. In a narrow window the
// sketches move into the space above the portrait and below the links.
function margins() {
  const w = page.clientWidth;
  const h = page.clientHeight;
  const portrait = document.querySelector('.home-photo')!.getBoundingClientRect();
  const top = portrait.top + scrollY;
  const bottom = document.querySelector('.nav-home')!.getBoundingClientRect().bottom + scrollY;
  const range = document.createRange();
  const center = Math.max(...['.home-name', '.home-tagline', '.nav-links'].map(selector => {
    range.selectNodeContents(document.querySelector(selector)!);
    return range.getBoundingClientRect().width;
  }));
  const side = (w - center) / 2 - 30;
  const imaging = Math.random() < .5 ? 'tomography' : 'lightfield';
  const remote = Math.random() < .5 ? 'satellite' : 'datacube';
  const rbmFirst = Math.random() < .5;
  const slots: Slot[] = [];
  function place(first: Subject, x: number, y: number, width: number, drift = .08) {
    if (width < 70) return;
    slots.push({first, x, y, width, drift});
  }

  if (side < 125) {
    // Short screens can still fit two small drawings beside the portrait.
    const beside = top < 108;
    const upper = beside ? Math.min(portrait.left - 22, 132) : Math.min(w * .36, top * .88, 150);
    const x = beside ? portrait.left / 2 : w * .24;
    const y = beside ? top + 38 : top * .46;
    place(rbmFirst ? 'rbm' : 'synthesis', x, y, upper);
    place(imaging, w - x, y * 1.19, upper * .96);
    const gap = h - bottom - 56;
    place('corgi', w * .26, bottom + gap * .45, Math.min(w * .36, gap * .9, 150));
    place(rbmFirst ? 'nextToken' : remote, w * .76, bottom + (gap + 32) * .52, Math.min(w * .36, (h - bottom) * .85, 150));
    return slots;
  }

  const size = Math.min(side * .91, w * .2, h * .28, 205);
  const left = Math.min(side * .58, w * .14);
  const tall = top > 176 && h - bottom > 176;
  const drift = w > 920 && (tall || side > size * 1.6) ? .24 : .10;
  const corner = tall ? Math.min(w * .19, 205, (h - bottom) * .77) : size;
  const inset = Math.max(size * .64, Math.min(w * .22, side - size * (.50 + drift)));
  const x = tall ? w * .175 : inset;
  const y = tall ? top * .56 : h * .18;
  const foot = tall ? bottom + (h - bottom) * .48 : h * .8;
  place(rbmFirst ? 'rbm' : 'synthesis', x, y, corner, drift);
  place(imaging, w - x * 1.1, y * .81, corner * .94, drift);
  place('corgi', x, foot, corner, drift);
  place(rbmFirst ? 'nextToken' : 'rbm', w - x, foot + h * .04, corner * .97, drift);
  if (h >= 535) {
    place('coffee', left * .9, h * .46, size * .82, .18);
    place(remote, w - left, h * .53, size * .84, .16);
  }
  if (tall || (top > 117 && w >= 1220)) {
    place(Math.random() < .5 ? 'saturn' : 'lighthouse', w * .52, top * .34, Math.min(142, top * .78), drift);
    place(Math.random() < .5 ? 'descent' : 'freeEnergy', w * .48, bottom + (h - bottom) * .65, Math.min(154, (h - bottom) * .80), drift);
  }
  return slots;
}

function setMotion() {
  if (!paused && clearedWhilePaused) arrange(true);
  motion.classList.toggle('paused', paused);
  motion.title = paused ? 'Resume sketches' : 'Pause sketches';
  motion.setAttribute('aria-label', motion.title);
  for (const animation of page.getAnimations({subtree: true})) {
    if (paused || document.hidden) animation.pause();
    else animation.play();
  }
}

// Resample a pen movement once, with a slow drift of the hand and a little
// grain. Keep these points fixed while revealing the stroke, so it never shakes.
function trace(path: SVGPathElement) {
  const length = path.getTotalLength();
  if (length < 6) return length;
  const steps = Math.ceil(length / 2);
  const drift = Math.min(.95, length / 30);
  let dx = 0, dy = 0;
  const points = [];
  for (let i = 0; i <= steps; i++) {
    const p = path.getPointAtLength(i * length / steps);
    dx = dx * .76 + random(-.63, .63);
    dy = dy * .76 + random(-.63, .63);
    const x = p.x + drift * dx + random(-.16, .16);
    const y = p.y + drift * dy + random(-.16, .16);
    points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  path.setAttribute('d', 'M' + points.join(' '));
  return path.getTotalLength();
}

function draw(slot: Slot, subject: Subject, delay: number, hold: number) {
  onPage.add(subject);
  unseen.delete(subject);
  firstStudies.delete(subject);
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox', '0 0 144 108');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  const width = slot.width * random(.88, 1);
  // Leave room for the rotated corners and the drawing controls.
  const x = Math.max(width * .56, Math.min(page.clientWidth - width * .56,
    slot.x + width * random(-slot.drift, slot.drift)));
  const lowerEdge = page.clientHeight - (x - width * .55 < 105 ? 64 : 6);
  const y = Math.max(width * .46 + 5, Math.min(lowerEdge - width * .46,
    slot.y + width * random(-slot.drift, slot.drift) * .65));
  svg.style.cssText = `position:absolute; left:${x}px; top:${y}px; width:${width}px;
    transform:translate(-50%,-50%) rotate(${random(-10, 8)}deg); opacity:.86;`;
  page.append(svg);

  const nib = Math.min(1.07, Math.max(.86, 1.2 - width / 720));
  let end = write(svg, doodles[subject], nib, delay, random(3700, 5200));

  // Leave the diagram on the paper. Replace only the active measurement,
  // sampled units, or optical path. Each study plays through once.
  let previous: SVGGElement | undefined;
  for (const drawing of passes[subject] ?? []) {
    if (previous) {
      end += random(1500, 2600);
      previous.animate([{opacity: 1}, {opacity: 0}], {
        delay: end, duration: 460, fill: 'forwards',
      });
      end += 460;
    }
    const layer = document.createElementNS(ns, 'g');
    svg.append(layer);
    end = write(layer, drawing, nib, !previous && delay < 0 ? -1 : end, 1250);
    previous = layer;
  }

  const fade = svg.animate([{opacity: .86}, {opacity: 0}], {
    delay: end + hold,
    duration: random(1200, 2100), easing: 'ease-in-out', fill: 'forwards',
  });
  fade.onfinish = () => {
    if (!svg.isConnected) return;
    const next = nextSubject();
    svg.remove();
    onPage.delete(subject);
    draw(slot, next, random(500, 2800), random(10000, 23000));
  };
  if (paused || document.hidden) setMotion();
}

function write(layer: SVGElement, drawing: Drawing, nib: number, delay: number, limit: number) {
  // The delay is negative for finished drawings on the opening spread.
  const strokes = [];
  let time = 0;
  for (const [pen, lines] of drawing) {
    const [color, weight, opacity] = pens[pen];
    for (const d of lines.split(/(?=M)/)) {
      const path = document.createElementNS(ns, 'path');
      path.setAttribute('d', d);
      path.setAttribute('stroke', color);
      path.setAttribute('stroke-width', String(weight * nib * random(.89, 1.12)));
      path.setAttribute('stroke-opacity', String(opacity));
      layer.append(path);
      const length = trace(path);
      if (delay < 0) continue;
      const duration = length * random(2.2, 3.2) + 32;
      strokes.push({path, length, start: time, duration});
      time += duration + random(12, 48);
    }
  }

  // Bound writing time independently of the number of hatching strokes.
  if (delay < 0) return 0;
  const speed = Math.min(1, limit / time);
  for (const {path, length, start, duration} of strokes) {
    path.style.strokeDasharray = `${length} ${length+4}`;
    path.animate([{strokeDashoffset: String(length+2)}, {strokeDashoffset: '0'}], {
      delay: delay + start * speed, duration: duration * speed, fill: 'backwards',
    });
  }

  return delay + time * speed;
}

function arrange(fresh = clearedWhilePaused) {
  for (const a of page.getAnimations({subtree: true})) a.cancel();
  page.replaceChildren();
  onPage.clear();
  document.body.style.touchAction = page.clientHeight <= innerHeight ? 'pinch-zoom' : 'auto';
  clearedWhilePaused = fresh && paused;
  if (clearedWhilePaused) return;
  for (const [i, slot] of margins().entries()) {
    if (fresh) {
      draw(slot, nextSubject(), 2500 + i * random(900, 1600), random(9000, 22000));
    } else {
      const delay = paused ? -1 : i === 1 ? 0 : i === 2 ? 1250 : -1;
      draw(slot, slot.first, delay, random(5100, 8100) + ((i + 2) % 6) * 2800);
    }
  }
}

motion.onclick = () => {
  paused = !paused;
  setMotion();
};
reduced.onchange = () => {
  paused = reduced.matches;
  setMotion();
};
document.addEventListener('visibilitychange', setMotion);
document.querySelector<HTMLElement>('.sketch-controls')!.hidden = false;
setMotion();
new ResizeObserver(() => arrange()).observe(page);

clear.onclick = () => {
  clearInk();
  arrange(true);
};
