import React, { useState } from "react";
import ProfileImage from "../assets/Nithi1.jpeg";

const Sidebar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Hamburger */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </button>

      <aside className={`sidebar ${menuOpen ? "active" : ""}`}>

        <div>

          {/* Profile */}
          <div className="sidebar-profile">

            <img
              src={ProfileImage}
              alt="Profile"
              className="profile-image"
            />

            <h2 className="profile-name">
              Nithiyanantham K
            </h2>

            <dev className="profile-role">
              <span>Data analyst</span>  |  <span>Web Developer</span>
              <br></br><span>SMT Engineer</span>
            </dev>

          </div>

          {/* Navigation */}
          <nav className="sidebar-nav">

            <a
              href="#home"
              onClick={() => setMenuOpen(false)}
            >
              Home
            </a>

            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
            >
              About
            </a>

            <a
              href="#skills"
              onClick={() => setMenuOpen(false)}
            >
              Skills
            </a>

            <a
              href="#projects"
              onClick={() => setMenuOpen(false)}
            >
              Projects
            </a>

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
            >
              Contact
            </a>

          </nav>

        </div>

      </aside>
    </>
  );
};

export default Sidebar;