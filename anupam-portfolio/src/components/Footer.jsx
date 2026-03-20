export default function Footer({ profile }) {
  return (
    <footer className="bg-[#0c1018] border-t border-[#1e2a3d] px-6 md:px-[5%] py-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-[#4d6280] text-xs font-mono">
          © {new Date().getFullYear()} {profile?.name || 'Anupam Rana'}. Built with React & Supabase.
        </p>
        <div className="flex gap-6">
          {[
            { label: 'GitHub', href: profile?.github || 'https://github.com/anupamrana200' },
            { label: 'LinkedIn', href: profile?.linkedin || 'https://linkedin.com/in/anupam-rana' },
            { label: 'Email', href: `mailto:${profile?.email || 'anupamrana200@gmail.com'}` },
          ].map(link => (
            <a key={link.label} href={link.href}
              target={link.label !== 'Email' ? '_blank' : undefined}
              rel="noreferrer"
              className="text-[#4d6280] hover:text-white text-xs uppercase tracking-widest transition-colors duration-200">
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}