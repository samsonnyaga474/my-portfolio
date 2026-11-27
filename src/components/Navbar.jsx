// Navbar.jsx
// Simple top navigation bar for the portfolio.
// Kept as a normal functional component with plain JSX.

import { images } from '../data/images.js';

function Navbar() {
  return (
    <header className="site-navbar">
      <div className="container-narrow">
        <a href="#hero" className="nav-brand" aria-label="Home">
          <img src={images.logo} alt="" aria-hidden="true" />
        </a>

        {/* Navigation links */}
        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#education">Education</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
