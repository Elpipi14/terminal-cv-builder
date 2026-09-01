import { lazy, Suspense, useEffect, useRef, useState, type FormEvent } from 'react'
import { CVPreview } from './cv/CVPreview'
import { translations } from './i18n/translations'
import { SectionEditor } from './sections/SectionEditor'
import { useCV } from './state/useCV'
import { calculateProgress } from './state/cvReducer'
import type { Language, Section } from './types/cv'

const navigation: Section[] = ['about', 'experience', 'education', 'skills', 'projects', 'contact', 'design', 'cv', 'help']
const commands: Record<string, Section> = {
  '/about': 'about',
  '/experience': 'experience',
  '/education': 'education',
  '/skills': 'skills',
  '/projects': 'projects',
  '/contact': 'contact',
  '/design': 'design',
  '/cv': 'cv',
  '/help': 'help',
}

const CVPdfDownload = lazy(async () => {
  const module = await import('./cv/TemplatePdf')
  return { default: module.CVPdfDownload }
})

function LanguageControl({ id, label, value, onChange }: { id: string; label: string; value: Language; onChange: (language: Language) => void }) {
  return (
    <label className="language-control" htmlFor={id}>
      <span>{label}</span>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value as Language)}>
        <option value="es">ES</option>
        <option value="en">EN</option>
      </select>
    </label>
  )
}

function App() {
  const { state, dispatch } = useCV()
  const [command, setCommand] = useState('')
  const [commandMessage, setCommandMessage] = useState('')
  const editorPanelRef = useRef<HTMLElement>(null)
  const previewPanelRef = useRef<HTMLElement>(null)
  const previousSection = useRef(state.activeSection)
  const t = translations[state.uiLanguage]
  const progress = calculateProgress(state)

  useEffect(() => {
    document.documentElement.lang = state.uiLanguage
  }, [state.uiLanguage])

  useEffect(() => {
    if (previousSection.current === state.activeSection) return
    previousSection.current = state.activeSection
    const target = state.activeSection === 'cv' ? previewPanelRef.current : editorPanelRef.current
    target?.focus()
  }, [state.activeSection])

  function navigate(section: Section) {
    dispatch({ type: 'navigate', section })
    setCommandMessage('')
  }

  function runCommand(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const section = commands[command.trim().toLocaleLowerCase()]
    if (!section) {
      setCommandMessage(t.unknownCommand)
      return
    }
    navigate(section)
    setCommand('')
  }

  const previewVisible = state.mobilePreview

  function closeMobilePreview() {
    dispatch({ type: 'navigate', section: state.lastEditorSection })
    requestAnimationFrame(() => editorPanelRef.current?.focus())
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#workspace">{t.skipToEditor}</a>
      <header className="app-header">
        <div>
          <h1><span aria-hidden="true">~/</span>{t.appName}</h1>
          <p className="privacy-note"><span aria-hidden="true">[local-only]</span> {t.privacy}</p>
        </div>
        <div className="language-group">
          <LanguageControl id="ui-language" label={t.uiLanguage} value={state.uiLanguage} onChange={(language) => dispatch({ type: 'set-ui-language', language })} />
          <LanguageControl id="cv-language" label={t.cvLanguage} value={state.cvLanguage} onChange={(language) => dispatch({ type: 'set-cv-language', language })} />
        </div>
      </header>

      <nav className="section-nav" aria-label={t.appName}>
        {navigation.map((section) => (
          <button
            key={section}
            type="button"
            className={state.activeSection === section ? 'active' : ''}
            aria-current={state.activeSection === section ? 'page' : undefined}
            onClick={() => navigate(section)}
          >
            <span className="nav-prompt" aria-hidden="true">{state.activeSection === section ? '>' : '/'}</span>
            <span>{t[section]}</span>
          </button>
        ))}
      </nav>

      <div className="status-row">
        <div className="progress-copy">
          <span>{t.status}</span>
          <progress value={progress} max="100" aria-label={`${t.status}: ${progress}%`}>{progress}%</progress>
          <strong>{progress}%</strong>
        </div>
        <form className="command-bar" onSubmit={runCommand}>
          <label htmlFor="command-input">{t.commandLabel}</label>
          <div className="command-input-wrap">
            <span aria-hidden="true">$</span>
            <input
              id="command-input"
              aria-describedby="command-hint"
              value={command}
              placeholder={t.commandPlaceholder}
              autoComplete="off"
              spellCheck="false"
              onChange={(event) => setCommand(event.target.value)}
            />
            <button type="submit">Enter</button>
          </div>
          <span id="command-hint" className="sr-only">{t.commandHint}</span>
          <p className="command-message" aria-live="polite">{commandMessage}</p>
        </form>
      </div>

      <main id="workspace" className={`workspace ${previewVisible ? 'mobile-show-preview' : ''}`} tabIndex={-1}>
        <section ref={editorPanelRef} className="editor-panel" aria-labelledby="editor-panel-title" tabIndex={-1}>
          <div className="panel-title">
            <span className="panel-index" aria-hidden="true">01</span>
            <h2 id="editor-panel-title"><span aria-hidden="true">~/cv/</span>{state.activeSection === 'cv' ? t.cv : t[state.activeSection]}</h2>
          </div>
          {state.activeSection === 'cv' ? (
            <div className="cv-ready">
              <p>{t.privacy}</p>
            </div>
          ) : <SectionEditor />}
        </section>

        <aside ref={previewPanelRef} className="preview-panel" aria-labelledby="preview-panel-title" tabIndex={-1}>
          <div className="panel-title preview-title">
            <span className="panel-index" aria-hidden="true">02</span>
            <h2 id="preview-panel-title"><span aria-hidden="true">~/cv/</span>{t.preview}</h2>
            {state.activeSection === 'cv' && (
              <span className="pdf-status" aria-live="polite">
                <Suspense fallback={<span>{t.preparingPdf}</span>}>
                   <CVPdfDownload data={state.data} presentation={state.presentation} cvLanguage={state.cvLanguage} uiLanguage={state.uiLanguage} className="primary-action" />
                </Suspense>
              </span>
            )}
            <button type="button" className="mobile-back" onClick={closeMobilePreview}>{t.editor}</button>
          </div>
          <div className="paper-frame">
            <CVPreview data={state.data} presentation={state.presentation} cvLanguage={state.cvLanguage} className="cv-preview" />
          </div>
        </aside>
      </main>

      <footer>
        <span>NO LOGIN</span><span>NO CLOUD</span><span>NO TRACKING</span><span>YOUR DATA, YOUR CV</span>
      </footer>
    </div>
  )
}

export default App
