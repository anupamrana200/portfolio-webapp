import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' }
})

export default function Skills({ skills }) {
  const defaultSkills = [
    { icon: '🧠', title: 'Generative AI & LLMs', tags: ['LangChain', 'RAG', 'Prompt Engineering', 'OpenAI API', 'Vector Databases', 'Pinecone'] },
    { icon: '⚙️', title: 'Backend & APIs', tags: ['FastAPI', 'REST APIs', 'Python', 'Java'] },
    { icon: '🖥️', title: 'Frontend', tags: ['React.js', 'JavaScript ES6+', 'HTML5', 'CSS3', 'Redux Toolkit', 'React Router'] },
    { icon: '🗄️', title: 'Databases', tags: ['MySQL', 'PostgreSQL', 'Pinecone', 'Appwrite'] },
    { icon: '🛠️', title: 'Tools & Platforms', tags: ['Git', 'GitHub', 'Vercel', 'Netlify', 'Vite', 'Chrome Extensions'] },
    { icon: '📐', title: 'CS Fundamentals', tags: ['DSA', 'OOPs', 'DBMS', 'OS', 'Networking'] },
  ]

  const displaySkills = skills?.length ? skills : defaultSkills

  return (
    <section id="skills" className="py-28 px-6 md:px-[5%] bg-[#060810]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-16">
          <span className="text-[#4f9cf9] text-xs tracking-[0.15em] uppercase font-mono">02</span>
          <h2 className="font-bold tracking-tight text-white"
            style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px, 3.5vw, 42px)' }}>
            Technical Skills
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#263350] to-transparent" />
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#1e2a3d]">
          {displaySkills.map((skill, i) => (
            <motion.div
              key={skill.title}
              {...fadeUp(i * 0.08)}
              className="group bg-[#0c1018] hover:bg-[#111620] p-8 transition-all duration-300 relative overflow-hidden cursor-default">

              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#4f9cf9] to-[#7b61ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Glow on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 30% 30%, rgba(79,156,249,0.05), transparent 60%)' }} />

              {/* Icon */}
              <span className="text-3xl mb-4 block">{skill.icon}</span>

              {/* Title */}
              <h3 className="text-white font-semibold text-sm mb-4 tracking-wide"
                style={{ fontFamily: 'Syne, sans-serif' }}>
                {skill.title}
              </h3>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {skill.tags?.map(tag => (
                  <span key={tag}
                    className="text-[11px] text-[#4d6280] group-hover:text-[#8fa3c0] bg-[#141b28] border border-[#1e2a3d] group-hover:border-[#263350] px-2.5 py-1 rounded-sm tracking-wide transition-all duration-200">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}