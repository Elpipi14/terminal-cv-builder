import type { CSSProperties, ReactNode } from 'react'
import { translations } from '../i18n/translations'
import type { CVData, Language } from '../types/cv'
import {
  formatDateRange,
  getVisibleEntries,
  hasText,
  splitAchievements,
  toEmailUrl,
  toPhoneUrl,
  toWebUrl,
} from './formatters'

export interface HarvardPreviewProps {
  data: CVData
  cvLanguage: Language
  className?: string
}

const styles: Record<string, CSSProperties> = {
  document: {
    boxSizing: 'border-box',
    width: '100%',
    maxWidth: '210mm',
    minHeight: '297mm',
    margin: '0 auto',
    padding: '18mm 17mm',
    background: '#fff',
    color: '#111',
    fontFamily: 'Arial, Helvetica, sans-serif',
    fontSize: '10.5pt',
    lineHeight: 1.42,
    overflowWrap: 'anywhere',
    userSelect: 'text',
  },
  header: { textAlign: 'center', marginBottom: '18px' },
  name: { margin: 0, fontFamily: 'Georgia, Times New Roman, serif', fontSize: '23pt', lineHeight: 1.15 },
  title: { margin: '5px 0 0', fontSize: '11.5pt', fontWeight: 600 },
  contact: { margin: '8px 0 0', fontStyle: 'normal' },
  section: { marginTop: '16px' },
  heading: {
    margin: '0 0 8px',
    paddingBottom: '3px',
    borderBottom: '1px solid #222',
    fontFamily: 'Georgia, Times New Roman, serif',
    fontSize: '11pt',
    letterSpacing: '0.08em',
  },
  entry: { margin: '0 0 12px', breakInside: 'avoid', pageBreakInside: 'avoid' },
  entryHeading: { margin: 0, fontSize: '10.5pt', fontWeight: 700 },
  meta: { margin: '2px 0 0', color: '#333' },
  body: { margin: '5px 0 0', whiteSpace: 'pre-line' },
  list: { margin: '5px 0 0', paddingLeft: '20px' },
  link: { color: 'inherit', textDecoration: 'underline' },
}

function Section({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section style={styles.section}>
      <h2 style={styles.heading}>{heading}</h2>
      {children}
    </section>
  )
}

function WebLink({ value }: { value: string }) {
  const href = toWebUrl(value)
  if (!href) return <span>{value.trim()}</span>
  return <a href={href} style={styles.link} target="_blank" rel="noreferrer">{value.trim()}</a>
}

export function HarvardPreview({ data, cvLanguage, className }: HarvardPreviewProps) {
  const t = translations[cvLanguage]
  const visible = getVisibleEntries(data)
  const fullName = [data.personal.firstName, data.personal.lastName].map((part) => part.trim()).filter(hasText).join(' ')
  const contactItems: ReactNode[] = []

  if (hasText(data.contact.email)) contactItems.push(<a key="email" href={toEmailUrl(data.contact.email)} style={styles.link}>{data.contact.email.trim()}</a>)
  if (hasText(data.contact.phone)) contactItems.push(<a key="phone" href={toPhoneUrl(data.contact.phone)} style={styles.link}>{data.contact.phone.trim()}</a>)
  if (hasText(data.contact.location)) contactItems.push(<span key="location">{data.contact.location.trim()}</span>)
  if (hasText(data.contact.linkedin)) contactItems.push(<WebLink key="linkedin" value={data.contact.linkedin} />)
  if (hasText(data.contact.github)) contactItems.push(<WebLink key="github" value={data.contact.github} />)
  if (hasText(data.contact.portfolio)) contactItems.push(<WebLink key="portfolio" value={data.contact.portfolio} />)

  return (
    <article className={`${className ?? ''} harvard-document`} style={styles.document} aria-label={t.cv} lang={cvLanguage}>
      {(hasText(fullName) || hasText(data.personal.professionalTitle) || contactItems.length > 0) && (
        <header style={styles.header}>
          {hasText(fullName) && <h1 style={styles.name}>{fullName}</h1>}
          {hasText(data.personal.professionalTitle) && <p style={styles.title}>{data.personal.professionalTitle.trim()}</p>}
          {contactItems.length > 0 && (
            <address style={styles.contact}>
              {contactItems.map((item, index) => <span key={index}>{index > 0 && ' | '}{item}</span>)}
            </address>
          )}
        </header>
      )}

      {hasText(data.personal.summary) && <Section heading={t.professionalSummary}><p style={styles.body}>{data.personal.summary.trim()}</p></Section>}

      {visible.experience.length > 0 && (
        <Section heading={t.experienceHeading}>
          {visible.experience.map((entry) => {
            const achievements = splitAchievements(entry.achievements)
            const dates = formatDateRange(entry.startDate, entry.endDate, entry.current, cvLanguage)
            return (
              <article key={entry.id} style={styles.entry}>
                {(hasText(entry.role) || hasText(entry.company)) && <h3 style={styles.entryHeading}>{[entry.role.trim(), entry.company.trim()].filter(hasText).join(', ')}</h3>}
                {(hasText(entry.location) || hasText(dates)) && <p style={styles.meta}>{[entry.location.trim(), dates].filter(hasText).join(' | ')}</p>}
                {hasText(entry.description) && <p style={styles.body}>{entry.description.trim()}</p>}
                {achievements.length > 0 && <ul style={styles.list}>{achievements.map((achievement, index) => <li key={index}>{achievement}</li>)}</ul>}
              </article>
            )
          })}
        </Section>
      )}

      {visible.education.length > 0 && (
        <Section heading={t.educationHeading}>
          {visible.education.map((entry) => {
            const dates = formatDateRange(entry.startDate, entry.endDate, false, cvLanguage)
            return (
              <article key={entry.id} style={styles.entry}>
                {(hasText(entry.degree) || hasText(entry.institution)) && <h3 style={styles.entryHeading}>{[entry.degree.trim(), entry.institution.trim()].filter(hasText).join(', ')}</h3>}
                {(hasText(entry.location) || hasText(dates)) && <p style={styles.meta}>{[entry.location.trim(), dates].filter(hasText).join(' | ')}</p>}
                {hasText(entry.details) && <p style={styles.body}>{entry.details.trim()}</p>}
              </article>
            )
          })}
        </Section>
      )}

      {visible.skills.length > 0 && <Section heading={t.skillsHeading}><p style={styles.body}>{visible.skills.join(' | ')}</p></Section>}

      {visible.projects.length > 0 && (
        <Section heading={t.projectsHeading}>
          {visible.projects.map((project) => (
            <article key={project.id} style={styles.entry}>
              {hasText(project.name) && <h3 style={styles.entryHeading}>{project.name.trim()}</h3>}
              {hasText(project.description) && <p style={styles.body}>{project.description.trim()}</p>}
              {hasText(project.technologies) && <p style={styles.meta}><strong>{t.technologies}:</strong> {project.technologies.trim()}</p>}
              {hasText(project.link) && <p style={styles.meta}><strong>{t.link}:</strong> <WebLink value={project.link} /></p>}
              {hasText(project.repository) && <p style={styles.meta}><strong>{t.repository}:</strong> <WebLink value={project.repository} /></p>}
            </article>
          ))}
        </Section>
      )}
    </article>
  )
}

export default HarvardPreview
