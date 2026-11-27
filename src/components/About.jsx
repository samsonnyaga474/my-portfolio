// About.jsx
// Four cards form a keyboard-accessible stack; selection is always user-driven.

import { useState } from 'react';

const cards = [
  {
    id: 'about',
    title: 'About Me',
    content:
      "I am an Information Science student at the Technical University of Kenya in Nairobi. I am building my skills in software and web development, with interests in cybersecurity, data analytics and AI.",
  },
  {
    id: 'mission',
    title: 'My Mission',
    content:
      'To build practical, accessible web applications that solve real problems. I focus on writing clean, understandable code and learning by building.',
  },
  {
    id: 'values',
    title: 'My Values',
    content:
      'Security-conscious development, data-driven thinking, continuous learning, and open collaboration. I believe technology should serve people ethically and responsibly.',
  },
  {
    id: 'proof',
    title: 'My Proof',
    content:
      'Completed a web development course at Computer Pride (HTML, CSS, JavaScript, React). Building TicketsKenya — an event ticketing platform with PHP 8, SQLite and JSON fallback.',
  },
];

function About() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <div className="container-narrow about-content">
      <div className="about-layout">
        <div className="about-intro">
          <div className="section-kicker">A little about me</div>
          <h2 className="section-heading">Built on curiosity.</h2>
          <p className="section-intro">
            A student of Information Science learning by making useful things.
          </p>
          <span className="about-side-note">Nairobi, Kenya</span>
          <p className="about-stack-hint">
            Select a card to bring its story forward.
          </p>
        </div>

        <div className="card-swap" role="group" aria-label="About me cards">
          {cards.map((card, index) => {
            const stackPosition =
              (index - activeIndex + cards.length) % cards.length;
            const isActive = stackPosition === 0;
            return (
              <button
                key={card.id}
                type="button"
                className={`card-swap-card${isActive ? ' active' : ''}`}
                aria-pressed={isActive}
                aria-label={`${card.title}${isActive ? ', selected' : ''}`}
                onClick={() => setActiveIndex(index)}
                style={{
                  '--stack-offset': `${stackPosition * -28}px`,
                  '--stack-scale': 1 - stackPosition * 0.012,
                  '--card-angle': `${(stackPosition - 1.5) * 1.1}deg`,
                  zIndex: cards.length - stackPosition,
                }}
              >
                <span className="card-swap-topline">
                  <span className="card-title">{card.title}</span>
                </span>
                {isActive && (
                  <span className="card-swap-body">{card.content}</span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default About;
