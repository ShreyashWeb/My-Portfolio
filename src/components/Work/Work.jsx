import React, { useState } from 'react'
import { projects } from '../../constants'
import { FiX } from 'react-icons/fi'

const Work = () => {

  const [selectedProject, setSelectedProject] = useState(null);
  const handleOpenModal = (project) => {
    setSelectedProject(project);
  }

  const handleCloseModal = (project) => {
    setSelectedProject(null);
  }
  return (
    <section id='work' className='py-24 pb-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-sans relative '>
      {/* Title Section  */}
      <div className='text-center mb-16'>
        <h2 className='text-4xl sm:text-4xl font-bold text-white'>PROJECTS</h2>
        <div className='w-32 h-1 bg-purple-500 mx-auto mt-2 rounded-full'>
        </div>
        <p className='text-gray-400 font-semibold mt-4 text-lg'>A showcase of the projects I have worked on, highlighting my skills and experience in various technologies.</p>
      </div>

      {/* Project Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
        {projects.map((project) => (
          <div key={project.id} onClick={() => handleOpenModal(project)} className='bg-[#0F112A]/80 backdrop-blur-md rounded-2xl border border-white/10 shadow-2xl cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:border-[#8245ec]/50 hover:shadow-[0_0_25px_rgba(130,69,236,0.4)] flex flex-col h-[420px]'>
            <img src={project.image} alt={project.title} className='w-full h-52 object-cover rounded-t-2xl' />
            <div className='px-6 py-4 flex flex-col flex-grow justify-between'>
              <div>
                <h3 className='text-xl font-bold text-white mb-2'>{project.title}</h3>
                <p className='text-gray-400 text-sm line-clamp-3 leading-relaxed'>{project.description}</p>
              </div>
              <div className='flex flex-wrap gap-1.5 mt-4'>
                {project.tags.map((tag, index) => (
                  <span key={index} className='bg-[#8245ec]/10 text-purple-300 border border-[#8245ec]/30 px-3 py-1 text-xs rounded-full font-medium'>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Modal Container */}
      {selectedProject &&
        <div className='fixed inset-0 bg-black/75 backdrop-blur-md z-50 flex items-center justify-center p-4' onClick={handleCloseModal}>
          <div className='bg-[#0c0d21] rounded-2xl border border-white/10 shadow-2xl w-full max-w-xl overflow-hidden relative pt-12 pb-6 px-0' onClick={(e) => e.stopPropagation()}>
            {/* Close Button */}
            <button onClick={handleCloseModal} className='absolute top-3 right-2 text-gray-400 text-2xl hover:text-purple-400 transition-colors z-10 p-1.5 rounded-full hover:bg-white/10'>
              <FiX />
            </button>
            <div className='w-full flex items-center justify-center'>
              <img src={selectedProject.image} alt={selectedProject.title} className='w-full h-auto object-contain max-h-[60vh] block rounded-xl shadow-md' />
            </div>
            <div className='px-6 pt-6 flex flex-col'>
              <h3 className='text-2xl lg:text-3xl font-bold text-white mb-3'>{selectedProject.title}</h3>
              <p className='text-gray-400 mb-4 text-sm lg:text-base leading-relaxed'>{selectedProject.description}</p>
              <div className='flex flex-wrap gap-1.5'>
                {selectedProject.tags.map((tag, index) => (
                  <span key={index} className='bg-[#8245ec]/10 text-purple-300 border border-[#8245ec]/30 px-3 py-1 text-xs rounded-full font-medium'>
                    {tag}
                  </span>
                ))}
              </div>
              {/* Action Buttons */}
              <div className='flex gap-4 mt-6'>
                {selectedProject.webapp && (
                  <a href={selectedProject.webapp} target='_blank' rel='noopener noreferrer' className='flex-1 text-center bg-purple-600 hover:bg-purple-800 text-white font-semibold py-2.5 px-4 rounded-xl text-sm transition duration-200 shadow-[0_0_15px_rgba(130,69,236,0.3)]'>
                    View Live
                  </a>
                )}
                {selectedProject.github && (
                  <a href={selectedProject.github} target='_blank' rel='noopener noreferrer' className='flex-1 text-center bg-[#11132e] hover:bg-purple-950/40 hover:border-purple-500/50 text-white font-semibold py-2.5 px-4 rounded-xl border border-white/10 text-sm transition duration-200'>
                    View Code
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      }
    </section>
  )
}

export default Work