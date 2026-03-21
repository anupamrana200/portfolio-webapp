import { Github, Linkedin, Mail, Phone, ArrowUp } from 'lucide-react'

export default function Footer({ profile }) {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' })

  const scrollTo = (href) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const socialLinks = [
    {
      icon: <Github size={16} />,
      label: 'GitHub',
      href: profile?.github,
      show: !!profile?.github
    },
    {
      icon: <Linkedin size={16} />,
      label: 'LinkedIn',
      href: profile?.linkedin,
      show: !!profile?.linkedin
    },
    {
      icon: <Mail size={16} />,
      label: profile?.email,
      href: `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(profile?.email || '')}&su=${encodeURIComponent('Hello ' + (profile?.name?.split(' ')[0] || ''))}`,
      show: !!profile?.email,
      external: true
    },
    {
      icon: <Phone size={16} />,
      label: profile?.phone,
      href: `tel:${profile?.phone}`,
      show: !!profile?.phone
    },
  ].filter(l => l.show)

  const navLinks = [
    { label: 'About',     href: '#about'     },
    { label: 'Skills',    href: '#skills'     },
    { label: 'Education', href: '#education'  },
    { label: 'Projects',  href: '#projects'   },
    { label: 'Contact',   href: '#contact'    },
  ]

  return (
    <footer className="bg-[#0c1018] border-t border-[#1e2a3d]">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-[5%] py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">

          {/* Brand */}
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#4f9cf9] shadow-[0_0_12px_#4f9cf9] animate-pulse" />
              <span className="text-white font-black text-xl tracking-tight"
                style={{ fontFamily: 'Syne, sans-serif' }}>
                {profile?.name}
              </span>
            </div>
            <p className="text-[#4d6280] text-xs leading-relaxed max-w-xs">
              {profile?.title} — {profile?.intro || 'building intelligent systems and modern web applications.'}
            </p>
            {/* Location */}
            {profile?.location && (
              <p className="text-[#4d6280] text-xs">
                📍 {profile.location}
              </p>
            )}
            {/* Status badge */}
            {profile?.status && (
              <div className="inline-flex items-center gap-2 w-fit bg-[#00e5a0]/8 border border-[#00e5a0]/20 px-3 py-1.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00e5a0] shadow-[0_0_6px_#00e5a0] animate-pulse" />
                <span className="text-[#00e5a0] text-[10px] uppercase tracking-widest">
                  {profile.status}
                </span>
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white text-xs uppercase tracking-[0.15em] font-semibold">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {navLinks.map(link => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollTo(link.href)}
                    className="text-[#4d6280] hover:text-white text-sm transition-colors duration-200 flex items-center gap-2 group">
                    <span className="w-0 group-hover:w-3 h-px bg-[#4f9cf9] transition-all duration-300" />
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-5">
            <h4 className="text-white text-xs uppercase tracking-[0.15em] font-semibold">
              Get In Touch
            </h4>
            <ul className="flex flex-col gap-3">
              {socialLinks.map(link => (
                <li key={link.label}>
                  <a href={link.href}
                    target={link.label === 'GitHub' || link.label === 'LinkedIn' || link.external ? '_blank' : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-3 text-[#4d6280] hover:text-white text-sm transition-colors duration-200 group">
                    <span className="w-8 h-8 rounded-lg bg-[#141b28] border border-[#1e2a3d] group-hover:border-[#4f9cf9] group-hover:text-[#4f9cf9] flex items-center justify-center transition-all duration-200 flex-shrink-0">
                      {link.icon}
                    </span>
                    <span className="truncate">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#1e2a3d]">
        <div className="max-w-7xl mx-auto px-6 md:px-[5%] py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#4d6280] text-xs font-mono">
            © {new Date().getFullYear()} {profile?.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <p className="text-[#4d6280] text-xs font-mono hidden md:block">
              Designed & Developed by{' '}
              <span className="text-[#4f9cf9]">{profile?.name?.split(' ')[0]}</span>
            </p>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-2 border border-[#1e2a3d] hover:border-[#4f9cf9] text-[#4d6280] hover:text-[#4f9cf9] text-[10px] uppercase tracking-widest px-3 py-2 rounded transition-all duration-200">
              <ArrowUp size={12} /> Top
            </button>
          </div>
        </div>
      </div>


    </footer>
  )
}