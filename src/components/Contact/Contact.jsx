import React, { useState } from 'react'
import { FaEnvelope, FaMapMarkerAlt, FaGithub, FaLinkedinIn } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, submitting, success

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('submitting');

    fetch("https://formsubmit.co/ajax/shreyashtekriwal1586@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        subject: formData.subject || "Portfolio Contact Message",
        message: formData.message
      })
    })
      .then((res) => {
        if (res.ok) {
          setStatus('success');
          setFormData({
            name: '',
            email: '',
            subject: '',
            message: ''
          });
        } else {
          setStatus('error');
        }
      })
      .catch(() => {
        setStatus('error');
      });
  };

  return (
    <section id='contact' className='py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto font-sans relative'>
      {/* Section Title */}
      <div className='text-center mb-16'>
        <h2 className='text-4xl sm:text-4xl font-bold text-white'>CONTACT</h2>
        <div className='w-32 h-1 bg-purple-500 mx-auto mt-2 rounded-full'>
        </div>
        <p className='text-gray-400 font-semibold mt-4 text-lg'>
          Feel free to reach out to me for any opportunities or collaborations!
        </p>
      </div>

      <div className='grid grid-cols-1 md:grid-cols-12 gap-10 max-w-6xl mx-auto items-stretch'>
        {/* Left Column: Contact Details */}
        <div className='md:col-span-5 bg-[#0F112A]/85 backdrop-blur-md p-8 rounded-2xl border border-[#2a2b5c]/60 shadow-[0_0_20px_1px_rgba(130,69,236,0.15)] flex flex-col justify-between'>
          <div>
            <h3 className='text-2xl font-bold text-white mb-4'>Get in Touch</h3>
            <p className='text-gray-400 text-sm leading-relaxed mb-8'>
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to connect with me!
            </p>

            <div className='space-y-6'>
              {/* Email */}
              <div className='flex items-center space-x-4'>
                <div className='w-12 h-12 rounded-full bg-[#8245ec]/10 border border-[#8245ec]/30 flex items-center justify-center text-purple-400 text-xl flex-shrink-0'>
                  <FaEnvelope />
                </div>
                <div>
                  <h4 className='text-xs text-gray-500 uppercase tracking-wider font-semibold'>Email</h4>
                  <a href='mailto:shreyashtekriwal1586@gmail.com' className='text-sm text-gray-300 hover:text-purple-400 transition-colors font-medium break-all'>
                    shreyashtekriwal1586@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className='flex items-center space-x-4'>
                <div className='w-12 h-12 rounded-full bg-[#8245ec]/10 border border-[#8245ec]/30 flex items-center justify-center text-purple-400 text-xl flex-shrink-0'>
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className='text-xs text-gray-500 uppercase tracking-wider font-semibold'>Location</h4>
                  <p className='text-sm text-gray-300 font-medium'>
                    Lucknow, Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Social Links */}
          <div className='mt-8 pt-8 border-t border-[#2a2b5c]/60'>
            <h4 className='text-xs text-gray-500 uppercase tracking-wider font-semibold mb-4'>Social Profiles</h4>
            <div className='flex space-x-4'>
              <a href='https://github.com/ShreyashWeb' target='_blank' rel='noopener noreferrer' className='w-12 h-12 rounded-full bg-[#11132e] border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-[#8245ec]/50 hover:shadow-[0_0_15px_rgba(130,69,236,0.4)] transition-all duration-300'>
                <FaGithub size={20} />
              </a>
              <a href='https://www.linkedin.com/in/shreyash-tekriwal-269089328/' target='_blank' rel='noopener noreferrer' className='w-12 h-12 rounded-full bg-[#11132e] border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-[#8245ec]/50 hover:shadow-[0_0_15px_rgba(130,69,236,0.4)] transition-all duration-300'>
                <FaLinkedinIn size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form */}
        <div className='md:col-span-7 bg-[#0F112A]/85 backdrop-blur-md p-8 rounded-2xl border border-[#2a2b5c]/60 shadow-[0_0_20px_1px_rgba(130,69,236,0.15)] flex flex-col justify-center'>
          {status === 'success' ? (
            <div className='flex flex-col items-center justify-center py-12 text-center animate-fadeIn'>
              <div className='w-16 h-16 bg-green-500/10 border border-green-500/30 rounded-full flex items-center justify-center text-green-400 text-3xl mb-4 shadow-[0_0_15px_rgba(34,197,94,0.2)]'>
                ✓
              </div>
              <h4 className='text-xl font-bold text-white mb-2'>Message Sent!</h4>
              <p className='text-gray-400 text-sm max-w-xs leading-relaxed'>
                Thank you for reaching out. I have received your message and will get back to you as soon as possible.
              </p>
              <button 
                onClick={() => setStatus('idle')} 
                className='mt-6 text-sm text-purple-400 hover:text-purple-300 font-semibold underline transition-colors'
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className='space-y-5'>
              <h3 className='text-2xl font-bold text-white mb-2'>Send Message</h3>
              
              <div>
                <input 
                  type='text' 
                  name='name'
                  placeholder='Your Name'
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className='w-full bg-[#11132e]/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#8245ec] focus:ring-1 focus:ring-[#8245ec] transition-all duration-300 text-sm'
                />
              </div>

              <div>
                <input 
                  type='email' 
                  name='email'
                  placeholder='Your Email'
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className='w-full bg-[#11132e]/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#8245ec] focus:ring-1 focus:ring-[#8245ec] transition-all duration-300 text-sm'
                />
              </div>

              <div>
                <input 
                  type='text' 
                  name='subject'
                  placeholder='Subject'
                  value={formData.subject}
                  onChange={handleChange}
                  className='w-full bg-[#11132e]/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#8245ec] focus:ring-1 focus:ring-[#8245ec] transition-all duration-300 text-sm'
                />
              </div>

              <div>
                <textarea 
                  name='message'
                  placeholder='Message'
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className='w-full bg-[#11132e]/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-[#8245ec] focus:ring-1 focus:ring-[#8245ec] transition-all duration-300 text-sm resize-none'
                />
              </div>

              <button 
                type='submit' 
                disabled={status === 'submitting'}
                className='w-full text-center text-white py-3 px-8 rounded-xl font-bold transition duration-300 transform hover:scale-[1.01] shadow-[0_0_15px_rgba(130,69,236,0.35)] disabled:opacity-50 disabled:cursor-not-allowed text-sm'
                style={{ background: 'linear-gradient(90deg, #8245ec, #a855f7)' }}
              >
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'error' && (
                <p className='text-red-400 text-xs text-center font-semibold pt-2 animate-fadeIn'>
                  Failed to send message. Please try again or email directly.
                </p>
              )}
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export default Contact