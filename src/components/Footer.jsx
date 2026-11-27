// Footer.jsx
// Compact footer with section navigation and a dynamic copyright year.

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container-narrow">
        <div className="footer-content">
          <div className="footer-divider" />

          <nav aria-label="Footer navigation" className="footer-nav">
            <ul className="footer-links">
              <li><a href="#hero">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>

          <p className="footer-copyright">
            &copy; {currentYear} · Built with curiosity in Nairobi, Kenya.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
