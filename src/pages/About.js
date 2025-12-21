import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-container">
      <div className="about-content">
        <h1 className="about-title">About Me</h1>

        <div className="about-section">
          <h2>Who I Am</h2>
          <p>
            I'm a self-driven developer who loves building things from scratch. Whether it's compilers,
            interpreters, small games, or developer tools, I find joy in understanding how things work
            at a fundamental level and then creating them myself.
          </p>
        </div>

        <div className="about-section">
          <h2>What Drives Me</h2>
          <p>
            I'm fascinated by programming languages, low-level systems, and the challenge of writing
            efficient, clean code. There's something deeply satisfying about crafting solutions that
            are both elegant and performant. I believe in understanding the "why" behind every line of code.
          </p>
        </div>

        <div className="about-section">
          <h2>My Approach</h2>
          <p>
            I learn by doing. Instead of just using tools and frameworks, I prefer to build them to
            understand their internals. This hands-on approach has given me deep insights into compiler
            design, language theory, systems programming, and software architecture.
          </p>
        </div>

        <div className="about-section">
          <h2>Current Interests</h2>
          <ul className="interests-list">
            <li>Programming Language Design & Implementation</li>
            <li>Compiler Construction & Optimization</li>
            <li>Systems Programming with Rust</li>
            <li>Low-Level Performance Optimization</li>
            <li>Machine Learning Fundamentals</li>
            <li>Developer Tools & Text Editors</li>
            <li>Game Development</li>
          </ul>
        </div>

        <div className="about-section">
          <h2>Languages & Technologies</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Systems & Low-Level</h3>
              <p>Rust, Java, x86_64 Assembly, C</p>
            </div>
            <div className="skill-category">
              <h3>Scientific & ML</h3>
              <p>Julia, Python, NumPy</p>
            </div>
            <div className="skill-category">
              <h3>Web & Frontend</h3>
              <p>JavaScript, React, HTML/CSS</p>
            </div>
            <div className="skill-category">
              <h3>Tools & Concepts</h3>
              <p>Git, Linux, Algorithms, Data Structures</p>
            </div>
          </div>
        </div>

        <div className="about-section">
          <h2>Philosophy</h2>
          <p>
            Always curious, always coding, always exploring. I believe that the best way to truly
            understand technology is to build it yourself. Every project is an opportunity to learn
            something new and push the boundaries of what I can create.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
