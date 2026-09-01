import { pdf } from '@react-pdf/renderer'
import { describe, expect, it } from 'vitest'
import { HarvardPdfDocument } from './HarvardPdf'
import { CVPdfDocument } from './TemplatePdf'
import { createDefaultPresentation } from '../templates/registry'
import type { CVData } from '../types/cv'

const fictionalCV: CVData = {
  personal: {
    firstName: 'Persona',
    lastName: 'Ficticia',
    professionalTitle: 'Profesional de prueba',
    summary: 'Contenido ficticio utilizado exclusivamente para verificar el documento.',
  },
  contact: {
    email: 'persona@example.test',
    phone: '',
    location: 'Ciudad de Prueba',
    linkedin: '',
    github: '',
    portfolio: '',
  },
  experience: [],
  education: [],
  skills: [{ id: 'skill-fictional', name: 'Habilidad ficticia' }],
  projects: [],
}

describe('Harvard PDF', () => {
  it('generates a local PDF blob', async () => {
    const blob = await pdf(<HarvardPdfDocument data={fictionalCV} cvLanguage="es" />).toBlob()

    expect(blob.type).toBe('application/pdf')
    expect(blob.size).toBeGreaterThan(500)
  })

  it('generates a PDF using the selected non-Harvard template', async () => {
    const presentation = createDefaultPresentation('minimal-professional')
    const blob = await pdf(<CVPdfDocument data={fictionalCV} presentation={presentation} cvLanguage="es" />).toBlob()

    expect(blob.type).toBe('application/pdf')
    expect(blob.size).toBeGreaterThan(500)
  })

  it('paginates an oversized experience instead of forcing it into one page', async () => {
    const longCV: CVData = {
      ...fictionalCV,
      experience: [{
        id: 'experience-long-fictional',
        company: 'Empresa Ficticia',
        role: 'Rol de prueba',
        location: 'Ciudad de Prueba',
        startDate: '2020-01',
        endDate: '',
        current: true,
        description: 'Descripcion ficticia extensa para comprobar el paginado.',
        achievements: Array.from({ length: 180 }, (_, index) => `Logro ficticio numero ${index + 1}`).join('\n'),
      }],
    }
    const blob = await pdf(<HarvardPdfDocument data={longCV} cvLanguage="es" />).toBlob()
    const source = new TextDecoder().decode(await blob.arrayBuffer())
    const pages = source.match(/\/Type\s*\/Page\b/g) ?? []

    expect(pages.length).toBeGreaterThan(1)
  })

  it('embeds a Unicode map for international names and authored content', async () => {
    const unicodeCV: CVData = {
      ...fictionalCV,
      personal: {
        ...fictionalCV.personal,
        firstName: 'José Łukasz',
        lastName: 'Șerban',
        summary: 'Experiencia internacional en España y România.',
      },
    }
    const blob = await pdf(<HarvardPdfDocument data={unicodeCV} cvLanguage="es" />).toBlob()
    const source = new TextDecoder().decode(await blob.arrayBuffer())

    expect(source).toContain('/ToUnicode')
  })

  it('wraps exceptionally long unbroken authored text across pages', async () => {
    const longTokenCV: CVData = {
      ...fictionalCV,
      personal: { ...fictionalCV.personal, summary: 'x'.repeat(12_000) },
    }
    const blob = await pdf(<HarvardPdfDocument data={longTokenCV} cvLanguage="es" />).toBlob()
    const source = new TextDecoder().decode(await blob.arrayBuffer())
    const pages = source.match(/\/Type\s*\/Page\b/g) ?? []

    expect(pages.length).toBeGreaterThan(1)
  })

  it('paginates an exceptionally long entry heading', async () => {
    const longHeadingCV: CVData = {
      ...fictionalCV,
      experience: [{
        id: 'experience-long-heading',
        company: 'Empresa Ficticia',
        role: `Rol-${'x'.repeat(12_000)}`,
        location: '',
        startDate: '',
        endDate: '',
        current: false,
        description: 'Contenido posterior ficticio.',
        achievements: '',
      }],
    }
    const blob = await pdf(<HarvardPdfDocument data={longHeadingCV} cvLanguage="es" />).toBlob()
    const source = new TextDecoder().decode(await blob.arrayBuffer())
    const pages = source.match(/\/Type\s*\/Page\b/g) ?? []

    expect(pages.length).toBeGreaterThan(1)
  })
})
