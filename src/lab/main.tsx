// Throwaway tuning page for Phase 2. Dev server only (not in the production build).
// Delete this folder and lab.html when Phase 2 is signed off.
import { createRoot } from 'react-dom/client';
import { PROFILES } from '../data/profiles';
import { generatePalettes } from '../engine/generate';
import type { Profile, Role } from '../types';
import '../styles/index.css';

const roles: Role[] = ['primary', 'accent', 'background', 'surface', 'text'];
const seed = Number(new URLSearchParams(location.search).get('s') ?? 1);

createRoot(document.getElementById('root')!).render(
  <main style={{ padding: 16 }}>
    <h1>Swatch lab, seed {seed}</h1>
    {(Object.keys(PROFILES) as Profile[]).map((profile) => (
      <section key={profile} id={profile} style={{ marginBottom: 24 }}>
        <h2 style={{ textTransform: 'capitalize' }}>{profile}</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
          {generatePalettes({ profile, seed }).map((p) => (
            <figure key={p.id} style={{ margin: 0, width: 120, border: '1px solid #ddd' }}>
              {roles.map((r) => (
                <div
                  key={r}
                  style={{ background: p.hex[r], height: r === 'primary' ? 44 : 22 }}
                  title={`${r} ${p.hex[r]}`}
                />
              ))}
              <figcaption style={{ fontSize: 11, padding: 4, background: '#fff' }}>
                {p.name}
                <br />
                {p.harmony}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    ))}
  </main>,
);
