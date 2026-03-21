import { motion } from 'framer-motion'
import { useState } from 'react'
import { Mail, Phone, Linkedin, Github } from 'lucide-react'
import { supabase } from '../lib/supabase'
import { toast } from 'react-toastify'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: 'easeOut' }
})

export default function Contact({ profile }) {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [loading, setLoading] = useState(false)

  const contactLinks = [
    {
      icon: <Mail size={16} />,
      label: 'Email',
      value: profile?.email || 'anupamrana200@gmail.com',
      href: `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile?.email || 'anupamrana200@gmail.com')}&su=${encodeURIComponent('Hello ' + (profile?.name?.split(' ')[0] || 'Anupam'))}`,
      external: true
    },
    {
      icon: <Phone size={16} />,
      label: 'Phone',
      value: profile?.phone || '+91 7063631178',
      href: `tel:${profile?.phone || '+917063631178'}`
    },
    {
      icon: <Linkedin size={16} />,
      label: 'LinkedIn',
      value: profile?.linkedin?.replace('https://', '') || 'linkedin.com/in/anupam-rana',
      href: profile?.linkedin || 'https://linkedin.com/in/anupam-rana'
    },
    {
      icon: <Github size={16} />,
      label: 'GitHub',
      value: profile?.github?.replace('https://', '') || 'github.com/anupamrana200',
      href: profile?.github || 'https://github.com/anupamrana200'
    },
  ]

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill all fields.')
      return
    }
    setLoading(true)
    const { error } = await supabase
      .from('messages')
      .insert({
        name: form.name,
        email: form.email,
        message: form.message
      })
    setLoading(false)
    if (error) {
      toast.error('Something went wrong. Please try again.')
    } else {
      toast.success('Message sent! I will get back to you soon.')
      setForm({ name: '', email: '', message: '' })
    }
  }

  return (
    <section id="contact" className="py-28 px-6 md:px-[5%] bg-[#060810]">
      <div className="max-w-7xl mx-auto">

        {/* Section Header */}
        <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-16">
          <span className="text-[#4f9cf9] text-xs tracking-[0.15em] uppercase font-mono">05</span>
          <h2 className="font-bold tracking-tight text-white"
            style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(28px, 3.5vw, 42px)' }}>
            Contact
          </h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[#263350] to-transparent" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

          {/* Left */}
          <motion.div {...fadeUp(0.1)}>
            <h3 className="text-white font-bold leading-tight mb-5"
              style={{ fontFamily: 'Syne, sans-serif', fontSize: 'clamp(24px, 2.5vw, 32px)' }}>
              Let's build something great together.
            </h3>
            <p className="text-[#8fa3c0] text-sm leading-relaxed mb-10">
              I'm actively seeking entry-level roles as a Software Engineer,
              Full-Stack Developer, or AI Engineer. Open to internships,
              freelance, and full-time opportunities.
            </p>

            {/* Contact Links */}
            <div className="flex flex-col gap-1">
              {contactLinks.map(link => (
                <a key={link.label}
                  href={link.href}
                  target={link.label === 'LinkedIn' || link.label === 'GitHub' || link.external ? '_blank' : undefined}
                  rel="noreferrer"
                  className="group flex items-center gap-4 py-4 border-b border-[#1e2a3d] hover:border-[#263350] transition-all duration-200">
                  <div className="w-9 h-9 bg-[#141b28] border border-[#1e2a3d] group-hover:border-[#4f9cf9] rounded-lg flex items-center justify-center text-[#4d6280] group-hover:text-[#4f9cf9] transition-all duration-200 flex-shrink-0">
                    {link.icon}
                  </div>
                  <div>
                    <p className="text-[10px] text-[#4d6280] uppercase tracking-widest mb-0.5">{link.label}</p>
                    <p className="text-[#8fa3c0] group-hover:text-white text-sm transition-colors duration-200">{link.value}</p>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right — Form */}
          <motion.div {...fadeUp(0.2)}>
            <div className="bg-[#0c1018] border border-[#1e2a3d] rounded-xl p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">

                <div>
                  <label className="block text-[10px] text-[#4d6280] uppercase tracking-[0.15em] mb-2">
                    Name
                  </label>
                  <input
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="w-full bg-[#060810] border border-[#1e2a3d] focus:border-[#4f9cf9] focus:shadow-[0_0_0_3px_rgba(79,156,249,0.1)] rounded px-4 py-3 text-white text-sm font-mono outline-none transition-all duration-200 placeholder:text-[#4d6280]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-[#4d6280] uppercase tracking-[0.15em] mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={e => setForm({ ...form, email: e.target.value })}
                    placeholder="your@email.com"
                    className="w-full bg-[#060810] border border-[#1e2a3d] focus:border-[#4f9cf9] focus:shadow-[0_0_0_3px_rgba(79,156,249,0.1)] rounded px-4 py-3 text-white text-sm font-mono outline-none transition-all duration-200 placeholder:text-[#4d6280]"
                  />
                </div>

                <div>
                  <label className="block text-[10px] text-[#4d6280] uppercase tracking-[0.15em] mb-2">
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={e => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about the project or opportunity..."
                    rows={5}
                    className="w-full bg-[#060810] border border-[#1e2a3d] focus:border-[#4f9cf9] focus:shadow-[0_0_0_3px_rgba(79,156,249,0.1)] rounded px-4 py-3 text-white text-sm font-mono outline-none transition-all duration-200 placeholder:text-[#4d6280] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#4f9cf9] hover:bg-[#6baeff] disabled:opacity-50 disabled:cursor-not-allowed text-[#060810] py-3.5 rounded text-xs uppercase tracking-widest font-medium transition-all duration-200 hover:shadow-[0_8px_30px_rgba(79,156,249,0.3)] mt-2">
                  {loading ? 'Sending...' : 'Send Message →'}
                </button>

              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}