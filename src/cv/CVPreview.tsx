import type { CVData, CVPresentation, Language } from '../types/cv'
import { CreativePreview } from './CreativePreview'
import { HarvardPreview } from './HarvardPreview'
import { MinimalPreview } from './MinimalPreview'

export function CVPreview({ data, presentation, cvLanguage, className }: { data: CVData; presentation: CVPresentation; cvLanguage: Language; className?: string }) {
  if (presentation.templateId === 'minimal-professional') return <MinimalPreview data={data} presentation={presentation} cvLanguage={cvLanguage} className={className} />
  if (presentation.templateId === 'creative-portfolio') return <CreativePreview data={data} presentation={presentation} cvLanguage={cvLanguage} className={className} />
  return <HarvardPreview data={data} cvLanguage={cvLanguage} className={className} />
}
