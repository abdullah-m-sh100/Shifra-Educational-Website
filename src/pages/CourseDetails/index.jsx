import { useParams } from "react-router-dom";
import { Courses } from "../../mock/data";
import CourseInfo from "./CourseInfo";
import Curriculum from "./Curriculum";
import LastSection from "./LastSection";
import { Helmet } from "react-helmet-async";

export default function CourseDetails() {
  let { name } = useParams();

  const course = Courses.find((c) => c.course_title === name);

  if (!course) return <p>Course not found</p>;

  return (
    <div>
      <Helmet>
        <title>Shifra {name}</title>
      </Helmet>
      <CourseInfo course={course} />
      <Curriculum />
      <LastSection />
    </div>
  );
}
