// Education.jsx
// Formal, practical, independent and project-based learning.

const educationItems = [
  {
    type: 'formal',
    kind: 'Formal study',
    title: 'Bachelor of Science in Information Science',
    place: 'Technical University of Kenya',
    icon: 'M4 10 12 5l8 5-8 5-8-5Zm3 2.2V17c2.8 2.1 7.2 2.1 10 0v-4.8M20 10v6',
  },
  {
    type: 'training',
    kind: 'Practical training',
    title: 'Web Development Course',
    place: 'Computer Pride',
    note: 'HTML · CSS · JavaScript · React',
    icon: 'M4 6h16v11H4zM2 20h20M9 17v3m6-3v3',
  },
  {
    type: 'independent',
    kind: 'Self-directed learning',
    title: 'Learning through building',
    place:
      'Responsive interfaces, React component structure, database-backed applications and version control workflows.',
    icon: 'M4 5.5A3.5 3.5 0 0 1 7.5 2H20v17H7.5A3.5 3.5 0 0 0 4 22V5.5Zm0 0A3.5 3.5 0 0 1 7.5 9H20',
  },
  {
    type: 'applied',
    kind: 'Project-based learning',
    title: 'Applied work',
    place: 'TicketsKenya, StockSight and the Computer Pride website.',
    icon: 'M12 3 14.7 8.5 21 9.4l-4.5 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L3 9.4l6.3-.9L12 3Z',
  },
];

function Education() {
  return (
    <div className="container-narrow education-content">
      <div className="section-kicker">How I have learned</div>
      <h2 className="section-heading">Education &amp; practice</h2>
      <p className="section-intro">
        Formal study, practical training and the topics I continue to explore.
      </p>

      <div className="education-bento">
        {educationItems.map((item) => (
          <article
            className={`education-item education-item-${item.type}`}
            key={item.type}
          >
            <div className="education-item-copy">
              <span className="education-kind">{item.kind}</span>
              <h3>{item.title}</h3>
              <p className="education-place">{item.place}</p>
              {item.note && <p className="education-note">{item.note}</p>}
            </div>
            <span className="education-visual" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none">
                <path
                  d={item.icon}
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </article>
        ))}
      </div>
    </div>
  );
}

export default Education;
