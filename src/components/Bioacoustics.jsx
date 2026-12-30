import { CHAINS } from '../audio/presets.js';

const LABELS = { friction: 'FRICTION', echo: 'ECHO', habitat: 'HABITAT' };

export default function Bioacoustics({ id, fx, onChange }) {
  return (
    <div>
      <div className="muted caption">BIOACOUSTICS · SOURCE →</div>
      <div className="three">
        {CHAINS[id].map((name) => (
          <div key={name} className="effect">
            <button className="pill" aria-pressed={fx[name].on} onClick={() => onChange(name, { on: !fx[name].on })}>
              {LABELS[name]}
            </button>
            <input
              type="range" min="0" max="100" value={fx[name].amount}
              aria-label={LABELS[name] + ' amount'}
              onChange={(e) => onChange(name, { amount: Number(e.target.value) })}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
