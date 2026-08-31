import { describe, expect, it } from 'vitest'
import { formatDateRange, getPdfFilename, splitAchievements, toWebUrl } from './formatters'

describe('CV formatters', () => {
  it('formats dates in the selected document language', () => {
    expect(formatDateRange('2025-01', '', true, 'en')).toContain('Present')
    expect(formatDateRange('2025-01', '', true, 'es')).toContain('Actualidad')
  })

  it('splits achievements without inventing content', () => {
    expect(splitAchievements('Primer logro\n\nSegundo logro')).toEqual(['Primer logro', 'Segundo logro'])
  })

  it('creates safe local filenames and web links', () => {
    expect(getPdfFilename({ firstName: 'Persona', lastName: 'Ficticia', professionalTitle: '', summary: '' })).toBe('persona-ficticia-cv.pdf')
    expect(toWebUrl('example.test')).toBe('https://example.test/')
    expect(toWebUrl('not a valid url')).toBe('')
  })
})
