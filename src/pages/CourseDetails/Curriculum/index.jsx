import { LuClock, LuPlay } from "react-icons/lu";
import { Reveal, Stagger, StaggerItem } from "../../../components/motion";
import "./style.css";

const curriculum = [
  {
    id: 1,
    title: "Introduction & Course Overview",
    duration: "10 min",
    lessons: "Overview",
    preview: true,
  },
  {
    id: 2,
    title: "User Research Methods",
    duration: "45 min",
    lessons: "3 lessons",
  },
  {
    id: 3,
    title: "Information Architecture & Wireframing",
    duration: "45 min",
    lessons: "3 lessons",
  },
  {
    id: 4,
    title: "Information Architecture & Wireframing",
    duration: "45 min",
    lessons: "2 lessons",
  },
  {
    id: 5,
    title: "Visual Design & Components",
    duration: "1.5 hr",
    lessons: "5 lessons",
  },
  {
    id: 6,
    title: "Prototyping & Usability Testing",
    duration: "1 hr",
    lessons: "3 lessons",
  },
];

export default function Curriculum() {
  return (
    <section className="curriculum" aria-labelledby="curriculum-title">
      <Reveal as="h2" id="curriculum-title">
        Curriculum
      </Reveal>

      <Stagger as="ol" className="curriculum__list" stagger={0.06}>
        {curriculum.map((item) => (
          <StaggerItem as="li" key={item.id} className="lecture">
            <span className="lecture__num" aria-hidden>
              {String(item.id).padStart(2, "0")}
            </span>
            <div className="lecture__main">
              <h3>{item.title}</h3>
              <p>
                <LuClock aria-hidden /> {item.duration} · {item.lessons}
              </p>
            </div>
            {item.preview && (
              <span className="lecture__preview">
                <LuPlay aria-hidden /> Preview
              </span>
            )}
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  );
}
