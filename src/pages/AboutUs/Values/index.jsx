import { LuEye, LuTarget } from "react-icons/lu";
import { Stagger, StaggerItem } from "../../../components/motion";
import "./style.css";

export default function Values() {
  return (
    <section className="section values" aria-label="Our mission and vision">
      <div className="container">
        <Stagger className="values__grid" stagger={0.12}>
          <StaggerItem as="article" className="value value--navy">
            <span className="value__icon">
              <LuTarget />
            </span>
            <h2>Our Mission</h2>
            <p>
              Provide practical, flexible, and quality education that helps
              learners grow and achieve their goals.
            </p>
          </StaggerItem>
          <StaggerItem as="article" className="value value--gold">
            <span className="value__icon">
              <LuEye />
            </span>
            <h2>Our Vision</h2>
            <p>
              To become the leading digital learning hub in the Arab world
              inspiring lifelong learning.
            </p>
          </StaggerItem>
        </Stagger>
      </div>
    </section>
  );
}
