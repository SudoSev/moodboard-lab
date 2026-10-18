export function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <main
        id="main"
        className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-6 px-4 py-16"
      >
        <h1 className="font-display text-5xl font-semibold tracking-tight sm:text-7xl">
          Moodboard Lab
        </h1>
        <p className="text-muted max-w-prose text-lg">
          Pick a feeling, get a palette. The first version is on its way.
        </p>
      </main>
      <footer className="text-muted px-4 pb-8 text-center text-sm">
        <a className="underline underline-offset-4" href="privacy.html">
          Privacy
        </a>
      </footer>
    </>
  );
}
