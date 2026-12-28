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
function play() {
    nodes.forEach(n => n.stop());
    nodes = [];
    clearInterval(timer);
    if (scene === "cream")
        source("bandpass", 543, 0.6, 1); // white noise centred on 543 Hz
    if (scene === "desert")
        source("bandpass", 320, 0.9, 1.2, 0.08);
    if (scene === "sea") {
        source("lowpass", 500, 0.6, 0.7, 0.11);
        source("highpass", 2500, 0.04, 0.7, 0.11);
    }
    if (scene === "sky") {
        source("lowpass", 700, 0.25, 0.7, 0.07);
        timer = window.setInterval(() => { if (!muted && Math.random() < 0.6)
            tone(2200 + Math.random() * 1200, 0.05, 0.15); }, 1800);
    }
    if (scene === "space") {
        tone(65, 0.18);
        tone(65.5, 0.18);
        tone(98, 0.07);
        source("lowpass", 200, 0.15);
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
