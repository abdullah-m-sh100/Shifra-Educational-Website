import { Link } from "react-router-dom";
import { LuArrowUpRight, LuUsers, LuVideo } from "react-icons/lu";
import Stars from "../Stars";
import { categoryById, courseTitle, coursePath } from "../../lib/courses";
import "./style.css";

export default function CourseCard({ course }) {
  const category = categoryById[course.category];

  return (
    <Link to={coursePath(course)} className="ccard">
      <div className="ccard__media">
        <img src={course.image} alt="" loading="lazy" decoding="async" />
        {category && <span className="ccard__tag">{category.label}</span>}
        <span className="ccard__go" aria-hidden>
          <LuArrowUpRight />
        </span>
      </div>

      <div className="ccard__body">
        <div className="ccard__instructor">
          <img src={course.avatar.image} alt="" loading="lazy" />
          <span>{course.avatar.name}</span>
        </div>

        <h3 className="ccard__title">{courseTitle(course)}</h3>

        <ul className="ccard__meta">
          <li>
            <LuVideo aria-hidden /> {course.lessons} lessons
          </li>
          <li>
            <LuUsers aria-hidden /> {course.students} students
          </li>
        </ul>

        <div className="ccard__foot">
          <Stars value={course.stars} />
          <span className="ccard__price">${course.price}</span>
        </div>
      </div>
    </Link>
  );
}
