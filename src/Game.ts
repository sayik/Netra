import { setSound, setSoundScene } from "./Sound.js";
const QUOTES: [string, string?][] = [
  ["Well begun is half done.", "Aristotle"],
  ["You are doing well."],
  ["One step at a time."],
  ["Today holds good things."],
  ["Be gentle with yourself."],
  ["Small wins count."],
  ["Breathe, then begin."],
  ["Kindness travels far."],
  ["Stay curious."],
  ["Your effort matters."],
  ["Rest is productive too."],
  ["Good things take time."],
  ["Smile, you are learning."],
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
// Coordinated paths are lists of vertices (-1..1 of the stage), travelled at constant speed.
const ring = (sy: number): Vec[] => Array.from({ length: 73 }, (_, i) => ({ x: Math.cos(i * Math.PI / 36), y: Math.sin(i * Math.PI / 36) * sy }));
const P = (...v: number[][]): Vec[] => v.map(([x, y]) => ({ x, y }));
const MOVES: { name: string; path: Vec[]; round?: boolean }[] = [
  { name: "Horizontal", path: P([1,0], [-1,0], [1,0], [-1,0], [0,0]) },
  { name: "Vertical", path: P([0,1], [0,-1], [0,1], [0,-1], [0,0]) },
  { name: "Diagonal", path: P([1,1], [-1,-1], [0,0], [1,-1], [-1,1], [0,0]) },
  { name: "Circular", path: [...ring(1), ...P([0,0])], round: true },
  { name: "Oval", path: [...ring(0.55), ...P([0,0])] },
  { name: "Diamond", path: P([1,0], [0,1], [-1,0], [0,-1], [1,0], [0,0]) },
];
const el = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;
const stage = el("stage"), mover = el("mover"), quote = el("quote"), author = el("author");
const size = el<HTMLInputElement>("size"), speed = el<HTMLInputElement>("speed"), play = el<HTMLButtonElement>("play"), moveName = el("move");

let pattern = "coordinated", move = 0, vertex = 0, elapsed = 0, last = 0, quoteIndex = -1;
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
  moveName.textContent = pattern === "random" ? "Random path" : MOVES[move].name;
}
function frame(now: number) {
  const dt = Math.min((now - (last || now)) / 1000, 0.05);
  last = now;
  const r = range();
  if (!paused) {
    elapsed += dt * 1000;
    if (elapsed >= ZOOM_CYCLE_MS) { elapsed %= ZOOM_CYCLE_MS; nextQuote(); }
    const v = Number(speed.value) * Math.min(1, Math.max(0.6, window.innerWidth / 900));
    let travel = v * dt;
    // Leftover distance carries past each vertex, so there is no pause when direction changes.
    for (let hops = 0; travel > 0 && hops < 8; hops++) {
      if (pattern === "coordinated" && !joining) {
        const { path, round } = MOVES[move], p = path[vertex], m = Math.min(r.x, r.y);
        goal = { x: p.x * (round ? m : r.x), y: p.y * (round ? m : r.y) };
      }
      const dx = goal.x - pos.x, dy = goal.y - pos.y, d = Math.hypot(dx, dy);
      if (d > travel) { pos = { x: pos.x + (dx / d) * travel, y: pos.y + (dy / d) * travel }; break; }
      pos = { ...goal };
      travel -= d;
      if (joining) joining = false;
      else if (pattern === "random") goal = randomPoint(r);
      else if (++vertex >= MOVES[move].path.length) { vertex = 0; move = (move + 1) % MOVES.length; updateLabel(); }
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
  setSoundScene(name);
  try { localStorage.setItem("netra-scene", name); } catch { /* storage blocked */ }
}
document.querySelectorAll<HTMLButtonElement>("[data-bg]").forEach(b => b.onclick = () => setScene(b.dataset.bg!));
document.querySelectorAll<HTMLButtonElement>("[data-pattern]").forEach(b => b.onclick = () => {
  pattern = b.dataset.pattern!; vertex = 0; move = 0;
  joining = pattern === "coordinated";
  goal = joining ? { x: 0, y: 0 } : { ...pos };
  choose("pattern", pattern); updateLabel();
});
const showPlay = () => { play.textContent = paused ? "Start" : "Pause"; };
play.onclick = () => { paused = !paused; showPlay(); };

const mute = el<HTMLButtonElement>("mute"), volume = el<HTMLInputElement>("volume");
let muted = true;
function sound() {
  mute.setAttribute("aria-label", muted ? "Unmute" : "Mute");
  mute.classList.toggle("muted", muted);
  setSound(muted, Number(volume.value) / 100);
}
mute.onclick = () => { muted = !muted; sound(); };
volume.oninput = () => { muted = false; sound(); };

let saved = "cream";
try { saved = localStorage.getItem("netra-scene") || saved; } catch { /* storage blocked */ }
setScene(saved); nextQuote(); updateLabel(); showPlay();
size.oninput = () => { heldSize = Number(size.value); };
document.querySelectorAll<HTMLButtonElement>("[data-show]").forEach(b => b.onclick = () => {
  stage.dataset.mode = b.dataset.show!; choose("show", b.dataset.show!);
});
requestAnimationFrame(frame);
