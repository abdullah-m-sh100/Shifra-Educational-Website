import { avatar_user } from "../../../mock/data";
import "./style.css";

export default function OurTeam() {
  let team = [
    {
      id: 1,
      image: avatar_user[0].image,
      name: avatar_user[0].name,
      specialty: "Senior Product Designer",
      years: "+7  years experience",
    },
    {
      id: 2,
      image: avatar_user[3].image,
      name: avatar_user[3].name,
      specialty: "Head of Marketing ",
      years: " +5 years experience",
    },
    {
      id: 3,
      image: avatar_user[2].image,
      name: avatar_user[2].name,
      specialty: "Lead Developer",
      years: "+7 years experience",
    },
    {
      id: 4,
      image: avatar_user[1].image,
      name: avatar_user[1].name,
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
