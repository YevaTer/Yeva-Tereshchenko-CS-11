import "./herosect.css";

export default function HeroSection() {
  return (
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow">Over 4000 Amazon Reviews</p>
          <h1>Best selling book</h1>
          <p className="lead">
            Our bookstore is a welcoming space for readers, writers, and curious minds.
          </p>
          <a href="#catalog" className="btn-primary">VIEW MORE</a>
        </div>

        <div className="hero-media">
          <img src="/images/two-new-books-wrappers-4.jpg" alt="Everything Inside You" />
        </div>
      </div>
    </section>
  );
}