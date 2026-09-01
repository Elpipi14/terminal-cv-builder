import type { CSSProperties } from 'react'
import { translations } from '../i18n/translations'
import type { CVData, CVPresentation, Language } from '../types/cv'
import { TemplateContact, OrderedTemplateSections } from './TemplateContent'

export function CreativePreview({ data, cvLanguage, presentation, className }: { data: CVData; cvLanguage: Language; presentation: Extract<CVPresentation, { templateId: 'creative-portfolio' }>; className?: string }) {
  const t = translations[cvLanguage]
  const { settings } = presentation
  const style = { '--template-accent': settings.accentColor } as CSSProperties
  const fullName = [data.personal.firstName, data.personal.lastName].map((part) => part.trim()).filter(Boolean).join(' ')

  return (
    <article className={`template-preview creative-preview density-${settings.density} separator-${settings.separatorStyle} ${className ?? ''}`} data-template="creative-portfolio" style={style} aria-label={t.cv} lang={cvLanguage}>
      <header className={`creative-header header-${settings.headerVariant}`}>
        {settings.photo && <img className="creative-photo" src={settings.photo.objectUrl} alt={t.profilePhoto} />}
        <div className="creative-identity">
          {fullName && <h1>{fullName}</h1>}
          {data.personal.professionalTitle.trim() && <p>{data.personal.professionalTitle.trim()}</p>}
          <TemplateContact data={data} className="template-contact" />
        </div>
      </header>
      <div className="creative-content">
        <OrderedTemplateSections data={data} cvLanguage={cvLanguage} order={settings.sectionOrder} />
      </div>
    </article>
  )
}
