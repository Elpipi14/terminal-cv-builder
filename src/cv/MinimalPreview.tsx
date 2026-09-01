import type { CSSProperties } from 'react'
import { translations } from '../i18n/translations'
import type { CVData, CVPresentation, Language } from '../types/cv'
import { TemplateContact, OrderedTemplateSections } from './TemplateContent'

export function MinimalPreview({ data, cvLanguage, presentation, className }: { data: CVData; cvLanguage: Language; presentation: Extract<CVPresentation, { templateId: 'minimal-professional' }>; className?: string }) {
  const t = translations[cvLanguage]
  const { settings } = presentation
  const style = { '--template-accent': settings.accentColor } as CSSProperties

  return (
    <article className={`template-preview minimal-preview density-${settings.density} separator-${settings.separatorStyle} ${className ?? ''}`} data-template="minimal-professional" style={style} aria-label={t.cv} lang={cvLanguage}>
      <header className={`minimal-header header-${settings.headerVariant}`}>
        <div className="template-identity">
          {(data.personal.firstName.trim() || data.personal.lastName.trim()) && <h1>{[data.personal.firstName, data.personal.lastName].map((part) => part.trim()).filter(Boolean).join(' ')}</h1>}
          {data.personal.professionalTitle.trim() && <p>{data.personal.professionalTitle.trim()}</p>}
        </div>
        <TemplateContact data={data} className="template-contact" />
      </header>
      <OrderedTemplateSections data={data} cvLanguage={cvLanguage} order={settings.sectionOrder} />
    </article>
  )
}
