# Moodboard Lab

Pick a feeling, get a palette.

Moodboard Lab turns a psychological profile (Trust, Calm, Royal, Futuristic, and more) into a grid of paint-chip color palettes. Open one to see it on realistic mockups, remix it with simple sliders, and export it as CSS, Tailwind, or JSON.

**Status:** Phases 1 to 3 are done: scaffold, tested palette generation, and WCAG contrast checks. The core UI is next. [Open the live site](https://moodboard-lab.vercel.app/).

## Planned features

- 16 profile pills that load palettes for the feeling they target
- Paint-chip palette cards with generated names
- Text contrast that passes WCAG AA on every palette
- Four realistic previews: website hero, business card, social post, app screen
- Remix sliders for warmth, boldness, and brightness, shareable by URL
- Export to CSS variables, a Tailwind config, or JSON
- No accounts, cookies, analytics, or third-party requests

## Planned stack

| Part       | Choice                                              |
| ---------- | --------------------------------------------------- |
| App        | Vite, React, TypeScript                             |
| Styling    | Tailwind, native HTML elements, CSS-first motion    |
| Color math | OKLCH with `culori`                                 |
| Tests      | Vitest with Testing Library (Playwright in Phase 8) |
| Hosting    | Vercel                                              |

## Development

```bash
npm install
npm run dev          # local dev server
npm run lint         # oxlint
npm run typecheck    # tsc -b
npm test             # Vitest
npm run build        # typecheck and production build
npm run format       # Prettier
```

Needs Node 22.12 or newer.

## Performance baseline

Measured at the end of Phase 1 with an empty app shell.

| Asset                            | Size        | Gzip     |
| -------------------------------- | ----------- | -------- |
| JS (React 19)                    | 220.24 kB   | 68.91 kB |
| CSS                              | 12.86 kB    | 3.71 kB  |
| Fonts (Latin, self-hosted)       | about 90 kB | n/a      |
| JS with Preact alias (test only) | 16.75 kB    | 7.11 kB  |

**Decision:** React stays. Preact would save about 62 kB gzip, but React is not the bottleneck yet. **Switch trigger:** if initial JS passes 100 kB gzip by the end of Phase 5, add the Preact alias.

**Targets:** initial JS at most 120 kB gzip, Lighthouse mobile performance 90+ and accessibility 95+, no layout shift from fonts.

## Deploying

The static site is hosted on Vercel and deploys from the private GitHub repo. GitHub Actions runs lint, typecheck, tests, and build on pushes to `main`.

## Docs

- [Architecture](docs/ARCHITECTURE.md): design, data model, engine pipeline, decision log
- [Phase plan](docs/PHASES.md): eight build phases with done-when checklists
- [Handoff](docs/HANDOFF.md): project context for new working sessions
- [Phase 3 builder handoff](docs/HANDOFF-PHASE-3.md): self-contained brief for another AI tool or developer

## License

To be added before launch.
