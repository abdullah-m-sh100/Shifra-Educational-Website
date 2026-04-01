import "./style.css";

export default function OurStudents() {
  let students_say_card_info = [
    {
      id: 1,
      image: "/src/assets/students_section/student-1.png",
      description:
        "The lessons were clear and easy to follow. I was able to understand the topics much faster",
    },
    {
      id: 2,
      image: "/src/assets/students_section/student-2.png",
      description:
        "This platform made learning fun and simple. I truly noticed a big improvement in my skills",
    },
    {
      id: 3,
      image: "/src/assets/students_section/student-3.png",
      description:
        "I love the flexibility  I can revisit the courses anytime I need to refresh my knowledge.",
    },
    {
      id: 4,
      image: "/src/assets/students_section/student-4.png",
      description:
        "The experience completely changed how I view learning. I feel more confident now",
    },
    {
      id: 5,
      image: "/src/assets/students_section/student-5.png",
      description:
        "The content is well-structured and very practical. It feels like learning directly from an expert",
    },
  ];
  return (
    <section className="students_say_section">
      <div className="container">
        <h1>What Our Students Say</h1>
        <div
          className="students_say_section_contents"
          id="students_say_section_contents"
        >
          {students_say_card_info.map((card)=>
            (
              <div key={card.id} className="students_say-card">
                <img src={card.image} alt="" />
                <p>{card.description}</p>
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
