const QUOTES: [string, string?][] = [
  ["The journey of a thousand miles begins with a single step.", "Lao Tzu"],
  ["No act of kindness, no matter how small, is ever wasted.", "Aesop"],
  ["A thing of beauty is a joy for ever.", "John Keats"],
  ["Adopt the pace of nature: her secret is patience.", "Ralph Waldo Emerson"],
  ["Do what you can, with what you have, where you are.", "Theodore Roosevelt"],
  ["The only thing we have to fear is fear itself.", "Franklin D. Roosevelt"],
  ["Very little is needed to make a happy life.", "Marcus Aurelius"],
  ["A short walk and a deep breath can brighten an afternoon."],
  ["The garden is quiet, and the morning light is soft."],
  ["Small steady habits grow into something wonderful."],
  ["Fresh water, open windows and a friend make a good day."],
];
// transition: time (milliseconds) for one smooth zoom from smallest to largest and back. One sentence lasts one cycle.
const ZOOM_CYCLE_MS = 48000;
const MIN_SIZE = 10, MAX_SIZE = 25;              // px (MAX_SIZE must match #mover font-size and dot size in styles.css)
type Vec = { x: number; y: number };
const MOVES: [string, (a: number, r: Vec) => Vec][] = [
  ["Horizontal", (a, r) => ({ x: Math.sin(a) * r.x, y: 0 })],
  ["Vertical", (a, r) => ({ x: 0, y: Math.sin(a) * r.y })],
  ["Diagonal", (a, r) => ({ x: Math.sin(a) * r.x, y: Math.sin(a) * r.y })],
  ["Diagonal", (a, r) => ({ x: Math.sin(a) * r.x, y: -Math.sin(a) * r.y })],
  // Spirals out from the centre, circles once, spirals back, so it joins the other moves without a jump.
  ["Circular", (a, r) => { const m = Math.min(r.x, r.y) * Math.max(0, Math.min(1, a / Math.PI, (Math.PI * 4 - a) / Math.PI));
    return { x: Math.cos(a) * m, y: Math.sin(a) * m }; }],
];

const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const stage = el("stage"), mover = el("mover"), quote = el("quote"), author = el("author");
const size = el<HTMLInputElement>("size"), speed = el<HTMLInputElement>("speed"), play = el<HTMLButtonElement>("play"), moveName = el("move");

let pattern = "coordinated", move = 0, angle = 0, elapsed = 0, last = 0, quoteIndex = -1;
let heldSize: number | null = null, joining = false;   // heldSize lasts until the page is reloaded
let pos: Vec = { x: 0, y: 0 }, goal: Vec = { x: 0, y: 0 };
let paused = matchMedia("(prefers-reduced-motion: reduce)").matches;

function range(): Vec {
  return { x: Math.max(0, (stage.clientWidth - mover.offsetWidth) / 2 - 12),
           y: Math.max(0, stage.clientHeight / 2 - (stage.dataset.mode === "dot" ? 24 : 90)) };
}
const randomPoint = (r: Vec): Vec => ({ x: (Math.random() * 2 - 1) * r.x, y: (Math.random() * 2 - 1) * r.y });

function nextQuote() {
  let i = quoteIndex;
  while (i === quoteIndex) i = Math.floor(Math.random() * QUOTES.length);
  quoteIndex = i;
  quote.textContent = QUOTES[i][0];
  author.textContent = QUOTES[i][1] ?? "";
}
// The zoom is a transform, so text never re-wraps and grows without steps.
function currentSize() {
  const wave = (1 - Math.cos((elapsed / ZOOM_CYCLE_MS) * Math.PI * 2)) / 2;
  return heldSize ?? MIN_SIZE + (MAX_SIZE - MIN_SIZE) * wave;
}
function updateLabel() {
  moveName.textContent = pattern === "random" ? "Random path" : MOVES[move][0];
}
function frame(now: number) {
  const dt = Math.min((now - (last || now)) / 1000, 0.05);
  last = now;
  const r = range();
  if (!paused) {
    elapsed += dt * 1000;
    if (elapsed >= ZOOM_CYCLE_MS) { elapsed %= ZOOM_CYCLE_MS; nextQuote(); }
    const v = Number(speed.value) * Math.min(1, Math.max(0.6, window.innerWidth / 900));
    if (pattern === "coordinated" && !joining) {
      const reach = Math.max(80, move === 0 ? r.x : move === 1 ? r.y : move === 4 ? Math.min(r.x, r.y) : Math.hypot(r.x, r.y));
      angle += (v * dt) / reach;
      if (angle >= Math.PI * (move === 4 ? 4 : 2)) { angle = 0; move = (move + 1) % MOVES.length; updateLabel(); }
      pos = MOVES[move][1](angle, r);
    } else {
      // Random path, or gliding back to the centre before the coordinated moves start.
      const dx = goal.x - pos.x, dy = goal.y - pos.y, d = Math.hypot(dx, dy);
      const k = d ? Math.min(1, (v * dt) / d) : 0;
      pos = { x: pos.x + dx * k, y: pos.y + dy * k };
      if (d < 2) {
        if (joining) { joining = false; pos = { x: 0, y: 0 }; }
        else goal = randomPoint(r);
      }
    }
  }
  const x = Math.max(-r.x, Math.min(r.x, pos.x)), y = Math.max(-r.y, Math.min(r.y, pos.y));
  const px = currentSize();
  if (heldSize === null) size.value = String(px);
  mover.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${px / MAX_SIZE})`;
  requestAnimationFrame(frame);
}

function choose(group: string, value: string) {
  document.querySelectorAll<HTMLButtonElement>(`[data-${group}]`).forEach(b =>
    b.setAttribute("aria-pressed", String(b.dataset[group] === value)));
}
function setScene(name: string) {
  document.documentElement.dataset.scene = name;
  choose("bg", name);
  try { localStorage.setItem("netra-scene", name); } catch { /* storage blocked */ }
}
document.querySelectorAll<HTMLButtonElement>("[data-bg]").forEach(b => b.onclick = () => setScene(b.dataset.bg!));
document.querySelectorAll<HTMLButtonElement>("[data-pattern]").forEach(b => b.onclick = () => {
  pattern = b.dataset.pattern!; angle = 0; move = 0;
  joining = pattern === "coordinated";
  goal = joining ? { x: 0, y: 0 } : { ...pos };
  choose("pattern", pattern); updateLabel();
});
const showPlay = () => { play.textContent = paused ? "Start" : "Pause"; };
play.onclick = () => { paused = !paused; showPlay(); };

let saved = "cream";
try { saved = localStorage.getItem("netra-scene") || saved; } catch { /* storage blocked */ }
setScene(saved); nextQuote(); updateLabel(); showPlay();
size.oninput = () => { heldSize = Number(size.value); };
document.querySelectorAll<HTMLButtonElement>("[data-show]").forEach(b => b.onclick = () => {
  stage.dataset.mode = b.dataset.show!; choose("show", b.dataset.show!);
});
requestAnimationFrame(frame);
