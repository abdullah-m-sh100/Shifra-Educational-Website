import "./style.css";
import image_1 from "../../../assets/why_choose_section/why-choose-1.png"
import image_2 from "../../../assets/why_choose_section/why-choose-2.png"
import image_3 from "../../../assets/why_choose_section/why-choose-3.png"

export default function WhyChoose() {
  let WhyChoose_info = [
    {
      image:image_1,
      button: "Expert Instructors",
    },
    {
      image: image_2,
      button: "Interactive Content",
    },
    {
      image: image_3,
      button: "Fast technical support",
    },
  ];

  return (
    <section className="choose_section">
      <div className="container">
        <h1>Why Choose Shifra?</h1>
        <div className="choose_section_contents">
          {WhyChoose_info.map((inf , index) => (
            <div key={index} className="choose_section_card">
              <div className="image">
                <img src={inf.image} alt="" />
              </div>
              <button>{inf.button}</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
