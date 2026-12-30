import { useEffect, useRef } from 'react';
import { peekEngine } from '../audio/synth.js';
import Slider from './Slider.jsx';

export default function Observation({ specimens, mix, onVolume, onMix }) {
  const canvas = useRef(null);

  // SONIC TRACE рисует настоящий сигнал из анализатора
  useEffect(() => {
    const el = canvas.current;
    const g = el.getContext('2d');
    const data = new Uint8Array(2048);
    let frame;
    const draw = () => {
      const engine = peekEngine();
      data.fill(128);
      if (engine) engine.analyser.getByteTimeDomainData(data);
      g.clearRect(0, 0, el.width, el.height);
      g.strokeStyle = '#A8D58A';
      g.lineWidth = 2;
      g.beginPath();
      for (let x = 0; x < el.width; x++) {
        const v = (data[x * 2] - 128) / 128;
        const y = el.height / 2 - v * el.height * 0.9;
        if (x === 0) g.moveTo(x, y);
        else g.lineTo(x, y);
      }
      g.stroke();
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="panel dark">
      <h2>SONIC TRACE</h2>
      <canvas ref={canvas} width="600" height="160" role="img" aria-label="Live sound signal" />
      <Slider label="SPECIMEN A" value={specimens.A.volume} onChange={(v) => onVolume('A', v)} />
      <Slider label="SPECIMEN B" value={specimens.B.volume} onChange={(v) => onVolume('B', v)} />
      <Slider label="PAN" value={mix.pan} onChange={(pan) => onMix({ pan })} />
      <Slider label="MASTER" value={mix.master} onChange={(master) => onMix({ master })} />
    </section>
  );
}
