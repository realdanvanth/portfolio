import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <NavLink
        to="/"
        className={({ isActive }) => isActive ? 'nav-button active' : 'nav-button'}
        end
      >
        HOME
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) => isActive ? 'nav-button active' : 'nav-button'}
      >
        ABOUT
      </NavLink>
      <NavLink
        to="/projects"
        className={({ isActive }) => isActive ? 'nav-button active' : 'nav-button'}
      >
        PROJECTS
      </NavLink>
      <NavLink
        to="/contact"
        className={({ isActive }) => isActive ? 'nav-button active' : 'nav-button'}
      >
        CONTACT
      </NavLink>
      <a
        className="nav-button"
        href="https://drive.google.com/file/d/1AcCqFOJsQIsEZYw9K-mII3v5OEkHIwbA/view?usp=drive_link"
        target="_blank"
        rel="noopener noreferrer"
      >
        RESUME
      </a>
    </nav>
  );
};

export default Navbar;
