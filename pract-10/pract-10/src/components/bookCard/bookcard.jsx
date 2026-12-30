import "./bookcard.css";

export default function BookCard({ book, onAddToCart }) {
  return (
    <article className="book-card">
      <div className="book-thumb" style={{ backgroundColor: book.bg }}>
        <img src={book.image} alt={book.title} />
      </div>
      <h3 className="book-title">{book.title}</h3>
      <p className="book-price">{book.price}</p>
      <button
        type="button"
        className="btn-secondary"
        onClick={() => onAddToCart(book)}
      >
        ADD TO CART
      </button>
    </article>
  );
}