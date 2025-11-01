'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import {
  SiPython,
  SiMicrosoftazure,
  SiApachespark,
  SiPostgresql,
  SiFastapi,
  SiMicrosoftsqlserver,
  SiGit,
  SiDocker,
  SiJupyter,
  SiStreamlit,
  SiVisualstudiocode,
} from 'react-icons/si'
import { FaCloud, FaDatabase, FaServer, FaTerminal, FaCodeBranch, FaCogs, FaLayerGroup } from 'react-icons/fa'

interface Skill {
  name: string
  icon: React.ComponentType<{ className?: string }>
  category: 'Programming & Scripting' | 'Big Data & Cloud' | 'Data Engineering' | 'Databases & Tools'
}

const skills: Skill[] = [
  // Programming & Scripting
  { name: 'Python', icon: SiPython, category: 'Programming & Scripting' },
  { name: 'SQL', icon: FaDatabase, category: 'Programming & Scripting' },
  { name: 'PySpark', icon: SiApachespark, category: 'Programming & Scripting' },
  { name: 'Shell Scripting', icon: FaTerminal, category: 'Programming & Scripting' },
  { name: 'FastAPI', icon: SiFastapi, category: 'Programming & Scripting' },
  
  // Big Data & Cloud
  { name: 'Microsoft Azure', icon: SiMicrosoftazure, category: 'Big Data & Cloud' },
  { name: 'Azure Data Factory (ADF)', icon: FaCloud, category: 'Big Data & Cloud' },
  { name: 'ADLS Gen2', icon: FaCloud, category: 'Big Data & Cloud' },
  { name: 'Synapse Analytics', icon: SiMicrosoftazure, category: 'Big Data & Cloud' },
  { name: 'Databricks', icon: SiApachespark, category: 'Big Data & Cloud' },
  { name: 'Azure Functions', icon: SiMicrosoftazure, category: 'Big Data & Cloud' },
  { name: 'Delta Lake', icon: FaDatabase, category: 'Big Data & Cloud' },
  { name: 'Snowflake', icon: FaCloud, category: 'Big Data & Cloud' },
  
  // Data Engineering
  { name: 'ETL/ELT', icon: FaCogs, category: 'Data Engineering' },
  { name: 'Batch & Streaming Ingestion', icon: FaLayerGroup, category: 'Data Engineering' },
  { name: 'Medallion Architecture', icon: FaLayerGroup, category: 'Data Engineering' },
  { name: 'Metadata-Driven Pipelines', icon: FaCogs, category: 'Data Engineering' },
  { name: 'SCD Type 2', icon: FaDatabase, category: 'Data Engineering' },
  { name: 'Data Quality', icon: FaCogs, category: 'Data Engineering' },
  { name: 'Data Governance', icon: FaCogs, category: 'Data Engineering' },
  
  // Databases & Tools
  { name: 'PostgreSQL', icon: SiPostgresql, category: 'Databases & Tools' },
  { name: 'MS SQL Server', icon: SiMicrosoftsqlserver, category: 'Databases & Tools' },
  { name: 'Snowflake', icon: FaCloud, category: 'Databases & Tools' },
  { name: 'Git', icon: SiGit, category: 'Databases & Tools' },
  { name: 'Docker', icon: SiDocker, category: 'Databases & Tools' },
  { name: 'VS Code', icon: SiVisualstudiocode, category: 'Databases & Tools' },
  { name: 'Jupyter', icon: SiJupyter, category: 'Databases & Tools' },
  { name: 'Streamlit', icon: SiStreamlit, category: 'Databases & Tools' },
  { name: 'CI/CD Pipelines', icon: FaCodeBranch, category: 'Databases & Tools' },
]

const categories = {
  'Programming & Scripting': { title: 'Programming & Scripting', icon: FaServer, color: 'from-navy-500 to-navy-700' },
  'Big Data & Cloud': { title: 'Big Data & Cloud', icon: FaCloud, color: 'from-cyan-500 to-cyan-700' },
  'Data Engineering': { title: 'Data Engineering', icon: FaCogs, color: 'from-navy-500 to-cyan-600' },
  'Databases & Tools': { title: 'Databases & Tools', icon: FaDatabase, color: 'from-cyan-500 to-navy-600' },
}

export default function Skills() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const groupedSkills = Object.keys(categories).map((category) => ({
    category: category as keyof typeof categories,
    skills: skills.filter((skill) => skill.category === category),
  }))

  return (
    <section id="skills" className="section-container bg-gradient-to-br from-gray-50 to-navy-50">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title text-center">
          Technical <span className="gradient-text">Skills</span>
        </h2>
        <p className="section-subtitle text-center mb-12">
          Technologies and tools I work with to build scalable data solutions
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {groupedSkills.map((group, groupIndex) => {
            const categoryInfo = categories[group.category]
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: groupIndex * 0.1 }}
                className="card"
              >
                <div className={`inline-flex items-center gap-3 mb-6 p-3 rounded-lg bg-gradient-to-r ${categoryInfo.color} text-white`}>
                  <categoryInfo.icon className="w-6 h-6" />
                  <h3 className="text-xl font-bold">{categoryInfo.title}</h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ duration: 0.3, delay: (groupIndex * 0.1) + (skillIndex * 0.05) }}
                      className="skill-badge"
                    >
                      <skill.icon className="w-5 h-5" />
                      <span>{skill.name}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </motion.div>
    </section>
  )
}
