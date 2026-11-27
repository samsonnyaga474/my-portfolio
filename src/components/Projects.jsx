// Projects.jsx
// Project showcase using the three approved portfolio projects.

const projects = [
  {
    title: 'TicketsKenya',
    type: 'Event ticketing platform',
    description:
      'A self-hosted event discovery and ticketing platform for Kenya. Its current development build uses server-rendered pages and supports SQLite with a JSON fallback.',
    technologies: ['PHP 8', 'SQLite', 'JSON fallback'],
    url: 'https://github.com/samsonnyaga474/TicketsKenya',
    image:
      'https://raw.githubusercontent.com/samsonnyaga474/TicketsKenya/master/docs/screenshots/home.png',
    imageAlt: 'TicketsKenya event marketplace homepage',
  },
  {
    title: 'Computer Pride Project',
    type: 'Responsive multi-page website',
    description:
      'A website for an ICT training and technology solutions provider, with course, service and resource pages.',
    technologies: ['HTML', 'CSS', 'Bootstrap 5', 'PHP', 'MySQL'],
    url: 'https://github.com/samsonnyaga474/computer-pride-project',
    image:
      'https://raw.githubusercontent.com/samsonnyaga474/computer-pride-project/main/photo/logo%20computer%20pride.png',
    imageAlt: 'Computer Pride project logo',
  },
  {
    title: 'StockSight',
    type: 'Stock analysis and forecasting',
    description:
      'A local-first dashboard for historical OHLCV analysis and next-day closing-price forecasts, with model evaluation against a naive baseline.',
    technologies: ['Python', 'PyTorch LSTM', 'Streamlit', 'SQLite'],
    url: 'https://github.com/samsonnyaga474/stocksight-lstm',
    image:
      'https://raw.githubusercontent.com/samsonnyaga474/stocksight-lstm/main/docs/screenshots/overview.png',
    imageAlt: 'StockSight dashboard overview',
  },
];

function updateProjectTilt(event) {
  if (event.pointerType === 'touch') {
    return;
  }

  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  card.style.setProperty('--project-tilt-x', `${x * 3}deg`);
  card.style.setProperty('--project-tilt-y', `${y * -3}deg`);
  card.style.setProperty('--project-image-x', `${x * -8}px`);
  card.style.setProperty('--project-image-y', `${y * -6}px`);
}

function resetProjectTilt(event) {
  event.currentTarget.style.setProperty('--project-tilt-x', '0deg');
  event.currentTarget.style.setProperty('--project-tilt-y', '0deg');
  event.currentTarget.style.setProperty('--project-image-x', '0px');
  event.currentTarget.style.setProperty('--project-image-y', '0px');
}

function Projects() {
  return (
    <div className="container-narrow projects-content">
      <h2 className="section-heading">Projects</h2>
      <p className="section-intro">
        A few things I have built while learning about the web, data and software.
      </p>

      <div className="project-grid">
        {projects.map((project) => (
          <article
            className="project-card"
            key={project.title}
            onPointerMove={updateProjectTilt}
            onPointerLeave={resetProjectTilt}
          >
            <div className="project-visual">
              <img
                src={project.image}
                alt={project.imageAlt}
                loading="lazy"
              />
              <span className="project-visual-index" aria-hidden="true">
                Selected work
              </span>
            </div>
            <div className="project-card-header">
              <h3>{project.title}</h3>
              {project.title === 'TicketsKenya' && (
                <span className="badge-soft badge-orange">In progress</span>
              )}
            </div>
            <p className="project-type">{project.type}</p>
            <p className="project-description">{project.description}</p>
            <ul className="tech-list" aria-label="Project technologies">
              {project.technologies.map((technology) => (
                <li className="tech-pill" key={technology}>
                  {technology}
                </li>
              ))}
            </ul>
            <div className="project-links">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary-accent"
              >
                View project
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Projects;
