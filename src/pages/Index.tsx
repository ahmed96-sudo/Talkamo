import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from "../components/Header";
import Hero from "../components/Hero";
import Features from "../components/Features";
import About from "../components/About";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Index = () => {
    const location = useLocation();

    useEffect(() => {
        // Update page title
        document.title = "Talkamo";

        // Scroll to top on page load
        window.scrollTo(0, 0);

        // Smooth scroll for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();

                const href = anchor.getAttribute('href');
                if (!href) return;

                const target = document.querySelector(href);
                if (!target) return;

                target.scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });

        const hash = location.hash;
        if (hash) {
            // Find the element with that ID
            const element = document.getElementById(hash.substring(1));

            // If the element exists, scroll to it
            if (element) {
                // Use setTimeout to give the page time to render
                setTimeout(() => {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        }


        return () => {
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.removeEventListener('click', () => { });
            });
        };
    }, [location]);
    return (
        <div className="min-h-screen bg-background">
            <Header />
            <Hero />
            <Features />
            <About />
            <Contact />
            <Footer />
        </div>
    );
};

export default Index;
