import { useState, type ChangeEvent, type CSSProperties } from 'react'
import { translations, type TranslationKey } from '../i18n/translations'
import { useCV } from '../state/useCV'
import { getTemplateDefinition, templateList } from '../templates/registry'
import { accentPalette, isAccessibleAccentColor } from '../templates/colors'
import { createLocalPhoto, getPhotoErrorKey } from '../templates/photo'
import type { DocumentSection, HeaderVariant, SeparatorStyle, TemplateId } from '../types/cv'

const documentSectionLabels: Record<DocumentSection, TranslationKey> = {
  summary: 'professionalSummary',
  experience: 'experience',
  education: 'education',
  skills: 'skills',
  projects: 'projects',
}

const headerLabels: Record<HeaderVariant, TranslationKey> = {
  centered: 'headerCentered',
  compact: 'headerCompact',
  split: 'headerSplit',
  stacked: 'headerStacked',
}

const separatorLabels: Record<SeparatorStyle, TranslationKey> = {
  line: 'line',
  quiet: 'quiet',
  accent: 'accent',
}

const templateDescriptionKeys: Record<TemplateId, TranslationKey> = {
  'harvard-classic': 'harvardDescription',
  'minimal-professional': 'minimalDescription',
  'creative-portfolio': 'creativeDescription',
}

function SettingSelect({
  id,
  label,
  value,
  options,
  optionLabels,
  onChange,
}: {
  id: string
  label: string
  value: string
  options: string[]
  optionLabels: Record<string, string>
  onChange: (value: string) => void
}) {
  return (
    <label className="setting-control" htmlFor={id}>
      <span>{label}</span>
      <select id={id} value={value} onChange={(event) => onChange(event.target.value)}>
        {options.map((option) => <option key={option} value={option}>{optionLabels[option] ?? option}</option>)}
      </select>
    </label>
  )
}

