import React from 'react';
import { Link } from 'react-router-dom';
import projectsData from '../data/projectsData';
import './Projects.css';

const Projects = () => {
  return (
    <div className="projects-container">
      <div className="projects-content">
        <h1 className="projects-title">My Projects</h1>
        <p className="projects-intro">
          A collection of projects built from scratch to explore systems programming,
          language design, and software engineering fundamentals.
        </p>

        <div className="projects-grid">
          {projectsData.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              className="project-card-link"
            >
              <div className="project-card-large">
                <div className="project-header">
                  <h2>{project.name}</h2>
                  <span className="project-year">{project.year}</span>
                </div>
                <p className="project-tagline">{project.tagline}</p>
                <p className="project-desc">{project.description}</p>
                <div className="project-tech">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span key={idx} className="tech-badge">{tech}</span>
                  ))}
                </div>
                <div className="project-cta">
                  <span>View Details →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;
