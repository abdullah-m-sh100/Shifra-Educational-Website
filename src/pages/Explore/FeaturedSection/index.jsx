import { Link } from "react-router-dom";
import { LuArrowRight } from "react-icons/lu";
import CourseCard from "../../../components/CourseCard";
import { Reveal, Stagger, StaggerItem } from "../../../components/motion";
import { Courses } from "../../../mock/data";
import "./style.css";

// The four courses with the most students.
const featuredCourses = [...Courses]
  .sort((a, b) => b.students - a.students)
  .slice(0, 4);

export default function FeaturedSection() {
  return (
    <section className="section featured" id="courses_section" aria-labelledby="featured-title">
      <div className="container">
        <Reveal className="featured__head">
          <div className="section-head">
            <span className="eyebrow">Most popular</span>
            <h2 id="featured-title">Our Featured Courses</h2>
          </div>
          <Link to="/courses" className="btn btn--ghost">
            View all courses <LuArrowRight />
          </Link>
        </Reveal>

        <Stagger className="featured__grid" stagger={0.09}>
          {featuredCourses.map((course) => (
            <StaggerItem key={course.id}>
              <CourseCard course={course} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
