'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

export default function About() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="about" className="section-container bg-white">
      <div ref={ref} className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title text-center">
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="section-subtitle text-center mb-8">
            Get to know more about my background and passion
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="prose prose-lg max-w-none text-gray-700 leading-relaxed"
          >
            <p className="text-lg md:text-xl mb-6">
              Passionate <strong className="text-navy-700">data engineer</strong> skilled in building scalable data pipelines, 
              optimizing ETL workflows, and developing data solutions on <strong className="text-navy-700">Azure Cloud</strong>. 
              Experienced in using <strong className="text-navy-700">Databricks</strong>, <strong className="text-navy-700">PySpark</strong>, 
              and <strong className="text-navy-700">FastAPI</strong> to deliver high-performance systems.
            </p>
            <p className="text-lg md:text-xl mb-6">
              I love solving real-world data problems and creating meaningful insights through automation and analytics. 
              My expertise lies in transforming raw data into actionable intelligence that drives business decisions 
              and empowers organizations to leverage their data assets effectively.
            </p>
            <p className="text-lg md:text-xl">
              Whether it&apos;s designing robust ETL processes, optimizing query performance, or building 
              cloud-native data architectures, I bring a combination of technical depth and practical problem-solving 
              to every project.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
