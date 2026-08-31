export type Language = 'es' | 'en'

export type Section =
  | 'about'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'contact'
  | 'cv'
  | 'help'

export type EditorSection = Exclude<Section, 'cv'>

export interface Personal {
  firstName: string
  lastName: string
  professionalTitle: string
  summary: string
}

export interface Contact {
  email: string
  phone: string
  location: string
  linkedin: string
  github: string
  portfolio: string
}

export interface Experience {
  id: string
  company: string
  role: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  description: string
  achievements: string
}

export interface Education {
  id: string
  institution: string
  degree: string
  location: string
  startDate: string
  endDate: string
  details: string
}

export interface Project {
  id: string
  name: string
  description: string
  technologies: string
  link: string
  repository: string
}

export interface Skill {
  id: string
  name: string
}

export interface CVData {
  personal: Personal
  contact: Contact
  experience: Experience[]
  education: Education[]
  skills: Skill[]
  projects: Project[]
}

export interface AppState {
  data: CVData
  activeSection: Section
  lastEditorSection: EditorSection
  uiLanguage: Language
  cvLanguage: Language
  mobilePreview: boolean
  skillDraft: string
}
