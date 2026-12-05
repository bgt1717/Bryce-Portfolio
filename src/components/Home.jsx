import React from "react";
import "./Home.css";
import profileImg from "../assets/me.jpg";

const Home = () => {
  return (
    <section id="Home" className="home-section">
      <div className="home-container">
        <img
          src={profileImg}
          alt="Bryce Townsend portrait"
          className="home-image"
        />

        <div className="home-content">
          <h1>Hi, I’m Bryce Townsend</h1>

          <p className="home-description">
            Pricing Analyst turning data into smarter business decisions.
            With a background in business analytics and full-stack development, I combine analytical thinking with technical skills to turn complex data into actionable insights. I build dashboards, analyze trends, and develop tools that support data-driven decision-making.
            I'm currently exploring opportunities in data analytics, business intelligence, and pricing analysis.
          </p>

          <div className="home-buttons">
            <a
              href="https://github.com/bgt1717"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="btn secondary">GitHub</button>
            </a>

            <a
              href="https://drive.google.com/file/d/1ToseRZo23Y3R_rqfm8AlIP5QalMOrSSz/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="btn primary">View Resume</button>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
