'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

interface Project {
  title: string
  problem: string
  solution: string
  impact: string
  tech: string[]
  github?: string
  demo?: string
}

const projects: Project[] = [
  {
    title: 'Real-Time Data Pipeline with Azure & Databricks',
    problem: 'Organization needed to process millions of records daily with low latency for real-time analytics.',
    solution: 'Built a scalable ETL pipeline using Azure Data Factory orchestrating Databricks notebooks with PySpark, implementing Delta Lake for ACID transactions and schema evolution.',
    impact: 'Reduced processing time by 70% and enabled real-time dashboards that support critical business decisions.',
    tech: ['Azure Data Factory', 'Databricks', 'PySpark', 'Delta Lake', 'Azure SQL'],
    github: 'https://github.com/yourusername/project1',
    demo: '#',
  },
  {
    title: 'Cloud-Native Data Warehouse Solution',
    problem: 'Legacy on-premise data warehouse couldn\'t scale with growing data volumes and required expensive hardware upgrades.',
    solution: 'Migrated entire data warehouse to Azure Synapse Analytics with optimized dimensional modeling, implemented partitioning strategies and materialized views for query optimization.',
    impact: 'Achieved 10x query performance improvement and reduced infrastructure costs by 60% while enabling seamless scalability.',
    tech: ['Azure Synapse', 'Azure SQL', 'ADLS Gen2', 'Power BI'],
    github: 'https://github.com/yourusername/project2',
  },
  {
    title: 'FastAPI Microservices for Data Processing',
    problem: 'Needed a high-performance API layer to process and serve data insights with minimal latency for client applications.',
    solution: 'Developed RESTful microservices using FastAPI with async/await patterns, implemented caching with Redis, and automated API documentation with OpenAPI/Swagger.',
    impact: 'Delivered sub-100ms API response times, handling 1000+ concurrent requests, and streamlined API integration for frontend teams.',
    tech: ['FastAPI', 'Python', 'Redis', 'PostgreSQL', 'Docker'],
    github: 'https://github.com/yourusername/project3',
    demo: '#',
  },
  {
    title: 'Automated ETL Framework with Unity Catalog',
    problem: 'Multiple teams were creating data pipelines without governance, leading to data quality issues and duplicate processing.',
    solution: 'Created a standardized ETL framework using Databricks with Unity Catalog for centralized data governance, implemented automated data quality checks and lineage tracking.',
    impact: 'Improved data quality by 90%, eliminated duplicate pipelines, and enabled self-service analytics for business users.',
    tech: ['Databricks', 'Unity Catalog', 'Delta Live Tables', 'Python', 'Azure'],
    github: 'https://github.com/yourusername/project4',
  },
  {
    title: 'Stream Processing Pipeline for IoT Data',
    problem: 'IoT sensors generating high-velocity data streams required real-time processing and anomaly detection.',
    solution: 'Built a stream processing pipeline using PySpark Structured Streaming on Databricks, implemented windowing for aggregations and ML-based anomaly detection.',
    impact: 'Processed 50M+ events per day with <5 second latency, enabling proactive maintenance and reducing equipment downtime by 40%.',
    tech: ['PySpark', 'Structured Streaming', 'Databricks', 'Azure Event Hubs', 'Azure ML'],
    github: 'https://github.com/yourusername/project5',
  },
]

export default function Projects() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  return (
    <section id="projects" className="section-container bg-white">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title text-center">
          Featured <span className="gradient-text">Projects</span>
        </h2>
        <p className="section-subtitle text-center mb-12">
          Real-world solutions that demonstrate problem-solving and technical expertise
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="card group hover:border-cyan-200 border-2 border-transparent transition-all duration-300"
            >
              <h3 className="text-2xl font-bold text-navy-900 mb-4 group-hover:text-cyan-600 transition-colors">
                {project.title}
              </h3>

              <div className="space-y-4 mb-6">
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase mb-1">Problem</p>
                  <p className="text-gray-700">{project.problem}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-500 uppercase mb-1">Solution</p>
                  <p className="text-gray-700">{project.solution}</p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-cyan-600 uppercase mb-1">Impact</p>
                  <p className="text-navy-700 font-medium">{project.impact}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 bg-navy-100 text-navy-700 text-sm rounded-full font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-navy-600 hover:text-cyan-600 transition-colors font-medium"
                  >
                    <FaGithub className="w-5 h-5" />
                    GitHub
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-navy-600 hover:text-cyan-600 transition-colors font-medium"
                  >
                    <FaExternalLinkAlt className="w-5 h-5" />
                    Demo
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
