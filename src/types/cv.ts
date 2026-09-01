export type Language = 'es' | 'en'

export type TemplateId = 'harvard-classic' | 'minimal-professional' | 'creative-portfolio'
export type AtsCompatibility = 'high' | 'medium'
export type HeaderVariant = 'centered' | 'compact' | 'split' | 'stacked'
export type Density = 'comfortable' | 'compact'
export type SeparatorStyle = 'line' | 'quiet' | 'accent'
export type DocumentSection = 'summary' | 'experience' | 'education' | 'skills' | 'projects'

export interface LocalPhoto {
  file: File
  objectUrl: string
}

export interface HarvardSettings {
  headerVariant: 'centered'
  density: Density
  separatorStyle: 'line'
}

export interface MinimalSettings {
  accentColor: string
  headerVariant: 'centered' | 'compact'
  density: Density
  separatorStyle: 'line' | 'quiet'
  sectionOrder: DocumentSection[]
}

export interface CreativeSettings {
  accentColor: string
  headerVariant: 'split' | 'stacked'
  density: Density
  separatorStyle: 'line' | 'accent'
  sectionOrder: DocumentSection[]
  photo?: LocalPhoto
}

export type CVPresentation =
  | { templateId: 'harvard-classic'; settings: HarvardSettings }
  | { templateId: 'minimal-professional'; settings: MinimalSettings }
  | { templateId: 'creative-portfolio'; settings: CreativeSettings }

export type Section =
  | 'about'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'contact'
  | 'design'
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
  presentation: CVPresentation
  activeSection: Section
  lastEditorSection: EditorSection
  uiLanguage: Language
  cvLanguage: Language
  mobilePreview: boolean
  skillDraft: string
}
