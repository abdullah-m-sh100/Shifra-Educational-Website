import "./style.css";

export default function WhyChoose() {
  let WhyChoose_info = [
    {
      image: "/src/assets/why_choose_section/why-choose-1.png",
      button: "Expert Instructors",
    },
    {
      image: "/src/assets/why_choose_section/why-choose-2.png",
      button: "Interactive Content",
    },
    {
      image: "/src/assets/why_choose_section/why-choose-3.png",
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
