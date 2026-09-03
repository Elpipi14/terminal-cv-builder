import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import App from './App'
import { CVProvider } from './state/CVContext'

vi.mock('./cv/HarvardPdf', () => ({
  HarvardPdfDownload: () => <a href="data:application/pdf">Descargar PDF</a>,
}))

vi.mock('./cv/TemplatePdf', () => ({
  CVPdfDownload: () => <a href="data:application/pdf">Descargar PDF</a>,
}))

function renderApp() {
  return render(<CVProvider><App /></CVProvider>)
}

describe('App navigation', () => {
  it('preserves entered data between visual navigation changes', () => {
    renderApp()
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Persona Ficticia' } })
    fireEvent.click(screen.getByRole('button', { name: /Experiencia/ }))
    fireEvent.click(screen.getByRole('button', { name: /Sobre mí/ }))

    expect(screen.getByLabelText('Nombre')).toHaveValue('Persona Ficticia')
  })

  it('updates the CV preview while personal data is entered', () => {
    renderApp()
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Nombre Ficticio' } })

    const preview = screen.getByRole('article', { name: 'CV' })
    expect(within(preview).getByRole('heading', { name: 'Nombre Ficticio' })).toBeInTheDocument()
  })

  it('switches templates without losing authored content', () => {
    renderApp()
    fireEvent.change(screen.getByLabelText('Nombre'), { target: { value: 'Nombre Ficticio' } })
    fireEvent.click(screen.getByRole('button', { name: /Diseño/ }))
    fireEvent.click(screen.getByRole('button', { name: /Minimal Professional/ }))

    expect(screen.getByRole('article', { name: 'CV' })).toHaveAttribute('data-template', 'minimal-professional')
    fireEvent.click(screen.getByRole('button', { name: /Creative Portfolio/ }))
    fireEvent.click(screen.getByRole('button', { name: /Sobre mí/ }))

    expect(screen.getByLabelText('Nombre')).toHaveValue('Nombre Ficticio')
    expect(screen.getByRole('article', { name: 'CV' })).toHaveAttribute('data-template', 'creative-portfolio')
  })

  it('uses slash commands only to change the active section', () => {
    renderApp()
    const command = screen.getByLabelText('Comando de navegacion')
    fireEvent.change(command, { target: { value: '/contact' } })
    fireEvent.submit(command.closest('form')!)

    expect(screen.getByRole('heading', { name: 'Contacto' })).toBeInTheDocument()
    expect(command).toHaveValue('')
  })

  it('reports an unknown command accessibly', () => {
    renderApp()
    const command = screen.getByLabelText('Comando de navegacion')
    fireEvent.change(command, { target: { value: '/rm' } })
    fireEvent.submit(command.closest('form')!)

    expect(screen.getByText('Comando desconocido. Usa /help.')).toBeInTheDocument()
  })

  it('keeps the PDF action in the preview and can return to the mobile editor state', async () => {
    renderApp()
    fireEvent.click(screen.getByRole('button', { name: /Experiencia/ }))
    fireEvent.click(screen.getByRole('button', { name: /\bCV\b/ }))

    expect(await screen.findByRole('link', { name: 'Descargar PDF' })).toBeInTheDocument()
    const workspace = document.querySelector('main')
    expect(workspace).toHaveClass('mobile-show-preview')

    fireEvent.click(screen.getByRole('button', { name: 'Volver al editor' }))
    expect(workspace).not.toHaveClass('mobile-show-preview')
    expect(screen.getByRole('heading', { name: 'Experiencia' })).toBeInTheDocument()
    expect(document.activeElement).toHaveClass('editor-panel')
  })

  it('synchronizes the document language with the UI language', () => {
    renderApp()
    fireEvent.change(screen.getByLabelText('Interfaz'), { target: { value: 'en' } })

    expect(document.documentElement).toHaveAttribute('lang', 'en')
    expect(screen.getByText(/Private by design/)).toBeInTheDocument()
  })

  it('keeps authored content when only the CV language changes', () => {
    renderApp()
    fireEvent.change(screen.getByLabelText('Perfil profesional'), { target: { value: 'Texto original sin traducción' } })
    fireEvent.change(screen.getByLabelText('Documento'), { target: { value: 'en' } })

    expect(screen.getByText('PROFESSIONAL SUMMARY')).toBeInTheDocument()
    expect(screen.getAllByText('Texto original sin traducción')).toHaveLength(2)
    expect(screen.getByRole('button', { name: /Sobre mí/ })).toBeInTheDocument()
  })

  it('adds, edits, and removes a repeated experience', () => {
    renderApp()
    fireEvent.click(screen.getByRole('button', { name: /Experiencia/ }))
    fireEvent.click(screen.getByRole('button', { name: 'Agregar experiencia' }))
    fireEvent.change(screen.getByLabelText('Empresa'), { target: { value: 'Empresa Ficticia' } })

    expect(screen.getByDisplayValue('Empresa Ficticia')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Eliminar: Empresa Ficticia' }))
    expect(screen.queryByLabelText('Empresa')).not.toBeInTheDocument()
  })

  it('adds repeated content when randomUUID is unavailable in an insecure context', () => {
    const originalCrypto = globalThis.crypto
    let nextRandomValue = 0
    vi.stubGlobal('crypto', {
      getRandomValues(values: Uint32Array) {
        values[0] = nextRandomValue++
        values[1] = nextRandomValue++
        return values
      },
    } as unknown as Crypto)

    try {
      renderApp()
      fireEvent.click(screen.getByRole('button', { name: /Experiencia/ }))
      fireEvent.click(screen.getByRole('button', { name: 'Agregar experiencia' }))
      expect(screen.getByLabelText('Empresa')).toBeInTheDocument()

      fireEvent.click(screen.getByRole('button', { name: 'Educación' }))
      fireEvent.click(screen.getByRole('button', { name: 'Agregar estudio' }))
      expect(screen.getByLabelText('Institución')).toBeInTheDocument()

      fireEvent.click(screen.getByRole('button', { name: 'Proyectos' }))
      fireEvent.click(screen.getByRole('button', { name: 'Agregar proyecto' }))
      expect(screen.getByLabelText('Nombre del proyecto')).toBeInTheDocument()

      fireEvent.click(screen.getByRole('button', { name: 'Habilidades' }))
      const skillInput = screen.getByLabelText('Agregar habilidad')
      fireEvent.change(skillInput, { target: { value: 'Habilidad de prueba' } })
      fireEvent.submit(skillInput.closest('form')!)
      expect(within(screen.getByRole('list', { name: 'Habilidades' })).getByText('Habilidad de prueba')).toBeInTheDocument()
    } finally {
      vi.stubGlobal('crypto', originalCrypto)
    }
  })

  it('preserves an unsubmitted skill draft after section changes', () => {
    renderApp()
    fireEvent.click(screen.getByRole('button', { name: /Habilidades/ }))
    fireEvent.change(screen.getByLabelText('Agregar habilidad'), { target: { value: 'Borrador ficticio' } })
    fireEvent.click(screen.getByRole('button', { name: /Contacto/ }))
    fireEvent.click(screen.getByRole('button', { name: /Habilidades/ }))

    expect(screen.getByLabelText('Agregar habilidad')).toHaveValue('Borrador ficticio')
  })

  it('provides a focusable skip-link destination', () => {
    renderApp()
    const skipLink = screen.getByRole('link', { name: 'Saltar al editor' })
    const workspace = document.querySelector('#workspace')

    expect(skipLink).toHaveAttribute('href', '#workspace')
    expect(workspace).toHaveAttribute('tabindex', '-1')
  })

  it('supports every documented slash command', () => {
    renderApp()
    const cases = [
      ['/about', 'Sobre mí'],
      ['/experience', 'Experiencia'],
      ['/education', 'Educación'],
      ['/skills', 'Habilidades'],
      ['/projects', 'Proyectos'],
      ['/contact', 'Contacto'],
      ['/design', 'Diseño'],
      ['/cv', 'CV'],
      ['/help', 'Ayuda'],
    ] as const

    for (const [commandValue, label] of cases) {
      const command = screen.getByLabelText('Comando de navegacion')
      fireEvent.change(command, { target: { value: commandValue } })
      fireEvent.submit(command.closest('form')!)
      expect(within(screen.getByRole('navigation')).getByRole('button', { name: label })).toHaveAttribute('aria-current', 'page')
    }
  })

  it('adds, edits, and removes education and project entries', () => {
    renderApp()
    fireEvent.click(within(screen.getByRole('navigation')).getByRole('button', { name: 'Educación' }))
    fireEvent.click(screen.getByRole('button', { name: 'Agregar estudio' }))
    fireEvent.change(screen.getByLabelText('Institución'), { target: { value: 'Institución Ficticia' } })
    expect(screen.getByDisplayValue('Institución Ficticia')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Eliminar: Institución Ficticia' }))
    expect(screen.queryByLabelText('Institución')).not.toBeInTheDocument()

    fireEvent.click(within(screen.getByRole('navigation')).getByRole('button', { name: 'Proyectos' }))
    fireEvent.click(screen.getByRole('button', { name: 'Agregar proyecto' }))
    fireEvent.change(screen.getByLabelText('Nombre del proyecto'), { target: { value: 'Proyecto Ficticio' } })
    expect(screen.getByDisplayValue('Proyecto Ficticio')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Eliminar: Proyecto Ficticio' }))
    expect(screen.queryByLabelText('Nombre del proyecto')).not.toBeInTheDocument()
  })
})
