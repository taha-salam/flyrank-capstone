import { useState } from 'react'
import './SettingsForm.css'

const STORAGE_KEY = 'flyrank-settings'

const defaultSettings = {
  displayName: '',
  email: '',
  theme: 'system',
  notifications: true,
}

function loadSettings() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? { ...defaultSettings, ...JSON.parse(saved) } : defaultSettings
  } catch {
    return defaultSettings
  }
}

function SettingsForm() {
  const [settings, setSettings] = useState(loadSettings)
  const [saved, setSaved] = useState(false)

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setSettings((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    setSaved(false)
  }

  function handleSubmit(event) {
    event.preventDefault()
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    setSaved(true)
  }

  return (
    <section id="settings" className="settings">
      <h2>Settings</h2>
      <p className="settings-description">Manage your account and preferences.</p>

      <form className="settings-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="displayName">Display name</label>
          <input
            id="displayName"
            name="displayName"
            type="text"
            value={settings.displayName}
            onChange={handleChange}
            placeholder="Your name"
          />
        </div>

        <div className="form-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={settings.email}
            onChange={handleChange}
            placeholder="you@example.com"
          />
        </div>

        <div className="form-field">
          <label htmlFor="theme">Theme</label>
          <select
            id="theme"
            name="theme"
            value={settings.theme}
            onChange={handleChange}
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>

        <div className="form-field form-field-checkbox">
          <label htmlFor="notifications">
            <input
              id="notifications"
              name="notifications"
              type="checkbox"
              checked={settings.notifications}
              onChange={handleChange}
            />
            Enable email notifications
          </label>
        </div>

        <div className="form-actions">
          <button type="submit" className="settings-save">
            Save settings
          </button>
          {saved && <span className="settings-saved">Saved!</span>}
        </div>
      </form>
    </section>
  )
}

export default SettingsForm
