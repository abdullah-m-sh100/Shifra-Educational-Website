import { TiStarFullOutline, TiStarOutline } from "react-icons/ti";
import "./style.css";

const learns = [
  "User Experience (UX) Design Basics",
  "Designing User Interfaces (UIs) with Figma",
  "Transforming Research into Testable Interfaces",
  "Building and Evaluating a Prototype with Users",
];

const reviews = [
  {
    id: 1,
    name: "سعيد علي",
    stars: 5,
    time: "6Min",
    comment: "تعلمت أشياء أقدر أطبقها على شغلي فوراً. المدرب ممتاز.",
    avatar: "/src/assets/users/user-1.jpg",
  },
  {
    id: 2,
    name: "ايلا محمد",
    stars: 5,
    time: "20Min",
    comment: "كورس ممتاز، الشرح واضح والتطبيقات عملية جداً. أنصح به للمبتدئين.",
    avatar: "/src/assets/users/user-2.jpg",
  },
  {
    id: 3,
    name: "جنى خالد",
    stars: 5,
    time: "2Day",
    comment: "المدرب ممتاز.",
    avatar: "/src/assets/users/user-3.jpg",
  },
];

export default function LastSection() {
  return (
    <div className="LastSection">
      <div className="container">
        <div className="what-learn">
          <h1>What you'll learn</h1>
          <ul>
            {learns.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="student-reviews">
          <h1>Student Reviews</h1>
          <div className="reviews-list">
            {reviews.map((review) => (
              <div key={review.id} className="review-item">
                <img src={review.avatar} alt={review.name} />
                <div className="review-content">
                  <div className="review-header">
                    <h3>{review.name}</h3>
                    <div className="stars">
                      {[1, 2, 3, 4, 5].map((s) =>
                        s <= review.stars ? (
                          <TiStarFullOutline key={s} className="filled" />
                        ) : (
                          <TiStarOutline key={s} />
                        ),
                      )}
                    </div>
                  </div>
                  <p>{review.comment}</p>
                </div>
                <span className="time">{review.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
