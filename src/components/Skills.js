import React from "react";

const Skills = () => {
  return (
    <div className="skills-section">

      <h2 className="section-title">
        My Skills
      </h2>

      <p className="section-subtitle">
        Technologies and tools I use to build web applications,
        analyze data, and solve real-world problems.
      </p>

      <div className="skills-container">

        {/* Frontend */}
        <div className="skill-category">

          <h3>Web Development</h3>

          <div className="skills-grid">

            <span>HTML5</span>
            <span>CSS3</span>
            <span>JavaScript</span>
            <span>React JS</span>
            <span>Responsive Design</span>
            <span>Python</span>
            <span>node.js</span>
            <span>Basic System Architecture</span>

          </div>

        </div>

        {/* Data Analytics */}
        <div className="skill-category">

          <h3>Data Analytics</h3>

          <div className="skills-grid">

            <span>Excel</span>
            <span>SQL</span>
            <span>Power BI</span>
            <span>Python</span>
            <span>Pandas</span>
            <span>Numpy</span>
            <span>Data Visualization</span>
            <span>Basic Machine Learning Concepts</span>

          </div>

        </div>

        {/* Tools */}
        <div className="skill-category">

          <h3>Tools & Platforms</h3>

          <div className="skills-grid">

            <span>Git</span>
            <span>GitHub</span>
            <span>VS Code</span>
            <span>MS Office</span>
            <span>Jupyter Notebook</span>
            <span>Google Colab</span>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Skills;