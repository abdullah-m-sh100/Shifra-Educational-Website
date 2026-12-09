import { motion } from "motion/react";
import { LuArrowDown, LuLayoutGrid, LuVideo } from "react-icons/lu";
import { EASE } from "../../../lib/ease";
import { Courses } from "../../../mock/data";
import { categories } from "../../../lib/courses";
import heroImage from "../../../assets/hero_2.webp";
import "./style.css";

const lessons = Courses.reduce((sum, c) => sum + c.lessons, 0);

const rise = (delay) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.75, ease: EASE, delay },
});

export default function CoursesHero() {
  const goToSearch = () => {
    const input = document.getElementById("catalog-search");
    input?.scrollIntoView({ behavior: "smooth", block: "center" });
    input?.focus({ preventScroll: true });
  };

  return (
    <section className="chero">
      <div className="container chero__grid">
        <div className="chero__copy">
          <motion.span className="eyebrow" {...rise(0)}>
            Courses
          </motion.span>
          <motion.h1 {...rise(0.08)}>
            Learn from top experts, <span className="mark">level up</span> your skills
          </motion.h1>
          <motion.p {...rise(0.18)}>
            Learn from top experts and take your skills to the next level with
            our featured courses across design, marketing, cybersecurity, web
            development, and more!
          </motion.p>
          <motion.div {...rise(0.28)}>
            <button type="button" className="btn btn--lg" onClick={goToSearch}>
              Search Courses <LuArrowDown className="chero__down" />
            </button>
          </motion.div>
        </div>

        <motion.div
          className="chero__visual"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: EASE, delay: 0.15 }}
        >
          <img src={heroImage} alt="An instructor waving during an online lesson" fetchPriority="high" />
          <motion.ul
            className="chero__stats"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.7 }}
          >
            <li>
              <LuLayoutGrid aria-hidden />
              <span>
                <strong>{Courses.length} courses</strong>
                {categories.length} categories
              </span>
            </li>
            <li>
              <LuVideo aria-hidden />
              <span>
                <strong>{lessons} lessons</strong>
                to learn at your pace
              </span>
            </li>
          </motion.ul>
        </motion.div>
      </div>
    </section>
  );
}
