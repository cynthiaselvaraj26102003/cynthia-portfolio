import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaLinkedin,
  FaGithub,
} from "react-icons/fa";

import contactImg from "../assets/contact.png";
import "../styles/Contact.css";

export default function Contact() {
  return (
    <section id="contact" className="contact">

      <motion.h2
        className="contact-title"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
      >
        Get In <span>Touch</span>
      </motion.h2>

      <p className="contact-subtitle">
        Have a project or opportunity? I'd love to hear from you.
      </p>

      <div className="contact-container">

        {/* Left */}

        <motion.div
          className="contact-form"
          initial={{ x: -80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
        >

          <form>

            <input
              type="text"
              placeholder="Your Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="text"
              placeholder="Subject"
            />

            <textarea
              rows="6"
              placeholder="Your Message"
            ></textarea>

            <button>
              Send Message
            </button>

          </form>

        </motion.div>

        {/* Right */}

        <motion.div
          className="contact-info"
          initial={{ x: 80, opacity: 0 }}
          whileInView={{ x: 0, opacity: 1 }}
        >

          <img
            src={contactImg}
            alt="Contact"
          />

          <div className="info">

            <div className="socials">

              <a
                href="https://www.linkedin.com/in/cynthia-s-499776248/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin />
              </a>

              <a
                href="https://github.com/cynthiaselvaraj26102003"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub />
              </a>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
}