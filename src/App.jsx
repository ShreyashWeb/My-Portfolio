import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar/Navbar";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Work from "./components/Work/Work";
import Education from "./components/Education/Education";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import BlurBlob from "./BlurBlob";
import Preloader from "./components/Preloader/Preloader";
import BackgroundParticles from "./components/BackgroundParticles/BackgroundParticles";

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          // Header sticky bg transition
          if (window.scrollY > 10) {
            setIsScrolled(true);
          } else {
            setIsScrolled(false);
          }

          // Scroll progress calculation
          const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (totalHeight > 0) {
            setScrollProgress((window.scrollY / totalHeight) * 100);
          }

          // Back to top visibility threshold
          if (window.scrollY > 400) {
            setShowBackToTop(true);
          } else {
            setShowBackToTop(false);
          }
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {isLoading ? (
        <Preloader onComplete={() => setIsLoading(false)} />
      ) : (
        <div className="min-h-screen bg-[#050824] text-slate-100 animate-fadeIn relative overflow-x-hidden">
          {/* Interactive Particle Background */}
          <BackgroundParticles />

          {/* Scroll Progress Bar */}
          <div 
            className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-[#8245ec] via-[#a855f7] to-[#ec4899] z-50 transition-all duration-75 ease-out" 
            style={{ width: `${scrollProgress}%`, filter: 'drop-shadow(0 0 4px #8245ec)' }}
          />

          <header className={`sticky top-0 z-40 border-b border-slate-700/70 shadow-[0_10px_30px_rgba(2,4,20,0.55)] transition-all duration-300 ${isScrolled
              ? "bg-[#050824]/70 backdrop-blur-md"
              : "bg-[#050824]"
            }`}>
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
              <Navbar />
            </div>
          </header>

          <section id="about" className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-transparent z-10">

            <BlurBlob position={{ top: "35%", left: "20%" }} size={{ width: "30%", height: "40%" }}></BlurBlob>

            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(58,68,80,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(58,68,80,0.12)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:linear-gradient(to_bottom,black_0%,black_22%,transparent_60%)]" />

            <div className="relative z-10 w-full">
              <About />
            </div>
          </section>

          <div className="relative bg-transparent z-10">
            <Skills />
            <Experience />
          </div>

          <div className="relative bg-transparent z-10">
            <Work />
            <Education />
            <Contact />
            <Footer />
          </div>

          {/* Back to Top Floating Button */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className={`fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full bg-[#11132e]/80 backdrop-blur-md border border-[#8245ec]/40 flex items-center justify-center text-purple-400 hover:text-white hover:border-[#8245ec] hover:shadow-[0_0_20px_rgba(130,69,236,0.5)] transition-all duration-300 transform ${
              showBackToTop ? 'scale-100 opacity-100' : 'scale-0 opacity-0 pointer-events-none'
            }`}
            aria-label="Back to Top"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>
      )}
    </>
  );
};

export default App;
