import { FaFacebook } from "react-icons/fa";
import "./style.css";
import { LiaTelegram } from "react-icons/lia";
import { IoLogoLinkedin } from "react-icons/io";
import { AiFillInstagram } from "react-icons/ai";

export default function Footer() {
  return (
    <footer className="footer-container">
      <h2 className="footer-title">Ready to start your learning journey?</h2>

      <a href="#" className="register-btn">
        Register Now
      </a>

      <div className="social-icons">
        <a href="#" aria-label="Facebook">
          <FaFacebook />
        </a>
        <a href="#" aria-label="Telegram">
          {" "}
          <LiaTelegram />
        </a>
        <a href="#" aria-label="LinkedIn">
          <IoLogoLinkedin />
        </a>
        <a href="#" aria-label="Instagram">
          <AiFillInstagram />
        </a>
      </div>

      <div className="footer-links">
        <a href="#">Privacy Policy</a> | <a href="#">Terms & Conditions</a>
      </div>

      <div className="copyright">
        © 2025 Shifra Training Center – All Rights Reserved
      </div>
    </footer>
  );
}
