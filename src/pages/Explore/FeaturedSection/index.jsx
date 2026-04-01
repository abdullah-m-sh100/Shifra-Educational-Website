import { Courses } from "../../../mock/data";
import "./style.css";
import { Link } from "react-router-dom"; 

export default function FeaturedSection() {
  const featuredCourses = Courses.slice(0, 4);

  return (
    <section className="courses_section" id="courses_section">
      <div className="container">
        <div className="titles">
          <h1>Our Featured Courses</h1>
        </div>
        <div className="courses_section_contents" id="courses_section_contents">
          {featuredCourses.map((course) => (
            <Link to={`/course/${course.course_title}`} key={course.id} className="courses-card">
  <div className="card__image">
    <img src={course.image} alt={course.course_title} />
  </div>
  <div className="card_texts">
    <h2 className="card__title">{course.course_title}</h2>
    <p className="card__description">
      Design modern, user friendly interfaces that create smooth digital experiences.
    </p>
    <button className="card__btn">View Course</button>
  </div>
</Link>
          ))}
        </div>
      </div>
    </section>
  );
}