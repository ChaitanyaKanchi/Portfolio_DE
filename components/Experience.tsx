'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaBriefcase } from 'react-icons/fa'

interface ExperienceItem {
  role: string
  company: string
  period: string
  location: string
  achievements: string[]
}

const experiences: ExperienceItem[] = [
  {
    role: 'Data pipeline support Engineer',
    company: 'Health Catalyst',
    period: 'Nov 2025 - Present',
    location: 'Hyderabad, India',
    achievements: [
      'Designed and implemented scalable data pipelines processing 100M+ records daily using Azure Data Factory and Databricks',
      'Optimized PySpark jobs reducing execution time by 65% through partitioning strategies and broadcast joins',
      'Led migration of legacy on-premise data warehouse to Azure Synapse Analytics, improving query performance by 10x',
      'Established data governance framework using Unity Catalog, improving data quality metrics by 90%',
      'Built FastAPI microservices serving real-time analytics with sub-100ms latency to support business dashboards',
    ],
  },
  {
    role: 'Data Engineer',
    company: 'NavAdr Techonologies solutions',
    period: 'Jan 2025 - Sep 2025',
    location: 'Remote',
    achievements: [
      'Developed and maintained ETL pipelines using Python, SQL, and Azure Data Factory to integrate and transform data from multiple internal and external systems',
      'Designed normalized and dimensional data models in PostgreSQL to support reporting and analytical use cases across HR and Operations modules',
      'Optimized SQL queries and ETL performance, reducing data processing time by 40% and improving system scalability',
      'Automated daily and weekly workflows using Python scripts and cron jobs on Linux, improving operational efficiency by 30%',
      'Documented ETL processes, including data flow diagrams, transformation logic, and data validation steps to ensure auditability and reproducibility',
    ],
  },
  {
    role: 'Python Developer',
    company: 'Swecha Organization',
    period: 'July 2024 - Dec 2024',
    location: 'Hyderabad, India',
    achievements: [
      'Built Django web applications for internal data management tools',
      'Developed RESTful APIs for data integration with external systems',
      'Automated manual data processing workflows saving 20+ hours per week',
      'Created comprehensive documentation and trained team members on Python best practices',
    ],
  },
]

export default function Experience() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="experience" className="section-container bg-gradient-to-br from-gray-50 to-navy-50">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title text-center">
          Professional <span className="gradient-text">Experience</span>
        </h2>
        <p className="section-subtitle text-center mb-12">
          Building data solutions that drive business value
        </p>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-cyan-400 via-navy-400 to-cyan-400"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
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
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                      <div>
                        <h3 className="text-xl md:text-2xl font-bold text-navy-900 mb-1">
                          {exp.role}
                        </h3>
                        <p className="text-lg text-cyan-600 font-semibold mb-2">
                          {exp.company}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <FaBriefcase className="w-4 h-4" />
                            {exp.period}
                          </span>
                          <span>{exp.location}</span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-2 mt-4">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="flex items-start gap-3 text-gray-700">
                          <span className="text-cyan-500 mt-1.5">▸</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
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
