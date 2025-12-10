import React, { useState } from 'react';
import FloatingPanel from './FloatingPanel';
import './Navbar.css';

const Navbar = () => {
  const [activePanel, setActivePanel] = useState(null);

  const openPanel = (panel) => {
    setActivePanel(panel);
  };

  const closePanel = () => {
    setActivePanel(null);
  };

  const loremIpsum =
    'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.';

  const panels = {
    about: {
      title: 'About Me',
      content: loremIpsum,
    },
    project: {
      title: 'My Project',
      content: loremIpsum,
    },
    contact: {
      title: 'Contact',
      content: 'You can reach me at myemail@example.com.',
    },
    resume: {
      title: 'Resume',
      content: loremIpsum,
    },
  };

  return (
    <div>
      <nav className="navbar">
        <button className="nav-button" onClick={() => openPanel('about')}>
          ABOUT
        </button>
        <button className="nav-button" onClick={() => openPanel('project')}>
          PROJECT
        </button>
        <button className="nav-button" onClick={() => openPanel('contact')}>
          CONTACT
        </button>
        <button className="nav-button" onClick={() => openPanel('resume')}>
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
    </div>
  );
};

export default Navbar;
