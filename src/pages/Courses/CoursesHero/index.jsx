import './style.css'
import hero_image from "../../../assets/hero_2.png"


export default function CoursesHero() {
  return (
        <section className="Courses-hero">
      <img src={hero_image} alt="" />
      <div className="container">
        <div className="texts">
          <p>
            Learn from top experts and take your skills to the next level with
            our featured courses across design, marketing, cybersecurity, web
            development, and more!
          </p>
          <button>Search Courses</button>
        </div>
      </div>
    </section>
  )
}
