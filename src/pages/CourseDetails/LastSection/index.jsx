import { LuCheck } from "react-icons/lu";
import Stars from "../../../components/Stars";
import { Reveal, Stagger, StaggerItem } from "../../../components/motion";
import user1 from "../../../assets/users/user-1.jpg";
import user2 from "../../../assets/users/user-2.jpg";
import user3 from "../../../assets/users/user-3.jpg";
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
    avatar: user1,
  },
  {
    id: 2,
    name: "ايلا محمد",
    stars: 5,
    time: "20Min",
    comment: "كورس ممتاز، الشرح واضح والتطبيقات عملية جداً. أنصح به للمبتدئين.",
    avatar: user2,
  },
  {
    id: 3,
    name: "جنى خالد",
    stars: 5,
    time: "2Day",
    comment: "المدرب ممتاز.",
    avatar: user3,
  },
];

export function Learn() {
  return (
      <section className="learn" aria-labelledby="learn-title">
        <Reveal as="h2" id="learn-title">
          What you&apos;ll learn
        </Reveal>
        <Stagger as="ul" className="learn__grid" stagger={0.07}>
          {learns.map((item) => (
            <StaggerItem as="li" key={item}>
              <span aria-hidden>
                <LuCheck />
              </span>
              {item}
            </StaggerItem>
          ))}
        </Stagger>
      </section>
  );
}

export function Reviews() {
  return (
      <section className="reviews" aria-labelledby="reviews-title">
        <Reveal as="h2" id="reviews-title">
          Student Reviews
        </Reveal>
        <Stagger className="reviews__list" stagger={0.1}>
          {reviews.map((r) => (
            <StaggerItem as="article" key={r.id} className="review">
              <img src={r.avatar} alt="" loading="lazy" />
              <div className="review__body">
                <div className="review__head">
                  <h3 dir="auto">{r.name}</h3>
                  <Stars value={r.stars} size={14} />
                  <time>{r.time}</time>
                </div>
                <p dir="auto">{r.comment}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </section>
  );
}
