import { useEffect, useState } from 'react'
import { GradientBackground } from './components/GradientBackground'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { AboutSection } from './components/AboutSection'
import { SkillsSection } from './components/SkillsSection'
import { ProjectsSection } from './components/ProjectsSection'
import { ExperienceSection } from './components/ExperienceSection'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'
import { LoadingOverlay } from './components/LoadingOverlay'
import { fetchAbout, fetchProjects, fetchSkills, getApiErrorMessage } from './lib/api'
import type { About, Project, Skill } from './types/models'

function App() {
  const [booting, setBooting] = useState(true)
  const [projects, setProjects] = useState<Project[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [about, setAbout] = useState<About | null>(null)
  const [projectsError, setProjectsError] = useState<string | null>(null)
  const [skillsError, setSkillsError] = useState<string | null>(null)
  const [aboutLoading, setAboutLoading] = useState(true)

  useEffect(() => {
    const minDelay = new Promise((r) => setTimeout(r, 700))

    void (async () => {
      const results = await Promise.allSettled([
        fetchProjects(),
        fetchSkills(),
        fetchAbout(),
      ])

      await minDelay

      const [pr, sk, ab] = results
      if (pr.status === 'fulfilled') {
        setProjects(pr.value)
        setProjectsError(null)
      } else {
        setProjectsError(getApiErrorMessage(pr.reason))
      }
      if (sk.status === 'fulfilled') {
        setSkills(sk.value)
        setSkillsError(null)
      } else {
        setSkillsError(getApiErrorMessage(sk.reason))
      }
      if (ab.status === 'fulfilled') {
        setAbout(ab.value)
      } else {
        setAbout(null)
      }

      setAboutLoading(false)
      setBooting(false)
    })()
  }, [])

  return (
    <>
      <LoadingOverlay show={booting} />
      <GradientBackground />
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <AboutSection about={about} loading={aboutLoading} />
        <SkillsSection skills={skills} loading={false} error={skillsError} />
        <ProjectsSection projects={projects} loading={false} error={projectsError} />
        <ExperienceSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}

export default App
