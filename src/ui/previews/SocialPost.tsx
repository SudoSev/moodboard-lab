import './preview.css';

export default function SocialPost() {
  return (
    <section className="preview social-preview" aria-label="Social post preview">
      <article className="social-post">
        <header>
          <span className="social-avatar">F</span>
          <span>
            fieldnotes.studio<small>Design for the everyday</small>
          </span>
          <span className="social-menu">•••</span>
        </header>
        <div className="social-art">
          <span className="social-sun" />
          <span className="social-hill social-hill-back" />
          <span className="social-hill social-hill-front" />
          <strong>
            Find your
            <br />
            own rhythm.
          </strong>
        </div>
        <footer>
          <span>♡ &nbsp; ◇ &nbsp; ↗</span>
          <small>A little space to think, make, and begin again.</small>
        </footer>
      </article>
    </section>
  );
}
