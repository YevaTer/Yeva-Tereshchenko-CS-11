import "./spotlight.css";

export default function BookSpotlight() {
  return (
    <section className="spotlight-section">
      <div className="container spotlight-grid">
        <img src="/images/book-8.png" alt="Hold Still" />
        <div>
          <h2>Hold Still</h2>
          <p className="meta">by Noah Reeves</p>
          <p>
            Through short essays and personal observations, Hold Still invites readers
            to pause, breathe, and become more present.
          </p>
          <p className="meta"><strong>Genre:</strong> Essays &amp; Reflections</p>
          <p className="meta"><strong>Price:</strong> $26.00</p>
        </div>
      </div>
    </section>
  );
}