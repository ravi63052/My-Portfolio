const entries = [
  {
    heading: 'Experience',
    role: 'Full Stack Developer Intern',
    organization: 'Orvex Technologies Pvt Ltd',
    dates: 'June 2025 – December 2025 (6 months)',
    details: 'Internship · Hyderabad, India',
    activities: [
      'Built responsive interfaces with HTML, CSS, JavaScript, Bootstrap and React.js.',
      'Developed backend functionality and integrated REST APIs.',
      'Managed data in MySQL and MongoDB.',
      'Tested software, debugged issues and troubleshot application behavior.',
      'Followed the Software Development Life Cycle.',
      'Collaborated with development and testing teams.',
    ],
  },
  {
    heading: 'Professional Training',
    role: 'AI-Integrated Full Stack Java Developer Trainee',
    organization: 'TalentSprint (Part of Accenture)',
    dates: 'June 2026 – Present',
    details: 'On-site training · Hyderabad, India',
    activities: [
      'Core Java, object-oriented programming and Python.',
      'Spring Boot, Spring MVC, Spring Data JPA and REST API development.',
      'SQL and database management.',
      'Data structures and algorithms.',
      'Generative AI and prompt engineering.',
      'Full stack application development.',
    ],
  },
];

export default function Experience() {
  return (
    <div id="experience" className="shell career-history">
      {entries.map(entry => (
        <section className="career-entry" key={entry.heading} aria-label={entry.heading}>
          <h2 data-words>{entry.heading}</h2>
          <div className="timeline">
            <article className="timeline-item">
              <p className="career-dates">{entry.dates}</p>
              <h3>{entry.role}</h3>
              <h4>{entry.organization}</h4>
              <p>{entry.details}</p>
              <ul>{entry.activities.map(activity => <li key={activity}>{activity}</li>)}</ul>
            </article>
          </div>
        </section>
      ))}
    </div>
  );
}
