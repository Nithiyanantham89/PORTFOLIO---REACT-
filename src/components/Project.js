import React from "react";

const Projects = () => {
  return (
    <div className="projects-section">

      <h2 className="section-title">
        Projects
      </h2>

      <p className="section-subtitle">
        Some of my recent projects and learning experiences.
      </p>

      <div className="projects-grid">

        {/* Project 1 */}
        <div className="project-card">

          <div className="project-image">
            Portfolio Website
          </div>

          <h3>React Portfolio</h3>

          <p>
            Personal portfolio website built using React,
            CSS, and responsive design principles.
          </p>

          <div className="project-tech">

            <span>React</span>
            <span>CSS</span>
            <span>JavaScript</span>

          </div>

          <div className="project-buttons">

            <a href="https://github.com/Nithiyanantham89" className="btn btn-primary">
              GitHub
            </a>

            <a href="#" className="btn btn-secondary">
              Live Demo
            </a>

          </div>

        </div>

        {/* Project 2 */}
        <div className="project-card">

          <div className="project-image">
            Sales Dashboard
          </div>

          <h3>Power BI Dashboard</h3>

          <p>
            Interactive dashboard for sales analysis,
            KPI monitoring, and business insights.
          </p>

          <div className="project-tech">

            <span>Power BI</span>
            <span>Excel</span>

          </div>

          <div className="project-buttons">

            <a href="https://github.com/Nithiyanantham89" className="btn btn-primary">
              View Project
            </a>

          </div>

        </div>

        {/* Project 3 */}
        <div className="project-card">

          <div className="project-image">
            Data Analysis
          </div>

          <h3>Customer Analytics</h3>

          <p>
            Data cleaning, analysis, and visualization
            using Python, Pandas, and SQL.
          </p>

          <div className="project-tech">

            <span>Python</span>
            <span>SQL</span>
            <span>Pandas</span>

          </div>

          <div className="project-buttons">

            <a href="https://github.com/Nithiyanantham89" className="btn btn-primary">
              GitHub
            </a>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Projects;