import { TiStarFullOutline, TiStarOutline } from "react-icons/ti";
import "./style.css";
import { Link } from "react-router-dom";

export default function CoursesBox({ title, all_cards }) {
  return (
    <div className="CoursesBox">
      <div className="title">
        <h3>{title}</h3>
      </div>
      <div className="all-courses">
        {all_cards.map((card , index) => (
          <Link key={index} to={`/course/${card.course_title}`} className="course-card">
            <div className="main-image">
              <img src={card.image} alt="" />
            </div>
            <div className="texts">
              <img src={card.avatar.image} alt="" className="avatar" />
              <h3>{card.course_title}</h3>
              <div className="row-info">
                <div className="lessons">
                  <img src="/src/assets/Video Lesson.png" alt="" />
                  <span>{card.lessons}</span>
                </div>
                <div className="students">
                  <img src="/src/assets/Student.png" alt="" />
                  <span>{card.students}</span>
                </div>
              </div>
              <div className="row-stars">
                <div className="stars">
                  {[1, 2, 3, 4, 5].map((index) => {
                    return index <= card.stars ? (
                      <TiStarFullOutline
                        key={index}
                        className="star-icon filled"
                      />
                    ) : (
                      <TiStarOutline key={index} className="star-icon" />
                    );
                  })}
                </div>
                <div className="price">${card.price}</div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
