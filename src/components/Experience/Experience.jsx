import React from 'react'
import { experiences } from '../../constants'

const Experience = () => {
  return (
    <section id='experience' className='py-24 pb-24 px-4 sm:px-8 md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-2'>
      {/* Section Title */}
      <div className='text-center mb-16'>
        <h2 className='text-4xl sm:text-4xl font-bold text-white'>EXPERIENCE</h2>
        <div className='w-32 h-1 bg-purple-500 mx-auto mt-2 rounded-full'>
        </div>
        <p className='text-gray-400 font-semibold mt-4 text-lg'>A collection of my work experience and the roles I have taken in various organizations.</p>
      </div>
      
      {/* Experience Timeline*/}
      <div className='relative max-w-6xl mx-auto'>

        {/* Vertical Line*/}
        <div className='absolute sm:left-1/2 left-4 transform -translate-x-1/2 w-[2px] bg-slate-600 h-full'></div>

        {/*Experience Entries*/}
        {experiences.map((experience, index) => (
          <div key={experience.id} className={`flex flex-col sm:flex-row items-center mb-16 relative ${index % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
            {/* Timeline Circle */}
            <div className='absolute sm:left-1/2 left-4 transform -translate-x-1/2 bg-white border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex items-center justify-center z-20 shadow-[0_0_15px_rgba(130,69,236,0.3)] p-1 sm:p-2'>
              <img src={experience.img} alt={experience.company} className='w-full h-full object-contain' />
            </div>

            {/* Experience Card */}
            <div className={`w-full sm:w-[45%] pl-16 ${index % 2 === 0 ? 'sm:pl-8 sm:pr-0' : 'sm:pr-8 sm:pl-0'} transform transition-transform duration-300 hover:scale-105`}>
              <div className='bg-[#0F112A]/85 backdrop-blur-md p-6 rounded-2xl border border-[#2a2b5c]/60 shadow-[0_0_20px_1px_rgba(130,69,236,0.15)] hover:border-[#8245ec]/50 hover:shadow-[0_0_25px_rgba(130,69,236,0.35)] transition-all duration-300'>
                {/* Flex container for company logo, role, and details */}
                <div className='flex items-center space-x-4 mb-4'>
                  {/* Company Logo Box */}
                  <div className='w-14 h-14 bg-white rounded-md overflow-hidden flex-shrink-0 flex items-center justify-center p-1'>
                    <img src={experience.img} alt={experience.company} className='w-full h-full object-contain' />
                  </div>
                  {/* Role, Company name and Date */}
                  <div className='flex flex-col justify-between'>
                    <div>
                      <h3 className='text-lg sm:text-xl font-bold text-white leading-tight'>{experience.role}</h3>
                      <h4 className='text-sm text-gray-300 mt-0.5'>{experience.company}</h4>
                    </div>
                    <p className='text-xs text-gray-500 mt-1'>{experience.date}</p>
                  </div>  
                </div> 
                
                {/* Description */}
                <p className='text-gray-400 text-sm leading-relaxed mb-4'>{experience.desc}</p>
                
                {/* Skills Section */}
                <div>
                  <h5 className='font-semibold text-white text-sm mb-2'>Skills:</h5>
                  <ul className='flex flex-wrap gap-1.5'>
                    {experience.skills.map((skill, sIdx) => (
                      <li key={sIdx} className='bg-[#8245ec]/10 text-purple-300 border border-[#8245ec]/30 px-3 py-1 text-xs rounded-full font-medium'>{skill}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Spacer for desktop alignment */}
            <div className='hidden sm:block w-[45%]' />
          </div>
        ))}
      </div>  
    </section>
  )
}

export default Experience