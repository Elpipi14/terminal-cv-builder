import { Document, Font, Link, Page, PDFDownloadLink, StyleSheet, Text, View } from '@react-pdf/renderer'
import type { ReactNode } from 'react'
import notoSansRegular from '@fontsource/noto-sans/files/noto-sans-latin-ext-400-normal.woff?inline'
import notoSansBold from '@fontsource/noto-sans/files/noto-sans-latin-ext-700-normal.woff?inline'
import { translations } from '../i18n/translations'
import type { CVData, Language } from '../types/cv'
import {
  formatDateRange,
  getPdfFilename,
  getVisibleEntries,
  hasText,
  splitAchievements,
  toEmailUrl,
  toPhoneUrl,
  toWebUrl,
} from './formatters'

Font.register({
  family: 'Noto Sans',
  fonts: [
    { src: notoSansRegular, fontWeight: 400 },
    { src: notoSansBold, fontWeight: 700 },
  ],
})

function softWrapPdfText(value: string): string {
  return value.replace(/\S{31,}/gu, (token) => Array.from(token).map((character, index) => index > 0 && index % 30 === 0 ? `\u00AD${character}` : character).join(''))
}

export interface HarvardPdfDocumentProps {
  data: CVData
  cvLanguage: Language
}

export interface HarvardPdfDownloadProps extends HarvardPdfDocumentProps {
  uiLanguage: Language
  className?: string
}

const styles = StyleSheet.create({
  page: { paddingTop: 48, paddingRight: 48, paddingBottom: 48, paddingLeft: 48, color: '#111111', fontFamily: 'Noto Sans', fontSize: 9.5, lineHeight: 1.4 },
  header: { marginBottom: 13, textAlign: 'center' },
  name: { fontFamily: 'Noto Sans', fontWeight: 700, fontSize: 20, lineHeight: 1.15 },
  title: { marginTop: 3, fontFamily: 'Noto Sans', fontWeight: 700, fontSize: 10.5 },
  contact: { marginTop: 5, fontSize: 8.5 },
  section: { marginTop: 11 },
  sectionHeading: { marginBottom: 5, paddingBottom: 2, borderBottomWidth: 0.75, borderBottomColor: '#222222', fontFamily: 'Noto Sans', fontWeight: 700, fontSize: 10.5, letterSpacing: 0.7 },
  entry: { marginBottom: 8 },
  entryHeading: { fontFamily: 'Noto Sans', fontWeight: 700, fontSize: 9.5 },
  meta: { marginTop: 1, color: '#333333', fontSize: 8.5 },
  body: { marginTop: 3 },
  bulletRow: { flexDirection: 'row', marginTop: 2, paddingLeft: 5 },
  bullet: { width: 10 },
  bulletText: { flex: 1 },
  link: { color: '#111111', textDecoration: 'underline' },
  label: { fontFamily: 'Noto Sans', fontWeight: 700 },
})

function PdfSection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.sectionHeading} minPresenceAhead={40}>{heading}</Text>
      {children}
    </View>
  )
}

function PdfWebLink({ value }: { value: string }) {
  const href = toWebUrl(value)
  if (!href) return <Text>{softWrapPdfText(value.trim())}</Text>
  return <Link src={href} style={styles.link}>{softWrapPdfText(value.trim())}</Link>
}

