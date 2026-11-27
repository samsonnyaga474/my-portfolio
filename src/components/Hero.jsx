// Hero.jsx
// Hero section with two-sided design.
// Left: introduction + Split Flap Text animation.
// Right: an interactive Three.js lanyard badge.

import SplitFlapText from './SplitFlapText.jsx';
import Lanyard from './Lanyard.jsx';
import TactileButton from './TactileButton.jsx';

const flapPhrases = [
  'Software Development',
  'Web Applications',
  'Information Science',
  'Cybersecurity',
  'Data Analytics',
  'Artificial Intelligence',
];

function Hero() {
  return (
    <div className="container-narrow hero-content">
      <div className="hero-grid">
        {/* LEFT SIDE: Introduction and Split Flap Text */}
        <div className="hero-left">
          <h1 className="hero-title">
            Learning by building
            <span> useful software.</span>
          </h1>

          <p className="hero-tagline">
            I study Information Science at the Technical University of Kenya.
            I enjoy building web applications and exploring software, data and
            security.
          </p>

          <div className="hero-flap">
            <SplitFlapText phrases={flapPhrases} className="split-flap-large" />
            <span className="hero-flap-caption">Areas I’m exploring</span>
          </div>

          <div className="hero-actions">
            <TactileButton
              href="#projects"
              className="btn-primary-accent"
              eyeTracking
            >
              View My Work
            </TactileButton>
            <TactileButton
              href="#contact"
              className="btn-secondary-accent hero-contact-link"
            >
              Get in Touch
            </TactileButton>
          </div>
        </div>

        {/* RIGHT SIDE: Lanyard */}
        <div className="hero-right">
          <Lanyard className="hero-lanyard" />
        </div>
      </div>
    </div>
  );
}

export default Hero;
