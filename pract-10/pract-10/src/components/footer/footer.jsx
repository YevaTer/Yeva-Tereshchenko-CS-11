import "./footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-brand">Book Store</div>
        <div className="footer-grid">
          <div>
            <h4>Address</h4>
            <p>840 Grove Street, Portland, OR 97205</p>
          </div>
          <div>
            <h4>Opening Hours</h4>
            <p>Mon–Fri: 9:00–20:00, Sat–Sun: 10:00–19:00</p>
          </div>
          <div>
            <h4>Contact</h4>
            <p>+1 503 555 0148<br />hello@bookstore.example</p>
          </div>
          <div>
            <h4>Send Us a Message</h4>
            <p>Looking for a particular title or hosting a book club? Write to us.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}