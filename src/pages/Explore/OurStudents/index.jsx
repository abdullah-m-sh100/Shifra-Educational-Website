import { LuQuote } from "react-icons/lu";
import { Reveal } from "../../../components/motion";
import student_1 from "../../../assets/students_section/student-1.png";
import student_2 from "../../../assets/students_section/student-2.png";
import student_3 from "../../../assets/students_section/student-3.png";
import student_4 from "../../../assets/students_section/student-4.png";
import student_5 from "../../../assets/students_section/student-5.png";
import "./style.css";

const quotes = [
  {
    id: 1,
    image: student_1,
    description:
      "The lessons were clear and easy to follow. I was able to understand the topics much faster",
  },
  {
    id: 2,
    image: student_2,
    description:
      "This platform made learning fun and simple. I truly noticed a big improvement in my skills",
  },
  {
    id: 3,
    image: student_3,
    description:
      "I love the flexibility. I can revisit the courses anytime I need to refresh my knowledge.",
  },
  {
    id: 4,
    image: student_4,
    description:
      "The experience completely changed how I view learning. I feel more confident now",
  },
  {
    id: 5,
    image: student_5,
    description:
      "The content is well-structured and very practical. It feels like learning directly from an expert",
  },
];

function QuoteCard({ q }) {
  return (
    <figure className="quote">
      <LuQuote className="quote__mark" aria-hidden />
      <blockquote>{q.description}</blockquote>
      <figcaption>
        <img src={q.image} alt="" loading="lazy" />
        <span>Shifra student</span>
      </figcaption>
    </figure>
  );
}

export default function OurStudents() {
  return (
    <section className="section voices" aria-labelledby="voices-title">
      <div className="container">
        <Reveal className="section-head section-head--center">
          <span className="eyebrow">Student voices</span>
          <h2 id="voices-title">What Our Students Say</h2>
        </Reveal>
      </div>

      {/* The quotes repeat once so the loop is seamless; the copy is hidden
          from assistive tech. Hover or focus pauses the motion. */}
      <div className="marquee">
        <div className="marquee__track">
          {quotes.map((q) => (
            <QuoteCard key={q.id} q={q} />
          ))}
          <div className="marquee__dup" aria-hidden>
            {quotes.map((q) => (
              <QuoteCard key={q.id} q={q} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
