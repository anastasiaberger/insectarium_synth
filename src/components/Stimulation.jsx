import { useEffect, useRef, useState } from 'react';
import { NOTES } from '../audio/presets.js';

// Физические клавиши: работают и на русской раскладке
const CODES = ['KeyA', 'KeyW', 'KeyS', 'KeyE', 'KeyD', 'KeyF', 'KeyT', 'KeyG', 'KeyY', 'KeyH', 'KeyU', 'KeyJ'];

export default function Stimulation({ active, onSwitch, onNote }) {
  const [last, setLast] = useState(null);
  const handler = useRef(null);

  const hit = (note) => {
    setLast(note);
    onNote(note);
  };
  handler.current = hit;

  useEffect(() => {
    const down = (e) => {
      const note = CODES.indexOf(e.code);
      if (note < 0 || e.repeat || e.ctrlKey || e.metaKey || e.altKey || e.target.tagName === 'SELECT') return;
      handler.current(note);
    };
    window.addEventListener('keydown', down);
    return () => window.removeEventListener('keydown', down);
  }, []);

  return (
    <section className="panel">
      <div className="bar">
        <h2>STIMULATION</h2>
        <div className="controls">
          {['A', 'B'].map((id) => (
            <button key={id} className={`pill switch s-${id}`} aria-pressed={active === id} onClick={() => onSwitch(id)}>{id}</button>
          ))}
        </div>
      </div>
      <div className="keys">
        {NOTES.map((n, i) => (
          <button
            key={n}
            className={'key' + (n.length > 1 ? ' sharp' : '') + (last === i ? ' last' : '')}
            onPointerDown={() => hit(i)}
            onClick={(e) => e.detail === 0 && hit(i)}
          >
            <span>{n}</span>
            <small>{CODES[i].slice(3)}</small>
          </button>
        ))}
      </div>
      <div className="muted">Играет SPECIMEN {active}. Можно нажимать клавиши на клавиатуре.</div>
    </section>
  );
}
