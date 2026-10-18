# Moodboard Lab

**Pick a feeling, get a palette.** Explore color palettes shaped around 16 moods, preview them in familiar layouts, remix them, and copy the result into a project.

[Open the live Vercel demo](https://moodboard-lab.vercel.app/) · [![CI](https://github.com/Ninjasnaz/moodboard-lab/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/Ninjasnaz/moodboard-lab/actions/workflows/ci.yml)

![Moodboard Lab walkthrough: choose a mood, preview and remix a palette, then copy JSON](docs/assets/demo.gif)

## Screenshots

![Desktop view showing the mood selector and palette grid](docs/assets/home-desktop.png)

<img src="docs/assets/home-mobile.png" alt="Mobile view showing the mood selector and palette cards" width="320">

## What it does

- Browse 12 generated palettes for each of 16 moods.
- Open a palette to see website, business card, social post, and app screen previews.
- Remix warmth, boldness, and brightness, with the selected palette and settings shareable by URL.
- Copy any color or export a palette as CSS variables, Tailwind config, or JSON.
- See WCAG contrast ratios for each palette; body text is adjusted to meet AA on its background and surface.

## How palette generation works

Each mood has its own color ranges and harmony weights in `src/data/profiles.ts`. A seeded generator chooses hues and harmony, creates the five color roles in OKLCH, avoids near-duplicate hues in the same batch, applies the remix, and adjusts text lightness for AA contrast. Colors are then fitted to sRGB and returned with a generated name, contrast report, and short explanation. The same mood, seed, and remix always produce the same result.

## Motion and accessibility

Motion uses CSS transitions and keyframes, with content visible by default and animation limited to browsers that support it and users who have not requested reduced motion. A Playwright smoke flow checks keyboard use, palette copying, and same-origin requests on Chromium, WebKit, and an iPhone Safari profile. Axe scans the home page and palette dialog in those same browsers.

## Development

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run dev
```

Useful checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium webkit  # one-time browser setup
npm run test:e2e
```

GitHub Actions runs the checks on pushes to `main` and pull requests. Vercel hosts the live site from the private GitHub repository.

## License

The application source is licensed under the [MIT License](LICENSE). Bricolage Grotesque and Inter are separately licensed under the SIL Open Font License 1.1; their notices and license texts are served in [`public/licenses`](public/licenses).
