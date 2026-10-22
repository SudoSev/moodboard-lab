import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import type { CSSProperties, KeyboardEvent } from 'react';
import { NOTES } from '../data/notes';
import { PROFILES } from '../data/profiles';
import { generatePalettes } from '../engine/generate';
import { readableOn } from '../engine/contrast';
import { exportCss } from '../export/css';
import { exportJson } from '../export/json';
import { exportTailwind } from '../export/tailwind';
import type { Palette, Profile, Role, Shift } from '../types';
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
const DEFAULT_SHIFT: Shift = { warmth: 0, boldness: 0, brightness: 0 };
const REMIX_CONTROLS: { key: keyof Shift; label: string; negative: string; positive: string }[] = [
  { key: 'warmth', label: 'Cooler / warmer', negative: 'Cooler', positive: 'Warmer' },
  { key: 'boldness', label: 'Softer / bolder', negative: 'Softer', positive: 'Bolder' },
  { key: 'brightness', label: 'Darker / lighter', negative: 'Darker', positive: 'Lighter' },
];
const WebsiteHero = lazy(() => import('./previews/WebsiteHero'));
const BusinessCard = lazy(() => import('./previews/BusinessCard'));
const SocialPost = lazy(() => import('./previews/SocialPost'));
const AppScreen = lazy(() => import('./previews/AppScreen'));
const PREVIEWS = [
  { id: 'website', label: 'Website' },
  { id: 'business', label: 'Business card' },
  { id: 'social', label: 'Social post' },
  { id: 'app', label: 'App screen' },
] as const;
type PreviewId = (typeof PREVIEWS)[number]['id'];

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
  onOpen: (trigger: HTMLButtonElement) => void;
  onCopy: (hex: string) => void;
}) {
  const nameButton = useRef<HTMLButtonElement>(null);

  return (
    <article
      className="palette-card reveal"
      style={{ '--card-primary': palette.hex.primary } as CSSProperties}
    >
      <div
        className="palette-bands"
        role="presentation"
        onClick={(event) => {
          if (event.target === event.currentTarget && nameButton.current) {
            onOpen(nameButton.current);
          }
        }}
      >
        {ROLES.map((role, index) => (
          <button
            className="palette-band"
            key={role}
            onClick={() => onCopy(palette.hex[role])}
            aria-label={`Copy ${ROLE_NAMES[role]} color ${palette.hex[role]}`}
            style={
              {
                '--band-index': index,
                backgroundColor: palette.hex[role],
                color: readableOn(palette.hex[role]),
              } as CSSProperties
            }
          >
            {palette.hex[role]}
          </button>
        ))}
      </div>
      <button
        ref={nameButton}
        className="palette-name"
        onClick={(event) => onOpen(event.currentTarget)}
        aria-label={`Open ${palette.name} palette`}
      >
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

function DetailDialog({
  palette,
  shift,
  onClose,
  onCopy,
  copyToast,
  onShiftChange,
  onResetShift,
  announcement,
}: {
  palette: Palette | null;
  shift: Shift;
  onClose: () => void;
  onCopy: (value: string, label?: string) => void;
  copyToast: { id: number; message: string; inDialog: boolean };
  onShiftChange: (shift: Shift) => void;
  onResetShift: () => void;
  announcement: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const [preview, setPreview] = useState<PreviewId>('website');
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const closeOnBackdrop = (event: MouseEvent) => {
      if (event.target === dialog) dialog.close();
    };
    dialog.addEventListener('click', closeOnBackdrop);
    if (palette && !dialog.open) dialog.showModal();
    if (!palette && dialog.open) dialog.close();
    return () => dialog.removeEventListener('click', closeOnBackdrop);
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
                <button
                  type="button"
                  className="swatch-copy"
                  aria-label={`Copy ${ROLE_NAMES[role]} color ${palette.hex[role]}`}
                  onClick={() => onCopy(palette.hex[role])}
                >
                  <code>{palette.hex[role]}</code>
                </button>
              </div>
            ))}
          </div>
          <section className="preview-section" aria-label="Palette previews">
            <div
              className="preview-tabs"
              role="tablist"
              tabIndex={-1}
              aria-label="Preview type"
              onKeyDown={(event: KeyboardEvent<HTMLDivElement>) => {
                if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
                const tabs = [
                  ...event.currentTarget.querySelectorAll<HTMLButtonElement>('[role="tab"]'),
                ];
                const current = tabs.indexOf(event.target as HTMLButtonElement);
                const next =
                  event.key === 'Home'
                    ? 0
                    : event.key === 'End'
                      ? tabs.length - 1
                      : (current + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) %
                        tabs.length;
                event.preventDefault();
                tabs[next].focus();
                tabs[next].click();
              }}
            >
              {PREVIEWS.map(({ id, label }) => (
                <button
                  key={id}
                  id={`preview-tab-${id}`}
                  type="button"
                  role="tab"
                  aria-selected={preview === id}
                  aria-controls="preview-panel"
                  tabIndex={preview === id ? 0 : -1}
                  onClick={() => setPreview(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div
              id="preview-panel"
              role="tabpanel"
              aria-labelledby={`preview-tab-${preview}`}
              className="preview-stage"
              style={
                {
                  '--c-primary': palette.hex.primary,
                  '--c-accent': palette.hex.accent,
                  '--c-background': palette.hex.background,
                  '--c-surface': palette.hex.surface,
                  '--c-text': palette.hex.text,
                  '--c-on-primary': readableOn(palette.hex.primary),
                  '--c-on-accent': readableOn(palette.hex.accent),
                } as CSSProperties
              }
            >
              <Suspense
                fallback={
                  <output className="preview-loading" aria-live="polite">
                    Loading preview…
                  </output>
                }
              >
                {preview === 'website' && <WebsiteHero />}
                {preview === 'business' && <BusinessCard />}
                {preview === 'social' && <SocialPost />}
                {preview === 'app' && <AppScreen />}
              </Suspense>
            </div>
          </section>
          <section className="remix-panel" aria-labelledby="remix-title">
            <div className="remix-heading">
              <h3 id="remix-title">Remix this palette</h3>
              <button
                type="button"
                className="remix-reset"
                onClick={onResetShift}
                disabled={Object.values(shift).every((value) => value === 0)}
              >
                Reset
              </button>
            </div>
            <div className="remix-controls">
              {REMIX_CONTROLS.map(({ key, label, negative, positive }) => {
                const value = shift[key];
                const current =
                  value === 0
                    ? 'Balanced 0'
                    : `${value > 0 ? positive : negative} ${value > 0 ? '+' : ''}${value.toFixed(1)}`;
                return (
                  <div className="remix-control" key={key}>
                    <div className="remix-control-label">
                      <label htmlFor={`remix-${key}`}>{label}</label>
                      <output htmlFor={`remix-${key}`}>{current}</output>
                    </div>
                    <input
                      id={`remix-${key}`}
                      type="range"
                      min="-1"
                      max="1"
                      step="0.1"
                      value={value}
                      onChange={(event) =>
                        onShiftChange({ ...shift, [key]: Number(event.currentTarget.value) })
                      }
                    />
                  </div>
                );
              })}
            </div>
          </section>
          <p className="reasoning">{palette.reasoning}</p>
          <ContrastTable palette={palette} />
          <section className="note-block" aria-labelledby="note-title">
            <h3 id="note-title">A note on color</h3>
            <p>{palette.note.text}</p>
            <p>
              <strong>Evidence: {palette.note.evidence}.</strong> {palette.note.caveat}
            </p>
          </section>
          <section className="export-panel" aria-labelledby="export-title">
            <h3 id="export-title">Export this palette</h3>
            <p>Copy the colors into your project.</p>
            <output className="sr-only" aria-live="polite">
              {announcement}
            </output>
            <div>
              <button onClick={() => onCopy(exportCss(palette), 'CSS variables')}>Copy CSS</button>
              <button onClick={() => onCopy(exportTailwind(palette), 'Tailwind config')}>
                Copy Tailwind
              </button>
              <button onClick={() => onCopy(exportJson(palette), 'JSON')}>Copy JSON</button>
            </div>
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
      {palette && copyToast.inDialog && copyToast.message && (
        <output key={copyToast.id} className="copy-toast copy-toast-dialog" aria-hidden="true">
          {copyToast.message}
        </output>
      )}
    </dialog>
  );
}

export function App() {
  const initial = useMemo(() => readUrlState(), []);
  const [profile, setProfile] = useState(initial.profile);
  const [seed, setSeed] = useState(initial.seed);
  const [shift, setShift] = useState(initial.shift);
  const [card, setCard] = useState<number | null>(initial.card);
  const [count, setCount] = useState(countForCard(initial.card));
  const [announcement, setAnnouncement] = useState('');
  const [copyToast, setCopyToast] = useState({ id: 0, message: '', inDialog: false });
  const dialogOpener = useRef<HTMLElement | null>(null);
  const palettes = useMemo(
    () =>
      generatePalettes({ profile, seed, remix: { shift } }, count).map((palette) => ({
        ...palette,
        note: NOTES[profile],
      })),
    [profile, seed, shift, count],
  );
  const selectedPalette = card === null ? null : (palettes[card] ?? null);

  useEffect(() => {
    const sync = () => {
      const state = readUrlState();
      setProfile(state.profile);
      setSeed(state.seed);
      setShift(state.shift);
      setCard(state.card);
      setCount(countForCard(state.card));
    };
    window.addEventListener('popstate', sync);
    return () => window.removeEventListener('popstate', sync);
  }, []);

  function update(
    nextProfile: Profile,
    nextSeed: number,
    nextCard: number | null,
    nextShift: Shift = shift,
    replace = false,
  ) {
    setProfile(nextProfile);
    setSeed(nextSeed);
    setShift(nextShift);
    setCard(nextCard);
    writeUrlState(
      { profile: nextProfile, seed: nextSeed, shift: nextShift, card: nextCard },
      replace,
    );
  }

  async function copy(value: string, label = value, inDialog = false) {
    try {
      await navigator.clipboard.writeText(value);
      const message = `${label} copied to clipboard.`;
      setAnnouncement(message);
      setCopyToast((toast) => ({ id: toast.id + 1, message, inDialog }));
    } catch {
      const message = `Could not copy ${label}.`;
      setAnnouncement(message);
      setCopyToast((toast) => ({ id: toast.id + 1, message, inDialog }));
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
                onOpen={(trigger) => {
                  dialogOpener.current = trigger;
                  update(profile, seed, index);
                }}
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
        <span className="designer-credit">Created by Nazarian Designs</span>
      </footer>
      <output className="sr-only" aria-live="polite">
        {announcement || `${palettes.length} ${profile} palettes loaded.`}
      </output>
      {copyToast.message && !copyToast.inDialog && (
        <output key={copyToast.id} className="copy-toast" aria-hidden="true">
          {copyToast.message}
        </output>
      )}
      <DetailDialog
        palette={selectedPalette}
        shift={shift}
        onCopy={(value, label) => copy(value, label, true)}
        copyToast={copyToast}
        announcement={announcement}
        onShiftChange={(nextShift) => update(profile, seed, card, nextShift, true)}
        onResetShift={() => update(profile, seed, card, DEFAULT_SHIFT)}
        onClose={() => {
          setCopyToast((toast) => (toast.inDialog ? { ...toast, message: '' } : toast));
          const opener = dialogOpener.current;
          dialogOpener.current = null;
          requestAnimationFrame(() => opener?.focus());
          if (card !== null) update(profile, seed, null);
        }}
      />
    </>
  );
}
