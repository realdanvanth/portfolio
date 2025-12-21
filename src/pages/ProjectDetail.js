import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import projectsData from '../data/projectsData';
import './ProjectDetail.css';

const ProjectDetail = () => {
  const { projectId } = useParams();
  const project = projectsData.find(p => p.id === projectId);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  return (
    <div className="project-detail-container">
      <div className="project-detail-content">
        <Link to="/projects" className="back-link">
          ← Back to Projects
        </Link>

        <div className="project-detail-header">
          <h1 className="project-detail-title">{project.name}</h1>
          <span className="project-status">{project.status}</span>
        </div>

        <p className="project-detail-tagline">{project.tagline}</p>

        <div className="project-links">
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn"
            >
              View on GitHub →
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="project-link-btn demo"
            >
              Live Demo →
            </a>
          )}
        </div>

        <div className="project-detail-section">
          <h2>Overview</h2>
          <p>{project.longDescription}</p>
        </div>

        <div className="project-detail-section">
          <h2>Technologies</h2>
          <div className="tech-list">
            {project.technologies.map((tech, idx) => (
              <span key={idx} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>

        <div className="project-detail-section">
          <h2>Key Features</h2>
          <ul className="feature-list">
            {project.features.map((feature, idx) => (
              <li key={idx}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className="project-detail-section">
          <h2>Challenges</h2>
          <ul className="challenge-list">
            {project.challenges.map((challenge, idx) => (
              <li key={idx}>{challenge}</li>
            ))}
          </ul>
        </div>

        <div className="project-detail-section">
          <h2>Key Learnings</h2>
          <ul className="learning-list">
            {project.learnings.map((learning, idx) => (
              <li key={idx}>{learning}</li>
            ))}
          </ul>
        </div>

        <div className="project-detail-footer">
          <Link to="/projects" className="footer-link">
            ← Back to All Projects
          </Link>
          <Link to="/contact" className="footer-link">
            Get in Touch →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
