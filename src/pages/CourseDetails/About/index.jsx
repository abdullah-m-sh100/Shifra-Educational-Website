import { Reveal } from "../../../components/motion";
import "./style.css";

export default function About({ course }) {
  return (
    <>
      <Reveal as="section" className="cabout" aria-labelledby="about-title">
        <h2 id="about-title">About this course</h2>
        <p>
          In this course, you will learn to conduct user research, design
          simple interfaces, create interactive prototypes, and conduct
          practical usability tests with applied exercises.
        </p>
      </Reveal>

      <Reveal as="section" className="cabout" aria-labelledby="instructor-title">
        <h2 id="instructor-title">Instructor</h2>
        <div className="instructor">
          <img src={course.avatar.image} alt="" loading="lazy" />
          <div>
            <h3>{course.avatar.name}</h3>
            <p className="instructor__role">
              {course.avatar.job_title} · {course.avatar.years} years experience
            </p>
            <p className="instructor__bio">
              Ahmed worked with startups and large enterprises to build
              delightful user experiences. He focuses on research-driven design
              and pixel-perfect interfaces.
            </p>
          </div>
        </div>
      </Reveal>
    </>
  );
}
