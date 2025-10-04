import { useEffect, useState } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export default function Hero() {
    const text = `Hi, I'm Sameer Kumar Sahu`;
    const [displayedText, setDisplayedText] = useState<string>("");
    const [uiState, setUiState] = useState({ showParagraph: false, showButtons: false });
    const [isTyping, setIsTyping] = useState<boolean>(true);

    useEffect(() => {
        AOS.init({ once: true });
    }, []);

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            if (i <= text.length) {
                setDisplayedText(text.slice(0, i));
                i++;
            } else {
                clearInterval(interval);
                setIsTyping(false);
                setTimeout(() => setUiState({ showParagraph: true, showButtons: true }), 200);
            }
        }, 120);
        return () => clearInterval(interval);
    }, []);

    return (
        <section
            aria-label="Hero section"
            className="min-h-screen mx-auto flex flex-col items-center md:justify-center gap-8 md:gap-12 px-6 md:px-0">
            <div className="grid grid-cols-1 w-[90%] md:grid-cols-2 gap-6 items-center max-w-6xl mt-10">
                <div className="order-2 md:order-1 flex flex-col justify-center gap-6">
                    <h1
                        className="text-xl md:text-5xl text-center md:text-left font-bold opacity-0 animate-[fadeUp_1s_ease-out_forwards]"
                        aria-live="polite"
                    >
                        <span className="text-gray-900 dark:text-gray-200">{displayedText}</span>
                        <span
                            className={`ml-1 ${isTyping ? "opacity-100 animate-blink" : "opacity-0 transition-opacity duration-500"}`}
                        >
                            |
                        </span>
                    </h1>

                    {uiState.showParagraph && (
                        <p
                            className="text-lg text-gray-950 dark:text-white md:text-xl leading-relaxed md:leading-loose"
                            data-aos="zoom-in-up"
                            data-aos-duration="1500"
                        >
                            Full Stack Developer and Freelancer passionate about building, learning, and sharing. I enjoy tackling challenges, from creating new projects and experimenting with technologies to contributing to open source.
                        </p>
                    )}

                    {uiState.showButtons && (
                        <div
                            className="mt-4"
                            data-aos="fade-up"
                            data-aos-delay="1000"
                            data-aos-duration="1500"
                        >
                            <a
                                href="/SameerKumarSahu_Full_Stack_Developer.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-1 rounded-xs text-center bg-gray-900/10 dark:bg-gray-200/20 text-gray-950 dark:text-gray-200 border-2 border-transparent hover:border-gray-950/50 dark:hover:border-white transition transform duration-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            >
                                Download Resume
                            </a>
                        </div>
                    )}
                </div>

                <div className="order-1 md:order-2 flex justify-center md:justify-end">
                    <img
                        src="/icon.jpg"
                        alt="Sameer Kumar Sahu"
                        className="w-48 h-48 md:w-64 md:h-64 rounded-full shadow-lg ring-2 ring-indigo-200 dark:ring-indigo-400 animate-fadeIn"
                    />
                </div>
            </div>
        </section>
    );
}
