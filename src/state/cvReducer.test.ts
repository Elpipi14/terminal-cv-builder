import { describe, expect, it } from 'vitest'
import { calculateProgress, cvReducer, initialState } from './cvReducer'

describe('cvReducer', () => {
  it('preserves CV data when navigating', () => {
    const withName = cvReducer(initialState, { type: 'update-personal', field: 'firstName', value: 'Ficticia' })
    const navigated = cvReducer(withName, { type: 'navigate', section: 'experience' })

    expect(navigated.activeSection).toBe('experience')
    expect(navigated.data.personal.firstName).toBe('Ficticia')
  })

  it('changes presentation without changing CV data', () => {
    const withName = cvReducer(initialState, { type: 'update-personal', field: 'firstName', value: 'Ficticia' })
    const minimal = cvReducer(withName, { type: 'set-template', templateId: 'minimal-professional' })
    const creative = cvReducer(minimal, { type: 'set-template', templateId: 'creative-portfolio' })

    expect(minimal.presentation.templateId).toBe('minimal-professional')
    expect(creative.presentation.templateId).toBe('creative-portfolio')
    expect(creative.data).toEqual(withName.data)
  })

  it('accepts only accessible custom accents and reorders document sections', () => {
    const minimal = cvReducer(initialState, { type: 'set-template', templateId: 'minimal-professional' })
    const unchanged = cvReducer(minimal, { type: 'set-accent-color', value: '#ffffff' })
    const colored = cvReducer(minimal, { type: 'set-accent-color', value: '#24557a' })
    const reordered = cvReducer(colored, { type: 'move-document-section', section: 'experience', direction: 'up' })

    expect(unchanged.presentation).toEqual(minimal.presentation)
    expect(colored.presentation.templateId === 'minimal-professional' && colored.presentation.settings.accentColor).toBe('#24557a')
    expect(reordered.presentation.templateId === 'minimal-professional' && reordered.presentation.settings.sectionOrder.slice(0, 2)).toEqual(['experience', 'summary'])
  })

  it('does not accept photo presentation state on unsupported templates', () => {
    const photo = { file: new File(['fictional'], 'profile.png', { type: 'image/png' }), objectUrl: 'blob:fictional-photo' }
    const harvard = cvReducer(initialState, { type: 'set-photo', photo })
    const creative = cvReducer(initialState, { type: 'set-template', templateId: 'creative-portfolio' })
    const withPhoto = cvReducer(creative, { type: 'set-photo', photo })
    const minimal = cvReducer(withPhoto, { type: 'set-template', templateId: 'minimal-professional' })

    expect(harvard.presentation.templateId).toBe('harvard-classic')
    expect(withPhoto.presentation.templateId === 'creative-portfolio' && withPhoto.presentation.settings.photo?.objectUrl).toBe('blob:fictional-photo')
    expect(minimal.presentation.templateId).toBe('minimal-professional')
  })

  it('ignores empty and duplicate skills', () => {
    const once = cvReducer(initialState, { type: 'add-skill', skill: { id: 'skill-1', name: 'TypeScript' } })
    const duplicate = cvReducer(once, { type: 'add-skill', skill: { id: 'skill-2', name: 'typescript' } })
    const empty = cvReducer(duplicate, { type: 'add-skill', skill: { id: 'skill-3', name: '   ' } })

    expect(empty.data.skills).toEqual([{ id: 'skill-1', name: 'TypeScript' }])
  })

  it('preserves a skill draft across navigation and removes skills by stable id', () => {
    const withDraft = cvReducer(initialState, { type: 'set-skill-draft', value: 'Accesibilidad' })
    const navigated = cvReducer(withDraft, { type: 'navigate', section: 'contact' })
    const first = cvReducer(navigated, { type: 'add-skill', skill: { id: 'skill-first', name: 'Accesibilidad' } })
    const second = cvReducer(first, { type: 'add-skill', skill: { id: 'skill-second', name: 'TypeScript' } })
    const removed = cvReducer(second, { type: 'remove-skill', id: 'skill-first' })

    expect(navigated.skillDraft).toBe('Accesibilidad')
    expect(removed.data.skills).toEqual([{ id: 'skill-second', name: 'TypeScript' }])
  })

  it('calculates optional progress without blocking incomplete CVs', () => {
    const state = cvReducer(initialState, { type: 'update-personal', field: 'firstName', value: 'Ficticia' })
    expect(calculateProgress(initialState)).toBe(0)
    expect(calculateProgress(state)).toBe(11)
  })

  it('does not count blank repeated entries as completed', () => {
    const state = cvReducer(initialState, {
      type: 'add-experience',
      entry: { id: 'experience-empty', company: '', role: '', location: '', startDate: '', endDate: '', current: false, description: '', achievements: '' },
    })

    expect(calculateProgress(state)).toBe(0)
  })

  it('does not count whitespace-only fields as completed', () => {
    const state = cvReducer(initialState, { type: 'update-personal', field: 'firstName', value: '   ' })
    expect(calculateProgress(state)).toBe(0)
  })

  it('can mark an experience current without discarding its end date', () => {
    const withEntry = cvReducer(initialState, {
      type: 'add-experience',
      entry: { id: 'experience-fictional', company: 'Empresa Ficticia', role: 'Rol', location: '', startDate: '', endDate: '2026-01', current: false, description: '', achievements: '' },
    })
    const current = cvReducer(withEntry, { type: 'update-experience', id: 'experience-fictional', patch: { current: true } })

    expect(current.data.experience[0]?.endDate).toBe('2026-01')
  })
})
