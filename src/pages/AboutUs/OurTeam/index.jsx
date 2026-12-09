import { Reveal, Stagger, StaggerItem } from "../../../components/motion";
import { avatar_user } from "../../../mock/data";
import "./style.css";

export default function OurTeam() {
  return (
    <section className="section team" aria-labelledby="team-title">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Our team</span>
          <h2 id="team-title">Meet the people who teach you</h2>
        </Reveal>

        <Stagger as="ul" className="team__grid" stagger={0.1}>
          {avatar_user.map((tutor) => (
            <StaggerItem as="li" key={tutor.name} className="tutor">
              <div className="tutor__photo">
                <img src={tutor.image} alt={tutor.name} loading="lazy" />
              </div>
              <h3>{tutor.name}</h3>
              <p className="tutor__role">{tutor.job_title}</p>
              <p className="tutor__years">+{tutor.years} years experience</p>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
