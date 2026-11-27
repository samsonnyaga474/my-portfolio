// GooeyNav.jsx
// Navigation bar with a liquid "gooey" active pill that slides between items.
// The active item updates based on scroll position. Mobile shows a simpler list.

import { useEffect, useRef, useState } from 'react';
import { images } from '../data/images.js';
import getFlowTop from '../getFlowTop.js';

const navItems = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

function GooeyNav() {
  const [activeId, setActiveId] = useState(() => {
    const hashId = window.location.hash.slice(1);
    return navItems.some((item) => item.id === hashId) ? hashId : 'hero';
  });
  const pillRef = useRef(null);
  const linksRef = useRef({});
  const previousActiveRef = useRef(activeId);
  const cancelScrollRef = useRef(null);

  function scrollToSection(top, reducedMotion) {
    if (cancelScrollRef.current !== null) {
      cancelScrollRef.current();
    }

    if (reducedMotion) {
      window.scrollTo({ top, behavior: 'auto' });
      return;
    }

    const start = window.scrollY;
    const distance = top - start;
    const duration = Math.min(720, Math.max(240, Math.abs(distance) * 0.11));
    const startTime = window.performance.now();
    const root = document.documentElement;
    const originalScrollBehavior = root.style.scrollBehavior;
    let frameId = null;
    root.style.scrollBehavior = 'auto';

    function cleanup() {
      window.removeEventListener('wheel', cancel);
      window.removeEventListener('touchstart', cancel);
      window.removeEventListener('pointerdown', cancel);
      window.removeEventListener('keydown', cancelOnScrollKey);
      root.style.scrollBehavior = originalScrollBehavior;
      frameId = null;
      if (cancelScrollRef.current === cancel) {
        cancelScrollRef.current = null;
      }
    }

    function cancel() {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      cleanup();
    }

    function cancelOnScrollKey(event) {
      if (
        ['ArrowDown', 'ArrowUp', 'End', 'Home', 'PageDown', 'PageUp', ' '].includes(
          event.key
        )
      ) {
        cancel();
      }
    }

    function animate(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      window.scrollTo(0, start + distance * eased);

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate);
      } else {
        cleanup();
      }
    }

    cancelScrollRef.current = cancel;
    window.addEventListener('wheel', cancel, { passive: true });
    window.addEventListener('touchstart', cancel, { passive: true });
    window.addEventListener('pointerdown', cancel, { passive: true });
    window.addEventListener('keydown', cancelOnScrollKey);
    frameId = window.requestAnimationFrame(animate);
  }

  // Sticky section layers can all intersect at once, so derive the active
  // destination from their stable document offsets rather than observer order.
  useEffect(function trackScroll() {
    let frameId = null;

    function updateActiveSection() {
      const marker = window.scrollY + window.innerHeight * 0.35;
      let nextId = 'hero';

      navItems.forEach(function (item) {
        const section = document.getElementById(item.id);
        if (section && getFlowTop(section) <= marker) {
          nextId = item.id;
        }
      });

      setActiveId((currentId) => (currentId === nextId ? currentId : nextId));
      frameId = null;
    }

    function scheduleUpdate() {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateActiveSection);
      }
    }

    const initialHashId = window.location.hash.slice(1);
    const initialTarget = document.getElementById(initialHashId);
    if (
      initialTarget !== null &&
      navItems.some((item) => item.id === initialHashId)
    ) {
      window.scrollTo({
        top: getFlowTop(initialTarget),
        behavior: 'auto',
      });
    }

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', scheduleUpdate);
    window.addEventListener('popstate', scheduleUpdate);

    return function cleanup() {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('hashchange', scheduleUpdate);
      window.removeEventListener('popstate', scheduleUpdate);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      if (cancelScrollRef.current !== null) {
        cancelScrollRef.current();
      }
    };
  }, []);

  useEffect(function animatePillFlow() {
    if (previousActiveRef.current === activeId) {
      return undefined;
    }

    previousActiveRef.current = activeId;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const pill = pillRef.current;
    if (pill === null) {
      return undefined;
    }

    pill.classList.remove('gooey-pill-flowing');
    const frameId = window.requestAnimationFrame(() => {
      pill.classList.add('gooey-pill-flowing');
    });
    const timeoutId = window.setTimeout(
      () => pill.classList.remove('gooey-pill-flowing'),
      520
    );

    return () => {
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(timeoutId);
      pill.classList.remove('gooey-pill-flowing');
    };
  }, [activeId]);

  // Move the gooey pill to the active link.
  useEffect(function movePill() {
    const pill = pillRef.current;
    const linkEl = linksRef.current[activeId];
    if (pill === null || linkEl === null || pill.parentElement === null) {
      return;
    }

    let frameId = null;
    function updatePill() {
      const rect = linkEl.getBoundingClientRect();
      const navRect = pill.parentElement.getBoundingClientRect();

      pill.style.left = `${rect.left - navRect.left}px`;
      pill.style.width = `${rect.width}px`;
      frameId = null;
    }

    function onResize() {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updatePill);
      }
    }

    updatePill();
    window.addEventListener('resize', onResize);

    return function cleanup() {
      window.removeEventListener('resize', onResize);
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
    };
  }, [activeId]);

  function navigateToSection(event, id) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    const target = document.getElementById(id);
    if (target === null) {
      return;
    }

    event.preventDefault();
    setActiveId(id);

    const destination = `#${id}`;
    if (window.location.hash !== destination) {
      window.history.pushState(null, '', destination);
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    scrollToSection(getFlowTop(target), reducedMotion.matches);
  }

  return (
    <header className="gooey-nav">
      <div className="gooey-nav-shell">
        {/* Brand */}
        <a
          href="#hero"
          className="nav-brand"
          aria-label="Home"
          onClick={(event) => navigateToSection(event, 'hero')}
        >
          <img src={images.logo} alt="" aria-hidden="true" />
        </a>

        <nav className="gooey-nav-menu" aria-label="Primary navigation">
          <ul className="nav-links">
            {navItems.map(function (item) {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    ref={(el) => {
                      linksRef.current[item.id] = el;
                    }}
                    className={isActive ? 'nav-link active' : 'nav-link'}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(event) => navigateToSection(event, item.id)}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Gooey active pill */}
          <div
            ref={pillRef}
            className="gooey-pill"
            aria-hidden="true"
          />
        </nav>
      </div>
      <svg className="gooey-defs" aria-hidden="true" focusable="false">
        <defs>
          <filter id="gooey-pill-filter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3" result="blur" />
            <feColorMatrix
              in="blur"
              mode="matrix"
              values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -9"
              result="goo"
            />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
        </defs>
      </svg>
    </header>
  );
}

export default GooeyNav;
