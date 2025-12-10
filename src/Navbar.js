import React, { useState } from 'react';
import FloatingPanel from './FloatingPanel';
import ProjectsPanel from './ProjectsPanel'; // Import ProjectsPanel
import './Navbar.css';

const Navbar = () => {
  const [activePanel, setActivePanel] = useState(null);
  const [showProjectsPanel, setShowProjectsPanel] = useState(false); // State for ProjectsPanel

  const openPanel = (panel) => {
    setActivePanel(panel);
  };

  const closePanel = () => {
    setActivePanel(null);
  };

  const closeProjectsPanel = () => {
    setShowProjectsPanel(false);
  };

  const loremIpsum =
    'I’m a self-driven developer who loves building things from scratch — compilers, interpreters, small games and tools. I’m fascinated by programming languages, low-level systems, and efficient, clean code. I enjoy learning new paradigms, experimenting with languages like Rust, Java and Julia, and diving deep into how computers and languages really work. Always curious, always coding, always exploring.';

  const panels = {
    about: {
      title: 'About Me',
      content: loremIpsum,
    },
    contact: {
      title: 'Contact',
      content: 'You can reach me at realdanvanth@gmail.com.', // Updated contact email
    },
    resume: {
      title: 'Resume',
      content: 'You can view my resume here: [Resume Link Placeholder](https://example.com/your-resume.pdf)', // Updated resume content
    },
  };

  return (
    <div>
      <nav className="navbar">
        <button className="nav-button" onClick={() => openPanel('about')}>
          ABOUT
        </button>
        <button className="nav-button" onClick={() => setShowProjectsPanel(true)}> {/* Open ProjectsPanel */}
          PROJECT
        </button>
        <button className="nav-button" onClick={() => openPanel('contact')}>
          CONTACT
        </button>
        <button
  className="nav-button"
  onClick={() =>
    window.open(
      "https://drive.google.com/file/d/1AcCqFOJsQIsEZYw9K-mII3v5OEkHIwbA/view?usp=drive_link",
      "_blank"
    )
  }
>
  RESUME
</button>

        </nav>
      {activePanel && (
        <FloatingPanel
          title={panels[activePanel].title}
          content={panels[activePanel].content}
          onClose={closePanel}
        />
      )}
      {showProjectsPanel && (
        <ProjectsPanel onClose={closeProjectsPanel} />
      )}
    </div>
  );
};

export default Navbar;
