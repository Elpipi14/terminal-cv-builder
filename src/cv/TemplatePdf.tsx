import { Document, Image, Link, Page, PDFDownloadLink, StyleSheet, Text, View } from '@react-pdf/renderer'
import { Fragment, type ReactNode } from 'react'
import { translations } from '../i18n/translations'
import type { CVData, CVPresentation, DocumentSection, Language } from '../types/cv'
import { getVisibleEntries, hasText, splitAchievements, formatDateRange, toEmailUrl, toPhoneUrl, toWebUrl, getPdfFilename } from './formatters'
import { HarvardPdfDocument } from './HarvardPdf'

const baseStyles = StyleSheet.create({
  page: { paddingTop: 48, paddingRight: 48, paddingBottom: 48, paddingLeft: 48, color: '#17211f', fontFamily: 'Noto Sans', fontSize: 9.5, lineHeight: 1.4 },
  header: { marginBottom: 13 },
  headerCentered: { textAlign: 'center' },
  headerCompact: { flexDirection: 'row', justifyContent: 'space-between', gap: 18, borderBottomWidth: 1.5, paddingBottom: 10 },
  name: { fontFamily: 'Noto Sans', fontWeight: 700, fontSize: 20, lineHeight: 1.15 },
  title: { marginTop: 3, fontSize: 10.5, fontWeight: 700 },
  contact: { marginTop: 5, fontSize: 8.5, color: '#4a5552' },
  section: { marginTop: 11 },
  sectionHeading: { marginBottom: 5, paddingBottom: 2, borderBottomWidth: 0.75, fontFamily: 'Noto Sans', fontWeight: 700, fontSize: 10.5, letterSpacing: 0.7 },
  entry: { marginBottom: 8 },
  entryHeading: { fontFamily: 'Noto Sans', fontWeight: 700, fontSize: 9.5 },
  meta: { marginTop: 1, color: '#4a5552', fontSize: 8.5 },
  body: { marginTop: 3 },
  bulletRow: { flexDirection: 'row', marginTop: 2, paddingLeft: 5 },
  bullet: { width: 10 },
  bulletText: { flex: 1 },
  creativeHeader: { margin: -48, marginBottom: 12, paddingTop: 48, paddingRight: 48, paddingBottom: 36, paddingLeft: 42, backgroundColor: '#f0f1ec', borderLeftWidth: 7, flexDirection: 'row', alignItems: 'center', gap: 14 },
  creativeHeaderStacked: { flexDirection: 'column', textAlign: 'center', alignItems: 'center' },
  creativePhoto: { width: 78, height: 78, borderRadius: 39, objectFit: 'cover' },
  creativeContent: { paddingTop: 2 },
})

function softWrapPdfText(value: string): string {
  return value.replace(/\S{31,}/gu, (token) => Array.from(token).map((character, index) => index > 0 && index % 30 === 0 ? `\u00AD${character}` : character).join(''))
}

function PdfContact({ data }: { data: CVData }) {
  const contacts: { text: string; href?: string }[] = []
  if (hasText(data.contact.email)) contacts.push({ text: data.contact.email.trim(), href: toEmailUrl(data.contact.email) })
  if (hasText(data.contact.phone)) contacts.push({ text: data.contact.phone.trim(), href: toPhoneUrl(data.contact.phone) })
  if (hasText(data.contact.location)) contacts.push({ text: data.contact.location.trim() })
  if (hasText(data.contact.linkedin)) contacts.push({ text: data.contact.linkedin.trim(), href: toWebUrl(data.contact.linkedin) })
  if (hasText(data.contact.github)) contacts.push({ text: data.contact.github.trim(), href: toWebUrl(data.contact.github) })
  if (hasText(data.contact.portfolio)) contacts.push({ text: data.contact.portfolio.trim(), href: toWebUrl(data.contact.portfolio) })
  if (contacts.length === 0) return null

  return <Text style={baseStyles.contact}>{contacts.map((contact, index) => <Text key={`${contact.text}-${index}`}>{index > 0 ? ' | ' : ''}{contact.href ? <Link src={contact.href}>{softWrapPdfText(contact.text)}</Link> : softWrapPdfText(contact.text)}</Text>)}</Text>
}

function PdfWebLink({ value }: { value: string }) {
  const href = toWebUrl(value)
  return href ? <Link src={href}>{softWrapPdfText(value.trim())}</Link> : <Text>{softWrapPdfText(value.trim())}</Text>
}

