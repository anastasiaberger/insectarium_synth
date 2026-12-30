import { SPECIES, WAVES } from '../audio/presets.js';
import Bioacoustics from './Bioacoustics.jsx';
import Slider from './Slider.jsx';
import { Bug } from './Bugs.jsx';

const PATHS = {
  sine: 'M2 10Q11 -4 20 10T38 10',
  square: 'M2 16V4H20V16H38V4',
  sawtooth: 'M2 16L20 4V16L38 4V16',
  triangle: 'M2 10L11 3L29 17L38 10',
};

export default function Specimen({ id, spec, hidden, onChange, onMutate }) {
  const species = SPECIES[spec.species];
  return (
    <section className={`panel specimen s-${id}${hidden ? ' off' : ''}`}>
      <div className="title">
        <Bug name={species.id} size={120} />
        <div>
          <div className="accent">SPECIMEN {id}</div>
          <h2 className="name">{species.name}</h2>
          <div className="muted">{species.code} / MUTATION {String(spec.mutation).padStart(3, '0')}</div>
        </div>
      </div>

      <div>
        <div className="muted caption">WING PATTERN</div>
        <div className="waves">
          {WAVES.map((w) => (
            <button key={w} className="wave" aria-label={w} aria-pressed={spec.wave === w} onClick={() => onChange({ wave: w })}>
              <svg viewBox="0 0 40 20" width="36" height="18" aria-hidden="true">
                <path d={PATHS[w]} fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
            </button>
          ))}
        </div>
      </div>

      <div className="three">
        <Slider label="PITCH" value={spec.pitch} onChange={(pitch) => onChange({ pitch })} />
        <Slider label="INTENSITY" value={spec.volume} onChange={(volume) => onChange({ volume })} />
        <Slider label="VARIATION" value={spec.variation} onChange={(variation) => onChange({ variation })} />
      </div>

      <Bioacoustics id={id} fx={spec.fx} onChange={(name, patch) => onChange({ fx: { ...spec.fx, [name]: { ...spec.fx[name], ...patch } } })} />

      <button className="mutate" onClick={onMutate}>✦ MUTATION</button>
    </section>
  );
}
