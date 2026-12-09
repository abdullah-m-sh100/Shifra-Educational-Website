import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaLinkedinIn, FaTelegramPlane } from "react-icons/fa";
import { LuArrowUpRight, LuMail, LuMapPin, LuPhone } from "react-icons/lu";
import { Reveal } from "../motion";
import { categories } from "../../lib/courses";
import "./style.css";

const socials = [
  { label: "Facebook", icon: FaFacebookF },
  { label: "Telegram", icon: FaTelegramPlane },
  { label: "LinkedIn", icon: FaLinkedinIn },
  { label: "Instagram", icon: FaInstagram },
];

export default function Footer() {
  return (
    <footer className="footer on-dark">
      <div className="container">
        <Reveal className="footer__cta">
          <h2>Ready to start your learning journey?</h2>
          <Link to="/contact" className="btn btn--gold btn--lg">
            Register Now <LuArrowUpRight className="arrow" />
          </Link>
        </Reveal>

        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <img src="/logo.png" alt="" width="40" height="40" />
              <span>Shifra</span>
            </Link>
            <p>
              Practical, flexible courses that help students and professionals
              build the digital skills employers look for.
            </p>
            <ul className="footer__socials">
              {socials.map(({ label, icon: Icon }) => (
                <li key={label}>
                  <a href="#" aria-label={label}>
                    <Icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Explore" className="footer__col">
            <h3>Explore</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/courses">All courses</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>

          <nav aria-label="Categories" className="footer__col">
            <h3>Categories</h3>
            <ul>
              {categories.map((c) => (
                <li key={c.id}>
                  <Link to={`/courses?category=${c.id}`}>{c.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h3>Get in touch</h3>
            <ul className="footer__contact">
              <li><LuMail /> Shifra@gemail.com</li>
              <li><LuPhone /> +970 59 123 4567</li>
              <li><LuMapPin /> Gaza, Palestine</li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2025 Shifra Training Center – All Rights Reserved</p>
          <p className="footer__legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms &amp; Conditions</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
