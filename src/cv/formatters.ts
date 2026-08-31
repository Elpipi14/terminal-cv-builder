import { translations } from '../i18n/translations'
import type { CVData, Education, Experience, Language, Personal, Project } from '../types/cv'

export function hasText(value: string): boolean {
  return value.trim().length > 0
}

export function formatMonthYear(value: string, language: Language): string {
  const match = /^(\d{4})-(\d{2})$/.exec(value.trim())
  if (!match) return value.trim()

  const year = Number(match[1])
  const month = Number(match[2])
  if (month < 1 || month > 12) return value.trim()

  try {
    return new Intl.DateTimeFormat(language === 'es' ? 'es-ES' : 'en-US', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year, month - 1, 1)))
  } catch {
    return value.trim()
  }
}

export function formatDateRange(
  startDate: string,
  endDate: string,
  current: boolean,
  language: Language,
): string {
  const start = formatMonthYear(startDate, language)
  const end = current ? translations[language].present : formatMonthYear(endDate, language)
  return [start, end].filter(hasText).join(' - ')
}

export function splitAchievements(value: string): string[] {
  return value.split(/\r?\n/).map((line) => line.trim()).filter(hasText)
}

export function toWebUrl(value: string): string {
  const trimmed = value.trim()
  if (!trimmed) return ''
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
  try {
    const url = new URL(candidate)
    return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : ''
  } catch {
    return ''
  }
}

export function toEmailUrl(value: string): string {
  const trimmed = value.trim()
  return trimmed ? `mailto:${trimmed}` : ''
}

export function toPhoneUrl(value: string): string {
  const trimmed = value.trim()
  return trimmed ? `tel:${trimmed.replace(/[^+\d]/g, '')}` : ''
}

export function experienceHasContent(entry: Experience): boolean {
  return [
    entry.company,
    entry.role,
    entry.location,
    entry.startDate,
    entry.endDate,
    entry.description,
    entry.achievements,
  ].some(hasText)
}

export function educationHasContent(entry: Education): boolean {
  return [
    entry.institution,
    entry.degree,
    entry.location,
    entry.startDate,
    entry.endDate,
    entry.details,
  ].some(hasText)
}

export function projectHasContent(entry: Project): boolean {
  return [
    entry.name,
    entry.description,
    entry.technologies,
    entry.link,
    entry.repository,
  ].some(hasText)
}

export function getPdfFilename(personal: Personal): string {
  const safeName = [personal.firstName, personal.lastName]
    .map((part) => part.trim())
    .filter(hasText)
    .join('-')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .toLowerCase()

  return safeName ? `${safeName}-cv.pdf` : 'cv.pdf'
}

export function getVisibleEntries(data: CVData) {
  return {
    experience: data.experience.filter(experienceHasContent),
    education: data.education.filter(educationHasContent),
    skills: data.skills.map((skill) => skill.name.trim()).filter(hasText),
    projects: data.projects.filter(projectHasContent),
  }
}
