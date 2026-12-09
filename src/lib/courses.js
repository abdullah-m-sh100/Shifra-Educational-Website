import {
  LuCode,
  LuMegaphone,
  LuPalette,
  LuPenLine,
  LuShieldCheck,
} from "react-icons/lu";
import { Courses } from "../mock/data";

/**
 * Category metadata. `id` matches `category` in mock/data.js.
 * Labels were previously derived by string-munging the id ("design_courses"),
 * which is why the UI used to show raw ids.
 */
export const categories = [
  {
    id: "design_courses",
    label: "Design",
    icon: LuPalette,
    blurb: "UI/UX, graphics, motion and video",
  },
  {
    id: "web-development",
    label: "Web Development",
    icon: LuCode,
    blurb: "Front-end, React, full-stack and databases",
  },
  {
    id: "marketing",
    label: "Marketing",
    icon: LuMegaphone,
    blurb: "Digital, social, content and ads",
  },
  {
    id: "cyber-security",
    label: "Cyber Security",
    icon: LuShieldCheck,
    blurb: "Ethical hacking and network security",
  },
  {
    id: "content-writing",
    label: "Content Writing",
    icon: LuPenLine,
    blurb: "SEO, blogging and copywriting",
  },
];

export const categoryById = Object.fromEntries(
  categories.map((c) => [c.id, c]),
);

export const countInCategory = (id) =>
  Courses.filter((c) => c.category === id).length;

/** "UI_UX Fundamentals" is stored with an underscore; show it as "UI/UX". */
export const courseTitle = (course) => course.course_title.replace(/_/g, "/");

export const coursePath = (course) =>
  `/course/${encodeURIComponent(course.course_title)}`;
