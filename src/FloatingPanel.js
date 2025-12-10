import React from 'react';
import './FloatingPanel.css';

const FloatingPanel = ({ title, content, onClose }) => {
  return (
    <div className="floating-panel-overlay">
      <div className="floating-panel">
        <div className="panel-header">
          <button className="close-button" onClick={onClose}>
            X
          </button>
          <h2 className="panel-title">{title}</h2>
        </div>
        <div className="panel-content">
          <p>{content}</p>
        </div>
      </div>
    </div>
  );
};

export default FloatingPanel;
