
// App.jsx
// Top-level component. Composes all sections inside ScrollSection
// wrappers so they take part in the car-window transition.

import { useEffect, useRef, useState } from 'react';
import ScrollSection from './components/ScrollSection.jsx';
import GooeyNav from './components/GooeyNav.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Skills from './components/Skills.jsx';
import Projects from './components/Projects.jsx';
import Education from './components/Education.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';

function App() {
  const heroVideoRef = useRef(null);
  const backgroundVideoRef = useRef(null);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = (event) => {
      setReducedMotion(event.matches);

      if (event.matches) {
        heroVideoRef.current?.pause();
        backgroundVideoRef.current?.pause();
      }
    };

    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  useEffect(() => {
    const videos = [
      { element: heroVideoRef.current, label: 'Hero' },
      { element: backgroundVideoRef.current, label: 'Contact' },
    ].filter(({ element }) => element !== null);

    const cleanups = videos.map(({ element, label }) => {
      const stage = element.parentElement;
      if (!stage) {
        return () => {};
      }

      let isVisible = false;
      const syncPlayback = () => {
        const topmostAtCenter = document.elementFromPoint(
          window.innerWidth / 2,
          window.innerHeight / 2,
        );
        const isForeground = topmostAtCenter && stage.contains(topmostAtCenter);

        if (
          reducedMotion
          || !isVisible
          || !isForeground
          || document.visibilityState === 'hidden'
        ) {
          element.pause();
          return;
        }

        if (!element.paused) {
          return;
        }

        element.play().catch((error) => {
          if (error.name !== 'AbortError') {
            console.warn(`${label} background video could not start.`, error);
          }
        });
      };

      const observer = typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(([entry]) => {
          isVisible = entry.isIntersecting;
          syncPlayback();
        }, { rootMargin: '100px' });

      if (observer) {
        observer.observe(stage);
      } else {
        isVisible = true;
        syncPlayback();
      }

      document.addEventListener('visibilitychange', syncPlayback);
      window.addEventListener('scroll', syncPlayback, { passive: true });

      return () => {
        observer?.disconnect();
        document.removeEventListener('visibilitychange', syncPlayback);
        window.removeEventListener('scroll', syncPlayback);
        element.pause();
      };
    });

    return () => {
      cleanups.forEach((cleanup) => cleanup());
    };
  }, [reducedMotion]);

  return (
    <>
      {/* Skip link for keyboard users */}
      <a href="#hero" className="skip-link">
        Skip to content
      </a>

      {/* Fixed top navigation */}
      <GooeyNav />

      {/* Main page content: each section is a sticky car-window layer */}
      <main>
        <ScrollSection id="hero" index={0} className="hero-section">
          <video
            ref={heroVideoRef}
            className="hero-background-video"
            loop
            muted
            playsInline
            preload={reducedMotion ? 'none' : 'metadata'}
            poster="/contact-footer-background-poster.jpg"
            aria-hidden="true"
            tabIndex="-1"
          >
            <source src="/contact-footer-background.mp4" type="video/mp4" />
          </video>
          <Hero />
        </ScrollSection>

        <ScrollSection id="about" index={1} className="page-section about-section">
          <About />
        </ScrollSection>

        <ScrollSection id="skills" index={2} className="page-section skills-section">
          <Skills />
        </ScrollSection>

        <ScrollSection id="projects" index={3} className="page-section projects-section">
          <Projects />
        </ScrollSection>

        <ScrollSection id="education" index={4} className="page-section education-section">
          <Education />
        </ScrollSection>

        <div className="contact-footer-stage">
          <video
            ref={backgroundVideoRef}
            className="contact-footer-video"
            loop
            muted
            playsInline
            preload={reducedMotion ? 'none' : 'metadata'}
            poster="/contact-footer-background-poster.jpg"
            aria-hidden="true"
            tabIndex="-1"
          >
            <source src="/contact-footer-background.mp4" type="video/mp4" />
          </video>
          <ScrollSection
            id="contact"
            index={5}
            className="page-section contact-section"
          >
            <Contact />
          </ScrollSection>
          <Footer />
        </div>
      </main>
    </>
  );
}

export default App;
