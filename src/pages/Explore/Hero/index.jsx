import "./style.css";

import { IoSearch } from "react-icons/io5";

import image from "../../../assets/hero_1.png";

export default function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="texts">
          <h1>
            Learn, Grow Your Skills, and Start Your Journey with
            <span> Shifra</span>
          </h1>
          <p>
            Discover high-quality training courses in Technology, Design,
            Business, and Languages — guided by expert instructors and certified
            programs that boost your career.
          </p>
          <button className="flex">
            Explore Courses Now <IoSearch />
          </button>
        </div>
        <div className="image">
          <img src={image} alt="" />
        </div>
      </div>
    </section>
  );
}
