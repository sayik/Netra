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
  ["There is beauty in ordinary things."],
  ["Make room for a little wonder."],
  ["Let the day unfold."],
  ["Enjoy the little things."],
  ["Life blooms at its own pace."],
  ["A little progress is still progress."],
  ["There is joy in simply being."],
  ["Notice something beautiful today."],
  ["Every morning brings a new possibility."],
  ["A quiet moment is a lovely thing."],
  ["Happiness often arrives quietly."],
  ["Take delight in the familiar."],
  ["The world is full of little wonders."],
  ["Find joy in the in-between."],
  ["There is no hurry to bloom."],
  ["Give yourself room to grow."],
  ["Some of the best things happen slowly."],
  ["A little sunshine goes a long way."],
  ["Let curiosity lead the way."],
  ["Beautiful things begin simply."],
  ["Today is worth noticing."],
  ["There is always something to discover."],
  ["Enjoy becoming who you are."],
  ["The simplest moments often stay with us."],
  ["Let good things surprise you."],
  ["A clear sky begins with a passing cloud."],
  ["Even the smallest seed holds a forest."],
  ["Every flower has its season."],
  ["The morning belongs to possibility."],
  ["Sunlight finds its way through."],
  ["Watch how gently nature grows."],
  ["The sky has room for every cloud."],
  ["There is music in the rain."],
  ["A garden grows one leaf at a time."],
  ["Every sunset leaves room for another sunrise."],
  ["Let your thoughts wander like clouds."],
  ["There is comfort in the rhythm of nature."],
  ["The moon shines without making a sound."],
  ["A gentle breeze can change the day."],
  ["Even quiet rivers travel far."],
  ["Look up and enjoy the sky."],
  ["The stars are there, even in daylight."],
  ["Life finds its way toward the light."],
  ["Every season brings something beautiful."],
  ["A little rain makes the world greener."],
  ["The ocean never runs out of waves."],
  ["Wildflowers need no invitation."],
  ["Trees grow quietly and steadily."],
  ["The evening sky is a daily masterpiece."],
  ["Let the sunshine linger."],
  ["Kindness makes the world feel smaller."],
  ["A warm smile needs no translation."],
  ["Good company makes ordinary days special."],
  ["Kind words have a long life."],
  ["Make someone feel seen today."],
  ["Generosity begins with attention."],
  ["A little kindness changes the atmosphere."],
  ["Joy grows when shared."],
  ["There is strength in gentleness."],
  ["Listening is a quiet form of kindness."],
  ["Good hearts make good places."],
  ["A thoughtful gesture can brighten a week."],
  ["Give warmth wherever you go."],
  ["Kindness is always in season."],
  ["A shared laugh is a small celebration."],
  ["The world feels brighter together."],
  ["Make time for the people you love."],
  ["Small gestures leave lasting impressions."],
  ["There is beauty in being considerate."],
  ["Friendship makes time well spent."],
  ["A familiar voice can brighten a day."],
  ["Good memories begin with small moments."],
  ["The best conversations make time disappear."],
  ["A little appreciation goes a long way."],
  ["Leave things a little brighter."],
  ["Learning keeps the world interesting."],
  ["Every question opens a little door."],
  ["Wonder is a wonderful habit."],
  ["Keep discovering new things."],
  ["There is pleasure in figuring things out."],
  ["Ideas grow when given space."],
  ["Every expert was once curious."],
  ["The world rewards a curious mind."],
  ["Make something just for the joy of it."],
  ["Imagination makes ordinary things extraordinary."],
  ["There is always another way to see things."],
  ["A fresh perspective changes everything."],
  ["Let yourself be pleasantly surprised."],
  ["Good ideas sometimes arrive in silence."],
  ["Explore without needing a destination."],
  ["The joy of learning never gets old."],
  ["Every discovery begins with noticing."],
  ["Creativity enjoys a little freedom."],
  ["Interesting things are everywhere."],
  ["Give your imagination some sunshine."],
  ["There is magic in understanding something new."],
  ["Follow the things that fascinate you."],
  ["A wandering mind can find wonderful things."],
  ["The familiar still holds surprises."],
  ["Stay open to possibility."],
  ["Quiet progress is still meaningful."],
  ["Trust the rhythm of your own growth."],
  ["Good work grows from small efforts."],
  ["Patience makes room for good things."],
  ["Enjoy the process of getting better."],
  ["Every little improvement deserves a smile."],
  ["Consistency has a quiet power."],
  ["Begin wherever you are."],
  ["There is satisfaction in doing things well."],
  ["Small beginnings hold great possibilities."],
  ["Give good things time to develop."],
  ["Steady hands build beautiful things."],
  ["A little courage opens many doors."],
  ["Enjoy the distance you have travelled."],
  ["Confidence grows through experience."],
  ["Keep moving in a direction you love."],
  ["Some journeys are beautiful for their detours."],
  ["Let progress feel natural."],
  ["Good habits are gifts to your future."],
  ["Make today a small beginning."],
  ["There is freedom in keeping things simple."],
  ["Celebrate what you are becoming."],
  ["Every day offers something worth learning."],
  ["A meaningful life is built in moments."],
  ["Enjoy doing what matters to you."],
  ["Let your eyes enjoy the daylight."],
  ["A moment of stillness feels wonderful."],
  ["Make a little space for yourself."],
  ["Enjoy the luxury of doing one thing at a time."],
  ["A peaceful moment is time well spent."],
  ["Fresh air makes a lovely companion."],
  ["Give the day a little breathing room."],
  ["There is comfort in slowing down."],
  ["A cup of tea can be a small ceremony."],
  ["Let your shoulders soften."],
  ["Enjoy a moment without a destination."],
  ["Look beyond the familiar screen."],
  ["Let the world come gently into view."],
  ["A quiet afternoon has its own charm."],
  ["Make time for a little daydreaming."],
  ["A slow morning is a beautiful thing."],
  ["Enjoy the light around you."],
  ["A little stillness brings clarity."],
  ["Let this moment be enough."],
  ["The world can wait for a moment."],
  ["Enjoy the space between thoughts."],
  ["A gentle pause can refresh the day."],
  ["Find pleasure in life's simple rhythms."],
  ["Take a moment to enjoy being here."],
  ["May the rest of your day be lovely."],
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