export function HarvardPdfDocument({ data, cvLanguage }: HarvardPdfDocumentProps) {
  const t = translations[cvLanguage]
  const visible = getVisibleEntries(data)
  const fullName = [data.personal.firstName, data.personal.lastName].map((part) => part.trim()).filter(hasText).join(' ')
  const contacts: { text: string; href?: string }[] = []

  if (hasText(data.contact.email)) contacts.push({ text: data.contact.email.trim(), href: toEmailUrl(data.contact.email) })
  if (hasText(data.contact.phone)) contacts.push({ text: data.contact.phone.trim(), href: toPhoneUrl(data.contact.phone) })
  if (hasText(data.contact.location)) contacts.push({ text: data.contact.location.trim() })
  if (hasText(data.contact.linkedin)) contacts.push({ text: data.contact.linkedin.trim(), href: toWebUrl(data.contact.linkedin) })
  if (hasText(data.contact.github)) contacts.push({ text: data.contact.github.trim(), href: toWebUrl(data.contact.github) })
  if (hasText(data.contact.portfolio)) contacts.push({ text: data.contact.portfolio.trim(), href: toWebUrl(data.contact.portfolio) })

  return (
    <Document title={fullName ? `${fullName} - CV` : 'CV'} author={fullName || undefined} language={cvLanguage}>
      <Page size="A4" style={styles.page}>
        {(hasText(fullName) || hasText(data.personal.professionalTitle) || contacts.length > 0) && (
          <View style={styles.header}>
             {hasText(fullName) && <Text style={styles.name}>{softWrapPdfText(fullName)}</Text>}
             {hasText(data.personal.professionalTitle) && <Text style={styles.title}>{softWrapPdfText(data.personal.professionalTitle.trim())}</Text>}
            {contacts.length > 0 && (
              <Text style={styles.contact}>
                {contacts.map((contact, index) => (
                  <Text key={`${contact.text}-${index}`}>
                    {index > 0 ? ' | ' : ''}
                     {contact.href ? <Link src={contact.href} style={styles.link}>{softWrapPdfText(contact.text)}</Link> : softWrapPdfText(contact.text)}
                  </Text>
                ))}
              </Text>
            )}
          </View>
        )}

        {hasText(data.personal.summary) && <PdfSection heading={t.professionalSummary}><Text>{softWrapPdfText(data.personal.summary.trim())}</Text></PdfSection>}

        {visible.experience.length > 0 && (
          <PdfSection heading={t.experienceHeading}>
            {visible.experience.map((entry) => {
              const dates = formatDateRange(entry.startDate, entry.endDate, entry.current, cvLanguage)
              const achievements = splitAchievements(entry.achievements)
              return (
                <View key={entry.id} style={styles.entry}>
                  <View minPresenceAhead={24}>
                    {(hasText(entry.role) || hasText(entry.company)) && <Text style={styles.entryHeading}>{softWrapPdfText([entry.role.trim(), entry.company.trim()].filter(hasText).join(', '))}</Text>}
                    {(hasText(entry.location) || hasText(dates)) && <Text style={styles.meta}>{softWrapPdfText([entry.location.trim(), dates].filter(hasText).join(' | '))}</Text>}
                  </View>
                  {hasText(entry.description) && <Text style={styles.body}>{softWrapPdfText(entry.description.trim())}</Text>}
                  {achievements.map((achievement, index) => <View key={index} style={styles.bulletRow}><Text style={styles.bullet}>-</Text><Text style={styles.bulletText}>{softWrapPdfText(achievement)}</Text></View>)}
                </View>
              )
            })}
          </PdfSection>
        )}

        {visible.education.length > 0 && (
          <PdfSection heading={t.educationHeading}>
            {visible.education.map((entry) => {
              const dates = formatDateRange(entry.startDate, entry.endDate, false, cvLanguage)
              return (
                <View key={entry.id} style={styles.entry}>
                  <View minPresenceAhead={24}>
                    {(hasText(entry.degree) || hasText(entry.institution)) && <Text style={styles.entryHeading}>{softWrapPdfText([entry.degree.trim(), entry.institution.trim()].filter(hasText).join(', '))}</Text>}
                    {(hasText(entry.location) || hasText(dates)) && <Text style={styles.meta}>{softWrapPdfText([entry.location.trim(), dates].filter(hasText).join(' | '))}</Text>}
                  </View>
                  {hasText(entry.details) && <Text style={styles.body}>{softWrapPdfText(entry.details.trim())}</Text>}
                </View>
              )
            })}
          </PdfSection>
        )}

        {visible.skills.length > 0 && <PdfSection heading={t.skillsHeading}><Text>{softWrapPdfText(visible.skills.join(' | '))}</Text></PdfSection>}

        {visible.projects.length > 0 && (
          <PdfSection heading={t.projectsHeading}>
            {visible.projects.map((project) => (
              <View key={project.id} style={styles.entry}>
                <View minPresenceAhead={24}>
                  {hasText(project.name) && <Text style={styles.entryHeading}>{softWrapPdfText(project.name.trim())}</Text>}
                </View>
                {hasText(project.description) && <Text style={styles.body}>{softWrapPdfText(project.description.trim())}</Text>}
                {hasText(project.technologies) && <Text style={styles.meta}><Text style={styles.label}>{t.technologies}: </Text>{softWrapPdfText(project.technologies.trim())}</Text>}
                {hasText(project.link) && <Text style={styles.meta}><Text style={styles.label}>{t.link}: </Text><PdfWebLink value={project.link} /></Text>}
                {hasText(project.repository) && <Text style={styles.meta}><Text style={styles.label}>{t.repository}: </Text><PdfWebLink value={project.repository} /></Text>}
              </View>
            ))}
          </PdfSection>
        )}
      </Page>
    </Document>
  )
}

export function HarvardPdfDownload({ data, cvLanguage, uiLanguage, className }: HarvardPdfDownloadProps) {
  const t = translations[uiLanguage]
  return (
    <PDFDownloadLink
      className={className}
      document={<HarvardPdfDocument data={data} cvLanguage={cvLanguage} />}
      fileName={getPdfFilename(data.personal)}
    >
      {({ loading, error }) => error ? t.pdfError : loading ? t.preparingPdf : t.downloadPdf}
    </PDFDownloadLink>
  )
}

export const HarvardPdf = HarvardPdfDocument
export const HarvardPdfDownloadLink = HarvardPdfDownload

export default HarvardPdfDocument
