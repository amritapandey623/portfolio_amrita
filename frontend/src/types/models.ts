export interface Project {
  id: string
  title: string
  description: string
  techStack: string[]
  githubLink: string
  liveLink: string
  image: string
}

export interface Skill {
  id: string
  name: string
  level: number
}

export interface About {
  id?: string
  bio: string
  resumeLink: string
}

export interface ContactPayload {
  name: string
  email: string
  message: string
}

export interface ApiErrorBody {
  error?: string
  message?: string
}
