import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaArrowDown,
  FaArrowCircleDown,
} from "react-icons/fa";

import profile from "../assets/profile.jpeg";
import AnimatedBackground from "./AnimatedBackground";
import "../styles/Hero.css";

export default function Hero() {
     const scrollToAbout = () => {
  const section = document.getElementById("about");

  if (section) {
    const y =
      section.getBoundingClientRect().top +
      window.pageYOffset -
      20; // Same value as navbar offset

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  }
};
  return (
    <section id="home" className="hero">

      <AnimatedBackground />

      <div className="container hero-container">

        {/* LEFT */}

        <motion.div
          className="hero-left"
          initial={{ x: -80, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: .8 }}
        >

          <p className="hello">Hello There,</p>

          <h1>
            I'm <span>Cynthia S</span>
          </h1>

          <div className="typing">

            <TypeAnimation
              sequence={[
                "Front-End Developer",
                1800,
                "React Developer",
                1800,
                "Digital Artist",
                1800,
              ]}
              speed={45}
              repeat={Infinity}
            />

          </div>

          <div className="hero-buttons">

            <button className="about-btn" onClick={scrollToAbout}>
      About Me
      <FaArrowCircleDown className="about-icon" />
    </button>

          </div>

          <div className="socials" >

            <a href="https://www.linkedin.com/in/cynthia-s-499776248/" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>

            <a href="https://github.com/cynthiaselvaraj26102003" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>

            <a href="mailto:cynthiaselvaraj26102003@gmail.com" rel="noreferrer">
              <FaEnvelope />
            </a>

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="hero-right"
          initial={{ scale: .5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="photo-wrapper">

            <img
              src={profile}
              alt="profile"
            />

          </div>

        </motion.div>

      </div>

      <div className="scroll-down">
        <FaArrowDown />
      </div>

    </section>
  );
}