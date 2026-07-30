import { motion } from "framer-motion";
import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";
import {
  SiJavascript,
  SiTailwindcss,
  SiFigma,
} from "react-icons/si";

const icons = [
  {
    icon: <FaReact />,
    top: "8%",
    left: "8%",
    color: "#61DBFB",
    size: 60,
    duration: 8,
  },
  {
    icon: <FaHtml5 />,
    top: "70%",
    left: "15%",
    color: "#E34F26",
    size: 55,
    duration: 10,
  },
  {
    icon: <FaCss3Alt />,
    top: "20%",
    right: "10%",
    color: "#1572B6",
    size: 55,
    duration: 9,
  },
  {
    icon: <SiJavascript />,
    top: "75%",
    right: "18%",
    color: "#F7DF1E",
    size: 60,
    duration: 12,
  },
  {
    icon: <SiTailwindcss />,
    top: "15%",
    right: "35%",
    color: "#38BDF8",
    size: 55,
    duration: 11,
  },
  {
    icon: <FaGithub />,
    top: "82%",
    left: "45%",
    color: "#555",
    size: 55,
    duration: 10,
  },
  {
    icon: <FaGitAlt />,
    top: "45%",
    left: "82%",
    color: "#F1502F",
    size: 55,
    duration: 8,
  },
  {
    icon: <SiFigma />,
    top: "35%",
    left: "28%",
    color: "#A259FF",
    size: 55,
    duration: 9,
  },
];

const stars = Array.from({ length: 50 });

export default function AnimatedBackground() {
  return (
    <div className="animated-bg">

      {/* Aurora Blob 1 */}
      <motion.div
        className="blob blob1"
        animate={{
          x: [0, 120, -80, 0],
          y: [0, 60, -60, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
        }}
      />

      {/* Aurora Blob 2 */}
      <motion.div
        className="blob blob2"
        animate={{
          x: [0, -120, 80, 0],
          y: [0, -80, 50, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
        }}
      />

      {/* Aurora Blob 3 */}
      <motion.div
        className="blob blob3"
        animate={{
          x: [0, 60, -60, 0],
          y: [0, -60, 60, 0],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
        }}
      />

      {/* Floating Glass Squares */}
      <div className="glass glass1"></div>
      <div className="glass glass2"></div>
      <div className="glass glass3"></div>
      <div className="glass glass4"></div>

      {/* Floating Tech Icons */}
      {icons.map((item, index) => (
        <motion.div
          key={index}
          className="floating-icon"
          style={{
            top: item.top,
            left: item.left,
            right: item.right,
            color: item.color,
            fontSize: item.size,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, -10, 0],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
          }}
        >
          {item.icon}
        </motion.div>
      ))}

      {/* Twinkling Stars */}
      {stars.map((_, i) => (
        <motion.span
          key={i}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 2, 1],
          }}
          transition={{
            duration: 2 + Math.random() * 3,
            repeat: Infinity,
          }}
        />
      ))}
    </div>
  );
}