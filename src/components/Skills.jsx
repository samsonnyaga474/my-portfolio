// Technology logos loop continuously and pause for hover or keyboard focus.

const technologies = [
  { name: 'HTML5', icon: 'html', color: '#E34F26' },
  { name: 'CSS3', icon: 'css', color: '#1572B6' },
  { name: 'JavaScript', icon: 'javascript', color: '#F7DF1E' },
  { name: 'React', icon: 'react', color: '#61DAFB' },
  { name: 'Vite', icon: 'vite', color: '#646CFF' },
  { name: 'Bootstrap', icon: 'bootstrap', color: '#7952B3' },
  { name: 'Git', icon: 'git', color: '#F05032' },
  { name: 'PHP', icon: 'php', color: '#777BB4' },
  { name: 'SQLite', icon: 'sqlite', color: '#003B57' },
];

function TechnologyIcon({ technology }) {
  const { icon, color } = technology;
  const commonProps = {
    className: 'tech-icon',
    viewBox: '0 0 40 40',
    'aria-hidden': 'true',
  };

  if (icon === 'html' || icon === 'css') {
    return (
      <svg {...commonProps}>
        <path
          fill={color}
          d="M7 3h26l-2.5 29L20 37 9.5 32 7 3Z"
        />
        <text
          x="20"
          y="29"
          fill="#fff"
          fontFamily="system-ui, sans-serif"
          fontSize="18"
          fontWeight="700"
          textAnchor="middle"
        >
          {icon === 'html' ? '5' : '3'}
        </text>
      </svg>
    );
  }

  if (icon === 'javascript') {
    return (
      <svg {...commonProps}>
        <rect x="4" y="4" width="32" height="32" rx="3" fill={color} />
        <path
          fill="#111"
          d="M17.8 12h3v10.4c0 3-1.6 4.5-4.1 4.5-2 0-3.2-.9-3.9-2.5l2.4-1.4c.4.8.8 1.2 1.5 1.2.8 0 1.1-.4 1.1-1.6V12Zm6.1 10.9c.7 1.1 1.5 1.8 2.9 1.8 1.2 0 1.9-.5 1.9-1.3 0-.9-.7-1.2-2.1-1.8l-.8-.3c-2.3-1-3.8-2.2-3.8-4.7 0-2.3 1.7-4.1 4.5-4.1 2 0 3.5.7 4.5 2.6l-2.5 1.6c-.5-.9-1-1.3-2-1.3-.9 0-1.4.5-1.4 1.2 0 .8.5 1.1 1.8 1.7l.8.3c2.7 1.1 4.2 2.2 4.2 4.8 0 2.7-2.1 4.2-5 4.2-2.8 0-4.6-1.3-5.5-3.1l2.5-1.6Z"
        />
      </svg>
    );
  }

  if (icon === 'react') {
    return (
      <svg {...commonProps}>
        <g fill="none" stroke={color} strokeWidth="1.7">
          <ellipse cx="20" cy="20" rx="17" ry="6.8" />
          <ellipse cx="20" cy="20" rx="17" ry="6.8" transform="rotate(60 20 20)" />
          <ellipse cx="20" cy="20" rx="17" ry="6.8" transform="rotate(120 20 20)" />
        </g>
        <circle cx="20" cy="20" r="2.5" fill={color} />
      </svg>
    );
  }

  if (icon === 'vite') {
    return (
      <svg {...commonProps}>
        <path fill={color} d="M20 3 5 21h11l-2 16 21-24H22l3-10z" />
        <path fill="#FFE873" d="m23 4-9 19h8l-1 9 10-17h-9l2-11z" />
      </svg>
    );
  }

  if (icon === 'bootstrap') {
    return (
      <svg {...commonProps}>
        <rect x="4" y="4" width="32" height="32" rx="8" fill={color} />
        <path
          fill="#fff"
          d="M14 10h8.2c4.2 0 6.5 1.8 6.5 5 0 2-1 3.4-2.8 4.1 2.3.6 3.5 2.1 3.5 4.5 0 3.7-2.6 5.8-7 5.8H14V10Zm4 3.4v4.4h3.8c1.8 0 2.8-.7 2.8-2.2s-1-2.2-2.8-2.2H18Zm0 7.7v4.9h4.2c2 0 3-.8 3-2.4 0-1.7-1-2.5-3-2.5H18Z"
        />
      </svg>
    );
  }

  if (icon === 'git') {
    return (
      <svg {...commonProps}>
        <path fill={color} d="M18 3a3 3 0 1 1 3 3l-1 0v9.2a4 4 0 1 1-3 0V9.5l-3 3v7.2a4 4 0 1 1-3-0.1v-8.3l8-8.1Z" />
        <circle cx="19.5" cy="3.5" r="1" fill="#fff" />
        <circle cx="19.5" cy="17.5" r="1" fill="#fff" />
      </svg>
    );
  }

  if (icon === 'php') {
    return (
      <svg {...commonProps}>
        <ellipse cx="20" cy="20" rx="18" ry="11" fill={color} />
        <path
          fill="#fff"
          d="M10 16h4c2.3 0 3.4 1.2 3 3.3-.4 2.2-1.7 3.4-4 3.4h-1.7l-.5 2.6H8.5L10 16Zm2.2 2-.6 2.8h1.3c.9 0 1.5-.5 1.7-1.5.2-.9-.2-1.3-1.1-1.3h-1.3Zm8.2-2.7h2.3l-.5 2.5h2.1c1.8 0 2.5 1 2.1 2.7l-.6 3.2h-2.3l.6-3c.1-.6 0-.9-.6-.9h-1.6l-.8 3.9h-2.3l1.6-8.4Z"
        />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <ellipse cx="20" cy="9" rx="13" ry="5" fill={color} />
      <path d="M7 9v20c0 3 6 5 13 5s13-2 13-5V9" fill={color} />
      <path d="M7 16c0 3 6 5 13 5s13-2 13-5M7 23c0 3 6 5 13 5s13-2 13-5" fill="none" stroke="#fff" strokeWidth="2" />
      <ellipse cx="20" cy="9" rx="13" ry="5" fill="none" stroke="#fff" strokeWidth="2" />
    </svg>
  );
}

function Skills() {
  const repeatedTechnologies = [...technologies, ...technologies];

  return (
    <div className="container-narrow skills-content">
      <div className="section-kicker">Tools I use</div>
      <h2 className="section-heading">Skills &amp; Interests</h2>
      <p className="section-intro skills-intro">
        Technologies I have used, topics I am exploring and skills I am
        strengthening.
      </p>

      <div
        className="logo-loop"
        role="region"
        aria-label="Technology and tool logos"
        tabIndex={0}
      >
        <div className="logo-loop-track">
          {repeatedTechnologies.map((technology, index) => (
            <span
              className="logo-loop-item"
              key={`${technology.name}-${index}`}
              aria-hidden={index >= technologies.length ? true : undefined}
            >
              <TechnologyIcon technology={technology} />
              <span>{technology.name}</span>
            </span>
          ))}
        </div>
      </div>

      <div className="skills-groups">
        <div className="skill-group">
          <h3>Areas I am exploring</h3>
          <ul className="interest-list">
            <li>Web development</li>
            <li>Software development</li>
            <li>Cybersecurity</li>
            <li>Data analytics</li>
            <li>Artificial intelligence</li>
          </ul>
        </div>

        <div className="skill-group">
          <h3>Currently strengthening</h3>
          <ul className="growth-list">
            <li>Responsive layouts and CSS organisation</li>
            <li>React component structure</li>
            <li>Database-backed applications</li>
            <li>Version control workflows</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Skills;
