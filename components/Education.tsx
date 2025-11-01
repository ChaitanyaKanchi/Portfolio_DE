'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGraduationCap, FaAward } from 'react-icons/fa'

interface EducationItem {
  degree: string
  institution: string
  period: string
  location: string
  description?: string
  achievements?: string[]
}

const education: EducationItem[] = [
  {
    degree: 'Bachelor of Technology (B.Tech)',
    institution: 'Kallam Haranadhareddy Institute of Technology',
    period: '2020 - 2024',
    location: 'Guntur, India',
    description: 'Relevant coursework: Database Management Systems, Cloud Computing, Machine Learning',
    achievements: [
      'Graduated with First Class Distinction',
      'Final Year Project: Dual axis solar tracker system',
      'Active member of Data Club',
    ],
  },
  {
    degree: 'Higher Secondary / 12th Grade',
    institution: 'SVRM College',
    period: '2018 - 2020',
    location: 'Nagaram, India',
    description: 'Science Stream with Mathematics',
    achievements: [
      'Scored 80% in Mathematics',
      'Participated in Science Olympiad',
    ],
  },
]

export default function Education() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="education" className="section-container bg-white">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title text-center">
          <span className="gradient-text">Education</span>
        </h2>
        <p className="section-subtitle text-center mb-12">
          Academic background and achievements
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-navy-400 to-cyan-400"></div>

            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="relative pl-20"
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 top-2 w-5 h-5 bg-gradient-to-r from-cyan-500 to-navy-600 rounded-full border-4 border-white shadow-lg"></div>

                  {/* Content Card */}
                  <div className="card">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="p-3 rounded-lg bg-gradient-to-r from-cyan-500 to-navy-600 text-white">
                        <FaGraduationCap className="w-6 h-6" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl md:text-2xl font-bold text-navy-900 mb-1">
                          {edu.degree}
                        </h3>
                        <p className="text-lg text-cyan-600 font-semibold mb-2">
                          {edu.institution}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-3">
                          <span>{edu.period}</span>
                          <span>•</span>
                          <span>{edu.location}</span>
                        </div>
                      </div>
                    </div>

                    {edu.description && (
                      <p className="text-gray-700 mb-4 leading-relaxed">
                        {edu.description}
                      </p>
                    )}

                    {edu.achievements && edu.achievements.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex items-center gap-2 mb-3">
                          <FaAward className="w-4 h-4 text-cyan-600" />
                          <h4 className="text-sm font-semibold text-gray-700 uppercase">Key Achievements</h4>
                        </div>
                        <ul className="space-y-2">
                          {edu.achievements.map((achievement, idx) => (
                            <li key={idx} className="flex items-start gap-3 text-gray-700">
                              <span className="text-cyan-500 mt-1.5">▸</span>
                              <span>{achievement}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
