import { motion } from 'framer-motion'
import { MapPin, GraduationCap, Mail, Briefcase } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' }
})

export default function About({ profile }) {
  const details = [
    { icon: <MapPin size={13} />, label: 'Location', value: profile?.location || 'Kolkata, West Bengal' },
    { icon: <GraduationCap size={13} />, label: 'Education', value: profile?.education || 'B.Tech CSE, University of Calcutta' },
    { icon: <Mail size={13} />, label: 'Email', value: profile?.email || 'anupamrana200@gmail.com' },
    { icon: <Briefcase size={13} />, label: 'Status', value: profile?.status || 'Open to Opportunities', green: true },
  ]

  return (
    <section id="about" className="py-28 px-6 md:px-[5%] bg-[#0c1018]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-16">
          <span className="text-[#4f9cf9] text-xs tracking-[0.15em] uppercase font-mono">01</span>
          <h2 className="font-bold tracking-tight text-white"
            style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px, 3.5vw, 42px)' }}>
            About Me
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#263350] to-transparent" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Photo Side */}
          <motion.div {...fadeUp(0.1)} className="flex justify-center lg:justify-start order-first lg:order-last">
            <div className="relative">

              {/* Decorative corner brackets */}
              <div className="absolute -top-3 -left-3 w-8 h-8 border-t-2 border-l-2 border-[#4f9cf9] rounded-tl-sm z-10" />
              <div className="absolute -bottom-3 -right-3 w-8 h-8 border-b-2 border-r-2 border-[#7b61ff] rounded-br-sm z-10" />

              {/* Offset shadow card */}
              <div className="absolute top-4 left-4 w-full h-full rounded-2xl border border-[#1e2a3d] bg-[#0c1018]" />

              {/* Glow behind photo */}
              <div className="absolute inset-0 rounded-2xl blur-2xl opacity-30"
                style={{ background: 'linear-gradient(135deg, #4f9cf9, #7b61ff)' }} />

              {/* Gradient border frame */}
              <div className="relative p-[2px] rounded-2xl"
                style={{ background: 'linear-gradient(135deg, #4f9cf9, #7b61ff, #00e5a0)' }}>

                {/* Photo container */}
                <div className="relative w-72 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden bg-[#141b28]">
                  {profile?.photo_url ? (
                    <img
                      src={profile.photo_url}
                      alt={profile.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-[#4d6280]">
                      <div className="w-20 h-20 rounded-full border-2 border-dashed border-[#263350] flex items-center justify-center">
                        <span className="text-3xl">👤</span>
                      </div>
                      <span className="text-xs uppercase tracking-widest">Upload photo in admin</span>
                    </div>
                  )}

                  {/* Overlay gradient at bottom */}
                  <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#060810]/80 to-transparent" />

                  {/* Name tag at bottom of photo */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="bg-[#060810]/80 backdrop-blur-sm border border-[#1e2a3d] rounded-lg px-4 py-2.5">
                      <p className="text-white text-sm font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>
                        {profile?.name || 'Anupam Rana'}
                      </p>
                      <p className="text-[#4f9cf9] text-[10px] uppercase tracking-widest mt-0.5">
                        {profile?.title || 'AI Engineer'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating badge */}
              <div className="absolute -right-6 top-8 bg-[#141b28] border border-[#263350] rounded-xl px-4 py-3 shadow-xl">
                <p className="text-[#00e5a0] text-xs font-bold uppercase tracking-wider">CGPA</p>
                <p className="text-white text-2xl font-black" style={{ fontFamily: 'Syne, sans-serif' }}>8.53</p>
              </div>

              {/* Floating AI badge */}
              <div className="absolute -left-6 bottom-16 bg-[#141b28] border border-[#263350] rounded-xl px-4 py-3 shadow-xl">
                <p className="text-[#7b61ff] text-xs font-bold uppercase tracking-wider">Focus</p>
                <p className="text-white text-sm font-bold" style={{ fontFamily: 'Syne, sans-serif' }}>AI Engineer</p>
              </div>

            </div>
          </motion.div>

          {/* Text Side */}
          <motion.div {...fadeUp(0.2)} className="flex flex-col gap-5">
            <p className="text-white leading-relaxed"
              style={{
                fontFamily: 'Instrument Serif, serif',
                fontStyle: 'italic',
                fontSize: 'clamp(17px, 1.8vw, 20px)'
              }}>
              {profile?.intro || "I'm on a mission to become a skilled AI Engineer — building intelligent systems that solve real problems."}
            </p>

            <p className="text-[#8fa3c0] text-sm leading-[1.9]">
              {profile?.about_body || "Currently in my final year of B.Tech Computer Science at the University of Calcutta, I've been deeply exploring Generative AI, LLMs, RAG architectures, and full-stack development."}
            </p>

            <p className="text-[#8fa3c0] text-sm leading-[1.9]">
              {profile?.about_focus || "When I'm not coding, I'm studying AI research papers, experimenting with new models, and building tools that push my understanding forward."}
            </p>

            {/* Detail Items */}
            <div className="mt-4 flex flex-col gap-3 border-t border-[#1e2a3d] pt-6">
              {details.map(d => (
                <div key={d.label} className="flex items-center gap-3 text-sm">
                  <span className="text-[#4d6280]">{d.icon}</span>
                  <span className="text-[#4d6280] text-[10px] uppercase tracking-widest min-w-[80px]">{d.label}</span>
                  <span className={d.green ? 'text-[#00e5a0]' : 'text-white'}>{d.value}</span>
                </div>
              ))}
            </div>

            {/* Resume Button */}
            {profile?.cv_url && (
              <div className="mt-2">
                <a href={profile.cv_url} target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#263350] text-[#8fa3c0] hover:border-[#4f9cf9] hover:text-[#4f9cf9] text-xs uppercase tracking-widest px-5 py-2.5 rounded transition-all duration-200">
                  📄 Download CV
                </a>
              </div>
            )}
          </motion.div>

        </div>
      </div>
    </section>
  )
}