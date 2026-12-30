import HeroIllustration from "./HeroIllustration";
import heroCode from "./heroCode";
import { CV_URL, EMAIL } from "./links";

const navLinks = [
    { href: "#work", label: "Work" },
    { href: "#about", label: "About" },
    { href: "#experience", label: "Experience" },
    { href: "#contact", label: "Contact" },
];

// Moves the flashlight over the hidden code. Set as CSS variables so moving the pointer doesn't re-render.
const moveLight = (event) => {
    const hero = event.currentTarget;
    const { left, top } = hero.getBoundingClientRect();
    hero.style.setProperty("--x", `${event.clientX - left}px`);
    hero.style.setProperty("--y", `${event.clientY - top}px`);
};

// introDone starts the one-time sweep on touch screens, once the preloader has gone
const Hero = ({ introDone }) => {
    return (
        <header className={introDone ? "hero hero-ready" : "hero"} onPointerMove={moveLight}>
            <div className="hero-code" aria-hidden="true">
                <pre className="hero-code-layer">{heroCode}</pre>
            </div>

            <div className="wrap">
                <nav className="nav" aria-label="Main">
                    <p className="nav-name">Nelson Akewe</p>
                    <ul className="nav-links">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <a href={link.href}>{link.label}</a>
                            </li>
                        ))}
                        <li>
                            <a href={CV_URL} download className="nav-cv">Download CV</a>
                        </li>
                    </ul>
                </nav>

                <div className="hero-intro">
                    <h1 className="hero-title">
                        <span>Behind</span> <span>the screen</span>
                    </h1>
                    <p className="hero-lede">
                        I’m Nelson Akewe, a software engineer in Lagos. I build the secure, reliable systems that apps quietly depend on, in Node.js and Java, from product features to the platform underneath, including authentication and access.
                    </p>
                    <div className="hero-actions">
                        <a href="#work" className="button button-primary">See my work</a>
                        <a href={`mailto:${EMAIL}`} className="button button-secondary">Email me</a>
                    </div>
                </div>
            </div>

            <HeroIllustration className="hero-figure" />
        </header>
    );
};

export default Hero;
