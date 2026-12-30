const facts = [
    { label: "How I work", text: "Persistent. When a problem stops me, I come back to it until it’s solved." },
    { label: "Away from the keyboard", text: "Football, and comedy on YouTube." },
    { label: "What I’m looking for", text: "A mid-level software engineering role where I can build secure, reliable backend systems." },
];

const About = () => {
    return (
        <section id="about" className="section about" aria-labelledby="about-title">
            <div className="wrap">
                <h2 id="about-title" className="section-title">How I got here</h2>
                <p className="about-story">
                    I taught myself JavaScript in 2020, then turned it into a career through a bootcamp and a year-long software engineering programme. Since then I’ve built backend systems for HR and payroll, fintech, logistics and ride-booking, and grown at Hayrok from intern to the engineer leading the platform team’s work on authentication and access. I’m at my best on the problems that have to be right: security, reliability and the systems people depend on without noticing.
                </p>
                <ul className="columns about-facts">
                    {facts.map((fact) => (
                        <li key={fact.label}>
                            <h3 className="group-label">{fact.label}</h3>
                            <p>{fact.text}</p>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
};

export default About;
