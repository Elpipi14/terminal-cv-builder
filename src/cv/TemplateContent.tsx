import { Fragment, type ReactNode } from 'react'
import { translations } from '../i18n/translations'
import type { CVData, DocumentSection, Language } from '../types/cv'
import {
  formatDateRange,
  getVisibleEntries,
  hasText,
  splitAchievements,
  toEmailUrl,
  toPhoneUrl,
  toWebUrl,
} from './formatters'

function WebLink({ value }: { value: string }) {
  const href = toWebUrl(value)
  if (!href) return <span>{value.trim()}</span>
  return <a href={href} target="_blank" rel="noreferrer">{value.trim()}</a>
}

export function TemplateContact({ data, className = '' }: { data: CVData; className?: string }) {
  const contactItems: ReactNode[] = []
  if (hasText(data.contact.email)) contactItems.push(<a key="email" href={toEmailUrl(data.contact.email)}>{data.contact.email.trim()}</a>)
  if (hasText(data.contact.phone)) contactItems.push(<a key="phone" href={toPhoneUrl(data.contact.phone)}>{data.contact.phone.trim()}</a>)
  if (hasText(data.contact.location)) contactItems.push(<span key="location">{data.contact.location.trim()}</span>)
  if (hasText(data.contact.linkedin)) contactItems.push(<WebLink key="linkedin" value={data.contact.linkedin} />)
  if (hasText(data.contact.github)) contactItems.push(<WebLink key="github" value={data.contact.github} />)
  if (hasText(data.contact.portfolio)) contactItems.push(<WebLink key="portfolio" value={data.contact.portfolio} />)
  if (contactItems.length === 0) return null

  return <address className={className}>{contactItems.map((item, index) => <Fragment key={index}>{index > 0 && <span aria-hidden="true"> · </span>}{item}</Fragment>)}</address>
}

export function OrderedTemplateSections({ data, cvLanguage, order }: { data: CVData; cvLanguage: Language; order: DocumentSection[] }) {
  const t = translations[cvLanguage]
  const visible = getVisibleEntries(data)
  const sections: Record<DocumentSection, () => ReactNode> = {
    summary: () => hasText(data.personal.summary) ? <section className="template-section"><h2>{t.professionalSummary}</h2><p>{data.personal.summary.trim()}</p></section> : null,
    experience: () => visible.experience.length > 0 ? (
      <section className="template-section"><h2>{t.experienceHeading}</h2>{visible.experience.map((entry) => {
        const dates = formatDateRange(entry.startDate, entry.endDate, entry.current, cvLanguage)
        const achievements = splitAchievements(entry.achievements)
        return <article className="template-entry" key={entry.id}>
          {(hasText(entry.role) || hasText(entry.company)) && <h3>{[entry.role.trim(), entry.company.trim()].filter(hasText).join(', ')}</h3>}
          {(hasText(entry.location) || hasText(dates)) && <p className="template-meta">{[entry.location.trim(), dates].filter(hasText).join(' | ')}</p>}
          {hasText(entry.description) && <p>{entry.description.trim()}</p>}
          {achievements.length > 0 && <ul>{achievements.map((achievement, index) => <li key={index}>{achievement}</li>)}</ul>}
        </article>
      })}</section>
    ) : null,
    education: () => visible.education.length > 0 ? (
      <section className="template-section"><h2>{t.educationHeading}</h2>{visible.education.map((entry) => {
        const dates = formatDateRange(entry.startDate, entry.endDate, false, cvLanguage)
        return <article className="template-entry" key={entry.id}>
          {(hasText(entry.degree) || hasText(entry.institution)) && <h3>{[entry.degree.trim(), entry.institution.trim()].filter(hasText).join(', ')}</h3>}
          {(hasText(entry.location) || hasText(dates)) && <p className="template-meta">{[entry.location.trim(), dates].filter(hasText).join(' | ')}</p>}
          {hasText(entry.details) && <p>{entry.details.trim()}</p>}
        </article>
      })}</section>
    ) : null,
    skills: () => visible.skills.length > 0 ? <section className="template-section"><h2>{t.skillsHeading}</h2><p>{visible.skills.join(' · ')}</p></section> : null,
    projects: () => visible.projects.length > 0 ? (
      <section className="template-section"><h2>{t.projectsHeading}</h2>{visible.projects.map((project) => <article className="template-entry" key={project.id}>
        {hasText(project.name) && <h3>{project.name.trim()}</h3>}
        {hasText(project.description) && <p>{project.description.trim()}</p>}
        {hasText(project.technologies) && <p className="template-meta"><strong>{t.technologies}:</strong> {project.technologies.trim()}</p>}
        {hasText(project.link) && <p className="template-meta"><strong>{t.link}:</strong> <WebLink value={project.link} /></p>}
        {hasText(project.repository) && <p className="template-meta"><strong>{t.repository}:</strong> <WebLink value={project.repository} /></p>}
      </article>)}</section>
    ) : null,
  }

  return <>{order.map((section) => <Fragment key={section}>{sections[section]()}</Fragment>)}</>
}
