import React from 'react'
import { SkillsInfo } from '../../constants'
import Tilt from 'react-parallax-tilt'

const brandColors = {
  'HTML': 'hover:border-[#e34f26]/50 hover:shadow-[0_0_15px_rgba(227,79,38,0.4)] hover:text-[#e34f26]',
  'CSS': 'hover:border-[#1572b6]/50 hover:shadow-[0_0_15px_rgba(21,114,182,0.4)] hover:text-[#1572b6]',
  'SASS': 'hover:border-[#cc6699]/50 hover:shadow-[0_0_15px_rgba(204,102,153,0.4)] hover:text-[#cc6699]',
  'JavaScript': 'hover:border-[#f7df1e]/50 hover:shadow-[0_0_15px_rgba(247,223,30,0.4)] hover:text-[#f7df1e]',
  'React JS': 'hover:border-[#61dafb]/50 hover:shadow-[0_0_15px_rgba(97,218,251,0.4)] hover:text-[#61dafb]',
  'Angular': 'hover:border-[#dd0031]/50 hover:shadow-[0_0_15px_rgba(221,0,49,0.4)] hover:text-[#dd0031]',
  'Redux': 'hover:border-[#764abc]/50 hover:shadow-[0_0_15px_rgba(118,74,188,0.4)] hover:text-[#764abc]',
  'Next JS': 'hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:text-white',
  'Tailwind CSS': 'hover:border-[#06b6d4]/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:text-[#06b6d4]',
  'Bootstrap': 'hover:border-[#7952b3]/50 hover:shadow-[0_0_15px_rgba(121,82,179,0.4)] hover:text-[#7952b3]',
  
  'Springboot': 'hover:border-[#6db33f]/50 hover:shadow-[0_0_15px_rgba(109,179,63,0.4)] hover:text-[#6db33f]',
  'Node JS': 'hover:border-[#339933]/50 hover:shadow-[0_0_15px_rgba(51,153,51,0.4)] hover:text-[#339933]',
  'Express JS': 'hover:border-slate-500/50 hover:shadow-[0_0_15px_rgba(200,200,200,0.2)] hover:text-white',
  'MySQL': 'hover:border-[#4479a1]/50 hover:shadow-[0_0_15px_rgba(68,121,161,0.4)] hover:text-[#4479a1]',
  'MongoDB': 'hover:border-[#47a248]/50 hover:shadow-[0_0_15px_rgba(71,162,72,0.4)] hover:text-[#47a248]',
  'Firebase': 'hover:border-[#ffca28]/50 hover:shadow-[0_0_15px_rgba(255,202,40,0.4)] hover:text-[#ffca28]',
  'PostgreSQL': 'hover:border-[#4169e1]/50 hover:shadow-[0_0_15px_rgba(65,105,225,0.4)] hover:text-[#4169e1]',
  
  'C': 'hover:border-[#a8b9cc]/50 hover:shadow-[0_0_15px_rgba(168,185,204,0.4)] hover:text-[#a8b9cc]',
  'C++': 'hover:border-[#00599c]/50 hover:shadow-[0_0_15px_rgba(0,89,156,0.4)] hover:text-[#00599c]',
  'Java': 'hover:border-[#f89820]/50 hover:shadow-[0_0_15px_rgba(248,152,32,0.4)] hover:text-[#f89820]',
  'Python': 'hover:border-[#3776ab]/50 hover:shadow-[0_0_15px_rgba(55,118,171,0.4)] hover:text-[#3776ab]',
  'TypeScript': 'hover:border-[#3178c6]/50 hover:shadow-[0_0_15px_rgba(49,120,198,0.4)] hover:text-[#3178c6]',
  
  'Git': 'hover:border-[#f05032]/50 hover:shadow-[0_0_15px_rgba(240,80,50,0.4)] hover:text-[#f05032]',
  'GitHub': 'hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:text-white',
  'VS Code': 'hover:border-[#007acc]/50 hover:shadow-[0_0_15px_rgba(0,122,204,0.4)] hover:text-[#007acc]',
  'Postman': 'hover:border-[#ff6c37]/50 hover:shadow-[0_0_15px_rgba(255,108,55,0.4)] hover:text-[#ff6c37]',
  'Compass': 'hover:border-[#4db33d]/50 hover:shadow-[0_0_15px_rgba(77,179,61,0.4)] hover:text-[#4db33d]',
  'Vercel': 'hover:border-white/50 hover:shadow-[0_0_15px_rgba(255,255,255,0.3)] hover:text-white',
  'Netlify': 'hover:border-[#00c7b7]/50 hover:shadow-[0_0_15px_rgba(0,199,183,0.4)] hover:text-[#00c7b7]',
  'Figma': 'hover:border-[#f24e1e]/50 hover:shadow-[0_0_15px_rgba(242,78,30,0.4)] hover:text-[#f24e1e]'
};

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
                {category.skills.map((skill) => {
                  const hoverColorClass = brandColors[skill.name] || 'hover:border-[#8245ec]/50 hover:shadow-[0_0_15px_rgba(130,69,236,0.4)] hover:text-white';
                  return (
                    <div 
                      key={skill.name} 
                      className={`flex items-center justify-center space-x-2 bg-[#11152d] border border-slate-700/50 rounded-3xl py-2 px-3 text-center hover:scale-105 transition-all duration-300 ${hoverColorClass}`}
                    >
                      <img src={skill.logo} alt={skill.name} className='w-6 h-6 object-contain' />
                      <span className='text-xs sm:text-sm text-gray-300 font-medium transition-colors duration-300'>{skill.name}</span>
                    </div>
                  );
                })}
              </div>
            </Tilt>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills