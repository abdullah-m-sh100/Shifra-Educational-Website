import { LuAward, LuCalendarCheck, LuGraduationCap, LuMonitorPlay, LuPlay } from "react-icons/lu";
import { LuInfinity } from "react-icons/lu";
import { Reveal, Stagger, StaggerItem } from "../../../components/motion";
import { avatar_user } from "../../../mock/data";
import "./style.css";

/** Move a soft spotlight under the pointer — pure CSS vars, no re-render. */
function spotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

const offers = [
  {
    id: 1,
    tone: "navy",
    icon: LuMonitorPlay,
    title: "Online Courses",
    description:
      "Learn anytime, anywhere online courses designed to build practical skills and real-world experience.",
    visual: (
      <div className="offer__player" aria-hidden>
        <span className="offer__play">
          <LuPlay />
        </span>
        <span className="offer__bar">
          <i />
        </span>
      </div>
    ),
  },
  {
    id: 2,
    tone: "white",
    icon: LuGraduationCap,
    title: "Expert Trainer",
    description:
      "Learn from the best trainers who understand the industry and know how to make learning engaging",
    visual: (
      <ul className="offer__faces" aria-hidden>
        {avatar_user.map((u) => (
          <li key={u.name}>
            <img src={u.image} alt="" />
          </li>
        ))}
      </ul>
    ),
  },
  {
    id: 3,
    tone: "gold",
    icon: LuCalendarCheck,
    title: "Life Time Access",
    description:
      "Once you enroll, the course is yours forever with unlimited access to all content",
    visual: <LuInfinity className="offer__glyph" aria-hidden />,
  },
  {
    id: 4,
    tone: "sky",
    icon: LuAward,
    title: "Certificates",
    description:
      "Earn recognized certificates to boost your career and showcase your skills",
    visual: <LuAward className="offer__glyph" aria-hidden />,
  },
];

export default function OfferSection() {
  return (
    <section className="section offer" id="offer_section" aria-labelledby="offer-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">For your future learning</span>
          <h2 id="offer-title">What We Offer</h2>
        </Reveal>

        <Stagger className="offer__grid" stagger={0.1}>
          {offers.map(({ id, tone, icon: Icon, title, description, visual }) => (
            <StaggerItem
              key={id}
              className={`offer__card offer__card--${tone} offer__card--${id}`}
              onPointerMove={spotlight}
            >
              <span className="offer__icon">
                <Icon />
              </span>
              <h3>{title}</h3>
              <p>{description}</p>
              <div className="offer__visual">{visual}</div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
