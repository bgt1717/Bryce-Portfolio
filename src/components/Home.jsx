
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
            I hold a B.S. in Computer Science from Texas State University,
            with experience in business analytics and full-stack development.
            I build dashboards, analyze trends, and develop tools that support
            data-driven decisions.
            I'm exploring opportunities in data analytics, business
            intelligence, and pricing analysis where I can combine technical
            skills and business experience to drive results.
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
              href="https://www.linkedin.com/in/bryce-townsend-426289237/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <button className="btn secondary">LinkedIn</button>
            </a>

            <a
              href="https://drive.google.com/file/d/1Vas8ZU2rF6k_ZrvOUBKrVqrtA_1GUh_C/view?usp=sharing"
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
