import { describe, expect, it } from 'vitest'
import { contrastAgainstWhite, isAccessibleAccentColor } from './colors'
import { createDefaultPresentation, templateList } from './registry'

describe('template registry', () => {
  it('registers three templates with independent defaults', () => {
    expect(templateList.map((template) => template.id)).toEqual(['harvard-classic', 'minimal-professional', 'creative-portfolio'])
    expect(createDefaultPresentation('harvard-classic').templateId).toBe('harvard-classic')
    expect(createDefaultPresentation('minimal-professional').templateId).toBe('minimal-professional')
    expect(createDefaultPresentation('creative-portfolio').templateId).toBe('creative-portfolio')
  })

  it('validates custom accents against the white document', () => {
    expect(isAccessibleAccentColor('#176b59')).toBe(true)
    expect(isAccessibleAccentColor('#ffffff')).toBe(false)
    expect(contrastAgainstWhite('#176b59')).toBeGreaterThanOrEqual(4.5)
  })
})
