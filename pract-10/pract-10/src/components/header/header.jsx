import "./header.css";


export default function Header({ cartCount }) {
  const navItems = ["HOME", "ABOUT", "CONTACT", "PAGE 1", "PAGE 2", "SHOP"];

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand">Book Store</a>

        <nav className="nav">
          {navItems.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}>
              {item}
            </a>
          ))}
        </nav>

        <button type="button" className="cart-btn" aria-label="Cart">
          🛒 <span>{cartCount}</span>
        </button>
      </div>
    </header>
  );
}