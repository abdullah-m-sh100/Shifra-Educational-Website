import "./style.css";

export default function Curriculum() {
  const curriculum = [
    {
      id: 1,
      title: "Introduction & Course Overview",
      duration: "10 min",
      lessons: "Overview",
      preview: true,
    },
    {
      id: 2,
      title: "User Research Methods",
      duration: "45 min",
      lessons: "3 lessons",
    },
    {
      id: 3,
      title: "Information Architecture & Wireframing",
      duration: "45 min",
      lessons: "3 lessons",
    },
    {
      id: 4,
      title: "Information Architecture & Wireframing",
      duration: "45 min",
      lessons: "2 lessons",
    },
    {
      id: 5,
      title: "Visual Design & Components",
      duration: "1.5 hr",
      lessons: "5 lessons",
    },
    {
      id: 6,
      title: "Prototyping & Usability Testing",
      duration: "1 hr",
      lessons: "3 lessons",
    },
  ];
  return (
    <div className="curriculum">
      <div className="container">
        <h1>Curriculum</h1>
        <div className="curriculum-list">
          {curriculum.map((item) => (
            <div key={item.id} className="curriculum-item">
              <div className="left">
                <h3>
                  {item.id}. {item.title}
                </h3>
                <span>
                  {item.duration} • {item.lessons}
                </span>
              </div>
              <div className="right">
                {item.preview ? (
                  <span className="preview">Preview</span>
                ) : (
                  <span>{item.lessons} lectures</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
