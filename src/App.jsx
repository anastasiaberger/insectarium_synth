import { useEffect, useRef, useState } from 'react';
import { makeSpecimen, mutate, randomPattern } from './audio/presets.js';
import { applySettings, getEngine, playNote } from './audio/synth.js';
import { startSequencer } from './audio/sequencer.js';
import Header from './components/Header.jsx';
import SpecimenCatalog from './components/SpecimenCatalog.jsx';
import Specimen from './components/Specimen.jsx';
import ActivitySequencer from './components/ActivitySequencer.jsx';
import Stimulation from './components/Stimulation.jsx';
import Observation from './components/Observation.jsx';
import { BugDefs } from './components/Bugs.jsx';

const startPattern = (notes) => Array.from({ length: 16 }, (_, i) => ({ on: i in notes, note: notes[i] ?? 0 }));

export default function App() {
  const [active, setActive] = useState('A');
  const [specimens, setSpecimens] = useState(() => ({ A: makeSpecimen(0, 45), B: makeSpecimen(1, 80) }));
  const [patterns, setPatterns] = useState(() => ({
    A: startPattern({ 0: 0, 8: 7 }),
    B: startPattern({ 2: 0, 3: 0, 6: 3, 10: 7, 11: 7, 14: 10 }),
  }));
  const [mix, setMix] = useState({ master: 70, pan: 50 });
  const [bpm, setBpm] = useState(110);
  const [playing, setPlaying] = useState(false);
  const [step, setStep] = useState(-1);

  // секвенсор всегда видит свежие настройки
  const latest = useRef();
  latest.current = { specimens, patterns, bpm };

  useEffect(() => applySettings(specimens, mix), [specimens, mix]);

  useEffect(() => {
    if (!playing) return;
    return startSequencer(() => latest.current, setStep);
  }, [playing]);

  // включает звук и передаёт текущие настройки в аудиодвижок
  const wake = () => {
    getEngine();
    applySettings(specimens, mix);
  };

  const update = (id, patch) => setSpecimens((s) => ({ ...s, [id]: { ...s[id], ...patch } }));

  return (
    <div className="lab">
      <BugDefs />
      <div className="wrap">
        <Header />
        <SpecimenCatalog
          specimens={specimens}
          active={active}
          onPick={(i) => update(active, makeSpecimen(i, specimens[active].volume))}
        />
        <nav className="tabs" aria-label="Specimen">
          {['A', 'B'].map((id) => (
            <button key={id} className={`pill s-${id}`} aria-pressed={active === id} onClick={() => setActive(id)}>SPECIMEN {id}</button>
          ))}
        </nav>
        <main className="duo">
          {['A', 'B'].map((id) => (
            <Specimen
              key={id}
              id={id}
              spec={specimens[id]}
              hidden={active !== id}
              onChange={(patch) => update(id, patch)}
              onMutate={() => {
                update(id, mutate(specimens[id]));
                setPatterns((p) => ({ ...p, [id]: randomPattern() }));
              }}
            />
          ))}
        </main>
        <ActivitySequencer
          specimens={specimens}
          patterns={patterns}
          active={active}
          step={step}
          playing={playing}
          bpm={bpm}
          onPlay={() => {
            if (!playing) wake();
            setPlaying(!playing);
          }}
          onRandom={() => setPatterns({ A: randomPattern(), B: randomPattern() })}
          onBpm={setBpm}
          onCell={(id, i, patch) =>
            setPatterns((p) => ({ ...p, [id]: p[id].map((c, k) => (k === i ? { ...c, ...patch } : c)) }))
          }
        />
        <div className="low">
          <Stimulation
            active={active}
            onSwitch={setActive}
            onNote={(note) => {
              wake();
              playNote(active, specimens[active], note);
            }}
          />
          <Observation
            specimens={specimens}
            mix={mix}
            onVolume={(id, volume) => update(id, { volume })}
            onMix={(patch) => setMix((m) => ({ ...m, ...patch }))}
          />
        </div>
      </div>
    </div>
  );
}
