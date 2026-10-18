import { useEffect, useMemo, useRef, useState } from 'react';
import { NOTES } from '../data/notes';
import { PROFILES } from '../data/profiles';
import { generatePalettes } from '../engine/generate';
import { readableOn } from '../engine/contrast';
import type { Palette, Profile, Role } from '../types';
import { readUrlState, writeUrlState } from '../state/urlState';
import './app.css';

const PROFILE_NAMES = Object.keys(PROFILES) as Profile[];
const ROLES: Role[] = ['primary', 'accent', 'background', 'surface', 'text'];
const ROLE_NAMES: Record<Role, string> = {
  primary: 'Primary',
  accent: 'Accent',
  background: 'Background',
  surface: 'Surface',
  text: 'Text',
};
const DEFAULT_COUNT = 12;
const MAX_COUNT = 48;

function countForCard(card: number | null): number {
  return card === null ? DEFAULT_COUNT : Math.ceil((card + 1) / DEFAULT_COUNT) * DEFAULT_COUNT;
}

function profileHue(profile: Profile): number {
  const [min, max] = PROFILES[profile].hueRanges[0];
  return ((min + max) / 2 + 360) % 360;
}

function ProfilePills({
  selected,
  onSelect,
}: {
  selected: Profile;
  onSelect: (profile: Profile) => void;
}) {
  return (
    <nav aria-label="Palette moods" className="profile-pills">
      {PROFILE_NAMES.map((profile) => {
        const hue = profileHue(profile);
        return (
          <button
            aria-pressed={selected === profile}
            className="profile-pill"
            key={profile}
            onClick={() => onSelect(profile)}
            style={{ backgroundColor: `oklch(94% 0.035 ${hue})`, color: `oklch(30% 0.06 ${hue})` }}
          >
            {profile === 'speedy' ? 'Speedy' : profile[0].toUpperCase() + profile.slice(1)}
          </button>
        );
      })}
    </nav>
  );
}

function PaletteCard({
  palette,
  onOpen,
  onCopy,
}: {
  palette: Palette;
  onOpen: () => void;
  onCopy: (hex: string) => void;
}) {
  return (
    <article className="palette-card">
      <div className="palette-bands">
        {ROLES.map((role) => (
          <button
            className="palette-band"
            key={role}
            onClick={() => onCopy(palette.hex[role])}
            aria-label={`Copy ${ROLE_NAMES[role]} color ${palette.hex[role]}`}
            style={{ backgroundColor: palette.hex[role], color: readableOn(palette.hex[role]) }}
          >
            {palette.hex[role]}
          </button>
        ))}
      </div>
      <button className="palette-name" onClick={onOpen} aria-label={`Open ${palette.name} palette`}>
        {palette.name}
      </button>
    </article>
  );
}

