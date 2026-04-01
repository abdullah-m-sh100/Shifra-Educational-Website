import "./style.css";
import CoursesBox from "../../../components/CoursesBox";
import { Courses } from "../../../mock/data";

export default function Categories() {
  const design_courses = {};
  Courses.forEach((c) => {
    if (!design_courses[c.category]) design_courses[c.category] = [];
    design_courses[c.category].push(c);
  });

  return (
    <div className="Categories">
      <div className="container">
        <h2>All categories</h2>
        <div className="all-categories">
          <label htmlFor="Design">
            <input type="checkbox" id="Design" /> Design
          </label>
          <label htmlFor="marketing">
            <input type="checkbox" id="marketing" /> marketing
          </label>
          <label htmlFor="web-development">
            <input type="checkbox" id=" web-development" /> Web Development
          </label>
          <label htmlFor="cyber-security">
            <input type="checkbox" id="cyber-security" /> Cyber Security
          </label>
          <label htmlFor="content-writing">
            <input type="checkbox" id="content-writing" /> Content writing
          </label>
        </div>
        <div className="Courses">
          {Object.entries(design_courses).map(([category, cards]) => (
            <CoursesBox
              key={category}
              title={category.replace(/-/g, " ")}
              all_cards={cards}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
