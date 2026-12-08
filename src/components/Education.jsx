
import "./Education.css";

function Education() {
  return (
    <section id="Education" className="education-section">
      <div className="education-container">

        <h1 className="section-title">Education</h1>

        <div className="education-card">
          <div className="education-header">
            <div>
              <h3>Bachelor of Science in Computer Science</h3>
              <h4>Texas State University</h4>
            </div>

            <span className="education-date">2023</span>
          </div>

          <p className="education-location">San Marcos, Texas</p>

          <ul>
            <li>GPA: 3.67 / 4.0</li>
            <li>
              Developed a foundation in programming, data structures,
              algorithms, database systems, and analytical problem-solving.
            </li>
          </ul>

          <div className="education-skills">
            <span>Computer Science</span>
            <span>Programming</span>
            <span>Database Systems</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Education;
