import React, { useState, useEffect } from 'react'
import { FiMenu, FiX } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const menuItems = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "work", label: "Work" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ];

  // Update active section on scroll
  useEffect(() => {
    const handleScrollActiveSection = () => {
      const scrollPosition = window.scrollY + 100; // offset for sticky header

      for (const item of menuItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollActiveSection);
    handleScrollActiveSection();
    return () => window.removeEventListener("scroll", handleScrollActiveSection);
  }, []);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Function to handle menu item click ( Smooth Scroll Function )
  const handleMenuItemClick = (sectionId) => {
    setActiveSection(sectionId);
    setIsOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of the sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className="w-full relative">
      <div className="text-white py-5 flex justify-between items-center">
        {/* Logo */}
        <div
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="text-lg font-semibold cursor-pointer select-none"
        >
          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Shreyash</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Tekriwal</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 text-gray-300">
          {menuItems.map((item) => (
            <li key={item.id} className={`cursor-pointer hover:text-[#8245ec] transition-colors duration-200 ${activeSection === item.id ? "text-[#8245ec]" : ""
              }`}>
              <button onClick={() => handleMenuItemClick(item.id)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Social Media Icons */}
        <div className="hidden md:flex space-x-4">
          <a href="https://github.com/ShreyashWeb" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#8245ec] transition-colors">
            <FaGithub size={24} />
          </a>
          <a href="https://www.linkedin.com/in/shreyash-tekriwal-269089328/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#8245ec] transition-colors">
            <FaLinkedinIn size={24} />
          </a>
        </div>

        {/* Mobile Menu Icons */}
        <div className='md:hidden'>
          {
            isOpen ? (
              <FiX className='text-3xl text-[#8245ec] cursor-pointer' onClick={() => { setIsOpen(false) }} />
            ) : (
              <FiMenu className='text-3xl text-[#8245ec] cursor-pointer' onClick={() => { setIsOpen(true) }} />
            )
          }
        </div>
      </div>

       {/* Mobile Menu Items */}
       {isOpen && (
         <>
           {/* Backdrop Blur Overlay */}
           <div className='fixed inset-0 top-[73px] bg-black/60 backdrop-blur-md z-40 md:hidden' onClick={() => setIsOpen(false)} />
           
           {/* Menu Drawer */}
           <div className='fixed top-[73px] left-0 w-full bg-[#050824]/60 backdrop-blur-lg border-b border-white/10 z-50 shadow-2xl p-8 md:hidden'
                style={{ backgroundImage: 'radial-gradient(circle at center, rgba(130, 69, 236, 0.1) 0%, transparent 70%)' }}>
             <ul className='flex flex-col items-center space-y-5 text-gray-300'>
               {menuItems.map((item) => (
                 <li key={item.id} className="w-full text-center">
                   <button 
                     onClick={() => handleMenuItemClick(item.id)}
                     className={`w-full py-2.5 text-lg font-medium transition-all duration-200 hover:text-white ${
                       activeSection === item.id 
                         ? "text-[#8245ec] font-semibold drop-shadow-[0_0_12px_rgba(130,69,236,0.6)]" 
                         : ""
                     }`}
                   >
                     {item.label}
                   </button>
                 </li>
               ))}
               
               {/* Social Icons Divider & Links */}
               <div className='flex space-x-6 pt-6 border-t border-white/10 w-full justify-center'>
                 <a href="https://github.com/ShreyashWeb" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#8245ec] transition-colors p-2 rounded-full hover:bg-white/5">
                   <FaGithub size={22} />
                 </a>
                 <a href="https://www.linkedin.com/in/shreyash-tekriwal-269089328/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-[#8245ec] transition-colors p-2 rounded-full hover:bg-white/5">
                   <FaLinkedinIn size={22} />
                 </a>
               </div>
             </ul>
           </div>
         </>
       )}
    </nav>
  )
}

export default Navbar;