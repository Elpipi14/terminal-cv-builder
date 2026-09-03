import { useState, type FormEvent, type HTMLInputTypeAttribute } from 'react'
import { translations } from '../i18n/translations'
import { createLocalId } from '../state/createId'
import { useCV } from '../state/useCV'
import { DesignEditor } from './DesignEditor'

interface FieldProps {
  id: string
  label: string
  value: string
  onChange: (value: string) => void
  type?: HTMLInputTypeAttribute
  multiline?: boolean
  disabled?: boolean
}

function Field({ id, label, value, onChange, type = 'text', multiline = false, disabled = false }: FieldProps) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {multiline ? (
        <textarea id={id} value={value} disabled={disabled} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input id={id} type={type} value={value} disabled={disabled} onChange={(event) => onChange(event.target.value)} />
      )}
    </div>
  )
}

export function SectionEditor() {
  const { state, dispatch } = useCV()
  const [skillMessage, setSkillMessage] = useState('')
  const t = translations[state.uiLanguage]
  const { activeSection, data } = state

  function addSkill(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = state.skillDraft.trim()
    if (!name) return
    if (data.skills.some((item) => item.name.toLocaleLowerCase() === name.toLocaleLowerCase())) {
      setSkillMessage(t.duplicateSkill)
      return
    }
    dispatch({ type: 'add-skill', skill: { id: createLocalId('skill'), name } })
    setSkillMessage('')
  }

  function focusField(id: string) {
    requestAnimationFrame(() => document.getElementById(id)?.focus())
  }

  function addExperience() {
    const id = createLocalId('experience')
    dispatch({ type: 'add-experience', entry: { id, company: '', role: '', location: '', startDate: '', endDate: '', current: false, description: '', achievements: '' } })
    focusField(`experience-${id}-company`)
  }

  function addEducation() {
    const id = createLocalId('education')
    dispatch({ type: 'add-education', entry: { id, institution: '', degree: '', location: '', startDate: '', endDate: '', details: '' } })
    focusField(`education-${id}-institution`)
  }

  function addProject() {
    const id = createLocalId('project')
    dispatch({ type: 'add-project', entry: { id, name: '', description: '', technologies: '', link: '', repository: '' } })
    focusField(`project-${id}-name`)
  }

  if (activeSection === 'cv') return null
  if (activeSection === 'design') return <DesignEditor />

  if (activeSection === 'about') {
    return (
      <section aria-labelledby="editor-panel-title">
        <Field id="first-name" label={t.firstName} value={data.personal.firstName} onChange={(value) => dispatch({ type: 'update-personal', field: 'firstName', value })} />
        <Field id="last-name" label={t.lastName} value={data.personal.lastName} onChange={(value) => dispatch({ type: 'update-personal', field: 'lastName', value })} />
        <Field id="professional-title" label={t.professionalTitle} value={data.personal.professionalTitle} onChange={(value) => dispatch({ type: 'update-personal', field: 'professionalTitle', value })} />
        <Field id="summary" label={t.summary} value={data.personal.summary} multiline onChange={(value) => dispatch({ type: 'update-personal', field: 'summary', value })} />
      </section>
    )
  }

  if (activeSection === 'contact') {
    return (
      <section aria-labelledby="editor-panel-title">
        <Field id="email" type="email" label={t.email} value={data.contact.email} onChange={(value) => dispatch({ type: 'update-contact', field: 'email', value })} />
        <Field id="phone" type="tel" label={t.phone} value={data.contact.phone} onChange={(value) => dispatch({ type: 'update-contact', field: 'phone', value })} />
        <Field id="contact-location" label={t.location} value={data.contact.location} onChange={(value) => dispatch({ type: 'update-contact', field: 'location', value })} />
        <Field id="linkedin" type="url" label={t.linkedin} value={data.contact.linkedin} onChange={(value) => dispatch({ type: 'update-contact', field: 'linkedin', value })} />
        <Field id="github" type="url" label={t.github} value={data.contact.github} onChange={(value) => dispatch({ type: 'update-contact', field: 'github', value })} />
        <Field id="portfolio" type="url" label={t.portfolio} value={data.contact.portfolio} onChange={(value) => dispatch({ type: 'update-contact', field: 'portfolio', value })} />
      </section>
    )
  }

  if (activeSection === 'experience') {
    return (
      <section aria-labelledby="editor-panel-title">
        {data.experience.length === 0 && <p>{t.emptyExperience}</p>}
        {data.experience.map((entry, index) => {
          const prefix = `experience-${entry.id}`
          return (
            <fieldset key={entry.id}>
              <legend>{entry.role || entry.company || `${t.experience} ${index + 1}`}</legend>
              <Field id={`${prefix}-company`} label={t.company} value={entry.company} onChange={(value) => dispatch({ type: 'update-experience', id: entry.id, patch: { company: value } })} />
              <Field id={`${prefix}-role`} label={t.role} value={entry.role} onChange={(value) => dispatch({ type: 'update-experience', id: entry.id, patch: { role: value } })} />
              <Field id={`${prefix}-location`} label={t.location} value={entry.location} onChange={(value) => dispatch({ type: 'update-experience', id: entry.id, patch: { location: value } })} />
              <Field id={`${prefix}-start-date`} type="month" label={t.startDate} value={entry.startDate} onChange={(value) => dispatch({ type: 'update-experience', id: entry.id, patch: { startDate: value } })} />
              <Field id={`${prefix}-end-date`} type="month" label={t.endDate} value={entry.endDate} disabled={entry.current} onChange={(value) => dispatch({ type: 'update-experience', id: entry.id, patch: { endDate: value } })} />
              <div className="field checkbox-field">
                <input
                  id={`${prefix}-current`}
                  type="checkbox"
                  checked={entry.current}
                  onChange={(event) => dispatch({
                    type: 'update-experience',
                    id: entry.id,
                    patch: { current: event.target.checked },
                  })}
                />
                <label htmlFor={`${prefix}-current`}>{t.current}</label>
              </div>
              <Field id={`${prefix}-description`} label={t.description} value={entry.description} multiline onChange={(value) => dispatch({ type: 'update-experience', id: entry.id, patch: { description: value } })} />
              <Field id={`${prefix}-achievements`} label={t.achievements} value={entry.achievements} multiline onChange={(value) => dispatch({ type: 'update-experience', id: entry.id, patch: { achievements: value } })} />
              <button type="button" aria-label={`${t.remove}: ${entry.role || entry.company || `${t.experience} ${index + 1}`}`} onClick={() => {
                dispatch({ type: 'remove-experience', id: entry.id })
                focusField('add-experience')
              }}>{t.remove}</button>
            </fieldset>
          )
        })}
        <button
          type="button"
          id="add-experience"
          onClick={addExperience}
        >
          {t.addExperience}
        </button>
      </section>
    )
  }

  if (activeSection === 'education') {
    return (
      <section aria-labelledby="editor-panel-title">
        {data.education.length === 0 && <p>{t.emptyEducation}</p>}
        {data.education.map((entry, index) => {
          const prefix = `education-${entry.id}`
          return (
            <fieldset key={entry.id}>
              <legend>{entry.degree || entry.institution || `${t.education} ${index + 1}`}</legend>
              <Field id={`${prefix}-institution`} label={t.institution} value={entry.institution} onChange={(value) => dispatch({ type: 'update-education', id: entry.id, patch: { institution: value } })} />
              <Field id={`${prefix}-degree`} label={t.degree} value={entry.degree} onChange={(value) => dispatch({ type: 'update-education', id: entry.id, patch: { degree: value } })} />
              <Field id={`${prefix}-location`} label={t.location} value={entry.location} onChange={(value) => dispatch({ type: 'update-education', id: entry.id, patch: { location: value } })} />
              <Field id={`${prefix}-start-date`} type="month" label={t.startDate} value={entry.startDate} onChange={(value) => dispatch({ type: 'update-education', id: entry.id, patch: { startDate: value } })} />
              <Field id={`${prefix}-end-date`} type="month" label={t.endDate} value={entry.endDate} onChange={(value) => dispatch({ type: 'update-education', id: entry.id, patch: { endDate: value } })} />
              <Field id={`${prefix}-details`} label={t.details} value={entry.details} multiline onChange={(value) => dispatch({ type: 'update-education', id: entry.id, patch: { details: value } })} />
              <button type="button" aria-label={`${t.remove}: ${entry.degree || entry.institution || `${t.education} ${index + 1}`}`} onClick={() => {
                dispatch({ type: 'remove-education', id: entry.id })
                focusField('add-education')
              }}>{t.remove}</button>
            </fieldset>
          )
        })}
        <button
          type="button"
          id="add-education"
          onClick={addEducation}
        >
          {t.addEducation}
        </button>
      </section>
    )
  }

  if (activeSection === 'skills') {
    return (
      <section className="skills-section" aria-labelledby="editor-panel-title">
        <form onSubmit={addSkill}>
          <label htmlFor="new-skill">{t.addSkill}</label>
          <input
            id="new-skill"
            value={state.skillDraft}
            placeholder={t.skillPlaceholder}
            aria-describedby={skillMessage ? 'skill-message' : undefined}
            onChange={(event) => {
              dispatch({ type: 'set-skill-draft', value: event.target.value })
              setSkillMessage('')
            }}
          />
          <button type="submit">{t.addSkill}</button>
        </form>
        {skillMessage && <p id="skill-message" role="alert" className="form-message">{skillMessage}</p>}
        {data.skills.length === 0 && <p>{t.emptySkills}</p>}
        <ul aria-label={t.skills}>
          {data.skills.map((item) => (
            <li key={item.id}>
              <span>{item.name}</span>
              <button type="button" aria-label={`${t.remove}: ${item.name}`} onClick={() => dispatch({ type: 'remove-skill', id: item.id })}>{t.remove}</button>
            </li>
          ))}
        </ul>
      </section>
    )
  }

  if (activeSection === 'projects') {
    return (
      <section aria-labelledby="editor-panel-title">
        {data.projects.length === 0 && <p>{t.emptyProjects}</p>}
        {data.projects.map((entry, index) => {
          const prefix = `project-${entry.id}`
          return (
            <fieldset key={entry.id}>
              <legend>{entry.name || `${t.projects} ${index + 1}`}</legend>
              <Field id={`${prefix}-name`} label={t.projectName} value={entry.name} onChange={(value) => dispatch({ type: 'update-project', id: entry.id, patch: { name: value } })} />
              <Field id={`${prefix}-description`} label={t.description} value={entry.description} multiline onChange={(value) => dispatch({ type: 'update-project', id: entry.id, patch: { description: value } })} />
              <Field id={`${prefix}-technologies`} label={t.technologies} value={entry.technologies} onChange={(value) => dispatch({ type: 'update-project', id: entry.id, patch: { technologies: value } })} />
              <Field id={`${prefix}-link`} type="url" label={t.link} value={entry.link} onChange={(value) => dispatch({ type: 'update-project', id: entry.id, patch: { link: value } })} />
              <Field id={`${prefix}-repository`} type="url" label={t.repository} value={entry.repository} onChange={(value) => dispatch({ type: 'update-project', id: entry.id, patch: { repository: value } })} />
              <button type="button" aria-label={`${t.remove}: ${entry.name || `${t.projects} ${index + 1}`}`} onClick={() => {
                dispatch({ type: 'remove-project', id: entry.id })
                focusField('add-project')
              }}>{t.remove}</button>
            </fieldset>
          )
        })}
        <button
          type="button"
          id="add-project"
          onClick={addProject}
        >
          {t.addProject}
        </button>
      </section>
    )
  }

  return (
    <section className="help-section" aria-labelledby="editor-panel-title">
      <p className="section-lead">{t.helpTitle}</p>
      <p>{t.helpText}</p>
      <ul>
        {['/about', '/experience', '/skills', '/projects', '/education', '/contact', '/design', '/cv', '/help'].map((command) => (
          <li key={command}><code>{command}</code></li>
        ))}
      </ul>
    </section>
  )
}

export default SectionEditor
