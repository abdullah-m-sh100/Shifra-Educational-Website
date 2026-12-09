import { Link, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { LuArrowLeft, LuArrowRight, LuSearch } from "react-icons/lu";
import CourseCard from "../../components/CourseCard";
import { Reveal, Stagger, StaggerItem } from "../../components/motion";
import { Courses } from "../../mock/data";
import { categoryById, courseTitle } from "../../lib/courses";
import CourseInfo from "./CourseInfo";
import About from "./About";
import Curriculum from "./Curriculum";
import { Learn, Reviews } from "./LastSection";
import EnrollCard from "./EnrollCard";
import "./style.css";

export default function CourseDetails() {
  const { name } = useParams();
  const course = Courses.find((c) => c.course_title === name);

  if (!course) {
    return (
      <section className="cnotfound">
        <div className="container">
          <span aria-hidden>
            <LuSearch />
          </span>
          <h1>We couldn&apos;t find that course</h1>
          <p>It may have been renamed or removed. Browse the full catalog instead.</p>
          <Link to="/courses" className="btn btn--lg">
            <LuArrowLeft /> Back to courses
          </Link>
        </div>
      </section>
    );
  }

  const related = Courses.filter(
    (c) => c.category === course.category && c.id !== course.id,
  ).slice(0, 3);
  const category = categoryById[course.category];

  return (
    <>
      <Helmet>
        <title>Shifra - {courseTitle(course)}</title>
      </Helmet>

      <CourseInfo course={course} />

      <div className="container cdetail">
        <div className="cdetail__main">
          <About course={course} />
          <Learn />
          <Curriculum />
          <Reviews />
        </div>
        <div className="cdetail__aside">
          <EnrollCard course={course} />
        </div>
      </div>

      {related.length > 0 && (
        <section className="section related" aria-labelledby="related-title">
          <div className="container">
            <Reveal className="related__head">
              <div className="section-head">
                <span className="eyebrow">Keep going</span>
                <h2 id="related-title">More in {category?.label}</h2>
              </div>
              <Link to={`/courses?category=${course.category}`} className="btn btn--ghost">
                See all <LuArrowRight />
              </Link>
            </Reveal>
            <Stagger className="related__grid" stagger={0.09}>
              {related.map((c) => (
                <StaggerItem key={c.id}>
                  <CourseCard course={c} />
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}
    </>
  );
}
