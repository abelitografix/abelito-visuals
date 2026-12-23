import { useState } from 'react';
import './ChristmasMode.css';

export default function ChristmasMode() {
  const [active, setActive] = useState(true);

  return (
    <section className={`christmas-mode ${active ? 'is-active' : 'is-paused'}`}>

      <div className="christmas-snow">
        {Array.from({ length: 20 }, (_, i) => (
          <span
            key={i}
            style={{
              '--left': `${(i * 37) % 100}%`,
              '--delay': `${-(i % 8) * 1.5}s`,
              '--duration': `${7 + (i % 5)}s`
            }}
          >
            ❄
          </span>
        ))}
      </div>

      <div className="christmas-banner">

        <div className="christmas-garland">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} className={`light light-${i % 4}`} />
          ))}
        </div>

        <div className="christmas-message">
          <strong>Merry Christmas, from Abelito.Visuals!</strong>

          <p>
            Bringing ideas to life, one creative vision at a time.
            Wishing you a season filled with joy, inspiration and
            beautiful moments. Thank you for being part of our
            creative journey.
          </p>

          <button
            type="button"
            onClick={() => setActive(!active)}
          >
            {active ? 'Stop animation' : 'Resume animation'}
          </button>
        </div>

        <div className="christmas-sleigh" aria-hidden="true">
          🎅 🛷 🦌🦌
        </div>

      </div>
    </section>
  );
}