import type {
  AppState,
  Contact,
  Density,
  DocumentSection,
  Education,
  Experience,
  HeaderVariant,
  Language,
  LocalPhoto,
  Personal,
  Project,
  Section,
  SeparatorStyle,
  Skill,
  TemplateId,
} from '../types/cv'
import { createDefaultPresentation, getTemplateDefinition } from '../templates/registry'
import { isAccessibleAccentColor } from '../templates/colors'

export const initialState: AppState = {
  data: {
    personal: { firstName: '', lastName: '', professionalTitle: '', summary: '' },
    contact: { email: '', phone: '', location: '', linkedin: '', github: '', portfolio: '' },
    experience: [],
    education: [],
    skills: [],
    projects: [],
  },
  presentation: createDefaultPresentation('harvard-classic'),
  activeSection: 'about',
  lastEditorSection: 'about',
  uiLanguage: 'es',
  cvLanguage: 'es',
  mobilePreview: false,
  skillDraft: '',
}

export type CVAction =
  | { type: 'navigate'; section: Section }
  | { type: 'set-template'; templateId: TemplateId }
  | { type: 'set-accent-color'; value: string }
  | { type: 'set-header-variant'; value: HeaderVariant }
  | { type: 'set-density'; value: Density }
  | { type: 'set-separator-style'; value: SeparatorStyle }
  | { type: 'move-document-section'; section: DocumentSection; direction: 'up' | 'down' }
  | { type: 'set-photo'; photo: LocalPhoto }
  | { type: 'remove-photo' }
  | { type: 'set-ui-language'; language: Language }
  | { type: 'set-cv-language'; language: Language }
  | { type: 'set-skill-draft'; value: string }
  | { type: 'update-personal'; field: keyof Personal; value: string }
  | { type: 'update-contact'; field: keyof Contact; value: string }
  | { type: 'add-experience'; entry: Experience }
  | { type: 'update-experience'; id: string; patch: Partial<Omit<Experience, 'id'>> }
  | { type: 'remove-experience'; id: string }
  | { type: 'add-education'; entry: Education }
  | { type: 'update-education'; id: string; patch: Partial<Omit<Education, 'id'>> }
  | { type: 'remove-education'; id: string }
  | { type: 'add-project'; entry: Project }
  | { type: 'update-project'; id: string; patch: Partial<Omit<Project, 'id'>> }
  | { type: 'remove-project'; id: string }
  | { type: 'add-skill'; skill: Skill }
  | { type: 'remove-skill'; id: string }

