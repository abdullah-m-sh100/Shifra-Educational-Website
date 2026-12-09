import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { LuRotateCcw, LuSearch, LuX } from "react-icons/lu";
import CourseCard from "../../../components/CourseCard";
import { EASE } from "../../../lib/ease";
import { Courses } from "../../../mock/data";
import { categories, categoryById, countInCategory } from "../../../lib/courses";
import "./style.css";

const SORTS = {
  featured: { label: "Featured", fn: null },
  popular: { label: "Most popular", fn: (a, b) => b.students - a.students },
  rating: { label: "Top rated", fn: (a, b) => b.stars - a.stars || b.students - a.students },
  "price-asc": { label: "Price: low to high", fn: (a, b) => a.price - b.price },
  "price-desc": { label: "Price: high to low", fn: (a, b) => b.price - a.price },
};

export default function Catalog() {
  const [params, setParams] = useSearchParams();

  // Filters live in the URL so a filtered view can be shared and survives refresh.
  // The text box owns its value locally (a router-bound input drops keystrokes
  // when typing fast) and mirrors it into the URL one-way.
  const [q, setQ] = useState(params.get("q") ?? "");
  const selected = (params.get("category") ?? "")
    .split(",")
    .filter((id) => categoryById[id]);
  const sort = SORTS[params.get("sort")] ? params.get("sort") : "featured";

  const update = (patch) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)));
        return next;
      },
      { replace: true },
    );

  const changeQuery = (value) => {
    setQ(value);
    update({ q: value });
  };

  const toggleCategory = (id) => {
    const next = selected.includes(id)
      ? selected.filter((c) => c !== id)
      : [...selected, id];
    update({ category: next.join(",") });
  };

  const results = (() => {
    const term = q.trim().toLowerCase();
    const list = Courses.filter((c) => {
      if (selected.length && !selected.includes(c.category)) return false;
      if (!term) return true;
      const haystack = [
        c.course_title.replace(/_/g, " "),
        c.course_title,
        categoryById[c.category]?.label,
        c.avatar.name,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(term);
    });
    const { fn } = SORTS[sort];
    return fn ? [...list].sort(fn) : list;
  })();

  const filtered = q || selected.length > 0;
  const clearAll = () => {
    setQ("");
    setParams({}, { replace: true });
  };

  return (
    <section className="catalog" id="catalog">
      <div className="container">
        <div className="catalog__bar">
          <div className="catalog__search">
            <LuSearch aria-hidden />
            <label htmlFor="catalog-search" className="visually-hidden">
              Search courses
            </label>
            <input
              id="catalog-search"
              type="search"
              placeholder="Search by course, topic or instructor"
              value={q}
              onChange={(e) => changeQuery(e.target.value)}
              autoComplete="off"
            />
            {q && (
              <button
                type="button"
                className="catalog__clear"
                aria-label="Clear search"
                onClick={() => changeQuery("")}
              >
                <LuX />
              </button>
            )}
          </div>

          <div className="catalog__sort">
            <label htmlFor="catalog-sort">Sort by</label>
            <select
              id="catalog-sort"
              value={sort}
              onChange={(e) => update({ sort: e.target.value === "featured" ? "" : e.target.value })}
            >
              {Object.entries(SORTS).map(([key, { label }]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="catalog__pills" role="group" aria-label="Filter by category">
          <button
            type="button"
            className="pill"
            aria-pressed={selected.length === 0}
            onClick={() => update({ category: "" })}
          >
            All <span>{Courses.length}</span>
          </button>
          {categories.map((c) => {
            const Icon = c.icon;
            return (
              <button
                key={c.id}
                type="button"
                className="pill"
                aria-pressed={selected.includes(c.id)}
                onClick={() => toggleCategory(c.id)}
              >
                <Icon aria-hidden /> {c.label} <span>{countInCategory(c.id)}</span>
              </button>
            );
          })}
        </div>

        <div className="catalog__meta">
          <p aria-live="polite">
            Showing <strong>{results.length}</strong>{" "}
            {results.length === 1 ? "course" : "courses"}
            {q && (
              <>
                {" "}
                for “<strong>{q}</strong>”
              </>
            )}
          </p>
          {filtered && (
            <button type="button" className="catalog__reset" onClick={clearAll}>
              <LuRotateCcw aria-hidden /> Clear filters
            </button>
          )}
        </div>

        <ul className="catalog__grid">
          <AnimatePresence mode="popLayout">
            {results.map((course) => (
              <motion.li
                key={course.id}
                layout
                initial={{ opacity: 0, scale: 0.94, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <CourseCard course={course} />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>

        {results.length === 0 && (
          <motion.div
            className="catalog__empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <span aria-hidden>
              <LuSearch />
            </span>
            <h2>No courses match that search</h2>
            <p>Try a different keyword, or remove a category to see more.</p>
            <button type="button" className="btn" onClick={clearAll}>
              <LuRotateCcw /> Clear filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