function ContrastTable({ palette }: { palette: Palette }) {
  return (
    <div className="table-scroll">
      <table>
        <caption>Color contrast ratios</caption>
        <thead>
          <tr>
            <th scope="col">Foreground</th>
            <th scope="col">On</th>
            <th scope="col">Ratio</th>
            <th scope="col">AA</th>
          </tr>
        </thead>
        <tbody>
          {palette.contrast.map((result) => (
            <tr key={`${result.foreground}-${result.background}`}>
              <th scope="row">{ROLE_NAMES[result.foreground]}</th>
              <td>{ROLE_NAMES[result.background]}</td>
              <td>{result.ratio.toFixed(2)}:1</td>
              <td>{result.passAA ? 'Pass' : 'Check'}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DetailDialog({ palette, onClose }: { palette: Palette | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (palette && !dialog.open) dialog.showModal();
    if (!palette && dialog.open) dialog.close();
  }, [palette]);
  return (
    <dialog ref={ref} className="detail-dialog" aria-labelledby="detail-title" onClose={onClose}>
      {palette && (
        <div className="dialog-content">
          <button
            className="dialog-close"
            onClick={() => ref.current?.close()}
            aria-label="Close palette details"
          >
            ×
          </button>
          <p className="eyebrow">{palette.profile} palette</p>
          <h2 id="detail-title">{palette.name}</h2>
          <div className="detail-swatches">
            {ROLES.map((role) => (
              <div
                key={role}
                style={{ backgroundColor: palette.hex[role], color: readableOn(palette.hex[role]) }}
              >
                <span>{ROLE_NAMES[role]}</span>
                <code>{palette.hex[role]}</code>
              </div>
            ))}
          </div>
          <p className="reasoning">{palette.reasoning}</p>
          <ContrastTable palette={palette} />
          <section className="note-block" aria-labelledby="note-title">
            <h3 id="note-title">A note on color</h3>
            <p>{palette.note.text}</p>
            <p>
              <strong>Evidence: {palette.note.evidence}.</strong> {palette.note.caveat}
            </p>
          </section>
          <details className="advanced">
            <summary>Advanced: OKLCH values</summary>
            <dl>
              {ROLES.map((role) => (
                <div key={role}>
                  <dt>{ROLE_NAMES[role]}</dt>
                  <dd>
                    <code>
                      {palette.colors[role].l.toFixed(3)} {palette.colors[role].c.toFixed(3)}{' '}
                      {palette.colors[role].h.toFixed(1)}°
                    </code>
                  </dd>
                </div>
              ))}
            </dl>
          </details>
        </div>
      )}
    </dialog>
  );
}

export function App() {
  const initial = useMemo(() => readUrlState(), []);
  const [profile, setProfile] = useState(initial.profile);
  const [seed, setSeed] = useState(initial.seed);
  const [card, setCard] = useState<number | null>(initial.card);
  const [count, setCount] = useState(countForCard(initial.card));
  const [announcement, setAnnouncement] = useState('');
  const palettes = useMemo(
    () =>
      generatePalettes({ profile, seed }, count).map((palette) => ({
        ...palette,
        note: NOTES[profile],
      })),
    [profile, seed, count],
  );
  const selectedPalette = card === null ? null : (palettes[card] ?? null);

  useEffect(() => {
    const sync = () => {
      const state = readUrlState();
      setProfile(state.profile);
      setSeed(state.seed);
      setCard(state.card);
      setCount(countForCard(state.card));
    };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  function update(nextProfile: Profile, nextSeed: number, nextCard: number | null) {
    setProfile(nextProfile);
    setSeed(nextSeed);
    setCard(nextCard);
    writeUrlState({ profile: nextProfile, seed: nextSeed, card: nextCard });
  }

  async function copy(hex: string) {
    try {
      await navigator.clipboard.writeText(hex);
      setAnnouncement(`${hex} copied to clipboard.`);
    } catch {
      setAnnouncement(`Could not copy ${hex}.`);
    }
  }

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="/" aria-label="Moodboard Lab home">
          <svg aria-hidden="true" viewBox="0 0 30 30">
            <rect x="2" y="3" width="26" height="7" rx="3.5" fill="#cf795f" />
            <rect x="2" y="12" width="26" height="7" rx="3.5" fill="#728f89" />
            <rect x="2" y="21" width="26" height="7" rx="3.5" fill="#d9b75f" />
          </svg>
          <span>
            Moodboard <b>Lab</b>
          </span>
        </a>
        <span className="site-tagline">Color, with a feeling.</span>
      </header>
      <main id="main" className="app-main">
        <section className="intro">
          <p className="eyebrow">Find your starting point</p>
          <h1>
            Pick a feeling.
            <br />
            <span>Find your colors.</span>
          </h1>
          <p>Explore palettes shaped around the mood you want to share.</p>
        </section>
        <section className="palette-section" aria-label="Palette browser">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Choose a mood</p>
              <h2>What should it feel like?</h2>
            </div>
            <button
              className="surprise-button"
              onClick={() => update(profile, Math.floor(Math.random() * 2_147_483_647), null)}
            >
              Surprise me <span aria-hidden="true">↗</span>
            </button>
          </div>
          <ProfilePills selected={profile} onSelect={(next) => update(next, seed, null)} />
          <p className="results-label">
            {palettes.length} palettes for <strong>{profile}</strong>
          </p>
          <div className="palette-grid">
            {palettes.map((palette, index) => (
              <PaletteCard
                key={palette.id}
                palette={palette}
                onOpen={() => update(profile, seed, index)}
                onCopy={copy}
              />
            ))}
          </div>
          {count < MAX_COUNT && (
            <button
              className="show-more"
              onClick={() => {
                setCount((value) => value + DEFAULT_COUNT);
                setAnnouncement(`More ${profile} palettes loaded.`);
              }}
            >
              Show more palettes <span aria-hidden="true">↓</span>
            </button>
          )}
        </section>
      </main>
      <footer className="site-footer">
        <span>Made for curious color people.</span>
        <a href="privacy.html">Privacy</a>
      </footer>
      <output className="sr-only" aria-live="polite">
        {announcement || `${palettes.length} ${profile} palettes loaded.`}
      </output>
      <DetailDialog
        palette={selectedPalette}
        onClose={() => {
          if (card !== null) update(profile, seed, null);
        }}
      />
    </>
  );
}
