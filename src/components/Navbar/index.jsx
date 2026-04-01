import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./style.css";
import { FaAngleDown, FaRegBell, FaBars, FaTimes } from "react-icons/fa";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="container flex">
        <div className="right-section flex">
          <Link to="/" className="logo">
            <img src="/logo.png" alt="" />
          </Link>

          <ul className={`nav-links flex ${menuOpen ? "open" : ""}`}>
            <li>
              <NavLink to="/" className="Nav-link flex" onClick={() => setMenuOpen(false)}>
                <span>Explore</span>
                <FaAngleDown />
              </NavLink>
            </li>
            <li>
              <NavLink to="/courses" className="Nav-link flex" onClick={() => setMenuOpen(false)}>
                <span>Courses</span>
                <FaAngleDown />
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className="Nav-link flex" onClick={() => setMenuOpen(false)}>
                <span>Contact</span>
                <FaAngleDown />
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className="Nav-link flex" onClick={() => setMenuOpen(false)}>
                <span>About us</span>
                <FaAngleDown />
              </NavLink>
            </li>
          </ul>
        </div>

        <div className="left-section btns flex">
          <button className="notification">
            <FaRegBell />
          </button>
          <div className="avatar">A</div>
          <button className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>
    </nav>
  );
}