import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">
          <span className="glitch" data-text="DAN VANTH">DAN VANTH</span>
        </h1>
        <p className="hero-subtitle">Developer • Builder • Explorer</p>
        <p className="hero-description">
          Building things from scratch — compilers, interpreters, games, and tools.
          <br />
          Passionate about low-level systems and clean, efficient code.
        </p>
        <div className="hero-cta">
          <Link to="/projects" className="cta-button primary">
            View Projects
          </Link>
          <Link to="/about" className="cta-button secondary">
            About Me
          </Link>
        </div>
      </div>

      <div className="tech-stack">
        <h3>Technologies I Work With</h3>
        <div className="tech-grid">
          <span className="tech-item">Rust</span>
          <span className="tech-item">Java</span>
          <span className="tech-item">Julia</span>
          <span className="tech-item">JavaScript</span>
          <span className="tech-item">React</span>
          <span className="tech-item">Systems Programming</span>
          <span className="tech-item">Compiler Design</span>
          <span className="tech-item">Machine Learning</span>
        </div>
      </div>
    </div>
  );
};

export default Home;
