import { motion } from 'framer-motion'
import { MapPin, Calendar, Award } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' }
})

export default function Education({ education }) {
  if (!education?.length) return null

  return (
    <section id="education" className="py-28 px-6 md:px-[5%] bg-[#0c1018]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-16">
          <span className="text-[#4f9cf9] text-xs tracking-[0.15em] uppercase font-mono">03</span>
          <h2 className="font-bold tracking-tight text-white"
            style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px, 3.5vw, 42px)' }}>
            Education
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#263350] to-transparent" />
        </motion.div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical line */}
          <div className="absolute left-0 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#4f9cf9] via-[#7b61ff] to-transparent" />

          <div className="flex flex-col gap-12">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                {...fadeUp(i * 0.15)}
                className="relative pl-8 md:pl-24">

                {/* Timeline dot */}
                <div className="absolute left-[-5px] md:left-[27px] top-2 w-3 h-3 rounded-full bg-[#4f9cf9] shadow-[0_0_12px_#4f9cf9] border-2 border-[#060810]" />

                {/* Year badge */}
                <div className="absolute left-6 md:left-0 top-0 hidden md:flex flex-col items-center">
                  <div className="w-16 text-center">
                    <span className="text-[#4f9cf9] text-[10px] font-mono uppercase tracking-widest">
                      {edu.start_year}
                    </span>
                  </div>
                </div>

                {/* Card */}
                <div className="group bg-[#060810] border border-[#1e2a3d] hover:border-[#263350] rounded-xl p-6 md:p-8 transition-all duration-300 hover:shadow-[0_8px_40px_rgba(0,0,0,0.3)] relative overflow-hidden">

                  {/* Top accent */}
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#4f9cf9] to-[#7b61ff] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                  {/* Header */}
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-white font-bold text-lg leading-tight"
                        style={{ fontFamily: 'Syne, sans-serif' }}>
                        {edu.institution}
                      </h3>
                      <p className="text-[#4f9cf9] text-sm mt-1">
                        {edu.degree} {edu.field ? `— ${edu.field}` : ''}
                      </p>
                    </div>

                    {/* Grade badge */}
                    {edu.grade && (
                      <div className="flex-shrink-0 flex items-center gap-2 bg-[#00e5a0]/8 border border-[#00e5a0]/20 px-3 py-1.5 rounded-lg w-fit">
                        <Award size={12} className="text-[#00e5a0]" />
                        <span className="text-[#00e5a0] text-xs font-mono tracking-wider">{edu.grade}</span>
                      </div>
                    )}
                  </div>

                  {/* Meta */}
                  <div className="flex flex-wrap gap-4 mb-4">
                    <div className="flex items-center gap-2 text-[#4d6280] text-xs">
                      <Calendar size={12} />
                      <span>{edu.start_year} — {edu.end_year}</span>
                    </div>
                    {edu.location && (
                      <div className="flex items-center gap-2 text-[#4d6280] text-xs">
                        <MapPin size={12} />
                        <span>{edu.location}</span>
                      </div>
                    )}
                  </div>

                  {/* Description */}
                  {edu.description && (
                    <p className="text-[#8fa3c0] text-sm leading-relaxed">
                      {edu.description}
                    </p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}