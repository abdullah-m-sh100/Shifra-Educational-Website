import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { LuChevronRight, LuClock, LuUsers, LuVideo } from "react-icons/lu";
import Stars from "../../../components/Stars";
import { EASE } from "../../../lib/ease";
import { categoryById, courseTitle } from "../../../lib/courses";
import "./style.css";

const rise = (delay) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: EASE, delay },
});

export default function CourseInfo({ course }) {
  const category = categoryById[course.category];

  return (
    <section className="cinfo">
      <div className="container">
        <motion.nav className="cinfo__crumbs" aria-label="Breadcrumb" {...rise(0)}>
          <Link to="/courses">Courses</Link>
          <LuChevronRight aria-hidden />
          {category && (
            <>
              <Link to={`/courses?category=${category.id}`}>{category.label}</Link>
              <LuChevronRight aria-hidden />
            </>
          )}
          <span aria-current="page">{courseTitle(course)}</span>
        </motion.nav>

        <div className="cinfo__text">
          {category && (
            <motion.span className="cinfo__tag" {...rise(0.05)}>
              {category.label}
            </motion.span>
          )}
          <motion.h1 {...rise(0.1)}>{courseTitle(course)}</motion.h1>
          <motion.p className="cinfo__lead" {...rise(0.2)}>
            Start your journey in UI and UX design—from research to prototype.
            Hands-on projects, cutting-edge tools, and expert advice from expert
            instructors.
          </motion.p>

          <motion.ul className="cinfo__meta" {...rise(0.3)}>
            <li>
              <Stars value={course.stars} />
              <span>
                <strong>{course.stars}.0</strong> · {course.students} students
              </span>
            </li>
            <li>
              <LuVideo aria-hidden /> {course.lessons} lessons
            </li>
            <li>
              <LuClock aria-hidden /> 6h
            </li>
            <li>
              <LuUsers aria-hidden /> Beginner
            </li>
          </motion.ul>

          <motion.div className="cinfo__by" {...rise(0.4)}>
            <img src={course.avatar.image} alt="" />
            <span>
              Taught by <strong>{course.avatar.name}</strong>
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
