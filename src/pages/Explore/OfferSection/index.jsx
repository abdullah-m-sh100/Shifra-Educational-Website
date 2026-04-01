import "./style.css";

import { AiOutlineUser } from "react-icons/ai";
import { RiVidiconLine } from "react-icons/ri";
import { MdCalendarMonth } from "react-icons/md";
import { PiCertificateDuotone } from "react-icons/pi";

export default function OfferSection() {
  let offer_card_info = [
    {
      id: 1,
      icon: <RiVidiconLine />,
      title: "Online Courses",
      description:
        "Learn anytime, anywhere online courses designed to build practical skills and real-world experience.",
    },
    {
      id: 2,
      icon: <AiOutlineUser />,
      title: "Expert Trainer",
      description:
        "Learn from the best  trainers who understand the industry and know how to make learning engaging",
    },
    {
      id: 3,
      icon: <MdCalendarMonth />,
      title: "Life Time Access",
      description:
        "Once you enroll, the course is yours forever with unlimited access to all content",
    },
    {
      id: 4,
      icon: <PiCertificateDuotone />,
      title: "Certificates",
      description:
        "Earn recognized certificates to boost your career and showcase your skills",
    },
  ];

  

  return (
    <section className="offer_section" id="offer_section">
      <div className="container">
        <div className="titles">
          <h1>What We Offer</h1>
          <p>For Your Future Learning.</p>
        </div>
        <div className="offer_section_contents" id="offer_section_contents">
          {offer_card_info.map((card) => (
            <div key={card.id} className="card">
              <div className="icon-container">{card.icon}</div>
              <h2 className="card-title">{card.title}</h2>
              <p className="card-description">{card.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
