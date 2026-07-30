import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaMapMarkerAlt,
  FaGraduationCap,
  FaBriefcase,
  FaDownload,
} from "react-icons/fa";

import "../styles/About.css";

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container about-container">

        <motion.div
          className="about-content"
          initial={{ y: 60, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2>About Me</h2>

          <h4>Front-End Developer</h4>

          <p>
            I am a passionate Front-End Developer with a strong interest in
            building modern, responsive, and user-friendly web applications.
            I recently completed my Bachelor's degree in Computer Science
            Engineering and enjoy creating beautiful interfaces using React,
            JavaScript, HTML, CSS, and Tailwind CSS.
          </p>

          <p>
            Currently, I am working as a Graduate Engineer Trainee at HCLTech,
            where I contribute to front-end development, resolve Jira tickets,
            implement accessibility improvements, and collaborate with cross-
            functional teams in an Agile environment. I enjoy learning new
            technologies and continuously improving my development skills.
          </p>

          <div className="about-info">

            <div>
              <FaEnvelope />
              <span>
                <strong>Email:</strong> cynthiaselvaraj262003@gmail.com
              </span>
            </div>

            <div>
              <FaMapMarkerAlt />
              <span>
                <strong>Location:</strong> Tamil Nadu, India
              </span>
            </div>

            <div>
              <FaGraduationCap />
              <span>
                <strong>Degree:</strong> B.E. Computer Science Engineering
              </span>
            </div>

            <div>
              <FaBriefcase />
              <span>
                <strong>Current:</strong> Graduate Engineer Trainee @ HCLTech
              </span>
            </div>

          </div>

        </motion.div>
      </div>
    </section>
  );
}