import "./style.css";

export default function OurTeam() {
  let team = [
    {
      id: 1,
      image: "/src/assets/users/user-1.jpg",
      name: "Ahmed Khalil",
      specialty: "Senior Product Designer",
      years: "+7  years experience",
    },
    {
      id: 2,
      image: "/src/assets/users/user-2.jpg",
      name: "Sara Ali",
      specialty: "Head of Marketing ",
      years: " +5 years experience",
    },
    {
      id: 3,
      image: "/src/assets/users/user-3.jpg",
      name: "Mohamed Khalid",
      specialty: "Lead Developer",
      years: "+7 years experience",
    },
    {
      id: 4,
      image: "/src/assets/users/user-4.jpg",
      name: "Aya eyad",
      specialty: "UI/UX Designer",
      years: "+3  years experience",
    },
  ];

  let serves = [
    {
      id: 1,
      img: "/src/assets/sevres-1.png",
      name: "Students",
      numbers: "+250",
    },
    {
      id: 2,
      img: "/src/assets/sevres-2.png",
      name: "Courses",
      numbers: "+100",
    },
    {
      id: 3,
      img: "/src/assets/sevres-3.png",
      name: "Instructors",
      numbers: "+15",
    },
  ];
  return (
    <div className="OurTeam">
      <div className="container">
        <div className="team">
          {team.map((tutor) => (
            <div key={tutor.id} className="card">
              <img src={tutor.image} alt="" />
              <div className="info">
                <h3 className="name">{tutor.name}</h3>
                <p className="specialty">{tutor.specialty}</p>
                <p className="about">{tutor.years}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="sevres">
          {serves.map((serve) => (
            <div key={serve.id} className="sevres-card">
              <img src={serve.img} alt="" />
              <p className="name">{serve.name}</p>
              <p className="numbers">{serve.numbers}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
