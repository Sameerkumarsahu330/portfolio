import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import { FaArrowUp } from "react-icons/fa";
import { useEffect, useState } from "react";

const Layout = () => {
    const [showButton, setShowButton] = useState<boolean>(false);

    const handleBackToTop = () => {
        // pause auto snap
        (window as any)._disableAutoSnap = true;

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        
        (window as any)._currentSectionIndex = 0;

        
        setTimeout(() => {
            (window as any)._disableAutoSnap = false;
        }, 1200);
    };

    useEffect(() => {
        const handleScroll = () => {
            setShowButton(window.scrollY > 300);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            <Header />
            <main className="bg-white dark:bg-gray-900 transition-colors duration-300">
                <Outlet />
            </main>
            {showButton &&
                <button
                    onClick={handleBackToTop}
                    className="fixed bottom-5 right-5 bg-blue-500 hover:bg-blue-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 z-50"
                    title="Back to Top" data-aos="zoom-in-up" data-aos-duration="1000"
                >
                    <FaArrowUp />
                </button>}
            <Footer />
        </>
    );
};

export default Layout;
