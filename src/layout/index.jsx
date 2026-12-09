import { Outlet, useLocation } from "react-router-dom";
import { motion, useScroll, useSpring } from "motion/react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { EASE } from "../lib/ease";

export default function Layout() {
  const { pathname } = useLocation();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden />
      <Navbar />

      {/* Keyed by pathname so every page eases in; query-string changes
          (filters on /courses) intentionally do not remount the page. */}
      <motion.main
        id="main"
        key={pathname}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE }}
      >
        <Outlet />
      </motion.main>

      <Footer />
    </>
  );
}
