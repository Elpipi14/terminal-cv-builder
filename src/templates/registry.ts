import type {
  CVPresentation,
  DocumentSection,
  TemplateId,
} from '../types/cv'
import type { TemplateDefinition } from './types'

export const defaultSectionOrder: DocumentSection[] = ['summary', 'experience', 'education', 'skills', 'projects']

const definitions: Record<TemplateId, TemplateDefinition> = {
  'harvard-classic': {
    id: 'harvard-classic',
    name: 'Harvard Classic',
    description: {
      es: 'Una columna, sobrio y optimizado para lectura y ATS.',
      en: 'Single-column, restrained and optimized for reading and ATS.',
    },
    atsCompatibility: 'high',
    capabilities: {
      accentColor: false,
      photo: false,
      headerVariants: ['centered'],
      densities: ['comfortable', 'compact'],
      sectionReordering: false,
      separatorStyles: ['line'],
    },
    defaultPresentation: {
      templateId: 'harvard-classic',
      settings: { headerVariant: 'centered', density: 'comfortable', separatorStyle: 'line' },
    },
  },
  'minimal-professional': {
    id: 'minimal-professional',
    name: 'Minimal Professional',
    description: {
      es: 'Una estructura moderna con acentos sutiles y alta legibilidad.',
      en: 'A modern structure with subtle accents and high readability.',
    },
    atsCompatibility: 'high',
    capabilities: {
      accentColor: true,
      photo: false,
      headerVariants: ['compact', 'centered'],
      densities: ['comfortable', 'compact'],
      sectionReordering: true,
      separatorStyles: ['quiet', 'line'],
    },
    defaultPresentation: {
      templateId: 'minimal-professional',
      settings: {
        accentColor: '#176b59',
        headerVariant: 'compact',
        density: 'comfortable',
        separatorStyle: 'quiet',
        sectionOrder: [...defaultSectionOrder],
      },
    },
  },
  'creative-portfolio': {
    id: 'creative-portfolio',
    name: 'Creative Portfolio',
    description: {
      es: 'Más visual, con foto opcional y mayor protagonismo de proyectos.',
      en: 'More visual, with an optional photo and stronger project focus.',
    },
    atsCompatibility: 'medium',
    capabilities: {
      accentColor: true,
      photo: true,
      headerVariants: ['split', 'stacked'],
      densities: ['comfortable', 'compact'],
      sectionReordering: true,
      separatorStyles: ['accent', 'line'],
    },
    defaultPresentation: {
      templateId: 'creative-portfolio',
      settings: {
        accentColor: '#97412d',
        headerVariant: 'split',
        density: 'comfortable',
        separatorStyle: 'accent',
        sectionOrder: [...defaultSectionOrder],
      },
    },
  },
}

export const templateRegistry = definitions
export const templateList = Object.values(definitions)

export function getTemplateDefinition(id: TemplateId): TemplateDefinition {
  return templateRegistry[id]
}

export function createDefaultPresentation(id: TemplateId): CVPresentation {
  const definition = getTemplateDefinition(id)
  const presentation = definition.defaultPresentation
  if (presentation.templateId === 'minimal-professional') {
    return { ...presentation, settings: { ...presentation.settings, sectionOrder: [...presentation.settings.sectionOrder] } }
  }
  if (presentation.templateId === 'creative-portfolio') {
    return { ...presentation, settings: { ...presentation.settings, sectionOrder: [...presentation.settings.sectionOrder] } }
  }
  return { ...presentation, settings: { ...presentation.settings } }
}
