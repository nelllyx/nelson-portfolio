import { CV_URL, EMAIL, GITHUB_URL, LINKEDIN_URL } from "./links";

const Contact = () => {
    return (
        <footer id="contact" className="section contact" aria-labelledby="contact-title">
            <div className="wrap">
                <h2 id="contact-title" className="contact-title">Let’s talk</h2>
                <p className="contact-text">
                    Hiring for a backend role, or need something built? Email is the quickest way to reach me.
                </p>
                <a href={`mailto:${EMAIL}`} className="button button-primary contact-email">{EMAIL}</a>
                <ul className="contact-links">
                    <li><a href={GITHUB_URL}>GitHub</a></li>
                    <li><a href={LINKEDIN_URL}>LinkedIn</a></li>
                    <li><a href={CV_URL} download>Download CV</a></li>
                </ul>
            </div>
        </footer>
    );
};

export default Contact;
