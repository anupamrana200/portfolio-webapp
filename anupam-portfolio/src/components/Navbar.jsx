import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

const navLinks = [
  { label: 'About',     href: '#about'     },
  { label: 'Skills',    href: '#skills'    },
  { label: 'Education', href: '#education' },
  { label: 'Projects',  href: '#projects'  },
  { label: 'Contact',   href: '#contact'   },
]

  const scrollTo = (href) => {
    setMenuOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#060810]/95 shadow-[0_4px_40px_rgba(0,0,0,0.4)]'
          : 'bg-[#060810]/70'
      } backdrop-blur-xl border-b border-[#1e2a3d]`}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

          {/* Logo */}
          <a href="#hero" onClick={() => scrollTo('#hero')}
            className="flex items-center gap-3 font-black text-lg tracking-tight text-white"
            style={{ fontFamily: 'Syne, sans-serif' }}>
            <span className="w-2 h-2 rounded-full bg-[#4f9cf9] shadow-[0_0_12px_#4f9cf9] animate-pulse" />
            AR
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center gap-8">
            {navLinks.map(link => (
              <li key={link.label}>
                <button
                  onClick={() => scrollTo(link.href)}
                  className="text-[#8fa3c0] hover:text-white text-xs uppercase tracking-widest transition-colors duration-200 relative group">
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#4f9cf9] group-hover:w-full transition-all duration-300" />
                </button>
              </li>
            ))}
          </ul>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('/admin')}
              className="hidden md:block border border-[#263350] text-[#8fa3c0] hover:border-[#4f9cf9] hover:text-[#4f9cf9] text-xs uppercase tracking-widest px-4 py-2 rounded transition-all duration-200">
              ⚙ Admin
            </button>

            {/* Hamburger */}
            <button
              className="md:hidden flex flex-col gap-1.5 cursor-pointer"
              onClick={() => setMenuOpen(!menuOpen)}>
              <span className={`block w-6 h-0.5 bg-[#8fa3c0] transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`block w-6 h-0.5 bg-[#8fa3c0] transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-6 h-0.5 bg-[#8fa3c0] transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`fixed top-16 left-0 right-0 z-40 bg-[#0c1018] border-b border-[#1e2a3d] transition-all duration-300 md:hidden ${
        menuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
      }`}>
        <div className="px-6 py-6 flex flex-col gap-5">
          {navLinks.map(link => (
            <button
              key={link.label}
              onClick={() => scrollTo(link.href)}
              className="text-left text-[#8fa3c0] hover:text-white text-sm uppercase tracking-widest transition-colors">
              {link.label}
            </button>
          ))}
          <button
            onClick={() => { setMenuOpen(false); navigate('/admin') }}
            className="text-left text-[#4f9cf9] text-sm uppercase tracking-widest">
            ⚙ Admin Panel
          </button>
        </div>
      </div>
    </>
  )
}

