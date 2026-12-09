import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EASE } from "../../../lib/ease";
import heroImage from "../../../assets/hero_3.webp";
import "./style.css";

const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, ease: EASE, delay },
});

export default function Hero() {
  const frame = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frame,
    offset: ["start end", "end start"],
  });
  // The photo drifts slower than the page: gentle depth, no layout shift.
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <section className="ahero">
      <div className="container ahero__grid">
        <div className="ahero__copy">
          <motion.span className="eyebrow" {...rise(0)}>
            About us
          </motion.span>
          <motion.h1 {...rise(0.08)}>
            We empower students and professionals to learn{" "}
            <span className="mark">in-demand</span> digital skills
          </motion.h1>
          <motion.p {...rise(0.2)}>
            Our mission is to provide practical and flexible education that
            helps you develop yourself and achieve your career goals, with a
            vision to become the premier destination for digital learning in
            the Arab world.
          </motion.p>
        </div>

        <motion.div
          ref={frame}
          className="ahero__visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
        >
          <span className="ahero__block" aria-hidden />
          <div className="ahero__frame">
            <motion.img
              src={heroImage}
              alt="Colleagues collaborating over a laptop and tablet"
              style={{ y }}
              fetchPriority="high"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
