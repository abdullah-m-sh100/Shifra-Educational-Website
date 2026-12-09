import { Helmet } from "react-helmet-async";
import CoursesHero from "./CoursesHero";
import Catalog from "./Catalog";

export default function Courses() {
  return (
    <>
      <Helmet>
        <title>Shifra - Courses</title>
      </Helmet>
      <CoursesHero />
      <Catalog />
    </>
  );
}
