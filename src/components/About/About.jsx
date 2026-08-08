import React from 'react'
import { Typewriter, Cursor } from 'react-simple-typewriter'
import resumePdf from '../../assets/Shreyash_Tekriwal_Resume.pdf'
import Tilt from 'react-parallax-tilt'
import profileImage from '../../assets/My Picture Circle.png'

const About = () => {
  return (
    <div className='mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 font-sans'>
      <div className='flex flex-col-reverse md:flex-row justify-between items-center'>
        {/* Left Side */}
        <div className='md:w-1/2 text-center md:text-left mt-8 md:mt-0'>
          {/* Greetings */}
          <h1 className='text-3xl sm:text-5xl md:text-6xl font-bold text-white mb-2 leading-tight'>
            Hi, I am
          </h1>
          {/* Name */}
          <h2 className='text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight whitespace-nowrap'>
            Shreyash Tekriwal
          </h2>
          {/* ROLES heading with typing effect */}
          <h3 className='text-xl sm:text-2xl md:text-3xl font-semibold text-[#8245ec] mb-4 leading-tight'>
            <span className='text-white mr-2'>
              I am a
            </span>
            <Typewriter
              words={[
                "Full Stack Developer",
                "AI Enthusiast",
                "Student Programmer"
              ]}
              loop={0}
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
            <Cursor cursorColor='#8245ec' cursorStyle='|' />
          </h3>
          {/* About me paragraph */}
          <p className='text-base sm:text-lg md:text-lg text-gray-400 leading-relaxed mb-6 mt-8'>I'm a passionate Full Stack Developer and Student Programmer with hands-on experience building modern web applications using the MERN stack. I enjoy designing and developing responsive, user-friendly applications while continuously learning new technologies and industry best practices. I'm enthusiastic about AI and enjoy solving real-world problems by building efficient, scalable, and impactful software solutions.
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 max-w-[460px] mx-auto md:mx-0 mb-8 mt-4">
            {/* Projects Stats Card */}
            <div className="flex flex-col xs:flex-row items-center text-center xs:text-left space-y-3 xs:space-y-0 xs:space-x-4 bg-[#0F112A]/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:scale-[1.02] hover:-translate-y-1 hover:border-[#8245ec]/50 hover:shadow-[0_0_20px_rgba(130,69,236,0.2)] transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-[#8245ec]/10 flex items-center justify-center border border-[#8245ec]/20 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-[#8245ec]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="text-2xl sm:text-3xl font-extrabold text-white leading-none">6+</div>
                <span className="text-[10px] sm:text-xs text-gray-400 mt-1.5 uppercase tracking-wider font-semibold whitespace-nowrap">Projects Completed</span>
              </div>
            </div>

            {/* Hackathons Stats Card */}
            <div className="flex flex-col xs:flex-row items-center text-center xs:text-left space-y-3 xs:space-y-0 xs:space-x-4 bg-[#0F112A]/60 backdrop-blur-md border border-white/10 rounded-2xl p-4 hover:scale-[1.02] hover:-translate-y-1 hover:border-pink-500/50 hover:shadow-[0_0_20px_rgba(236,72,153,0.2)] transition-all duration-300">
              <div className="w-10 h-10 rounded-xl bg-pink-500/10 flex items-center justify-center border border-pink-500/20 flex-shrink-0">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5a2 2 0 10-2 2h2zm0 13H9m3 0h3M5 9a2 2 0 012-2h1v4H7a2 2 0 01-2-2zm14 0a2 2 0 00-2-2h-1v4h1a2 2 0 002-2z" />
                </svg>
              </div>
              <div className="flex flex-col">
                <div className="text-2xl sm:text-3xl font-extrabold text-white leading-none">3+</div>
                <span className="text-[10px] sm:text-xs text-gray-400 mt-1.5 uppercase tracking-wider font-semibold whitespace-nowrap">Hackathons Participated</span>
              </div>
            </div>
          </div>

          {/* Resume Button */}
          <a href={resumePdf} target='_blank' rel='noopener noreferrer' className='inline-block text-white py-3 px-8 rounded-full mt-5 text-lg font-bold transition duration-300 transform hover:scale-105' style={{
            background: 'linear-gradient(90deg, #8245ec, #a855f7)',
            boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
          }}>
            DOWNLOAD RESUME
          </a>
        </div>
        {/* Right Side */}
        <div className='md:w-1/2 flex justify-center md:justify-end'>
          <Tilt
            className='w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-[26rem] lg:h-[26rem] border-4 border-purple-700 rounded-full shadow-[0_0_10px_rgba(130,69,236,0.5)]'
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
            <img src={profileImage} alt="My Picture" className='w-full h-full rounded-full object-cover drop-shadow-[0_10px_20px_rgba(130,69,236,0.5)]' />
          </Tilt>
        </div>
      </div>
    </div>

  

  )
}

export default About