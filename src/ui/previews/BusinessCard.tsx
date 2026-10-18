import './preview.css';

export default function BusinessCard() {
  return (
    <section className="preview business-preview" aria-label="Business card preview">
      <article className="business-card">
        <div className="business-top">
          <span className="business-mark">N</span>
          <span>
            FIELDNOTES
            <br />
            DESIGN CO.
          </span>
        </div>
        <div>
          <h3>Jordan Lee</h3>
          <p>Independent designer</p>
        </div>
        <div className="business-contact">
          <span>hello@fieldnotes.studio</span>
          <span>fieldnotes.studio</span>
        </div>
      </article>
      <article className="business-card business-card-back" aria-hidden="true">
        <div className="back-orbit">
          <span />
          <span />
          <span />
        </div>
        <span>
          Good things
          <br />
          take shape.
        </span>
      </article>
    </section>
  );
}
