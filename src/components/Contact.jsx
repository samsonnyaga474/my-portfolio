// Contact.jsx
// Contact section with only the supplied contact details.

const contactMethods = [
  {
    id: 'email',
    label: 'Email',
    value: 'samsonnyaga473@gmail.com',
    href: 'mailto:samsonnyaga473@gmail.com',
    icon: 'M3 5.5h18v13H3z M3 6l9 7 9-7',
  },
  {
    id: 'phone',
    label: 'Phone',
    value: '+254 715385073',
    href: 'tel:+254715385073',
    icon: 'M7 3h10v18H7z M10 18h4',
  },
  {
    id: 'github',
    label: 'GitHub',
    value: 'github.com/samsonnyaga474',
    href: 'https://github.com/samsonnyaga474',
    external: true,
    icon: 'M9 19c-4.3 1.4-4.3-2.5-6-3m12 6v-3.9a3.4 3.4 0 0 0-.9-2.7c3-.3 6.1-1.5 6.1-6.7a5.2 5.2 0 0 0-1.4-3.6 4.8 4.8 0 0 0-.1-3.6s-1.2-.4-3.8 1.4a13.3 13.3 0 0 0-6.9 0C5.4 1.1 4.2 1.5 4.2 1.5a4.8 4.8 0 0 0-.1 3.6 5.2 5.2 0 0 0-1.4 3.6c0 5.2 3.1 6.4 6.1 6.7a3.4 3.4 0 0 0-.9 2.7V22',
  },
  {
    id: 'location',
    label: 'Location',
    value: 'Nairobi, Kenya',
    icon: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0z M12 10a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  },
];

function Contact() {
  return (
    <div className="container-narrow contact-content">
      <h2 className="section-heading">Contact</h2>
      <p className="section-intro">
        I am open to internships, collaborations and learning opportunities.
        If you would like to discuss web development, cybersecurity, data
        analytics or AI, get in touch using the links below.
      </p>

      <div className="contact-methods">
        {contactMethods.map((method) => {
          const content = (
            <>
              <span className="contact-method-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none">
                  <path
                    d={method.icon}
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="contact-method-copy">
                <span className="contact-method-label">{method.label}</span>
                <span className="contact-method-value">{method.value}</span>
              </span>
            </>
          );

          return method.href ? (
            <a
              className="contact-method"
              href={method.href}
              key={method.id}
              target={method.external ? '_blank' : undefined}
              rel={method.external ? 'noopener noreferrer' : undefined}
            >
              {content}
            </a>
          ) : (
            <div className="contact-method" key={method.id}>
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Contact;
