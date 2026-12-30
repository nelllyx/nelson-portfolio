const roles = [
    {
        date: "January 2026 to present",
        company: "Hayrok",
        description: "Joined as an intern, was promoted to backend engineer, and now lead the platform team’s work on authentication and access.",
    },
    {
        date: "March to June 2025",
        company: "Hydrogen Group",
        description: "HR and payroll backend in Spring Boot, with faster queries, caching and thorough tests.",
    },
    {
        date: "February 2024 to February 2025",
        company: "Semicolon Africa",
        description: "Ride-booking backend in a team of four, plus React screens for live updates. Diploma in Software Engineering, 2024.",
    },
];

const education = [
    { date: "2025", school: "Henley Business School, UK", qualification: "Diploma in Business Education" },
    { date: "2024", school: "Semicolon Africa", qualification: "Diploma in Software Engineering" },
    { date: "2022", school: "Moat Academy", qualification: "Web Developer" },
];

const tools = [
    { label: "Build with", items: "Node.js, Java, Spring Boot, Express, Python, Django, React" },
    { label: "Secure with", items: "OAuth 2.0, JWT, encryption and key management" },
    { label: "Run on", items: "PostgreSQL, MySQL, MongoDB, Docker, Jenkins, Kafka, Apache Pulsar" },
];

const Experience = () => {
    return (
        <section id="experience" className="section experience" aria-labelledby="experience-title">
            <div className="wrap">
                <h2 id="experience-title" className="section-title">Where I’ve been</h2>
                <ul className="columns roles">
                    {roles.map((role) => (
                        <li key={role.company}>
                            <p className="role-date">{role.date}</p>
                            <h3 className="role-company">{role.company}</h3>
                            <p className="role-description">{role.description}</p>
                        </li>
                    ))}
                </ul>
                <div className="divided">
                    <h3 className="group-label">Education</h3>
                    <ul className="columns education">
                        {education.map((item) => (
                            <li key={item.school}>
                                <p className="role-date">{item.date}</p>
                                <h4 className="role-company">{item.school}</h4>
                                <p className="role-description">{item.qualification}</p>
                            </li>
                        ))}
                    </ul>
                </div>
                <ul className="columns divided">
                    {tools.map((group) => (
                        <li key={group.label}>
                            <h3 className="group-label">{group.label}</h3>
                            <p>{group.items}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default Experience;
