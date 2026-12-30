// Вымышленные виды: стартовые настройки синтезатора
export const SPECIES = [
  { id: 'cicada', name: 'CICADA', code: 'INS-001', voice: 'высокий', wave: 'square', pitch: 72, variation: 40, attack: 0.04, length: 1.6, wingRate: 18,
    fx: { friction: { on: true, amount: 30 }, echo: { on: false, amount: 30 }, habitat: { on: true, amount: 35 } } },
  { id: 'noctua', name: 'NOCTUA', code: 'INS-002', voice: 'гул', wave: 'sine', pitch: 26, variation: 20, attack: 0.15, length: 2.2, wingRate: 3,
    fx: { friction: { on: false, amount: 20 }, echo: { on: false, amount: 25 }, habitat: { on: true, amount: 70 } } },
  { id: 'stridulus', name: 'STRIDULUS', code: 'INS-003', voice: 'импульсы', wave: 'sawtooth', pitch: 50, variation: 35, attack: 0.005, length: 0.6, wingRate: 30,
    fx: { friction: { on: true, amount: 60 }, echo: { on: true, amount: 35 }, habitat: { on: false, amount: 30 } } },
  { id: 'vesper', name: 'VESPER', code: 'INS-004', voice: 'тоны', wave: 'triangle', pitch: 62, variation: 15, attack: 0.01, length: 0.7, wingRate: 7,
    fx: { friction: { on: false, amount: 20 }, echo: { on: true, amount: 45 }, habitat: { on: true, amount: 30 } } },
];

export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
export const WAVES = ['sine', 'square', 'sawtooth', 'triangle'];

// Порядок эффектов у каждого экземпляра свой
export const CHAINS = { A: ['friction', 'echo', 'habitat'], B: ['habitat', 'echo', 'friction'] };

const copy = (fx) => Object.fromEntries(Object.entries(fx).map(([k, v]) => [k, { ...v }]));

export function makeSpecimen(index, volume = 70) {
  const s = SPECIES[index];
  return { species: index, wave: s.wave, pitch: s.pitch, variation: s.variation, volume, mutation: 0, fx: copy(s.fx) };
}

const chance = (p) => Math.random() < p;
const int = (max) => Math.floor(Math.random() * max);

export function randomPattern() {
  return Array.from({ length: 16 }, () => ({ on: chance(0.3), note: int(12) }));
}

export function mutate(spec) {
  return {
    ...spec,
    wave: WAVES[int(4)],
    pitch: 15 + int(70),
    variation: int(101),
    mutation: spec.mutation + 1,
    fx: Object.fromEntries(Object.keys(spec.fx).map((k) => [k, { on: chance(0.5), amount: 10 + int(70) }])),
  };
}
