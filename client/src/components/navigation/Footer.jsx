import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h3 className="footer__brand">Elite Electronics</h3>
          <p className="footer__text">
            Discover cutting-edge tech, curated collections, and premium support
            for your next upgrade.
          </p>
        </div>
        <div>
          <h4 className="footer__title">Store</h4>
          <ul>
            <li>Phones</li>
            <li>Laptops</li>
            <li>Audio</li>
            <li>Accessories</li>
          </ul>
        </div>
        <div>
          <h4 className="footer__title">Support</h4>
          <ul>
            <li>Order tracking</li>
            <li>Shipping & returns</li>
            <li>EliteCare protection</li>
            <li>Contact us</li>
          </ul>
        </div>
        <div>
          <h4 className="footer__title">Stay Updated</h4>
          <form className="footer__form">
            <input type="email" placeholder="Email address" />
            <button type="submit">Subscribe</button>
          </form>
          <p className="footer__text">
            Join 25k+ shoppers staying ahead with the latest product drops.
          </p>
        </div>
      </div>
      <div className="footer__meta">
        <p>&copy; {new Date().getFullYear()} Elite Electronics. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
