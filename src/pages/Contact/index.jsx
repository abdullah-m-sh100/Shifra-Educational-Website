import { Helmet } from "react-helmet-async";
import "./style.css";
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
  return (
    <section className="Contact">
      <Helmet>
        <title>Shifra - Contact</title>
      </Helmet>
      <div className="container">

        <div className="contact-header">
          <h1>Get in <span>Touch</span></h1>
          <p>Have a question or want to learn more? We'd love to hear from you.</p>
        </div>
        <div className="contact-body">

          <div className="contact-info">
            <div className="info-item">
              <div className="icon"><FaEnvelope /></div>
              <div>
                <h4>Email</h4>
                <p>Shifra@gemail.com</p>
              </div>
            </div>
            <div className="info-item">
              <div className="icon"><FaPhone /></div>
              <div>
                <h4>Phone</h4>
                <p>+970 59 123 4567</p>
              </div>
            </div>
            <div className="info-item">
              <div className="icon"><FaMapMarkerAlt /></div>
              <div>
                <h4>Location</h4>
                <p>Gaza, Palestine</p>
              </div>
            </div>

            <div className="socials">
              <a href="#"><FaFacebookF /></a>
              <a href="#"><FaTwitter /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
          </div>

          <div className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label>Full Name</label>
                <input type="text" placeholder="John Doe" />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="email" placeholder="john@example.com" />
              </div>
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input type="text" placeholder="How can we help?" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="5" placeholder="Write your message here..."></textarea>
            </div>
            <button className="submit-btn">Send Message</button>
          </div>
        </div>
      </div>
    </section>
  );
}