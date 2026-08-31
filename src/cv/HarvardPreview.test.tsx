import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { HarvardPreview } from './HarvardPreview'
import type { CVData } from '../types/cv'

const previewCV: CVData = {
  personal: { firstName: 'Persona', lastName: 'Ficticia', professionalTitle: '', summary: 'Resumen ficticio' },
  contact: { email: '', phone: '', location: '', linkedin: '', github: 'github.example.test/persona-ficticia', portfolio: '' },
  experience: [],
  education: [],
  skills: [],
  projects: [],
}

describe('HarvardPreview', () => {
  it('uses CV-language labels and omits empty optional sections', () => {
    render(<HarvardPreview data={previewCV} cvLanguage="en" />)

    expect(screen.getByText('PROFESSIONAL SUMMARY')).toBeInTheDocument()
    expect(screen.queryByText('EXPERIENCE')).not.toBeInTheDocument()
    expect(screen.getByLabelText('CV')).toHaveAttribute('lang', 'en')
  })

  it('opens web links separately to preserve in-memory editor state', () => {
    render(<HarvardPreview data={previewCV} cvLanguage="es" />)
    const link = screen.getByRole('link', { name: 'github.example.test/persona-ficticia' })

    expect(link).toHaveAttribute('target', '_blank')
    expect(link).toHaveAttribute('rel', 'noreferrer')
  })
})