export function DesignEditor() {
  const { state, dispatch } = useCV()
  const [photoMessage, setPhotoMessage] = useState('')
  const [accentMessage, setAccentMessage] = useState('')
  const t = translations[state.uiLanguage]
  const definition = getTemplateDefinition(state.presentation.templateId)
  const customSettings = state.presentation.templateId === 'minimal-professional' || state.presentation.templateId === 'creative-portfolio'
    ? state.presentation.settings
    : null

  function changeTemplate(templateId: TemplateId) {
    if (state.presentation.templateId === 'creative-portfolio' && state.presentation.settings.photo && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(state.presentation.settings.photo.objectUrl)
    }
    setAccentMessage('')
    setPhotoMessage('')
    dispatch({ type: 'set-template', templateId })
  }

  function changeAccent(value: string) {
    if (!isAccessibleAccentColor(value)) {
      setAccentMessage(t.invalidAccent)
      return
    }
    setAccentMessage('')
    dispatch({ type: 'set-accent-color', value })
  }

  async function changePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    try {
      const photo = await createLocalPhoto(file)
      if (state.presentation.templateId !== 'creative-portfolio') {
        if (typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(photo.objectUrl)
        return
      }
      if (state.presentation.templateId === 'creative-portfolio' && state.presentation.settings.photo && typeof URL.revokeObjectURL === 'function') {
        URL.revokeObjectURL(state.presentation.settings.photo.objectUrl)
      }
      setPhotoMessage('')
      dispatch({ type: 'set-photo', photo })
    } catch (error) {
      const errorKey = getPhotoErrorKey(error)
      setPhotoMessage(errorKey === 'type' ? t.photoErrorType : errorKey === 'size' ? t.photoErrorSize : t.photoErrorInvalid)
    }
  }

  function removePhoto() {
    if (state.presentation.templateId === 'creative-portfolio' && state.presentation.settings.photo && typeof URL.revokeObjectURL === 'function') {
      URL.revokeObjectURL(state.presentation.settings.photo.objectUrl)
    }
    dispatch({ type: 'remove-photo' })
    setPhotoMessage('')
  }

  const description = t[templateDescriptionKeys[definition.id]]
  const atsLabel = definition.atsCompatibility === 'high' ? t.atsHigh : t.atsMedium
  const cardStyle = (templateId: TemplateId): CSSProperties => ({ '--card-accent': getTemplateDefinition(templateId).defaultPresentation.templateId === 'creative-portfolio' ? '#97412d' : '#176b59' } as CSSProperties)

  return (
    <section className="design-section" aria-labelledby="editor-panel-title">
      <div className="design-intro">
        <p className="section-lead">{t.designTitle}</p>
        <p>{t.templateDescription}</p>
      </div>

      <div className="template-picker">
        <p className="control-heading">{t.templates}</p>
        <div className="template-options" role="list">
          {templateList.map((template) => (
            <button
              key={template.id}
              type="button"
              className={`template-option ${template.id === state.presentation.templateId ? 'active' : ''}`}
              aria-pressed={template.id === state.presentation.templateId}
              onClick={() => changeTemplate(template.id)}
            >
              <span className="template-swatch" style={cardStyle(template.id)} aria-hidden="true">
                <span /> <span /> <span />
              </span>
              <span className="template-option-copy">
                <strong>{template.name}</strong>
                <small>{template.description[state.uiLanguage]}</small>
              </span>
              <span className="template-ats">{t.atsCompatibility}: {template.atsCompatibility === 'high' ? t.atsHigh : t.atsMedium}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="format-panel" aria-labelledby="format-heading">
        <p id="format-heading" className="control-heading">{t.format}</p>
        <p className="format-description">{description}</p>
        <p className="ats-note"><span>{t.atsCompatibility}: {atsLabel}</span>{definition.atsCompatibility === 'medium' && <span>{t.creativeAtsNote}</span>}</p>

        {definition.capabilities.accentColor && state.presentation.templateId !== 'harvard-classic' && (
          <div className="accent-setting">
            <span className="setting-label">{t.accentColor}</span>
            <div className="accent-controls">
              <div className="accent-palette" aria-label={t.accentColor}>
                {accentPalette.map((color) => (
                  <button
                    key={color.value}
                    type="button"
                    className={`accent-swatch ${customSettings?.accentColor === color.value ? 'active' : ''}`}
                    style={{ backgroundColor: color.value }}
                    aria-label={color.name}
                    aria-pressed={customSettings?.accentColor === color.value}
                    onClick={() => changeAccent(color.value)}
                  />
                ))}
              </div>
              <label className="custom-color-control" htmlFor="accent-color">
                <span>{t.customAccent}</span>
                <input id="accent-color" type="color" value={customSettings?.accentColor ?? '#176b59'} onChange={(event) => changeAccent(event.target.value)} />
              </label>
            </div>
            {accentMessage && <span className="setting-message" role="alert">{accentMessage}</span>}
          </div>
        )}

        {state.presentation.templateId === 'harvard-classic' ? (
          <p className="format-note">{t.harvardNote}</p>
        ) : (
          <>
            <div className="settings-grid">
              <SettingSelect id="header-variant" label={t.header} value={state.presentation.settings.headerVariant} options={definition.capabilities.headerVariants} optionLabels={Object.fromEntries(definition.capabilities.headerVariants.map((option) => [option, t[headerLabels[option]]]))} onChange={(value) => dispatch({ type: 'set-header-variant', value: value as HeaderVariant })} />
              <SettingSelect id="density" label={t.density} value={state.presentation.settings.density} options={definition.capabilities.densities} optionLabels={{ comfortable: t.comfortable, compact: t.compact }} onChange={(value) => dispatch({ type: 'set-density', value: value as 'comfortable' | 'compact' })} />
              <SettingSelect id="separator-style" label={t.separators} value={state.presentation.settings.separatorStyle} options={definition.capabilities.separatorStyles} optionLabels={Object.fromEntries(definition.capabilities.separatorStyles.map((option) => [option, t[separatorLabels[option]]]))} onChange={(value) => dispatch({ type: 'set-separator-style', value: value as SeparatorStyle })} />
            </div>

            {state.presentation.templateId === 'creative-portfolio' && (
              <div className="photo-setting">
                <span className="setting-label">{t.photo}</span>
                {state.presentation.settings.photo && <img className="photo-thumb" src={state.presentation.settings.photo.objectUrl} alt={t.profilePhoto} />}
                <label className="file-control" htmlFor="profile-photo">
                  <span>{state.presentation.settings.photo ? t.replacePhoto : t.choosePhoto}</span>
                  <input id="profile-photo" type="file" accept="image/jpeg,image/png,image/webp" onChange={changePhoto} />
                </label>
                {state.presentation.settings.photo && <button type="button" className="remove-photo" onClick={removePhoto}>{t.removePhoto}</button>}
                <small>{t.photoHint}</small>
                {photoMessage && <span className="setting-message" role="alert">{photoMessage}</span>}
              </div>
            )}

            {definition.capabilities.sectionReordering && (
              <div className="order-setting">
                <span className="setting-label">{t.sectionOrder}</span>
                <ol>
                  {customSettings?.sectionOrder.map((section, index) => (
                    <li key={section}>
                      <span>{t[documentSectionLabels[section]]}</span>
                      <span className="order-actions">
                        <button type="button" disabled={index === 0} aria-label={`${t.moveUp}: ${t[documentSectionLabels[section]]}`} onClick={() => dispatch({ type: 'move-document-section', section, direction: 'up' })}>{t.moveUp}</button>
                        <button type="button" disabled={index === customSettings.sectionOrder.length - 1} aria-label={`${t.moveDown}: ${t[documentSectionLabels[section]]}`} onClick={() => dispatch({ type: 'move-document-section', section, direction: 'down' })}>{t.moveDown}</button>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  )
}
