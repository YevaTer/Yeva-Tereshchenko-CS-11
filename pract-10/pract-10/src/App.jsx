import { useState } from "react";
import { books } from "./data/books";
import Header from "./components/header/header";
import HeroSection from "./components/HeroSection/herosect";
import BookCatalog from "./components/bookCatalog/bookcatalog";
import FeaturedSection from "./components/featuredSection/featured";
import BookSpotlight from "./components/bookSpotlight/spotlight";
import Footer from "./components/footer/footer";
import "./App.css";

export default function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (book) => {
    setCart((prev) => [...prev, book]);
  };

  return (
    <div id="top">
      <Header cartCount={cart.length} />
      <main>
        <HeroSection />
        <BookCatalog books={books} onAddToCart={handleAddToCart} />
        <FeaturedSection />
        <BookSpotlight />
      </main>
      <Footer />
    </div>
  );
}