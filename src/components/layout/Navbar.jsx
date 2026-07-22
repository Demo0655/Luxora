import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import "./navbar.css";

const LINKS = [
  { to: "/collections", label: "Collections" },
  { to: "/build", label: "Atelier" },
  { to: "/about", label: "Maison" },
  { to: "/contact", label: "Appointment" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className={`navbar ${scrolled ? "is-scrolled" : ""}`}
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="navbar__inner">
        <Link to="/" className="navbar__mark" data-cursor="link">
          LUXORA
        </Link>
        <ul className="navbar__links">
          {LINKS.map((link) => (
            <li key={link.to}>
              <NavLink
                to={link.to}
                data-cursor="link"
                className={({ isActive }) => (isActive ? "is-active" : "")}
              >
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <button className="navbar__icon" aria-label="Wishlist" data-cursor="link">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3">
            <path d="M12 21s-7.5-4.7-10-9.3C.5 8 2.3 4 6.4 4c2.1 0 3.7 1.2 5.6 3.4C13.9 5.2 15.5 4 17.6 4c4.1 0 5.9 4 4.4 7.7C19.5 16.3 12 21 12 21z" />
          </svg>
        </button>
      </nav>
    </motion.header>
  );
}
