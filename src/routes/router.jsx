import Layout from "../layout";
import AboutUs from "../pages/AboutUs";
import Contact from "../pages/Contact";
import CourseDetails from "../pages/CourseDetails";
import Courses from "../pages/Courses";
import Explore from "../pages/Explore";

export const routes = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Explore />,
      },
      {
        path: "/courses",
        element: <Courses />,
      },
      {
        path: "/contact",
        element: <Contact/>,
      },
      {
        path: "/course/:name",
        element: <CourseDetails />,
      },
      {
        path: "/about",
        element: <AboutUs />,
      },
    ],
  },
];
