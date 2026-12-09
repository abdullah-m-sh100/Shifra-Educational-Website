import { LuBookOpen, LuGraduationCap, LuUsers } from "react-icons/lu";
import { CountUp, Stagger, StaggerItem } from "../../../components/motion";
import "./style.css";

const stats = [
  { id: 1, icon: LuUsers, name: "Students", value: 250 },
  { id: 2, icon: LuBookOpen, name: "Courses", value: 100 },
  { id: 3, icon: LuGraduationCap, name: "Instructors", value: 15 },
];

export default function Stats() {
  return (
    <section className="stats on-dark" aria-label="Shifra in numbers">
      <div className="container">
        <Stagger as="dl" className="stats__grid" stagger={0.12}>
          {stats.map(({ id, icon: Icon, name, value }) => (
            <StaggerItem key={id} className="stat">
              <Icon aria-hidden />
              <dt>{name}</dt>
              <dd>
                <CountUp to={value} prefix="+" />
              </dd>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
