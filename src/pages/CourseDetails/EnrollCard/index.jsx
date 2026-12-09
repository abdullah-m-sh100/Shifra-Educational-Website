import { Link } from "react-router-dom";
import {
  LuArrowUpRight,
  LuAward,
  LuClock,
  LuInfinity,
  LuLayers,
  LuUsers,
  LuVideo,
} from "react-icons/lu";
import Stars from "../../../components/Stars";
import { courseTitle } from "../../../lib/courses";
import "./style.css";

export default function EnrollCard({ course }) {
  const facts = [
    { icon: LuVideo, label: "Lessons", value: course.lessons },
    { icon: LuClock, label: "Duration", value: "6h" },
    { icon: LuUsers, label: "Level", value: "Beginner" },
    { icon: LuAward, label: "Certificate", value: "Included" },
    { icon: LuLayers, label: "Projects", value: "Hands-on" },
    { icon: LuInfinity, label: "Access", value: "Lifetime" },
  ];

  return (
    <>
      <aside className="enroll" aria-label="Enroll in this course">
        <div className="enroll__media">
          <img src={course.image} alt={courseTitle(course)} />
        </div>

        <div className="enroll__body">
          <div className="enroll__price">
            <div>
              <span>Course price</span>
              <strong>${course.price}</strong>
            </div>
            <div className="enroll__rating">
              <Stars value={course.stars} size={14} />
              <span>{course.students} students</span>
            </div>
          </div>

          <Link to="/contact" className="btn btn--gold btn--lg enroll__cta">
            Enroll now <LuArrowUpRight className="arrow" />
          </Link>

          <dl className="enroll__facts">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <dt>
                  <Icon aria-hidden /> {label}
                </dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </aside>

      {/* Phones: the card scrolls away, so pin the price and CTA to the bottom */}
      <div className="enroll-bar">
        <div>
          <span>Course price</span>
          <strong>${course.price}</strong>
        </div>
        <Link to="/contact" className="btn btn--gold">
          Enroll now <LuArrowUpRight className="arrow" />
        </Link>
      </div>
    </>
  );
}
