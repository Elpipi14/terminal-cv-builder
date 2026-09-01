import type {
  AtsCompatibility,
  CVPresentation,
  Density,
  HeaderVariant,
  Language,
  SeparatorStyle,
  TemplateId,
} from '../types/cv'

export interface TemplateCapabilities {
  accentColor: boolean
  photo: boolean
  headerVariants: HeaderVariant[]
  densities: Density[]
  sectionReordering: boolean
  separatorStyles: SeparatorStyle[]
}

export interface TemplateDefinition {
  id: TemplateId
  name: string
  description: Record<Language, string>
  atsCompatibility: AtsCompatibility
  capabilities: TemplateCapabilities
  defaultPresentation: CVPresentation
}
