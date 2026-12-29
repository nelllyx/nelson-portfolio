import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const greetings = [
    { text: "Hello", lang: "en", language: "English" },
    { text: "Bonjour", lang: "fr", language: "French" },
    { text: "Hola", lang: "es", language: "Spanish" },
    { text: "Hallo", lang: "de", language: "German" },
    { text: "こんにちは", lang: "ja", language: "Japanese" },
    { text: "Kaabo", lang: "yo", language: "Yoruba" },
];

// The closing frame, after the last greeting
const quote = { text: "I have said, ye are gods..", source: "Psalm 82:6" };
const quoteWords = quote.text.split(" ");

// The greetings start slow and speed up, then a beat of empty screen before the quote
const GREETING_MS = [400, 300, 230, 190, 170, 170];
const PAUSE_MS = 300;

// The quote: words revealed one by one, then a band of light passes across it, then a short hold
const WORD_STAGGER_S = 0.14;
const WORD_S = 0.6;
const REVEAL_S = (quoteWords.length - 1) * WORD_STAGGER_S + WORD_S;
const SHINE_S = 1.1;
const QUOTE_MS = Math.round((REVEAL_S + SHINE_S + 0.2) * 1000);

// Then the text gives way to a closed curtain, which opens: light leaks through the gap where the
// curtains meet, they gather up and out to the top corners like stage drapes, and the gathered
// drapes fade away. About 6.5s in total.
const CURTAIN_IN_S = 0.5;
const LIGHT_S = 0.4;
const OPEN_S = 1.1;
const FADE_S = 0.4;
const OPEN_EASE = [0.65, 0, 0.35, 1];

// Each curtain is clipped to a five-point shape. Opening moves the inner edge out, the bottom
// faster than the top, until only a swag of fabric is left in the top outer corner.
const curtains = {
    left: {
        closed: "polygon(0% 0%, 100% 0%, 100% 50%, 100% 100%, 0% 100%)",
        open: "polygon(0% 0%, 24% 0%, 9% 28%, 0% 58%, 0% 100%)",
    },
    right: {
        closed: "polygon(100% 0%, 0% 0%, 0% 50%, 0% 100%, 100% 100%)",
        open: "polygon(100% 0%, 76% 0%, 91% 28%, 100% 58%, 100% 100%)",
    },
};

const sequence = [
    ...greetings.map((greeting, i) => ({ type: "greeting", greeting, ms: GREETING_MS[i] })),
    { type: "pause", ms: PAUSE_MS },
    { type: "quote", ms: QUOTE_MS },
    { type: "curtain", ms: CURTAIN_IN_S * 1000 },
];

const quoteVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: WORD_STAGGER_S } },
};

const wordVariants = {
    hidden: { opacity: 0, y: 14, filter: "blur(8px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: WORD_S, ease: "easeOut" } },
};

// Wraps each word in its own inline-block, so the shine copy lines up exactly with the revealed words
const QuoteWords = ({ animated }) =>
    quoteWords.map((word, i) => (
        <span key={i}>
            {animated
                ? <motion.span className="preloader-quote-word" variants={wordVariants}>{word}</motion.span>
                : <span className="preloader-quote-word">{word}</span>}
            {i < quoteWords.length - 1 && " "}
        </span>
    ));

const Preloader = ({ onComplete }) => {
    const [index, setIndex] = useState(0);
    const step = sequence[index];
    const opening = !step;
    const curtainShown = step?.type === "curtain" || opening;

    useEffect(() => {
        if (opening) return;
        const timer = setTimeout(() => setIndex(index + 1), step.ms);
        return () => clearTimeout(timer);
    }, [index, opening, step]);

    // Fills one notch per greeting, and the last notch with the quote
    const progress = step?.type === "greeting" || step?.type === "pause"
        ? (Math.min(index, greetings.length - 1) + 1) / (greetings.length + 1)
        : 1;

    return (
        <div className="preloader" aria-hidden="true">
            {/* The plain backdrop the text plays on. Hidden once the curtain covers it, so the site
                shows through as the curtain opens. */}
            {!opening && <div className="preloader-backdrop" />}

            <motion.div
                className="preloader-content"
                animate={{ opacity: curtainShown ? 0 : 1 }}
                transition={{ duration: 0.3 }}
            >
                <div className="preloader-text">
                    {step?.type === "greeting" && (
                        <>
                            <motion.p
                                key={step.greeting.text}
                                lang={step.greeting.lang}
                                className="preloader-greeting"
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.25, ease: "easeOut" }}
                            >
                                {step.greeting.text}
                            </motion.p>
                            <p className="preloader-language">{step.greeting.language}</p>
                        </>
                    )}
                    {(step?.type === "quote" || step?.type === "curtain") && (
                        <>
                            <div className="preloader-quote-wrap">
                                <motion.p
                                    className="preloader-quote"
                                    variants={quoteVariants}
                                    initial="hidden"
                                    animate="visible"
                                >
                                    <QuoteWords animated />
                                </motion.p>
                                <p
                                    className="preloader-quote preloader-quote-shine"
                                    style={{ animationDelay: `${REVEAL_S}s`, animationDuration: `${SHINE_S}s` }}
                                >
                                    <QuoteWords />
                                </p>
                            </div>
                            <motion.p
                                className="preloader-language preloader-source"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: REVEAL_S - 0.2, duration: 0.5 }}
                            >
                                {quote.source}
                            </motion.p>
                        </>
                    )}
                </div>
                <div className="preloader-track">
                    <motion.div
                        className="preloader-bar"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: progress }}
                        transition={{ duration: 0.3, ease: "easeOut" }}
                    />
                </div>
            </motion.div>

            <motion.div
                className="preloader-stage"
                initial={false}
                animate={{ opacity: curtainShown && !opening ? 1 : 0 }}
                transition={opening ? { delay: LIGHT_S + OPEN_S, duration: FADE_S } : { duration: CURTAIN_IN_S }}
                onAnimationComplete={() => opening && onComplete()}
            >
                {["left", "right"].map((side) => (
                    <motion.div
                        key={side}
                        className={`preloader-curtain preloader-curtain-${side}`}
                        initial={false}
                        animate={{ clipPath: opening ? curtains[side].open : curtains[side].closed }}
                        transition={{ delay: LIGHT_S, duration: OPEN_S, ease: OPEN_EASE }}
                    />
                ))}
            </motion.div>

            {opening && (
                <motion.div
                    className="preloader-light"
                    initial={{ scaleY: 0, opacity: 1 }}
                    animate={{ scaleY: 1, opacity: 0 }}
                    transition={{
                        scaleY: { duration: LIGHT_S, ease: "easeOut" },
                        opacity: { delay: LIGHT_S + 0.15, duration: OPEN_S * 0.5 },
                    }}
                />
            )}
        </div>
    );
};

export default Preloader;
