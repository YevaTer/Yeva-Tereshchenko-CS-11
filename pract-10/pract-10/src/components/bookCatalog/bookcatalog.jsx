import BookCard from "../bookCard/bookcard";
import "./bookcatalog.css";

export default function BookCatalog({ books, onAddToCart }) {
  return (
    <section id="catalog" className="catalog">
      <div className="container">
        <p className="eyebrow center">Book Collection</p>
        <h2 className="section-title center">My Books</h2>

        <div className="books-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onAddToCart={onAddToCart}
            />
          ))}
        </div>
      </div>
    </section>
  );
}