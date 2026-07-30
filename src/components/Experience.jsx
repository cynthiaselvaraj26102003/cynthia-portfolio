import { motion } from "framer-motion";
import { FaBriefcase } from "react-icons/fa";
import "../styles/Experience.css";

const experiences = [
  {
    company: "HCLTech",
    role: "Graduate Engineer Trainee",
    duration: "2025 - Present",
    side: "left",
    description:
      "Working as a Graduate Engineer Trainee and learning enterprise software development, Java, Spring Boot and modern technologies.",
  },

  {
    company: "Phoenix Softech",
    role: "Full Stack Development Intern",
    duration: "April 2024",
    side: "right",
    description:
      "Completed Full Stack Development internship using Python, Django, HTML, CSS and JavaScript.",
  },

  {
    company: "Internshala",
    role: "Student Partner",
    duration: "June 2023 - August 2023",
    side: "left",
    description:
      "Promoted Internshala programs, organized campus activities and guided students regarding internships.",
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience">

      <motion.h2
        className="experience-title"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        My <span>Experience</span>
      </motion.h2>

      <div className="timeline">

        {experiences.map((item, index) => (

          <motion.div
            key={index}
            className={`timeline-item ${item.side}`}
            initial={{
              opacity: 0,
              x: item.side === "left" ? -80 : 80,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: .6,
              delay: index * .2,
            }}
            viewport={{ once: true }}
          >

            <div className="content">

              <h3>{item.company}</h3>

              <h4>{item.role}</h4>

              <span>{item.duration}</span>

              <p>{item.description}</p>

            </div>

          </motion.div>

        ))}

      </div>

    </section>
  );
}