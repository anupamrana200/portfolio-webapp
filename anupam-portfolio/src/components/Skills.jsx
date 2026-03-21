import { motion } from 'framer-motion'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' }
})

export default function Skills({ skills }) {
  if (!skills?.length) return null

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
        <div className={`grid gap-px bg-[#1e2a3d] grid-cols-1 md:grid-cols-2 ${
            skills.length % 3 === 0
              ? 'lg:grid-cols-3'
              : skills.length % 2 === 0
              ? 'lg:grid-cols-2'
              : 'lg:grid-cols-3'
          }`}>
          {skills.map((skill, i) => (
            <motion.div
              key={skill.id}
              {...fadeUp(i * 0.08)}
              className={`group bg-[#0c1018] hover:bg-[#111620] p-8 transition-all duration-300 relative overflow-hidden cursor-default ${
                skills.length % 3 === 1 && i === skills.length - 1
                  ? 'md:col-span-2 lg:col-span-3'
                  : skills.length % 3 === 2 && i === skills.length - 1
                  ? 'lg:col-span-1'
                  : ''
              }`}>

              {/* Top accent line */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#4f9cf9] to-[#7b61ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

              {/* Glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                style={{ background: 'radial-gradient(circle at 30% 30%, rgba(79,156,249,0.05), transparent 60%)' }} />

              <span className="text-3xl mb-4 block">{skill.icon}</span>

              <h3 className="text-white font-semibold text-sm mb-4 tracking-wide"
                style={{ fontFamily: 'Syne, sans-serif' }}>
                {skill.title}
              </h3>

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