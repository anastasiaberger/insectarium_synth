import { getEngine, playNote } from './synth.js';

// 16 шагов. Ноты планируются чуть заранее по точным аудио-часам,
// а настройки читаются каждый раз заново, поэтому всё меняется на ходу.
export function startSequencer(getState, onStep) {
  const { ctx } = getEngine();
  let step = 0;
  let nextTime = ctx.currentTime + 0.05;
  const visuals = new Set();

  const timer = setInterval(() => {
    // после сворачивания вкладки не проигрываем пропущенные шаги разом
    if (nextTime < ctx.currentTime) nextTime = ctx.currentTime + 0.05;
    while (nextTime < ctx.currentTime + 0.12) {
      const { specimens, patterns, bpm } = getState();
      const stepLength = 60 / bpm / 4;
      for (const id of ['A', 'B']) {
        const cell = patterns[id][step];
        if (cell.on) playNote(id, specimens[id], cell.note, nextTime, stepLength * 1.6);
      }
      const current = step;
      const visual = setTimeout(() => {
        visuals.delete(visual);
        onStep(current);
      }, Math.max(0, (nextTime - ctx.currentTime) * 1000));
      visuals.add(visual);
      nextTime += stepLength;
      step = (step + 1) % 16;
    }
  }, 25);

  return () => {
    clearInterval(timer);
    visuals.forEach(clearTimeout);
    onStep(-1);
  };
}
