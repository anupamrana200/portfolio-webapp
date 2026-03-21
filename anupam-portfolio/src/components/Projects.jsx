import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' }
})

export default function Projects({ projects }) {
  const defaultProjects = [
    {
      id: 1,
      name: 'YoutubeChatBot',
      date: 'Jan 2026',
      description: 'A Retrieval-Augmented Generation (RAG) system enabling real-time Q&A on YouTube videos using transcript-based semantic search. Features a FastAPI backend with LangChain and Pinecone, and a Chrome Extension.',
      tech: ['Python', 'FastAPI', 'LangChain', 'OpenAI API', 'Pinecone', 'Chrome Extension'],
      github_url: 'https://github.com/anupamrana200',
      live_url: '',
      thumb_url: '',
      emoji: '🤖'
    },
    {
      id: 2,
      name: 'BlogMosaic',
      date: 'Aug 2025',
      description: 'A full-stack blogging platform with React.js featuring secure authentication, rich-text editing, Redux Toolkit state management, and an AI-powered blog summarization feature using the OpenAI API.',
      tech: ['React.js', 'Redux Toolkit', 'Appwrite', 'OpenAI API', 'Vite'],
      github_url: 'https://github.com/anupamrana200',
      live_url: '#',
      thumb_url: '',
      emoji: '📝'
    },
    {
      id: 3,
      name: 'Hotel Booking Website',
      date: 'Jun 2023',
      description: 'A scalable hotel booking web application with full CRUD operations for room booking, user management, and availability tracking. Mobile-first responsive UI.',
      tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      github_url: 'https://github.com/anupamrana200',
      live_url: '',
      thumb_url: '',
      emoji: '🏨'
    },
  ]

  const displayProjects = projects?.length ? projects : defaultProjects

  return (
    <section id="projects" className="py-28 px-6 md:px-[5%] bg-[#0c1018]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-16">
          <span className="text-[#4f9cf9] text-xs tracking-[0.15em] uppercase font-mono">04</span>
          <h2 className="font-bold tracking-tight text-white"
            style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px, 3.5vw, 42px)' }}>
            Projects
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#263350] to-transparent" />
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {displayProjects.map((project, i) => (
            <motion.div
              key={project.id}
              {...fadeUp(i * 0.1)}
              className="group bg-[#060810] border border-[#1e2a3d] rounded-xl overflow-hidden hover:border-[#263350] hover:-translate-y-1.5 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] flex flex-col">

              {/* Thumbnail */}
              <div className="relative h-48 bg-[#141b28] overflow-hidden flex-shrink-0">
                {project.thumb_url ? (
                  <img
                    src={project.thumb_url}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center gap-3"
                    style={{ background: 'linear-gradient(135deg, #141b28, #111620)' }}>
                    <span className="text-5xl">{project.emoji || '🗂'}</span>
                    <span className="text-[#4d6280] text-xs uppercase tracking-widest">{project.name}</span>
                  </div>
                )}

                {/* Top gradient overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#060810]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Date Badge */}
                <div className="absolute top-3 right-3 bg-[#060810]/85 backdrop-blur-sm border border-[#263350] text-[#8fa3c0] text-[10px] uppercase tracking-widest px-3 py-1 rounded-sm">
                  {project.date}
                </div>
              </div>

              {/* Body */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-white font-bold text-lg mb-2 tracking-tight"
                  style={{ fontFamily: 'Syne, sans-serif' }}>
                  {project.name}
                </h3>

                <p className="text-[#8fa3c0] text-sm leading-relaxed mb-4 flex-1">
                  {project.description}
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {project.tech?.map(t => (
                    <span key={t}
                      className="text-[10px] text-[#4f9cf9] bg-[#4f9cf9]/8 border border-[#4f9cf9]/20 px-2.5 py-1 rounded-sm uppercase tracking-wider">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 border-t border-[#1e2a3d] pt-4">
                  {project.github_url && (
                    <a href={project.github_url} target="_blank" rel="noreferrer"
                      className="flex items-center gap-1.5 text-[#8fa3c0] hover:text-white text-xs uppercase tracking-widest transition-colors duration-200">
                      <Github size={13} /> GitHub
                    </a>
                  )}
                  {project.live_url && project.live_url !== '#' && (
                    <a href={project.live_url} target="_blank" rel="noreferrer"
                      className="flex items-center gap-1.5 text-[#8fa3c0] hover:text-[#4f9cf9] text-xs uppercase tracking-widest transition-colors duration-200">
                      <ExternalLink size={13} /> Live Demo
                    </a>
                  )}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}