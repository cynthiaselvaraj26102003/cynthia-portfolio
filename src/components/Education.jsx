import { motion } from "framer-motion";
import { FaGraduationCap } from "react-icons/fa";

import college from "../assets/college.png";
import school from "../assets/school.png";
import "../styles/Education.css";

const educationData = [
  {
    image: college,
    title: "Bachelor of Engineering in Computer Science",
    institute: "XYZ College of Engineering | Anna University",
    duration: "2021 - 2025",
    status: "Completed",
    score: "CGPA : 8.58",
  },
  {
    image: school,
    title: "Higher Secondary Certificate (HSC)",
    institute: "ABC Higher Secondary School",
    duration: "2019 - 2021",
    status: "Completed",
    score: "Percentage : 92.5%",
  },
  {
    image: school,
    title: "Secondary School Leaving Certificate (SSLC)",
    institute: "ABC Higher Secondary School",
    duration: "2018 - 2019",
    status: "Completed",
    score: "Percentage : 90.4%",
  },
];

export default function Education() {
  return (
    <section id="education" className="education">

      <div className="container">

        <motion.h2
        className="education-title"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        My <span>Education</span>
      </motion.h2>

        <p className="education-subtitle">
          Education is the foundation that shaped my technical and problem-solving skills.
        </p>

        <div className="education-list">

          {educationData.map((item, index) => (
            <motion.div
              key={index}
              className="education-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >

              <div className="education-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="education-content">

                <h3>{item.title}</h3>

                <h4>{item.institute}</h4>

                <div className="education-footer">

                  <span className="duration">
                    {item.duration}
                  </span>

                  <span className="status">
                    {item.status}
                  </span>

                </div>

                <p className="score">
                  {item.score}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
}