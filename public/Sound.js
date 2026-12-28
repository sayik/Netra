var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
// Ambient sound is generated with the Web Audio API, so there are no audio files to download.
let ctx, master, noise;
let nodes = [], timer = 0, muted = true, volume = 0.4, scene = "cream";
function source(type, freq, level, q = 0.7, swell = 0) {
    const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
    src.buffer = noise;
    src.loop = true;
    filter.type = type;
    filter.frequency.value = freq;
    filter.Q.value = q;
    gain.gain.value = level;
    src.connect(filter).connect(gain).connect(master);
    if (swell) { // slow rise and fall: waves and wind gusts
        const lfo = ctx.createOscillator(), depth = ctx.createGain();
        lfo.frequency.value = swell;
        depth.gain.value = level * 0.7;
        lfo.connect(depth).connect(gain.gain);
        lfo.start();
        nodes.push(lfo);
    }
    src.start();
    nodes.push(src);
}
function tone(freq, level, length = 0) {
    const osc = ctx.createOscillator(), gain = ctx.createGain(), now = ctx.currentTime;
    osc.frequency.value = freq;
    gain.gain.value = level;
    osc.connect(gain).connect(master);
    osc.start();
    if (length) { // short bird chirp
        osc.frequency.exponentialRampToValueAtTime(freq * 1.4, now + length);
        gain.gain.setValueAtTime(level, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + length);
        osc.stop(now + length);
    }
    else
        nodes.push(osc);
}
const FILES = ["sea", "desert", "space"]; // these play Assets/audio/<name>.wav
let request = 0; // ignores a file that loads after the scene has changed
function loop(name) {
    return __awaiter(this, void 0, void 0, function* () {
        const mine = request;
        try {
            const res = yield fetch(`Assets/audio/${name}.wav`);
            if (!res.ok)
                throw new Error(`${res.status}`);
            const buffer = yield ctx.decodeAudioData(yield res.arrayBuffer());
            if (mine !== request)
                return;
            const src = ctx.createBufferSource();
            src.buffer = buffer;
            src.loop = true;
            src.connect(master);
            src.start();
            nodes.push(src);
        }
        catch (error) {
            console.error(`Could not play ${name} audio`, error);
        }
    });
}
function play() {
    request++;
    nodes.forEach(n => n.stop());
    nodes = [];
    clearInterval(timer);
    if (scene === "cream")
        source("bandpass", 543, 0.6, 1); // white noise centred on 543 Hz
    if (FILES.includes(scene))
        loop(scene);
    if (scene === "sky") {
        source("lowpass", 700, 0.25, 0.7, 0.07);
        timer = window.setInterval(() => { if (!muted && Math.random() < 0.6)
            tone(2200 + Math.random() * 1200, 0.05, 0.15); }, 1800);
    }
}
function level() { if (ctx)
    master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.1); }
export function setSoundScene(name) { scene = name; if (ctx)
    play(); }
// Browsers only allow audio after a click, so everything is created on first use.
export function setSound(isMuted, vol) {
    muted = isMuted;
    volume = vol;
    if (!ctx && !muted) {
        ctx = new AudioContext();
        master = ctx.createGain();
        master.gain.value = 0;
        master.connect(ctx.destination);
        noise = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate);
        const data = noise.getChannelData(0);
        for (let i = 0; i < data.length; i++)
            data[i] = Math.random() * 2 - 1;
        play();
    }
    ctx === null || ctx === void 0 ? void 0 : ctx.resume();
    level();
}
