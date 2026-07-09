import { useMemo, useState } from 'react'
import './SettingsForm.css'

export const STORAGE_KEY = 'flyrank-settings'

export const defaultSettings = {
  displayName: '',
  email: '',
  notificationPreference: 'email',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (!saved) {
      return { ...defaultSettings }
    }
    return { ...defaultSettings, ...JSON.parse(saved) }
  } catch {
    return { ...defaultSettings }
  }
}

export function validateForm(values, passwords) {
  const errors = {}

  const displayName = values.displayName.trim()
  if (!displayName) {
    errors.displayName = 'Display name is required'
  } else if (displayName.length < 3) {
    errors.displayName = 'Must be at least 3 characters'
  } else if (displayName.length > 30) {
    errors.displayName = 'Must be at most 30 characters'
  }

  const email = values.email.trim()
  if (!email) {
    errors.email = 'Email is required'
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Enter a valid email address'
  }

  const passwordStarted =
    passwords.newPassword.length > 0 || passwords.confirmPassword.length > 0

  if (passwordStarted) {
    if (passwords.newPassword.length < 8) {
      errors.newPassword = 'Must be at least 8 characters'
    }
    if (passwords.confirmPassword !== passwords.newPassword) {
      errors.confirmPassword = 'Passwords do not match'
    }
  }

  return errors
}

function SettingsForm() {
  const [values, setValues] = useState(loadSettings)
  const [passwords, setPasswords] = useState({
    newPassword: '',
    confirmPassword: '',
  })
  const [touched, setTouched] = useState({})
  const [submitAttempted, setSubmitAttempted] = useState(false)
  const [saveSuccess, setSaveSuccess] = useState(false)
  const [saveError, setSaveError] = useState('')

  const errors = useMemo(() => validateForm(values, passwords), [values, passwords])
  const isValid = Object.keys(errors).length === 0

  function markTouched(field) {
    setTouched((prev) => ({ ...prev, [field]: true }))
  }

  function showError(field) {
    return (touched[field] || submitAttempted) && errors[field]
  }

  function handleValueChange(event) {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setSaveSuccess(false)
    setSaveError('')
  }

  function handlePasswordChange(event) {
    const { name, value } = event.target
    setPasswords((prev) => ({ ...prev, [name]: value }))
    setSaveSuccess(false)
    setSaveError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    setSubmitAttempted(true)
    setSaveSuccess(false)
    setSaveError('')

    if (!isValid) {
      return
    }

    try {
      const existing = loadSettings()
      const merged = {
        ...defaultSettings,
        ...existing,
        displayName: values.displayName.trim(),
        email: values.email.trim(),
        notificationPreference: values.notificationPreference,
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(merged))
      setSaveSuccess(true)
      setPasswords({ newPassword: '', confirmPassword: '' })
    } catch {
      setSaveError('Unable to save settings. Please try again.')
    }
  }

  return (
    <section id="settings" className="settings">
      <h2>Settings</h2>
      <p className="settings-description">Manage your account and preferences.</p>

      <form className="settings-form" onSubmit={handleSubmit} noValidate>
        <div className="form-field">
          <label htmlFor="displayName">Display name</label>
          <input
            id="displayName"
            name="displayName"
            type="text"
            required
            minLength={3}
            maxLength={30}
            value={values.displayName}
            onChange={handleValueChange}
            onBlur={() => markTouched('displayName')}
            aria-invalid={Boolean(showError('displayName'))}
            aria-describedby={
              showError('displayName') ? 'displayName-error' : undefined
            }
            placeholder="Your name"
          />
          {showError('displayName') && (
            <p id="displayName-error" className="field-error" role="alert">
              {errors.displayName}
            </p>
          )}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={values.email}
            onChange={handleValueChange}
            onBlur={() => markTouched('email')}
            aria-invalid={Boolean(showError('email'))}
            aria-describedby={showError('email') ? 'email-error' : undefined}
            placeholder="you@example.com"
            autoComplete="email"
          />
          {showError('email') && (
            <p id="email-error" className="field-error" role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <fieldset className="form-field notification-field">
          <legend>Notification preference</legend>
          <div
            className="notification-toggle"
            role="radiogroup"
            aria-label="Notification preference"
          >
            <label className="toggle-option">
              <input
                type="radio"
                name="notificationPreference"
                value="email"
                checked={values.notificationPreference === 'email'}
                onChange={handleValueChange}
              />
              <span>Email</span>
            </label>
            <label className="toggle-option">
              <input
                type="radio"
                name="notificationPreference"
                value="push"
                checked={values.notificationPreference === 'push'}
                onChange={handleValueChange}
              />
              <span>Push</span>
            </label>
          </div>
        </fieldset>

        <fieldset className="form-field password-field">
          <legend>Change password</legend>
          <p className="field-hint">Optional. Leave blank to keep your current password.</p>

          <div className="form-field">
            <label htmlFor="newPassword">New password</label>
            <input
              id="newPassword"
              name="newPassword"
              type="password"
              value={passwords.newPassword}
              onChange={handlePasswordChange}
              onBlur={() => markTouched('newPassword')}
              autoComplete="new-password"
              aria-invalid={Boolean(showError('newPassword'))}
              aria-describedby={
                showError('newPassword') ? 'newPassword-error' : undefined
              }
            />
            {showError('newPassword') && (
              <p id="newPassword-error" className="field-error" role="alert">
                {errors.newPassword}
              </p>
            )}
          </div>

          <div className="form-field">
            <label htmlFor="confirmPassword">Confirm password</label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={passwords.confirmPassword}
              onChange={handlePasswordChange}
              onBlur={() => markTouched('confirmPassword')}
              autoComplete="new-password"
              aria-invalid={Boolean(showError('confirmPassword'))}
              aria-describedby={
                showError('confirmPassword') ? 'confirmPassword-error' : undefined
              }
            />
            {showError('confirmPassword') && (
              <p id="confirmPassword-error" className="field-error" role="alert">
                {errors.confirmPassword}
              </p>
            )}
          </div>
        </fieldset>

        <div className="form-actions">
          <button type="submit" className="settings-save" disabled={!isValid}>
            Save settings
          </button>
        </div>

        <div aria-live="polite" aria-atomic="true" className="settings-status">
          {saveSuccess && 'Settings saved successfully.'}
          {saveError && <span className="field-error">{saveError}</span>}
        </div>
      </form>
    </section>
  )
}

export default SettingsForm
