import './preview.css';

export default function AppScreen() {
  return (
    <section className="preview app-preview" aria-label="App screen preview">
      <article className="phone-screen">
        <div className="phone-status">
          <span>9:41</span>
          <span>●●● &nbsp; ▰</span>
        </div>
        <header className="app-greeting">
          <span>MONDAY, MAY 12</span>
          <span className="app-avatar">J</span>
        </header>
        <h3>
          Good morning,
          <br />
          Jordan.
        </h3>
        <p>Make today feel like yours.</p>
        <div className="app-feature">
          <span>YOUR DAILY PAUSE</span>
          <strong>
            Find a moment
            <br />
            of calm.
          </strong>
          <span className="app-cta" aria-hidden="true">
            ↗
          </span>
        </div>
        <div className="app-list">
          <span>Today</span>
          <span>
            Start where you are <b>→</b>
          </span>
          <span>
            One step at a time <b>→</b>
          </span>
        </div>
        <nav className="app-nav">
          <span>
            ⌂<small>Today</small>
          </span>
          <span>
            ◷<small>Explore</small>
          </span>
          <span>
            ○<small>You</small>
          </span>
        </nav>
      </article>
    </section>
  );
}
