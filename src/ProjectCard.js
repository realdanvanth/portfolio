import React from 'react';
import './ProjectCard.css';

const ProjectCard = ({ project }) => {
  return (
    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-card">
      <h3>{project.name}</h3>
      <p>{project.description}</p>
    </a>
  );
};

export default ProjectCard;
