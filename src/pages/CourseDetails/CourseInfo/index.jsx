import { TiStarFullOutline, TiStarOutline } from "react-icons/ti";
import "./stye.css";

export default function CourseInfo({ course }) {
  return (
    <section className="CourseInfo">
      <div className="container">
        <h1>{course.course_title}</h1>

        <div className="info">
          <p>
            Start your journey in UI and UX design—from research to prototype.
            Hands-on projects, cutting-edge tools, and expert advice from expert
            instructors.
          </p>
          <div className="image">
            <img src={course.image} alt="" />
          </div>
        </div>
        <div className="instructor">
          <h1>Instructor</h1>
          <div className="flex">
            <img src={course.avatar.image} alt="" />
            <h3 className="name">{course.avatar.name}</h3>
          </div>
          <div className="texts">
            <p className="job_title">
              {course.avatar.job_title}.{course.avatar.years} years experience
            </p>
            <p className="about">
              Ahmed worked with startups and large enterprises to build
              delightful user experiences. He focuses on research-driven design
              and pixel-perfect interfaces.
            </p>
          </div>
        </div>
        <div className="about-this-course">
          <div className="abouts">
            <h1>About this course</h1>
            <p>
              In this course, you will learn to conduct user research, design
              simple interfaces, create interactive prototypes, and conduct
              practical usability tests with applied exercises.
            </p>
          </div>
          <div className="details">
            <h2>Course Price</h2>
            <p className="prise">{course.price}$</p>
            <div className="stars-row">
              <div className="stars">
                {[1, 2, 3, 4, 5].map((index) => {
                  return index <= course.stars ? (
                    <TiStarFullOutline
                      key={index}
                      className="star-icon filled"
                    />
                  ) : (
                    <TiStarOutline key={index} className="star-icon" />
                  );
                })}
              </div>
              <div className="evaluate">4.3({course.students} Students)</div>
            </div>
            <div className="det">
              <div>
                <span>Lessons</span>
                <span>{course.lessons}</span>
              </div>
              <div>
                <span>Duration</span>
                <span>6h</span>
              </div>
              <div>
                <span>Level</span>
                <span>Beginner</span>
              </div>
            </div>
            <div className="Coach">
              <div className="flex">
                <img src={course.avatar.image} alt="" />
                <div>
                  <h3 className="name">{course.avatar.name}</h3>
                  <p className="job_title">
                    {course.avatar.job_title}.{course.avatar.years} years
                    experience
                  </p>
                </div>
              </div>
            </div>
            <div className="features">
              <span>Certificate</span>
              <span>Projects</span>
              <span>Lifetime Access</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
