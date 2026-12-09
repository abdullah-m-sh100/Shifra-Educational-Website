import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { LuArrowRight, LuAward, LuInfinity, LuSearch } from "react-icons/lu";
import { EASE } from "../../../lib/ease";
import Stars from "../../../components/Stars";
import { Courses, avatar_user } from "../../../mock/data";
import { categories, courseTitle } from "../../../lib/courses";
import heroImage from "../../../assets/hero_1.webp";
import "./style.css";

const HEADLINE = "Learn, grow your skills, and start your journey with";
const featured = Courses[0];

const float = (duration, delay = 0) => ({
  animate: { y: [0, -10, 0] },
  transition: { duration, delay, repeat: Infinity, ease: "easeInOut" },
});

export default function Hero() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const onSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    navigate(q ? `/courses?q=${encodeURIComponent(q)}` : "/courses");
  };

  const words = HEADLINE.split(" ");

  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <motion.span
            className="hero__eyebrow"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <i aria-hidden /> Shifra Training Center
          </motion.span>

          <h1 aria-label={`${HEADLINE} Shifra`}>
            {[...words, "Shifra"].map((w, i) => (
              <span className="hero__word" key={i} aria-hidden>
                <motion.span
                  className={w === "Shifra" ? "mark" : undefined}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.1 + i * 0.06 }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            className="hero__lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.7 }}
          >
            Discover high-quality training courses in Technology, Design,
            Business, and Languages — guided by expert instructors and
            certified programs that boost your career.
          </motion.p>

          <motion.form
            className="hero__search"
            role="search"
            onSubmit={onSubmit}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.82 }}
          >
            <LuSearch aria-hidden className="hero__search-icon" />
            <label htmlFor="hero-search" className="visually-hidden">
              Search courses
            </label>
            <input
              id="hero-search"
              type="search"
              placeholder="Search courses"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoComplete="off"
            />
            <button type="submit" className="btn btn--sm">
              Explore Courses <LuArrowRight />
            </button>
          </motion.form>

          <motion.div
            className="hero__popular"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 1 }}
          >
            <span>Popular:</span>
            {categories.slice(0, 4).map((c) => (
              <Link key={c.id} to={`/courses?category=${c.id}`}>
                {c.label}
              </Link>
            ))}
          </motion.div>

          <motion.div
            className="hero__proof"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 1.1 }}
          >
            <ul className="hero__avatars" aria-hidden>
              {avatar_user.map((u) => (
                <li key={u.name}>
                  <img src={u.image} alt="" />
                </li>
              ))}
            </ul>
            <p>
              Learn from <strong>{avatar_user.length} expert instructors</strong>
              <br />
              across {categories.length} categories
            </p>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, scale: 0.94, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 0.25 }}
        >
          <div className="hero__panel">
            <span className="hero__ring" aria-hidden />
            <img src={heroImage} alt="A student learning on a laptop" fetchPriority="high" />
          </div>

          <motion.div
            className="hero__chip hero__chip--course"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1 }}
          >
            <motion.div {...float(6)}>
              <img src={featured.avatar.image} alt="" />
              <div>
                <strong>{courseTitle(featured)}</strong>
                <span>{featured.lessons} lessons</span>
                <Stars value={featured.stars} size={12} />
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero__chip hero__chip--cert"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.15 }}
          >
            <motion.div {...float(5, 0.8)}>
              <span className="hero__chip-icon hero__chip-icon--gold">
                <LuAward />
              </span>
              <div>
                <strong>Certificates</strong>
                <span>Showcase your skills</span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            className="hero__chip hero__chip--access"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.3 }}
          >
            <motion.div {...float(7, 0.4)}>
              <span className="hero__chip-icon">
                <LuInfinity />
              </span>
              <div>
                <strong>Lifetime access</strong>
                <span>Learn at your own pace</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
