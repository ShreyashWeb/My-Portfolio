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

const App = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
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
        <div className="min-h-screen bg-[#050824] text-slate-100 animate-fadeIn">

          <header className={`sticky top-0 z-40 border-b border-slate-700/70 shadow-[0_10px_30px_rgba(2,4,20,0.55)] transition-all duration-300 ${isScrolled
              ? "bg-[#050824]/70 backdrop-blur-md"
              : "bg-[#050824]"
            }`}>
            <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
              <Navbar />
            </div>
          </header>

          <section id="about" className="relative min-h-[calc(100vh-4rem)] flex items-center overflow-hidden bg-[#050824]">

            <BlurBlob position={{ top: "35%", left: "20%" }} size={{ width: "30%", height: "40%" }}></BlurBlob>

            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(58,68,80,0.12)_1px,transparent_1px),linear-gradient(to_bottom,rgba(58,68,80,0.12)_1px,transparent_1px)] bg-[size:16px_16px] [mask-image:linear-gradient(to_bottom,black_0%,black_22%,transparent_60%)]" />

            <div className="relative z-10 w-full">
              <About />
            </div>
          </section>

          <div className="relative bg-[#050824]">
            <Skills />
            <Experience />
          </div>

          <div className="relative bg-[#050824]">
            <Work />
            <Education />
            <Contact />
            <Footer />
          </div>
        </div>
      )}
    </>
  );
};

export default App;
