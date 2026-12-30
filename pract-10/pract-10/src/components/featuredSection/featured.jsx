import "./featured.css";

export default function FeaturedSection() {
  return (
    <section className="featured-section">
      <div className="container featured-grid">
        <div>
          <h2>Featured Books for Thoughtful Living</h2>
          <p>
            Discover a carefully selected collection of inspiring books about personal
            growth, nature, and quiet everyday moments.
          </p>
          <p className="meta"><strong>The Quiet Season</strong> — by Clara Ellison</p>
        </div>
        <img src="/images/book-7.png" alt="Simple Grace" />
      </div>
    </section>
  );
}