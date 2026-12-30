import { useEffect, useState } from "react";
import "./home.css";
import Preloader from "./Preloader";
import Hero from "./Hero";
import Work from "./Work";
import About from "./About";
import Experience from "./Experience";
import Contact from "./Contact";
import { EMAIL } from "./links";

const PRELOADER_SEEN_KEY = "preloader-seen";

// Show the greeting once per visit, and never to people who have asked for reduced motion
const shouldShowPreloader = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    try {
        return !sessionStorage.getItem(PRELOADER_SEEN_KEY);
    } catch {
        return true;
    }
};

// A note for developers who open DevTools. The flag stops StrictMode logging it twice.
let consoleGreeted = false;

const greetConsole = () => {
    if (consoleGreeted) return;
    consoleGreeted = true;
    console.log(
        "%cYou found what’s behind the screen.",
        "background: #0C2242; color: #F1FAFF; font: 700 18px Figtree, sans-serif; padding: 10px 14px; border-radius: 6px; text-shadow: 0 0 12px rgba(130, 190, 250, .8);"
    );
    console.log(
        `%cThat’s where I do my best work too. Let’s talk: ${EMAIL}`,
        "font: 14px Figtree, sans-serif; padding: 4px 0;"
    );
};

const Home = () => {
    const [showPreloader, setShowPreloader] = useState(shouldShowPreloader);

    useEffect(greetConsole, []);

    const handlePreloaderComplete = () => {
        try {
            sessionStorage.setItem(PRELOADER_SEEN_KEY, "1");
        } catch {
            // Storage can be blocked; the greeting just plays again next time
        }
        setShowPreloader(false);
    };

    return (
        <>
            {showPreloader && <Preloader onComplete={handlePreloaderComplete} />}
            <div className="home" inert={showPreloader}>
                <Hero introDone={!showPreloader} />
                <main>
                    <Work />
                    <About />
                    <Experience />
                </main>
                <Contact />
            </div>
        </>
    );
};

export default Home;
