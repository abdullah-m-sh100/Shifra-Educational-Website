import { Link } from "react-router-dom";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { Reveal, Stagger, StaggerItem } from "../../../components/motion";
import { categories, countInCategory } from "../../../lib/courses";
import "./style.css";

export default function CategoryStrip() {
  return (
    <section className="section cats" aria-labelledby="cats-title">
      <div className="container">
        <Reveal className="cats__head">
          <div className="section-head">
            <span className="eyebrow">Browse by topic</span>
            <h2 id="cats-title">Find your path</h2>
          </div>
          <Link to="/courses" className="btn btn--ghost">
            View all courses <LuArrowRight />
          </Link>
        </Reveal>

        <Stagger as="ul" className="cats__grid" stagger={0.07}>
          {categories.map((c) => {
            const Icon = c.icon;
            const n = countInCategory(c.id);
            return (
              <StaggerItem as="li" key={c.id}>
                <Link to={`/courses?category=${c.id}`} className="cat">
                  <span className="cat__icon">
                    <Icon />
                  </span>
                  <span className="cat__text">
                    <strong>{c.label}</strong>
                    <span>{c.blurb}</span>
                  </span>
                  <span className="cat__foot">
                    {n} courses
                    <LuArrowUpRight className="cat__arrow" />
                  </span>
                </Link>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
