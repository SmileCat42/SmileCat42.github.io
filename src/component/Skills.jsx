import framer_motion from '../assets/framer_motion.png'
import react from '../assets/IconSkill/react.png'
import tailwind from '../assets/IconSkill/tailwind.png'
import cc from '../assets/IconSkill/c++2.png'
import java from '../assets/IconSkill/java3.png'
import nest from '../assets/IconSkill/nest2.png'
import jsf from '../assets/IconSkill/jsf.png'
import cn from '../assets/IconSkill/cn2.png'
import node from '../assets/IconSkill/node3.png'
import express from '../assets/IconSkill/express2.png'
import ts from '../assets/IconSkill/ts2.png'
import js from '../assets/IconSkill/js2.png'
import python from '../assets/IconSkill/python.png'

const Skills = ({darkMode}) => {
    const skillsData = [
        {name: 'Node.js', icon: node, level: 75,
            color: 'from-green-300 to-green-500'},
        {name: 'Express', icon: express, level: 59,
            color: 'from-yellow-300 to-amber-500'}, 
        {name: 'Typescript', icon: ts, level: 60,
            color: 'from-teal-300 to-cyan-500'}, 
        {name: 'JavaScript', icon: js, level: 67,
            color: 'from-teal-300 to-cyan-500'},     
        {name: 'Chinese Language', icon: cn, level: 65,
            color: 'from-teal-300 to-cyan-500'},     
        {name: 'React', icon: react, level: 65,
            color: 'from-teal-300 to-cyan-500'},
        {name: 'Tailwind', icon: tailwind, level: 75,
            color: 'from-teal-300 to-cyan-500'},
        {name: 'C++', icon: cc, level: 80,
            color: 'from-green-300 to-green-500'},
        {name: 'Python', icon: python, level: 78,
            color: 'from-green-300 to-green-500'},
        {name: 'Java', icon: java, level: 80,
            color: 'from-green-300 to-green-500'},
        {name: 'Nest.js', icon: nest, level: 58,
            color: 'from-yellow-300 to-amber-500'},  
        
    ];

  return (
    <section
    id="skills"
    style={{
        backgroundColor: darkMode ? "#111827" : "#f9fafb"
    }}
    className='py-14 relative overflow-hidden'>
      <div className='py-14 relative overflow-hidden'>
        <div className='container px-5 py-14 mx-auto'>
            <div className='text-center mb-20' data-aos='fade-up'>
                <h1
                className='sm:text-4xl text-3xl font-bold title-font
                mb-4'
                style={{
                    color: darkMode ? 'white' : '#1f2937'
                }}>
                  My <span
                  style={{
            background: 'linear-gradient(to right, #ecaf05, #f0b145)',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent'
                  }}>
                    Skills
                    </span></h1>
                  <p
                  className='text-lg max-w-2xl mx-auto leading-relaxed'
                  style={{
                      color: darkMode ? '#d1d5db' : '#4b5563'
                  }}>
                      I have learned backend development in a very intensive way, 
                      including CRUD, AJAX, transactions, SEO, and JWT. 
                      At the same time, I also improve my frontend skills 
                      by learning on my own from YouTube.
                  </p>
            </div>
            <div
            className='flex flex-wrap -m-4'
            data-aos='fade-up'
            data-aos-delay='200'>
              {skillsData.map((skill, index) => (
                <div
                key={index}
                className='p-4 lg:w-1/4 md:w-1/2 w-full'
                data-aos='fade-up'
                data-aos-delay={`${300+index*100}`}>
                    <div
                    style={{
                      background: darkMode
                      ? 'linear-gradient(to bottom right, #1f2937, #111827)'
                      : 'linear-gradient(to bottom right, #fad87a, #f3f4f6)',
                      borderColor: darkMode ? '#374151' : '#e5e7eb'
                    }}
                      className='h-full p-6 rounded-2xl border
                      hover:border-yellow-500/50 transition-all
                      duration-300 hover:-translate-y-2 group
                      hover:shadow-[0_0_30px_rgba(255, 165,0,0,0.15)]'>
                          <div className='flex items-center mb-6'>
                              <div 
                              style={{
                      background: darkMode
                      ? 'linear-gradient(to bottom right, #374151, #1f2937)'
                      : 'linear-gradient(to bottom right, #f3f4f6, #e5e7eb)',
                              }}
                              className='w-16 h-16 rounded-xl p-3 flex
                              items-center justify-center
                              group-hover:scale-110 transition-transform
                              duration-300'>
                                <img
                                src={skill.icon}
                                alt={skill.name}
                                className='w-full h-full object-contain'/>
                              </div>
                              <h3
                              className='text-2xl font-bold ml-4'
                              style={{
                                  color: darkMode ? 'white' : '#1f2937'
                              }}>
                                  {skill.name}
                              </h3>
                          </div>
                          <div className='mb-2 flex justify-between items-center'>
                            <span
                            className='font-medium'
                            style={{
                                color: darkMode ? '#d1d5db' : '#6b7280'
                            }}>
                                Proficiency
                            </span>
                            <span
                            style={{
                      background: 'linear-gradient(to right, #f97316, #f59e0b)',
                      WebkitBackgroundClip: 'text',
                      backgroundClip: 'text',
                      color: 'transparent'
                            }}
                            className='font-bold'>
                                {skill.level}%
                            </span>
                          </div>
                          <div
                          className='w-full rounded-full h-3 overflow-hidden'
                          style={{
                              backgroundColor: darkMode ? '#374151' : '#c8d6f3'
                          }}>
                            <div
                            className={`h-full rounded-full bg-linear-to-r
                            ${skill.color} transition-all duration-1000
                            ease-out`}
                            style={{ width: `${skill.level}%`}}>
                            </div>
                          </div>
                          <div className={`mt-6 pt-4 border-t
                            ${darkMode ? 'border-gray-700' : 'border-gray-300'}`}>
                              <div
                              className='h-1 rounded-full opacity-70
                              group-hover:w-full transition-all duration-500 w-1/3'
                              style={{
                                  background: 'linear-gradient(to right, #f97316, #f59e0b)'
                              }}>
                                
                              </div>
                            </div>
                      </div>
                </div>
              ))}
            </div>
        </div>
      </div>
    </section>
  )
}
export default Skills;
