import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Skills from '../components/Skills'
import Education from '../components/Education'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'
import { useProfile } from '../hooks/useProfile'
import { useProjects } from '../hooks/useProjects'
import { useEducation } from '../hooks/useEducation'

export default function Home() {
  const { profile } = useProfile()
  const { projects, skills } = useProjects()
  const { education } = useEducation()

  return (
    <div className="bg-[#060810] min-h-screen text-white"
      style={{ fontFamily: 'DM Mono, monospace' }}>
      <Navbar />
      <Hero profile={profile} />
      <About profile={profile} />
      <Skills skills={skills} />
      <Education education={education} />
      <Projects projects={projects} />
      <Contact profile={profile} />
      <Footer profile={profile} />
    </div>
  )
}