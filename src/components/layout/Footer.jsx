import { Link } from "react-router-dom";
import MagneticButton from "../ui/MagneticButton";
import "./footer.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div>
          <p className="eyebrow">The Newsletter</p>
          <h3 className="footer__heading">First look at each new house.</h3>
        </div>
        <form
          className="footer__form"
          onSubmit={(e) => e.preventDefault()}
        >
          <label htmlFor="footer-email" className="visually-hidden">
            Email address
          </label>
          <input id="footer-email" type="email" placeholder="Email address" required />
          <MagneticButton variant="outline">Subscribe</MagneticButton>
        </form>
      </div>

      <hr className="hairline" />

      <div className="footer__grid">
        <div className="footer__col">
          <p className="footer__mark">LUXORA</p>
          <p className="footer__tag">Crafted to shine forever.</p>
        </div>

        <nav className="footer__col">
          <p className="footer__label">Explore</p>
          <Link to="/collections">Collections</Link>
          <Link to="/build">Atelier</Link>
          <Link to="/about">Maison</Link>
          <Link to="/services">Services</Link>
        </nav>

        <nav className="footer__col">
          <p className="footer__label">Care</p>
          <Link to="/contact">Book an appointment</Link>
          <Link to="/contact">Contact concierge</Link>
          <Link to="/services">Repair &amp; cleaning</Link>
          <Link to="/about">Certification</Link>
        </nav>

        <nav className="footer__col">
          <p className="footer__label">Follow</p>
          <a href="#" data-cursor="link">Instagram</a>
          <a href="#" data-cursor="link">Pinterest</a>
          <a href="#" data-cursor="link">WhatsApp</a>
        </nav>
      </div>

      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} Luxora Maison. All rights reserved.</span>
        <span>Privacy · Terms</span>
      </div>
    </footer>
  );
}
