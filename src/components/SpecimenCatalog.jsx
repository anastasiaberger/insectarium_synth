import { SPECIES } from '../audio/presets.js';
import { Bug } from './Bugs.jsx';

export default function SpecimenCatalog({ specimens, active, onPick }) {
  return (
    <section className="cat" aria-label="Specimen catalog">
      {SPECIES.map((s, i) => (
        <button
          key={s.id}
          className={'card' + (specimens.A.species === i ? ' is-a' : specimens.B.species === i ? ' is-b' : '')}
          aria-pressed={specimens[active].species === i}
          onClick={() => onPick(i)}
        >
          <Bug name={s.id} size={84} />
          <strong>{s.name}</strong>
          <small>{s.code} · {s.voice}</small>
        </button>
      ))}
    </section>
  );
}
