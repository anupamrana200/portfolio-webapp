import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' }
})

export default function Hero({ profile }) {
  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="relative min-h-screen flex items-center px-6 md:px-[5%] pt-20 pb-16 overflow-hidden">

      {/* Grid Background */}
      <div className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(79,156,249,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(79,156,249,0.04) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)'
        }}
      />

      {/* Glow Blobs */}
      <div className="absolute top-[15%] left-[10%] w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(79,156,249,0.12) 0%, transparent 70%)' }} />
      <div className="absolute bottom-[20%] right-[5%] w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(123,97,255,0.10) 0%, transparent 70%)' }} />

      {/* Content */}
      <div className="relative z-10 max-w-3xl w-full">

        {/* Badge */}
        <motion.div {...fadeUp(0)}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.15em] text-[#4f9cf9] bg-[#4f9cf9]/8 border border-[#4f9cf9]/20 px-4 py-2 rounded-sm mb-7">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00e5a0] shadow-[0_0_8px_#00e5a0]" />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1 {...fadeUp(0.1)}
          className="font-black leading-[0.95] tracking-tight mb-4"
          style={{
            fontFamily: 'Syne, sans-serif',
            fontSize: 'clamp(52px, 7vw, 88px)'
          }}>
          {profile?.name?.split(' ')[0] || 'Anupam'}
          <br />
          <span style={{
            background: 'linear-gradient(135deg, #4f9cf9, #7b61ff)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>
            {profile?.name?.split(' ').slice(1).join(' ') || 'Rana'}
          </span>
        </motion.h1>

        {/* Title */}
        <motion.p {...fadeUp(0.2)}
          className="text-[#8fa3c0] mb-6"
          style={{
            fontFamily: 'Instrument Serif, serif',
            fontStyle: 'italic',
            fontSize: 'clamp(18px, 2.5vw, 26px)'
          }}>
          {profile?.title || 'AI Engineer & Full-Stack Developer'}
        </motion.p>

        {/* Bio */}
        <motion.p {...fadeUp(0.3)}
          className="text-[#8fa3c0] text-sm leading-relaxed max-w-xl mb-10">
          {profile?.bio || 'Final-year B.Tech CSE student passionate about building AI-powered systems.'}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div {...fadeUp(0.4)} className="flex flex-wrap gap-4 mb-8">
          <button
            onClick={() => scrollTo('#projects')}
            className="inline-flex items-center gap-2 bg-[#4f9cf9] text-[#060810] px-7 py-3.5 rounded text-xs uppercase tracking-widest font-medium transition-all duration-200 hover:bg-[#6baeff] hover:shadow-[0_8px_30px_rgba(79,156,249,0.35)] hover:-translate-y-0.5">
            View Projects →
          </button>
          <button
            onClick={() => scrollTo('#contact')}
            className="inline-flex items-center gap-2 border border-[#263350] text-white px-7 py-3.5 rounded text-xs uppercase tracking-widest transition-all duration-200 hover:border-[#4f9cf9] hover:text-[#4f9cf9] hover:-translate-y-0.5">
            Get in Touch
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div {...fadeUp(0.5)} className="flex items-center gap-6 mb-14">
          <a href={profile?.github || 'https://github.com/anupamrana200'}
            target="_blank" rel="noreferrer"
            className="flex items-center gap-2 text-[#4d6280] hover:text-[#4f9cf9] text-xs uppercase tracking-widest transition-colors duration-200 border-b border-transparent hover:border-[#4f9cf9] pb-0.5">
            <Github size={14} /> GitHub
          </a>
          <a href={profile?.linkedin || 'https://linkedin.com/in/anupam-rana'}
            target="_blank" rel="noreferrer"
            className="flex items-center gap-2 text-[#4d6280] hover:text-[#4f9cf9] text-xs uppercase tracking-widest transition-colors duration-200 border-b border-transparent hover:border-[#4f9cf9] pb-0.5">
            <Linkedin size={14} /> LinkedIn
          </a>
          <a href={`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile?.email || 'anupamrana200@gmail.com')}&su=${encodeURIComponent('Hello ' + (profile?.name?.split(' ')[0] || 'Anupam'))}`}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-[#4d6280] hover:text-[#4f9cf9] text-xs uppercase tracking-widest transition-colors duration-200 border-b border-transparent hover:border-[#4f9cf9] pb-0.5">
            <Mail size={14} /> Email
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div {...fadeUp(0.6)} className="flex gap-10">
          {[
            { num: profile?.stat1_value || '3+',   label: profile?.stat1_label || 'Projects' },
            { num: profile?.stat2_value || '8.53', label: profile?.stat2_label || 'CGPA'     },
            { num: profile?.stat3_value || 'AI',   label: profile?.stat3_label || 'Focus'    },
          ].map(stat => (
            <div key={stat.label} className="flex flex-col gap-1">
              <span className="font-bold text-3xl text-white tracking-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}>
                {stat.num}
              </span>
              <span className="text-[10px] uppercase tracking-widest text-[#4d6280]">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll Hint */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#4d6280]">
        <span className="text-[10px] uppercase tracking-[0.15em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown size={14} />
        </motion.div>
      </motion.div>

    </section>
  )
}