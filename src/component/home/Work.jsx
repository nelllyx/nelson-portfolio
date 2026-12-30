import { useState } from "react";
import { motion } from "framer-motion";

const projects = [
    {
        title: "Hayrok’s security platform",
        slug: "hayrok-platform",
        details: ["Hayrok, 2026 to present", "Platform team"],
        description: "Hayrok helps companies find, test and rank their security weak spots. On the platform team, I was solely responsible for:",
        points: [
            "Automating how customers are set up on the platform, and closed down when they leave",
            "Laying the groundwork for stronger separation between customers’ data",
            "Shaping the rules for how customers’ sensitive credentials are stored and kept up to date",
            "Rebuilding how people sign in and what they can access, so access changes take effect straight away",
        ],
    },
    {
        title: "HR and payroll for C&I Leasing",
        slug: "hr-payroll",
        details: ["Hydrogen Group, 2025", "Java, Spring Boot, JUnit, Jenkins"],
        description: "One system for onboarding, offboarding, employee records, payroll and automatic tax calculations. I built the backend and the documented APIs that the web and mobile apps rely on.",
    },
    {
        title: "weManage",
        slug: "wemanage",
        details: ["Hackaholics 6.0 by Wema Bank, 4th place in Lagos", "REST APIs, Mono API"],
        description: "A finance platform that brings together banks, fintech wallets and investments, built in 48 hours. I built account linking, transaction history, secure sign-up and payroll for business users.",
    },
    {
        title: "Anonymous Therapy",
        slug: "anonymous-therapy",
        details: ["Full-stack project", "MongoDB, Express, React, Node.js, Socket.IO, Paystack"],
        description: "A subscription platform for booking and talking to therapists privately, with live chat and recurring monthly payments. I built it end to end.",
        links: [
            { label: "Live site", href: "https://anonymous-therapy.vercel.app" },
            { label: "Code", href: "https://github.com/nelllyx/Anon-Therapy" },
        ],
    },
    {
        title: "DadaBoy Logistics",
        slug: "dadaboy-logistics",
        details: ["Backend project", "REST APIs, Paystack"],
        description: "The backend for a dispatch company: orders, rider assignments, package tracking and live delivery updates, with payments taken and verified through Paystack.",
        links: [
            { label: "Code", href: "https://github.com/nelllyx/LogisticApp" },
        ],
    },
    {
        title: "DanfoXpress",
        slug: "danfoxpress",
        details: ["Frontend project", "React, Vite, Tailwind CSS"],
        description: "The website for an on-demand shuttle service in Lagos: shared routes across the mainland and islands, a route finder that shows the fare before you board, and sign-up, login and pricing pages.",
        links: [
            { label: "Live site", href: "https://danfoxpress.vercel.app" },
            { label: "Code", href: "https://github.com/nelllyx/DanfoXpress" },
        ],
    },
];

// Opens each project like an API call, with the response arriving a moment after the request
const RequestLine = ({ slug }) => (
    <p className="request-line" aria-hidden="true">
        <span><span className="request-method">GET</span> /projects/{slug}</span>
        <motion.span
            className="request-status"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.3 }}
        >
            → 200 OK
        </motion.span>
    </p>
);

const Work = () => {
    // Index of the open row, or null when every row is closed
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="work" className="section work" aria-labelledby="work-title">
            <div className="wrap">
                <h2 id="work-title" className="section-title">Systems I’ve worked on</h2>
                <ul className="accordion">
                    {projects.map((project, index) => {
                        const isOpen = openIndex === index;
                        const triggerId = `project-trigger-${index}`;
                        const panelId = `project-panel-${index}`;

                        return (
                            <li key={project.title}>
                                <h3>
                                    <button
                                        type="button"
                                        id={triggerId}
                                        className="accordion-trigger"
                                        aria-expanded={isOpen}
                                        aria-controls={panelId}
                                        onClick={() => setOpenIndex(isOpen ? null : index)}
                                    >
                                        {project.title}
                                        <span className="accordion-icon" aria-hidden="true" />
                                    </button>
                                </h3>
                                <div
                                    id={panelId}
                                    role="region"
                                    aria-labelledby={triggerId}
                                    className="accordion-panel"
                                    hidden={!isOpen}
                                >
                                    {isOpen && <RequestLine slug={project.slug} />}
                                    <div className="project">
                                        <div className="project-details">
                                            {project.details.map((line) => (
                                                <p key={line}>{line}</p>
                                            ))}
                                            {project.links && (
                                                <ul className="project-links">
                                                    {project.links.map((link) => (
                                                        <li key={link.href}>
                                                            <a href={link.href}>{link.label}</a>
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                        <div className="project-description">
                                            <p>{project.description}</p>
                                            {project.points && (
                                                <ul className="project-points">
                                                    {project.points.map((point) => (
                                                        <li key={point}>{point}</li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </li>
                        );
                    })}
                </ul>
            </div>
        </section>
    );
};

export default Work;
