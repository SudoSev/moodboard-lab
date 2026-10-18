import './preview.css';

export default function WebsiteHero() {
  return (
    <section className="preview website-preview" aria-label="Website hero preview">
      <header className="website-nav">
        <span className="preview-brand">FORMA</span>
        <span>Studio&nbsp;&nbsp; Journal&nbsp;&nbsp; Contact</span>
      </header>
      <div className="website-hero">
        <div>
          <p className="preview-kicker">A considered approach</p>
          <h3>
            Make room
            <br />
            for good ideas.
          </h3>
          <p>Brand and digital experiences for people building what comes next.</p>
          <span className="preview-button">
            Explore the studio <span aria-hidden="true">↗</span>
          </span>
        </div>
        <div className="website-art" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>
      <footer className="website-footer">
        <span>Independent creative studio</span>
        <span>Brooklyn · Everywhere</span>
      </footer>
    </section>
  );
}
