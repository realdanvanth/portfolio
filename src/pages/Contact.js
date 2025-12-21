import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-content">
        <h1 className="contact-title">Get In Touch</h1>
        <p className="contact-intro">
          Interested in collaborating or discussing technology? Feel free to reach out!
        </p>

        <div className="contact-methods">
          <div className="contact-card">
            <h2>Email</h2>
            <a href="mailto:realdanvanth@gmail.com" className="contact-link">
              realdanvanth@gmail.com
            </a>
            <p className="contact-desc">
              Best way to reach me for professional inquiries or project discussions.
            </p>
          </div>

          <div className="contact-card">
            <h2>GitHub</h2>
            <a
              href="https://github.com/realdanvanth"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              github.com/realdanvanth
            </a>
            <p className="contact-desc">
              Check out my repositories and see what I'm currently building.
            </p>
          </div>

          <div className="contact-card">
            <h2>Resume</h2>
            <a
              href="https://drive.google.com/file/d/1AcCqFOJsQIsEZYw9K-mII3v5OEkHIwbA/view?usp=drive_link"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-link"
            >
              View Resume
            </a>
            <p className="contact-desc">
              Download my resume for a comprehensive overview of my experience.
            </p>
          </div>
        </div>

        <div className="contact-footer">
          <h3>What I'm Looking For</h3>
          <ul className="looking-for-list">
            <li>Interesting projects involving systems programming or language design</li>
            <li>Opportunities to work on challenging technical problems</li>
            <li>Collaborations with fellow developers and builders</li>
            <li>Open source contributions and community involvement</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Contact;