function PdfSections({ data, cvLanguage, order, accentColor, separatorStyle, density }: { data: CVData; cvLanguage: Language; order: DocumentSection[]; accentColor: string; separatorStyle: 'quiet' | 'line' | 'accent'; density: 'comfortable' | 'compact' }) {
  const t = translations[cvLanguage]
  const visible = getVisibleEntries(data)
  const headingStyle = [baseStyles.sectionHeading, { borderBottomColor: separatorStyle === 'quiet' ? '#d3dbd8' : accentColor }]
  const entryStyle = [baseStyles.entry, density === 'compact' ? { marginBottom: 5 } : {}]
  const sectionStyle = [baseStyles.section, density === 'compact' ? { marginTop: 8 } : {}]
  const renderSection = (section: DocumentSection): ReactNode => {
    if (section === 'summary' && hasText(data.personal.summary)) return <View style={sectionStyle}><Text style={headingStyle}>{t.professionalSummary}</Text><Text>{softWrapPdfText(data.personal.summary.trim())}</Text></View>
    if (section === 'experience' && visible.experience.length > 0) return <View style={sectionStyle}><Text style={headingStyle}>{t.experienceHeading}</Text>{visible.experience.map((entry) => {
      const dates = formatDateRange(entry.startDate, entry.endDate, entry.current, cvLanguage)
      const achievements = splitAchievements(entry.achievements)
      return <View key={entry.id} style={entryStyle} wrap>
        <View minPresenceAhead={24}>
          {(hasText(entry.role) || hasText(entry.company)) && <Text style={baseStyles.entryHeading}>{softWrapPdfText([entry.role.trim(), entry.company.trim()].filter(hasText).join(', '))}</Text>}
          {(hasText(entry.location) || hasText(dates)) && <Text style={baseStyles.meta}>{softWrapPdfText([entry.location.trim(), dates].filter(hasText).join(' | '))}</Text>}
        </View>
        {hasText(entry.description) && <Text style={baseStyles.body}>{softWrapPdfText(entry.description.trim())}</Text>}
        {achievements.map((achievement, index) => <View key={index} style={baseStyles.bulletRow}><Text style={baseStyles.bullet}>-</Text><Text style={baseStyles.bulletText}>{softWrapPdfText(achievement)}</Text></View>)}
      </View>
    })}</View>
    if (section === 'education' && visible.education.length > 0) return <View style={sectionStyle}><Text style={headingStyle}>{t.educationHeading}</Text>{visible.education.map((entry) => {
      const dates = formatDateRange(entry.startDate, entry.endDate, false, cvLanguage)
      return <View key={entry.id} style={entryStyle} wrap>
        <View minPresenceAhead={24}>
          {(hasText(entry.degree) || hasText(entry.institution)) && <Text style={baseStyles.entryHeading}>{softWrapPdfText([entry.degree.trim(), entry.institution.trim()].filter(hasText).join(', '))}</Text>}
          {(hasText(entry.location) || hasText(dates)) && <Text style={baseStyles.meta}>{softWrapPdfText([entry.location.trim(), dates].filter(hasText).join(' | '))}</Text>}
        </View>
        {hasText(entry.details) && <Text style={baseStyles.body}>{softWrapPdfText(entry.details.trim())}</Text>}
      </View>
    })}</View>
    if (section === 'skills' && visible.skills.length > 0) return <View style={sectionStyle}><Text style={headingStyle}>{t.skillsHeading}</Text><Text>{softWrapPdfText(visible.skills.join(' | '))}</Text></View>
    if (section === 'projects' && visible.projects.length > 0) return <View style={sectionStyle}><Text style={headingStyle}>{t.projectsHeading}</Text>{visible.projects.map((project) => <View key={project.id} style={entryStyle} wrap>
      <View minPresenceAhead={24}>{hasText(project.name) && <Text style={baseStyles.entryHeading}>{softWrapPdfText(project.name.trim())}</Text>}</View>
      {hasText(project.description) && <Text style={baseStyles.body}>{softWrapPdfText(project.description.trim())}</Text>}
      {hasText(project.technologies) && <Text style={baseStyles.meta}><Text style={{ fontFamily: 'Noto Sans', fontWeight: 700 }}>{t.technologies}: </Text>{softWrapPdfText(project.technologies.trim())}</Text>}
      {hasText(project.link) && <Text style={baseStyles.meta}><Text style={{ fontFamily: 'Noto Sans', fontWeight: 700 }}>{t.link}: </Text><PdfWebLink value={project.link} /></Text>}
      {hasText(project.repository) && <Text style={baseStyles.meta}><Text style={{ fontFamily: 'Noto Sans', fontWeight: 700 }}>{t.repository}: </Text><PdfWebLink value={project.repository} /></Text>}
    </View>)}</View>
    return null
  }

  return <>{order.map((section) => <Fragment key={section}>{renderSection(section)}</Fragment>)}</>
}

