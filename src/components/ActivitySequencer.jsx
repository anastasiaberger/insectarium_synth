import { NOTES, SPECIES } from '../audio/presets.js';
import Slider from './Slider.jsx';

export default function ActivitySequencer({ specimens, patterns, active, step, playing, bpm, onPlay, onRandom, onBpm, onCell }) {
  return (
    <section className="panel">
      <div className="bar">
        <h2>ACTIVITY PATTERN</h2>
        <div className="controls">
          <button className="play" onClick={onPlay}>{playing ? '■ STOP' : '▶ PLAY'}</button>
          <button className="ghost" onClick={onRandom}>RANDOM</button>
          <div className="bpm"><Slider label="BPM" value={bpm} onChange={onBpm} min={60} max={180} /></div>
        </div>
      </div>
      {['A', 'B'].map((id) => (
        <div key={id} className={`s-${id}${active === id ? '' : ' off'}`}>
          <div className="accent caption">{id} · {SPECIES[specimens[id].species].name}</div>
          <div className="steps">
            {patterns[id].map((cell, i) => (
              <div key={i} className="cell">
                <button
                  className={'step' + (step === i ? ' now' : '')}
                  aria-label={`${id} step ${i + 1}`} aria-pressed={cell.on}
                  onClick={() => onCell(id, i, { on: !cell.on })}
                >
                  {i + 1}
                </button>
                <select aria-label={`${id} step ${i + 1} note`} value={cell.note} onChange={(e) => onCell(id, i, { note: Number(e.target.value) })}>
                  {NOTES.map((n, k) => <option key={n} value={k}>{n}</option>)}
                </select>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
