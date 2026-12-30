// Три настоящих эффекта: дисторшн, дилэй, реверберация.
// Каждый имеет вход, выход и метод set({ on, amount }).

function wrap(ctx, wetNode, wetOut = wetNode) {
  const input = ctx.createGain();
  const output = ctx.createGain();
  const dry = ctx.createGain();
  const wet = ctx.createGain();
  wet.gain.value = 0;
  input.connect(dry).connect(output);
  input.connect(wetNode);
  wetOut.connect(wet).connect(output);
  return { input, output, dry, wet };
}

const smooth = (ctx, param, value) => param.setTargetAtTime(value, ctx.currentTime, 0.02);

// FRICTION
function friction(ctx) {
  const shaper = ctx.createWaveShaper();
  const curve = new Float32Array(1024);
  for (let i = 0; i < curve.length; i++) {
    const x = (i / (curve.length - 1)) * 2 - 1;
    curve[i] = Math.tanh(x * 12) * 0.6;
  }
  shaper.curve = curve;
  shaper.oversample = '2x';
  const fx = wrap(ctx, shaper);
  return {
    ...fx,
    set({ on, amount }) {
      const mix = on ? amount / 100 : 0;
      smooth(ctx, fx.wet.gain, mix);
      smooth(ctx, fx.dry.gain, 1 - mix);
    },
  };
}

// ECHO PATTERN
function echo(ctx) {
  const delay = ctx.createDelay(1);
  delay.delayTime.value = 0.27;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.4;
  delay.connect(feedback).connect(delay);
  const fx = wrap(ctx, delay);
  return {
    ...fx,
    set({ on, amount }) {
      smooth(ctx, fx.wet.gain, on ? amount / 100 : 0);
    },
  };
}

// HABITAT: импульс комнаты создаётся из затухающего шума
function habitat(ctx) {
  const reverb = ctx.createConvolver();
  const length = Math.floor(ctx.sampleRate * 2.4);
  const impulse = ctx.createBuffer(2, length, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const data = impulse.getChannelData(ch);
    for (let i = 0; i < length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / length) ** 3;
  }
  reverb.buffer = impulse;
  const fx = wrap(ctx, reverb);
  return {
    ...fx,
    set({ on, amount }) {
      smooth(ctx, fx.wet.gain, on ? (amount / 100) * 0.9 : 0);
    },
  };
}

export const EFFECTS = { friction, echo, habitat };