export function MinimalPdfDocument({ data, cvLanguage, presentation }: { data: CVData; cvLanguage: Language; presentation: Extract<CVPresentation, { templateId: 'minimal-professional' }> }) {
  const { settings } = presentation
  const fullName = [data.personal.firstName, data.personal.lastName].map((part) => part.trim()).filter(hasText).join(' ')
  const headerStyle = settings.headerVariant === 'compact' ? [baseStyles.header, baseStyles.headerCompact, { borderBottomColor: settings.accentColor }] : [baseStyles.header, baseStyles.headerCentered, { borderBottomColor: settings.accentColor, borderBottomWidth: 1.5, paddingBottom: 10 }]
  return <Document title={fullName ? `${fullName} - CV` : 'CV'} author={fullName || undefined} language={cvLanguage}>
    <Page size="A4" style={baseStyles.page}>
      <View style={headerStyle}>
        <View>
          {fullName && <Text style={baseStyles.name}>{softWrapPdfText(fullName)}</Text>}
          {hasText(data.personal.professionalTitle) && <Text style={baseStyles.title}>{softWrapPdfText(data.personal.professionalTitle.trim())}</Text>}
        </View>
        {<PdfContact data={data} />}
      </View>
      <PdfSections data={data} cvLanguage={cvLanguage} order={settings.sectionOrder} accentColor={settings.accentColor} separatorStyle={settings.separatorStyle} density={settings.density} />
    </Page>
  </Document>
}

export function CreativePdfDocument({ data, cvLanguage, presentation }: { data: CVData; cvLanguage: Language; presentation: Extract<CVPresentation, { templateId: 'creative-portfolio' }> }) {
  const t = translations[cvLanguage]
  const { settings } = presentation
  const fullName = [data.personal.firstName, data.personal.lastName].map((part) => part.trim()).filter(hasText).join(' ')
  const headerStyle = settings.headerVariant === 'stacked' ? [baseStyles.creativeHeader, baseStyles.creativeHeaderStacked, { borderLeftColor: settings.accentColor }] : [baseStyles.creativeHeader, { borderLeftColor: settings.accentColor }]
  return <Document title={fullName ? `${fullName} - CV` : 'CV'} author={fullName || undefined} language={cvLanguage}>
    <Page size="A4" style={baseStyles.page}>
      <View style={headerStyle}>
        {settings.photo && <Image src={settings.photo.objectUrl} style={baseStyles.creativePhoto} />}
        <View>
          {fullName && <Text style={baseStyles.name}>{softWrapPdfText(fullName)}</Text>}
          {hasText(data.personal.professionalTitle) && <Text style={baseStyles.title}>{softWrapPdfText(data.personal.professionalTitle.trim())}</Text>}
          <PdfContact data={data} />
        </View>
      </View>
      {settings.headerVariant === 'stacked' && <Text style={{ color: settings.accentColor, textAlign: 'center', fontSize: 7 }}>{t.creativeAtsNote}</Text>}
      <View style={baseStyles.creativeContent}>
        <PdfSections data={data} cvLanguage={cvLanguage} order={settings.sectionOrder} accentColor={settings.accentColor} separatorStyle={settings.separatorStyle} density={settings.density} />
      </View>
    </Page>
  </Document>
}

export function CVPdfDocument({ data, presentation, cvLanguage }: { data: CVData; presentation: CVPresentation; cvLanguage: Language }) {
  if (presentation.templateId === 'minimal-professional') return <MinimalPdfDocument data={data} presentation={presentation} cvLanguage={cvLanguage} />
  if (presentation.templateId === 'creative-portfolio') return <CreativePdfDocument data={data} presentation={presentation} cvLanguage={cvLanguage} />
  return <HarvardPdfDocument data={data} cvLanguage={cvLanguage} />
}

export function CVPdfDownload({ data, presentation, cvLanguage, uiLanguage, className }: { data: CVData; presentation: CVPresentation; cvLanguage: Language; uiLanguage: Language; className?: string }) {
  const t = translations[uiLanguage]
  return <PDFDownloadLink className={className} document={<CVPdfDocument data={data} presentation={presentation} cvLanguage={cvLanguage} />} fileName={getPdfFilename(data.personal)}>
    {({ loading, error }) => error ? t.pdfError : loading ? t.preparingPdf : t.downloadPdf}
  </PDFDownloadLink>
}
