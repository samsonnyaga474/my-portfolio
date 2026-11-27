// ScrollSection.jsx
// Reusable wrapper for one "car-window" section.
//
// Each section is sticky, so it stays pinned while the next section
// rises over it. JavaScript measures how far the next section has
// covered this one and gently moves this section away (up + smaller)
// to create the layered car-window feeling.

import { useEffect, useRef } from 'react';
import getFlowTop from '../getFlowTop.js';

function ScrollSection({ children, index = 0, className = '', id }) {
  // Reference to the <section> element in the DOM.
  const sectionRef = useRef(null);

  useEffect(function setupScrollEffect() {
    const section = sectionRef.current;
    if (section === null) {
      return;
    }

    // Read the user's motion preference once.
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    // Keep the transition on every layout while respecting reduced motion.
    function shouldAnimate() {
      return !reducedMotionQuery.matches;
    }

    // Calculate how much the next section has covered this one.
    function update() {
      // Do not transform anything when reduced motion is enabled.
      if (shouldAnimate() === false) {
        section.style.transform = '';
        section.style.opacity = '';
        return;
      }

      // The element that comes right after this section in the page.
      const nextSection = section.nextElementSibling;
      if (nextSection === null) {
        // Last section: nothing covers it.
        section.style.transform = '';
        section.style.opacity = '';
        return;
      }

      const start = getFlowTop(section);
      const end = getFlowTop(nextSection);
      const distance = end - start;

      if (distance <= 0) {
        return;
      }

      // Progress goes from 0 (not covered) to 1 (fully covered).
      let progress = (window.scrollY - start) / distance;
      if (progress < 0) {
        progress = 0;
      }
      if (progress > 1) {
        progress = 1;
      }

      // Move the outgoing section up and shrink it slightly.
      const moveUpPercent = progress * 30;
      const scale = 1 - progress * 0.07;
      const opacity = 1 - progress * 0.18;

      section.style.transform =
        'translateY(-' + moveUpPercent + '%) scale(' + scale + ')';
      section.style.opacity = String(opacity);
    }

    function onMotionPreferenceChange() {
      update();
    }

    // Throttle scroll work with requestAnimationFrame.
    let ticking = false;
    let frameId = null;
    function onScroll() {
      if (ticking === true) {
        return;
      }
      ticking = true;
      frameId = window.requestAnimationFrame(function onFrame() {
        update();
        ticking = false;
        frameId = null;
      });
    }

    function onResize() {
      update();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    reducedMotionQuery.addEventListener('change', onMotionPreferenceChange);

    // Run once on mount so the first state is correct.
    update();

    // Clean up listeners when the component unmounts.
    return function cleanup() {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      reducedMotionQuery.removeEventListener('change', onMotionPreferenceChange);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, []);

  return (
    <section
      id={id}
      ref={sectionRef}
      className={'scroll-section ' + className}
      style={{ zIndex: index + 1 }}
    >
      {children}
    </section>
  );
}

export default ScrollSection;
