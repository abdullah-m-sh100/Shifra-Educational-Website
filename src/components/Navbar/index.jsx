import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
} from "motion/react";
import { LuArrowUpRight, LuMenu, LuSearch, LuX } from "react-icons/lu";
import { EASE } from "../../lib/ease";
import { Courses } from "../../mock/data";
import "./style.css";

const links = [
  { to: "/", label: "Explore", end: true },
  { to: "/courses", label: "Courses" },
  { to: "/contact", label: "Contact" },
  { to: "/about", label: "About us" },
];

/** Course pages open on a dark header, so the bar starts in its light-on-dark state. */
function isCourseHeaderDark(pathname) {
  if (!pathname.startsWith("/course/")) return false;
  try {
    const name = decodeURIComponent(pathname.slice("/course/".length));
    return Courses.some((c) => c.course_title === name);
  } catch {
    return false;
  }
}

export default function Navbar() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));

  // Lock page scroll while the mobile sheet is open; close on Esc or when the
  // viewport grows back to desktop width.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 900 && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`nav ${scrolled ? "nav--scrolled" : ""} ${open ? "nav--open" : ""} ${isCourseHeaderDark(pathname) && !scrolled ? "nav--on-dark" : ""}`}
    >
      <div className="nav__bar">
        <Link to="/" className="nav__brand" onClick={close} aria-label="Shifra — home">
          <img src="/logo.png" alt="" width="36" height="36" />
          <span>Shifra</span>
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className="nav__link">
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="nav__pill"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  )}
                  <span className="nav__label">{l.label}</span>
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="nav__actions">
          <Link to="/courses" className="nav__icon" aria-label="Search courses">
            <LuSearch />
          </Link>
          <Link to="/contact" className="btn btn--gold btn--sm nav__cta">
            Register now <LuArrowUpRight className="arrow" />
          </Link>
          <button
            type="button"
            className="nav__burger"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="nav__sheet"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <motion.ul
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
              }}
            >
              {links.map((l, i) => (
                <motion.li
                  key={l.to}
                  variants={{
                    hidden: { opacity: 0, y: 24 },
                    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
                  }}
                >
                  <NavLink to={l.to} end={l.end} className="nav__sheet-link" onClick={close}>
                    <span className="nav__sheet-num">0{i + 1}</span>
                    {l.label}
                  </NavLink>
                </motion.li>
              ))}
            </motion.ul>
            <Link to="/contact" className="btn btn--gold btn--lg" onClick={close}>
              Register now <LuArrowUpRight className="arrow" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
