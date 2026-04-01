import "./style.css";
import hero_image from "../../../assets/hero_3.jpg";

export default function Hero() {
  return (
    <div className="AboutUs-hero">
      <div className="Hero_image">
        <img src={hero_image} alt="" />
      </div>
      <div className="container">
        <div className="texts-contents">
          <h3>About Us</h3>
          <p>
            We are an innovative learning platform that aims to empower students
            and professionals to acquire the most in-demand digital skills. Our
            mission is to provide practical and flexible education that helps
            you develop yourself and achieve your career goals, with a vision to
            become the premier destination for digital learning in the Arab
            world.
          </p>
          <div className="Hero-Row">
            <div className="card">
              <h2>Our Mission</h2>
              <p>
                Provide practical, flexible, and quality education that helps
                learners grow and achieve their goals.
              </p>
            </div>
            <div className="card">
              <h2>Our Vision</h2>
              <p>
                To become the leading digital learning hub in the Arab world
                inspiring lifelong learning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
