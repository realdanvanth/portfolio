import React from 'react';
import ProjectCard from './ProjectCard';
import './ProjectsPanel.css';

const ProjectsPanel = ({ onClose }) => {
  const projects = [
    {
      id: 1,
      name: 'compiler',
      description: 'A minimal x86_64 compiler written in Java — converts custom CSLop code to assembly. Demonstrates language design, parsing, AST, and code generation. ',
      githubUrl: 'https://github.com/realdanvanth/compiler',
    },
    {
      id: 2,
      name: 'realvim',
      description: 'A minimal text editor in Rust inspired by Neovim — a terminal-based editor built from scratch. ',
      githubUrl: 'https://github.com/realdanvanth/realvim',
    },
    {
      id: 3,
      name: 'telos',
      description: 'A tiny DSL / esolang interpreter written in Java that treats everything as strings — explores language and interpreter design. ',
      githubUrl: 'https://github.com/realdanvanth/telos',
    },
    {
      id: 4,
      name: 'rsnake',
      description: 'A simple snake game implemented for the Linux terminal using Rust — fun/retro-style CLI game. )',
      githubUrl: 'https://github.com/realdanvanth/rsnake',
    },
    {
      id: 5,
      name: 'SNN',
      description: 'A single-layer neural network implemented from scratch in Julia — a hands-on experiment in machine learning fundamentals. ',
      githubUrl: 'https://github.com/realdanvanth/SNN',
    },
  ];

  return (
    <div className="projects-panel-overlay">
      <div className="projects-panel">
        <div className="panel-header">
          <button className="close-button" onClick={onClose}>
            X
          </button>
          <h2 className="panel-title">My Projects</h2>
        </div>
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div> 
      </div>
    </div>
  );
};

export default ProjectsPanel;

