'use client'

import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'
import { FaGithub, FaCodeBranch, FaStar } from 'react-icons/fa'
import { useEffect, useState } from 'react'

interface GitHubRepo {
  name: string
  description: string
  stargazers_count: number
  forks_count: number
  html_url: string
  language: string
}

export default function GitHubActivity() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  })

  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [loading, setLoading] = useState(true)

  // Use environment variable or fallback to placeholder
  const githubUsername = process.env.NEXT_PUBLIC_GITHUB_USERNAME || 'yourusername'

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const response = await fetch(
          `https://api.github.com/users/${githubUsername}/repos?sort=updated&per_page=6`
        )
        if (response.ok) {
          const data = await response.json()
          setRepos(data)
        }
      } catch (error) {
        console.error('Failed to fetch GitHub repos:', error)
      } finally {
        setLoading(false)
      }
    }

    if (githubUsername !== 'yourusername') {
      fetchRepos()
    } else {
      setLoading(false)
    }
  }, [githubUsername])

  if (loading || repos.length === 0) {
    return null // Hide component if no repos or still loading
  }

  return (
    <section className="section-container bg-white">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title text-center">
          Recent <span className="gradient-text">GitHub Activity</span>
        </h2>
        <p className="section-subtitle text-center mb-12">
          Latest repositories and contributions
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {repos.map((repo, index) => (
            <motion.a
              key={repo.name}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="card group hover:border-cyan-200 border-2 border-transparent transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-bold text-navy-900 group-hover:text-cyan-600 transition-colors flex items-center gap-2">
                  <FaGithub className="w-5 h-5" />
                  {repo.name}
                </h3>
              </div>
              
              <p className="text-gray-600 mb-4 text-sm line-clamp-2">
                {repo.description || 'No description available'}
              </p>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4 text-gray-500">
                  {repo.language && (
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-full bg-cyan-500"></span>
                      {repo.language}
                    </span>
                  )}
                  <span className="flex items-center gap-1">
                    <FaStar className="w-4 h-4" />
                    {repo.stargazers_count}
                  </span>
                  <span className="flex items-center gap-1">
                    <FaCodeBranch className="w-4 h-4" />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-8"
        >
          <a
            href={`https://github.com/${githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            View All Repositories
          </a>
        </motion.div>
      </motion.div>
    </section>
  )
}