export function cvReducer(state: AppState, action: CVAction): AppState {
  switch (action.type) {
    case 'navigate':
      return action.section === 'cv'
        ? { ...state, activeSection: action.section, mobilePreview: true }
        : { ...state, activeSection: action.section, lastEditorSection: action.section, mobilePreview: false }
    case 'set-template':
      return { ...state, presentation: createDefaultPresentation(action.templateId) }
    case 'set-accent-color': {
      if (!isAccessibleAccentColor(action.value)) return state
      if (state.presentation.templateId === 'harvard-classic') return state
      const definition = getTemplateDefinition(state.presentation.templateId)
      if (!definition.capabilities.accentColor) return state
      if (state.presentation.templateId === 'minimal-professional') {
        return {
          ...state,
          presentation: {
            templateId: 'minimal-professional',
            settings: { ...state.presentation.settings, accentColor: action.value },
          },
        }
      }
      return {
        ...state,
        presentation: {
          templateId: 'creative-portfolio',
          settings: { ...state.presentation.settings, accentColor: action.value },
        },
      }
    }
    case 'set-header-variant': {
      if (state.presentation.templateId === 'harvard-classic') return state
      const definition = getTemplateDefinition(state.presentation.templateId)
      if (!definition.capabilities.headerVariants.includes(action.value)) return state
      if (state.presentation.templateId === 'minimal-professional' && (action.value === 'centered' || action.value === 'compact')) {
        return {
          ...state,
          presentation: {
            templateId: 'minimal-professional',
            settings: { ...state.presentation.settings, headerVariant: action.value },
          },
        }
      }
      if (state.presentation.templateId === 'creative-portfolio' && (action.value === 'split' || action.value === 'stacked')) {
        return {
          ...state,
          presentation: {
            templateId: 'creative-portfolio',
            settings: { ...state.presentation.settings, headerVariant: action.value },
          },
        }
      }
      return state
    }
    case 'set-density': {
      const definition = getTemplateDefinition(state.presentation.templateId)
      if (!definition.capabilities.densities.includes(action.value)) return state
      if (state.presentation.templateId === 'harvard-classic') {
        return {
          ...state,
          presentation: {
            templateId: 'harvard-classic',
            settings: { ...state.presentation.settings, density: action.value },
          },
        }
      }
      if (state.presentation.templateId === 'minimal-professional') {
        return {
          ...state,
          presentation: {
            templateId: 'minimal-professional',
            settings: { ...state.presentation.settings, density: action.value },
          },
        }
      }
      return {
        ...state,
        presentation: {
          templateId: 'creative-portfolio',
          settings: { ...state.presentation.settings, density: action.value },
        },
      }
    }
    case 'set-separator-style': {
      const definition = getTemplateDefinition(state.presentation.templateId)
      if (!definition.capabilities.separatorStyles.includes(action.value)) return state
      if (state.presentation.templateId === 'harvard-classic') {
        if (action.value !== 'line') return state
        return {
          ...state,
          presentation: {
            templateId: 'harvard-classic',
            settings: { ...state.presentation.settings, separatorStyle: 'line' },
          },
        }
      }
      if (state.presentation.templateId === 'minimal-professional' && (action.value === 'line' || action.value === 'quiet')) {
        return {
          ...state,
          presentation: {
            templateId: 'minimal-professional',
            settings: { ...state.presentation.settings, separatorStyle: action.value },
          },
        }
      }
      if (state.presentation.templateId === 'creative-portfolio' && (action.value === 'line' || action.value === 'accent')) {
        return {
          ...state,
          presentation: {
            templateId: 'creative-portfolio',
            settings: { ...state.presentation.settings, separatorStyle: action.value },
          },
        }
      }
      return state
    }
    case 'move-document-section': {
      if (state.presentation.templateId === 'harvard-classic') return state
      const order = state.presentation.settings.sectionOrder
      const index = order.indexOf(action.section)
      const nextIndex = action.direction === 'up' ? index - 1 : index + 1
      if (index < 0 || nextIndex < 0 || nextIndex >= order.length) return state
      const nextOrder = [...order]
      const [moved] = nextOrder.splice(index, 1)
      if (!moved) return state
      nextOrder.splice(nextIndex, 0, moved)
      if (state.presentation.templateId === 'minimal-professional') {
        return {
          ...state,
          presentation: {
            templateId: 'minimal-professional',
            settings: { ...state.presentation.settings, sectionOrder: nextOrder },
          },
        }
      }
      return {
        ...state,
        presentation: {
          templateId: 'creative-portfolio',
          settings: { ...state.presentation.settings, sectionOrder: nextOrder },
        },
      }
    }
    case 'set-photo':
      if (state.presentation.templateId !== 'creative-portfolio') return state
      return {
        ...state,
        presentation: {
          templateId: 'creative-portfolio',
          settings: { ...state.presentation.settings, photo: action.photo },
        },
      }
    case 'remove-photo':
      if (state.presentation.templateId !== 'creative-portfolio') return state
      return {
        ...state,
        presentation: {
          templateId: 'creative-portfolio',
          settings: { ...state.presentation.settings, photo: undefined },
        },
      }
    case 'set-ui-language':
      return { ...state, uiLanguage: action.language }
    case 'set-cv-language':
      return { ...state, cvLanguage: action.language }
    case 'set-skill-draft':
      return { ...state, skillDraft: action.value }
    case 'update-personal':
      return { ...state, data: { ...state.data, personal: { ...state.data.personal, [action.field]: action.value } } }
    case 'update-contact':
      return { ...state, data: { ...state.data, contact: { ...state.data.contact, [action.field]: action.value } } }
    case 'add-experience':
      return { ...state, data: { ...state.data, experience: [...state.data.experience, action.entry] } }
    case 'update-experience':
      return { ...state, data: { ...state.data, experience: state.data.experience.map((entry) => entry.id === action.id ? { ...entry, ...action.patch } : entry) } }
    case 'remove-experience':
      return { ...state, data: { ...state.data, experience: state.data.experience.filter((entry) => entry.id !== action.id) } }
    case 'add-education':
      return { ...state, data: { ...state.data, education: [...state.data.education, action.entry] } }
    case 'update-education':
      return { ...state, data: { ...state.data, education: state.data.education.map((entry) => entry.id === action.id ? { ...entry, ...action.patch } : entry) } }
    case 'remove-education':
      return { ...state, data: { ...state.data, education: state.data.education.filter((entry) => entry.id !== action.id) } }
    case 'add-project':
      return { ...state, data: { ...state.data, projects: [...state.data.projects, action.entry] } }
    case 'update-project':
      return { ...state, data: { ...state.data, projects: state.data.projects.map((entry) => entry.id === action.id ? { ...entry, ...action.patch } : entry) } }
    case 'remove-project':
      return { ...state, data: { ...state.data, projects: state.data.projects.filter((entry) => entry.id !== action.id) } }
    case 'add-skill': {
      const name = action.skill.name.trim()
      if (!name || state.data.skills.some((item) => item.name.toLocaleLowerCase() === name.toLocaleLowerCase())) return state
      return { ...state, skillDraft: '', data: { ...state.data, skills: [...state.data.skills, { ...action.skill, name }] } }
    }
    case 'remove-skill':
      return { ...state, data: { ...state.data, skills: state.data.skills.filter((skill) => skill.id !== action.id) } }
  }
}

export function calculateProgress(state: AppState): number {
  const { data } = state
  const hasValue = (value: string) => Boolean(value.trim())
  const checks = [
    hasValue(data.personal.firstName),
    hasValue(data.personal.lastName),
    hasValue(data.personal.professionalTitle),
    hasValue(data.personal.summary),
    hasValue(data.contact.email) || hasValue(data.contact.phone),
    hasValue(data.contact.location),
    data.experience.some((entry) => [entry.company, entry.role, entry.description, entry.achievements].some(hasValue)),
    data.education.some((entry) => [entry.institution, entry.degree, entry.details].some(hasValue)),
    data.skills.some((skill) => hasValue(skill.name)),
  ]
  return Math.round((checks.filter(Boolean).length / checks.length) * 100)
}
