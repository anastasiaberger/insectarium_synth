import { EFFECTS } from './effects.js';
import { CHAINS, SPECIES } from './presets.js';

let engine = null;

// Два независимых канала: голоса → эффекты → громкость → общий микс
function createEngine() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  const ctx = new Ctx();

  const master = ctx.createGain();
  const panner = ctx.createStereoPanner();
  const limiter = ctx.createDynamicsCompressor();
  limiter.threshold.value = -10;
  limiter.ratio.value = 12;
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 2048;
  master.connect(panner).connect(limiter).connect(analyser).connect(ctx.destination);

  const channels = {};
  for (const id of ['A', 'B']) {
    const input = ctx.createGain();
    const volume = ctx.createGain();
    const effects = {};
    let node = input;
    for (const name of CHAINS[id]) {
      const fx = EFFECTS[name](ctx);
      node.connect(fx.input);
      node = fx.output;
      effects[name] = fx;
    }
    node.connect(volume).connect(master);
    channels[id] = { input, volume, effects };
  }

  return { ctx, master, panner, analyser, channels };
}

// Браузер разрешает звук только после нажатия, поэтому движок создаётся лениво
export function getEngine() {
  if (!engine) engine = createEngine();
  if (engine.ctx.state !== 'running') engine.ctx.resume();
  return engine;
}

export const peekEngine = () => engine;

export function applySettings(specimens, mix) {
  if (!engine) return;
  const { ctx, master, panner, channels } = engine;
  const set = (param, value) => param.setTargetAtTime(value, ctx.currentTime, 0.02);
  set(master.gain, mix.master / 100);
  set(panner.pan, (mix.pan - 50) / 50);
  for (const id of ['A', 'B']) {
    const spec = specimens[id];
    set(channels[id].volume.gain, spec.volume / 100);
    for (const [name, value] of Object.entries(spec.fx)) channels[id].effects[name].set(value);
  }
}

// Один звуковой сигнал насекомого
export function playNote(id, spec, note, time, duration) {
  const { ctx, channels } = getEngine();
  const species = SPECIES[spec.species];
  const start = time ?? ctx.currentTime;
  const length = duration ?? species.length;
  const semitones = note + Math.round((spec.pitch - 50) * 0.48); // PITCH: ±2 октавы
  const freq = 261.63 * 2 ** (semitones / 12);

  const env = ctx.createGain();
  env.gain.setValueAtTime(0, start);
  env.gain.linearRampToValueAtTime(0.22, start + species.attack);
  env.gain.setValueAtTime(0.22, start + Math.max(species.attack, length * 0.5));
  env.gain.linearRampToValueAtTime(0, start + length);

  // Взмахи крыльев: LFO меняет громкость
  const wings = ctx.createGain();
  wings.gain.value = 0.75;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = species.wingRate;
  const depth = ctx.createGain();
  depth.gain.value = 0.25 * (0.3 + spec.variation / 100);
  lfo.connect(depth).connect(wings.gain);

  // VARIATION: второй осциллятор расстроен относительно первого
  const oscillators = [-1, 1].map((side) => {
    const osc = ctx.createOscillator();
    osc.type = spec.wave;
    osc.frequency.value = freq;
    osc.detune.value = side * spec.variation * 0.35;
    osc.connect(env);
    return osc;
  });
  env.connect(wings).connect(channels[id].input);

  for (const node of [...oscillators, lfo]) {
    node.start(start);
    node.stop(start + length + 0.05);
  }
  oscillators[0].onended = () => wings.disconnect();
}
