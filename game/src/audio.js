// Tiny synth: every click, dial tick and lock thunk is generated, no files.
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { audioCtx = null; } }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
}
function tone(freq, dur, type, gain, slideTo) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime, o = audioCtx.createOscillator(), g = audioCtx.createGain();
  o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(gain || 0.08, t);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(audioCtx.destination); o.start(t); o.stop(t + dur + 0.02);
}
function noiseBurst(dur, gain, lowpass) {
  if (!audioCtx) return;
  const n = Math.floor(audioCtx.sampleRate * dur), buf = audioCtx.createBuffer(1, n, audioCtx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = audioCtx.createBufferSource(); src.buffer = buf;
  const f = audioCtx.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = lowpass || 900;
  const g = audioCtx.createGain(); g.gain.value = gain || 0.12;
  src.connect(f).connect(g).connect(audioCtx.destination); src.start();
}
const sfx = {
  click() { tone(1400, 0.05, "square", 0.03); },
  pickup() { tone(660, 0.09, "sine", 0.07); setTimeout(() => tone(990, 0.12, "sine", 0.07), 70); },
  drawer() { noiseBurst(0.25, 0.10, 500); },
  keypad() { tone(1175, 0.07, "sine", 0.06); },
  denied() { tone(196, 0.22, "sawtooth", 0.05, 147); },
  dialTick() { tone(2200, 0.03, "square", 0.025); },
  safeOpen() { noiseBurst(0.4, 0.14, 700); tone(392, 0.3, "sine", 0.06); },
  develop() { noiseBurst(0.8, 0.05, 2400); tone(523, 0.5, "sine", 0.04, 784); },
  lockThunk() { noiseBurst(0.18, 0.18, 400); tone(98, 0.3, "sine", 0.12, 65); },
  doorCreak() { tone(140, 1.1, "sawtooth", 0.03, 320); noiseBurst(1.0, 0.04, 600); },
  dawn() { [523, 659, 784, 1047].forEach((f, i) => setTimeout(() => tone(f, 0.6, "sine", 0.06), i * 160)); }
};
