# Shifra

Front end for an online training center: visitors browse courses, search and filter the catalog, and open a full page for each course.

![Shifra home page](docs/screenshots/home.jpg)

## Features

- **Course catalog:** 20 courses in 5 categories, with search by course, topic or instructor.
- **Filters and sorting:** pick several categories at once and sort by popularity, rating or price.
- **Shareable results:** filters are stored in the URL, so a filtered view survives a refresh and can be sent as a link.
- **Course pages:** description, curriculum, instructor and enrollment card.
- **Accessible motion:** animations follow the visitor's "reduce motion" setting.

![Course catalog filtered by category](docs/screenshots/courses.jpg)

## Tech stack

React 19, Vite 7, React Router 7, Tailwind CSS 4, Motion

## Run it locally

```bash
git clone https://github.com/abdullah-m-sh100/Shifra-Educational-Website.git
cd Shifra-Educational-Website
npm install
npm run dev
```

## Project structure

```
src/
├── components/   Navbar, footer, course card, shared motion
├── layout/       Page shell
├── lib/          Course categories and helpers
├── mock/         Course and instructor data
├── pages/        Explore, Courses, CourseDetails, AboutUs, Contact
└── routes/       Route definitions
```

## Status

This is a front-end project. Course data is local sample data, and there is no back end, payment or real enrollment.

## Author

Abdullah Abu Shamla · [Portfolio](https://abdullahdev-dusky.vercel.app/) · [Case study](https://abdullahdev-dusky.vercel.app/work/shifra)
