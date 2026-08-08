import React from 'react'
import { FaGithub, FaLinkedinIn, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa'
import { FiArrowUp } from 'react-icons/fi'

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMenuItemClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer 
      className='bg-transparent text-slate-400 border-t border-slate-800/80 font-sans relative overflow-hidden'
      style={{ backgroundImage: 'radial-gradient(circle at top, rgba(130, 69, 236, 0.1) 0%, transparent 60%)' }}
    >
      {/* Upper Footer: Main Grid */}
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10'>
        <div className='flex flex-col md:grid md:grid-cols-12 gap-8 md:gap-12'>
          
          {/* Col 1: About Brand */}
          <div className='w-full md:col-span-4 flex flex-col space-y-4'>
            <div 
              onClick={handleScrollToTop}
              className='text-2xl font-bold cursor-pointer select-none w-fit'
            >
              <span className='text-[#8245ec]'>&lt;</span>
              <span className='text-white hover:text-purple-400 transition-colors duration-300'>Shreyash</span>
              <span className='text-[#8245ec]'>/</span>
              <span className='text-white hover:text-purple-400 transition-colors duration-300'>Tekriwal</span>
              <span className='text-[#8245ec]'>&gt;</span>
            </div>
            <p className='text-gray-400 text-sm leading-relaxed max-w-sm'>
              Passionate Full Stack Developer and AI Enthusiast, designing and developing responsive, high-performance web applications and creative software solutions.
            </p>
            {/* Social Links */}
            <div className='flex space-x-3 pt-2'>
              <a 
                href='https://github.com/ShreyashWeb' 
                target='_blank' 
                rel='noopener noreferrer'
                className='w-10 h-10 rounded-full bg-[#11132e] border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-[#8245ec]/50 hover:shadow-[0_0_15px_rgba(130,69,236,0.4)] transition-all duration-300'
              >
                <FaGithub size={18} />
              </a>
              <a 
                href='https://www.linkedin.com/in/shreyash-tekriwal-269089328/' 
                target='_blank' 
                rel='noopener noreferrer'
                className='w-10 h-10 rounded-full bg-[#11132e] border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-[#8245ec]/50 hover:shadow-[0_0_15px_rgba(130,69,236,0.4)] transition-all duration-300'
              >
                <FaLinkedinIn size={18} />
              </a>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className='w-full md:col-span-3 flex flex-col space-y-4'>
            <h4 className='text-white font-bold text-sm tracking-wider uppercase'>Navigation</h4>
            <ul className='space-y-2 text-sm'>
              {[
                { id: 'about', label: 'About me' },
                { id: 'skills', label: 'My Skills' },
                { id: 'experience', label: 'Experience' }
              ].map((item) => (
                <li key={item.id}>
                  <button 
                    onClick={() => handleMenuItemClick(item.id)}
                    className='hover:text-purple-400 transition-colors duration-200 text-left'
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Resources / Projects Links */}
          <div className='w-full md:col-span-2 flex flex-col space-y-4'>
            <h4 className='text-white font-bold text-sm tracking-wider uppercase'>Quick Links</h4>
            <ul className='space-y-2 text-sm'>
              {[
                { id: 'work', label: 'Projects' },
                { id: 'education', label: 'Education' },
                { id: 'contact', label: 'Contact' }
              ].map((item) => (
                <li key={item.id}>
                  <button 
                    onClick={() => handleMenuItemClick(item.id)}
                    className='hover:text-purple-400 transition-colors duration-200 text-left'
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact/Quick Info */}
          <div className='w-full md:col-span-3 flex flex-col space-y-4'>
            <h4 className='text-white font-bold text-sm tracking-wider uppercase'>Info</h4>
            <ul className='space-y-2 text-sm text-gray-400'>
              <li className='flex items-start space-x-3'>
                <FaEnvelope className='text-purple-400 shrink-0 mt-1' />
                <a href='mailto:shreyashtekriwal1586@gmail.com' className='hover:text-white transition-colors whitespace-nowrap leading-normal'>
                  shreyashtekriwal1586@gmail.com
                </a>
              </li>
              <li className='flex items-start space-x-3'>
                <FaMapMarkerAlt className='text-purple-400 shrink-0 mt-1' />
                <span>Lucknow, India</span>
              </li>
              <li className='flex items-start space-x-3'>
                <span className='w-2 h-2 rounded-full bg-green-500 animate-pulse shrink-0 mt-2'></span>
                <span>Available for hire</span>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Glowing Divider */}
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10'>
        <div className='h-[1px] bg-gradient-to-r from-transparent via-[#8245ec]/30 to-transparent'></div>
      </div>

      {/* Lower Footer: Copyright & Scroll to Top */}
      <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10 flex flex-col sm:flex-row items-center justify-between space-y-4 sm:space-y-0 text-xs text-slate-500'>
        <p className='text-center sm:text-left'>
          &copy; {new Date().getFullYear()} Shreyash Tekriwal. All rights reserved.
        </p>
        
        {/* Back to Top button */}
        <button 
          onClick={handleScrollToTop}
          className='flex items-center space-x-2 bg-[#11132e] hover:bg-[#8245ec] border border-white/10 hover:border-transparent text-gray-300 hover:text-white py-1.5 px-3.5 rounded-full transition-all duration-300 shadow-md group'
        >
          <span>Back to Top</span>
          <FiArrowUp className='transform group-hover:-translate-y-0.5 transition-transform duration-200' />
        </button>
      </div>
    </footer>
  )
}

export default Footer