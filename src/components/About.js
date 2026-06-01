import React from "react";

const About = () => {
  return (
    <div className="about-section">

      <h2 className="section-title">
        About Me
      </h2>

      <p className="about-text">
        I am a passionate technology enthusiast with experience
        in SMT manufacturing, logistics operations, data analysis,
        and web development.
      </p>

      <p className="about-text">
        I worked as a Hub Assistant at Flipkart where I managed
        shipment tracking, delivery reports, discrepancy monitoring,
        and Excel-based reporting. This experience strengthened my
        analytical thinking and problem-solving abilities.
      </p>

      <p className="about-text">
        Currently, I am focused on learning React.js, JavaScript,
        SQL, Power BI, and Python to build modern web applications
        and data-driven solutions.
      </p>

      <div className="about-cards">

        <div className="about-card">

          <h3>Experience</h3>

          <p>
            3 Months data analyst intern experience and 7+ Months of experience in logistics operations,
            reporting, and process monitoring.
          </p>

        </div>

        <div className="about-card">

          <h3>Education</h3>

          <p>
            Engineering background with a strong interest
            in software development and analytics.
          </p>

        </div>

        <div className="about-card">

          <h3>Career Goal</h3>

          <p>
            To become a skilled Data Analyst and Full Stack
            Developer capable of building impactful digital
            solutions.
          </p>

        </div>

      </div>

      <div className="timeline">

        <div className="timeline-item">
          <span className="timeline-year">
            2024
          </span>
          <p>
            Worked as Hub Assistant at Flipkart.
          </p>
        </div>

        <div className="timeline-item">
          <span className="timeline-year">
            2025
          </span>
          <p>
            Started learning Data Analytics and Web Development.
          </p>
        </div>

        <div className="timeline-item">
          <span className="timeline-year">
            2026
          </span>
          <p>
            Building projects using React, SQL, Power BI,
            and Python.
          </p>
        </div>

      </div>

    </div>
  );
};

export default About;