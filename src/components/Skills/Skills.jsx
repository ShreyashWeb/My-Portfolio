import React from 'react'
import { SkillsInfo } from '../../constants'
import Tilt from 'react-parallax-tilt'

const Skills = () => {
  return (
    <section id="skills" className='py-24 pb-24 px-4 sm:px-8 md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom '>
      {/* Section Title */}
      <div className="text-center mb-8">
        <h2 className='text-3xl sm:text-4xl font-bold text-white'>SKILLS</h2>
        <div className='w-24 h-1 bg-[#8245ec] mx-auto mt-1 rounded-full'>
        </div>
        <p className='text-gray-400 font-semibold mt-4 text-lg'>A collection of my technical skills and expertise honed through various projects and experiences</p>
      </div>

      {/* Skills Categories */}
      <div className='grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-6xl mx-auto py-10'>
        {SkillsInfo.map((category) => (
          <div key={category.title} className='bg-[#0F112A]/85 backdrop-blur-md px-6 sm:px-10 py-8 sm:py-6 rounded-2xl border border-[#2a2b5c]/60 shadow-[0_0_20px_1px_rgba(130,69,236,0.15)] hover:border-[#8245ec]/50 hover:shadow-[0_0_25px_rgba(130,69,236,0.35)] transition-all duration-300'>
            <h3 className='text-2xl sm:text-3xl font-semibold text-slate-200 mb-6 text-center'>
              {category.title}
            </h3>
            {/* Tilt only on the skills items box */}
            <Tilt 
              tiltMaxAngleX={15}
              tiltMaxAngleY={15}
              perspective={1000}
              scale={1.05}
              transitionSpeed={1000}
              gyroscope={true}
              className='w-full'
            >
              <div className='grid grid-cols-2 sm:grid-cols-3 gap-3 w-full'>
                {category.skills.map((skill) => (
                  <div key={skill.name} className='flex items-center justify-center space-x-2 bg-[#11152d] border border-slate-700/50 rounded-3xl py-2 px-3 text-center hover:scale-105 transition-transform duration-200'>
                    <img src={skill.logo} alt={skill.name} className='w-6 h-6 object-contain' />
                    <span className='text-xs sm:text-sm text-gray-300 font-medium'>{skill.name}</span>
                  </div>
                ))}
              </div>
            </Tilt>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills