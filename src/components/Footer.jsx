import { FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from "react-icons/fa";
import "../styles/Footer.css";

export default function Footer() {
  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Left */}

        <div className="footer-about">

          <h2>Cynthia S</h2>

          <p>
            Front-End Developer passionate about creating modern,
            responsive and user-friendly web applications.
          </p>

        </div>

        {/* Quick Links */}

        <div className="footer-links">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>

        </div>

        {/* Social */}

        <div className="footer-social">

          <h3>Connect</h3>

          <div className="social-icons">

            <a
              href="https://github.com/YOUR_USERNAME"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://linkedin.com/in/YOUR_PROFILE"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a href="mailto:cynthiaselvaraj262003@gmail.com">
              <FaEnvelope />
            </a>

          </div>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © {new Date().getFullYear()} Cynthia S. All Rights Reserved.
      </p>

      <button className="scroll-top" onClick={scrollTop}>
        <FaArrowUp />
      </button>

    </footer>
  );
}