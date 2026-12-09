import { LuHeadset, LuLayers, LuUserCheck } from "react-icons/lu";
import { Reveal, Stagger, StaggerItem } from "../../../components/motion";
import "./style.css";

const reasons = [
  {
    icon: LuUserCheck,
    title: "Expert Instructors",
    text: "Learn from practitioners who work in the field and know how to teach it.",
  },
  {
    icon: LuLayers,
    title: "Interactive Content",
    text: "Lessons built around hands-on projects, so you practise as you learn.",
  },
  {
    icon: LuHeadset,
    title: "Fast technical support",
    text: "Stuck on a lesson or a setting? Reach out and get unstuck quickly.",
  },
];

export default function WhyChoose() {
  return (
    <section className="why on-dark" aria-labelledby="why-title">
      <div className="container why__grid">
        <Reveal className="why__intro">
          <div className="section-head">
            <span className="eyebrow">The Shifra difference</span>
            <h2 id="why-title">Why Choose Shifra?</h2>
            <p>
              Practical education that fits your schedule and moves you toward
              the career you want.
            </p>
          </div>
        </Reveal>

        <Stagger as="ol" className="why__list" stagger={0.12}>
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <StaggerItem as="li" key={title} className="why__item">
              <span className="why__num" aria-hidden>
                0{i + 1}
              </span>
              <div className="why__body">
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
              <span className="why__icon" aria-hidden>
                <Icon />
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
