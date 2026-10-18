# Moodboard Lab

Pick a feeling, get a palette.

Moodboard Lab turns a psychological profile (Trust, Calm, Royal, Futuristic, and more) into a grid of paint-chip color palettes. Open one to see it on realistic mockups, remix it with simple sliders, and export it as CSS, Tailwind, or JSON.

**Status:** planning is complete and the build is starting. There is no code yet.

## Planned features

- 16 profile pills that load palettes for the feeling they target
- Paint-chip palette cards with generated names
- Text contrast that passes WCAG AA on every palette
- Four realistic previews: website hero, business card, social post, app screen
- Remix sliders for warmth, boldness, and brightness, shareable by URL
- Export to CSS variables, a Tailwind config, or JSON
- No accounts, cookies, analytics, or third-party requests

## Planned stack

| Part | Choice |
|---|---|
| App | Vite, React, TypeScript |
| Styling | Tailwind, native HTML elements, CSS-first motion |
| Color math | OKLCH with `culori` |
| Tests | Vitest, Playwright |
| Hosting | GitHub Pages |

## Docs

- [Architecture](docs/ARCHITECTURE.md): design, data model, engine pipeline, decision log
- [Phase plan](docs/PHASES.md): eight build phases with done-when checklists
- [Handoff](docs/HANDOFF.md): project context for new working sessions

## License

To be added before launch.
