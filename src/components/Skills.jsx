
import "./Skills.css";

function Skills() {
  return (
    <section id="Skills" className="skills-section">
      <div className="skills-container">

        <h1 className="section-title">Technical Skills</h1>

        <p className="skills-intro">
          My technical skill set combines data analytics, business
          intelligence, programming, and software development.
        </p>

        <div className="skills-grid">

          {/* Analytics & Business Intelligence */}
          <div className="skills-card">
            <h3>Analytics & Business Intelligence</h3>
            <div className="skills-list">
              <span>SQL</span>
              <span>Power BI</span>
              <span>Excel</span>
              <span>Python</span>
              <span>R</span>
              <span>Pandas</span>
              <span>DAX</span>
              <span>Tableau</span>
              <span>Streamlit</span>
            </div>
          </div>

          {/* Programming & Development */}
          <div className="skills-card">
            <h3>Programming & Development</h3>
            <div className="skills-list">
              <span>JavaScript</span>
              <span>Python</span>
              <span>Java</span>
              <span>C/C++</span>
              <span>React</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>
          </div>

          {/* Databases & Tools */}
          <div className="skills-card">
            <h3>Databases & Tools</h3>
            <div className="skills-list">
              <span>SQL Server</span>
              <span>MongoDB</span>
              <span>Git</span>
              <span>GitHub</span>
              <span>Postman</span>
              <span>Vite</span>
              <span>Cloudinary</span>
            </div>
          </div>

          {/* Business & Analytical Skills */}
          <div className="skills-card">
            <h3>Business & Analytical Skills</h3>
            <div className="skills-list">
              <span>Pricing Analysis</span>
              <span>Competitive Analysis</span>
              <span>KPI Reporting</span>
              <span>Sales Analysis</span>
              <span>Data Visualization</span>
              <span>Business Intelligence</span>
              <span>Retail Analytics</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Skills;
