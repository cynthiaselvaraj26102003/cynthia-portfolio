import { useEffect, useState } from "react";
import { Link } from "react-scroll";
import { HiOutlineMenuAlt3, HiOutlineX } from "react-icons/hi";

const navLinks = [
  { name: "Home", to: "home" },
  { name: "About", to: "about" },
  { name: "Skills", to: "skills" },
  { name: "Education", to: "education" },
  { name: "Projects", to: "projects" },
  { name: "Experience", to: "experience" },
  { name: "Contact", to: "contact" },
];

export default function Navbar() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [sticky, setSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setSticky(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`navbar ${sticky ? "navbar-scroll" : ""}`}>
      <div className="container navbar-container">

        {/* Logo */}

        <div className="logo">
          <div className="logo-circle">C</div>

          <div>
            <h3><b>Cynthia Selvaraj</b></h3>
          </div>
        </div>

        {/* Desktop Menu */}

        <nav className="desktop-menu">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              smooth={true}
              spy={true}
              offset={-20}
              duration={600}
              activeClass="active-link"
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Mobile Button */}

        <button
          className="menu-btn"
          onClick={() => setMobileMenu(!mobileMenu)}
        >
          {mobileMenu ? <HiOutlineX /> : <HiOutlineMenuAlt3 />}
        </button>
      </div>

      {/* Mobile Menu */}

      <div className={`mobile-menu ${mobileMenu ? "show-menu" : ""}`}>
        {navLinks.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            smooth={true}
            duration={600}
            offset={-80}
            onClick={() => setMobileMenu(false)}
          >
            {item.name}
          </Link>
        ))}
      </div>
    </header>
  );
}