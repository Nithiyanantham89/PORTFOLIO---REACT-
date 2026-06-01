import React, { useState } from "react";
import ProfileImage from "../assets/Nithi.jpeg";

const Home = () => {
  const [showModal, setShowModal] = useState(false);

  return (
    <section id="home" className="hero-section">

      <div className="hero-content">

        <span className="hero-badge">
          Available for Opportunities
        </span>

        <h1 className="hero-title">
          Hi, I'm <span className="highlight">Nithiyanantham K</span>
        </h1>

        <h2 className="hero-role">
          Data Analyst • Frontend Developer • SMT Engineer
        </h2>

        <p className="hero-description">
          Passionate about building modern web applications,
          analyzing data for business insights, and improving
          manufacturing processes through technology and
          problem-solving.
        </p>

        <div className="hero-buttons">

          <a
            href="#projects"
            className="btn btn-primary"
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="btn btn-secondary"
          >
            Contact Me
          </a>

          <button
            onClick={() => setShowModal(true)}
            className="btn btn-outline"
          >
            Download Resume
          </button>
          {showModal && (
            <div className="modal-overlay">
              <div className="modal">
                <h3>Choose Resume</h3>

                <a
                  href="../assets/Nithiyanantham_K_DataAnalyst_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  Data Analyst Resume
                </a>

                <a
                  href="../assets/Nithiyanantham_K_FullStack_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline"
                >
                  Web Developer Resume
                </a>

                <button
                  onClick={() => setShowModal(false)}
                  className="btn"
                >
                  Close
                </button>
              </div>
            </div>
          )}

        </div>

        <div className="hero-stats">

          <div className="stat-card">
            <h3>11+</h3>
            <p>Months Experience</p>
          </div>

          <div className="stat-card">
            <h3>5+</h3>
            <p>Projects Completed</p>
          </div>

          <div className="stat-card">
            <h3>8+</h3>
            <p>Technical Skills</p>
          </div>

        </div>

      </div>

      <div className="hero-image-container">

        <img
          src={ProfileImage}
          alt="Nithiyanantham"
          className="hero-image"
        />

      </div>

    </section>
  );
};

export default Home;