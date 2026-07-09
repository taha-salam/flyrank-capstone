import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import SettingsForm, { STORAGE_KEY } from './SettingsForm'

describe('SettingsForm', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    localStorage.clear()
    vi.restoreAllMocks()
  })

  it('disables submit when required fields are invalid', () => {
    render(<SettingsForm />)

    expect(screen.getByRole('button', { name: /save settings/i })).toBeDisabled()
  })

  it('shows required field validation on blur', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.click(screen.getByLabelText(/display name/i))
    await user.tab()

    expect(await screen.findByText('Display name is required')).toBeInTheDocument()

    await user.click(screen.getByRole('textbox', { name: /^email$/i }))
    await user.tab()

    expect(await screen.findByText('Email is required')).toBeInTheDocument()
  })

  it('shows password mismatch when confirm password differs', async () => {
    const user = userEvent.setup()
    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/display name/i), 'Alex Rivera')
    await user.type(screen.getByRole('textbox', { name: /^email$/i }), 'alex@example.com')
    await user.type(screen.getByLabelText(/^new password$/i), 'password123')
    await user.type(screen.getByLabelText(/confirm password/i), 'password456')
    await user.tab()

    expect(await screen.findByText('Passwords do not match')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /save settings/i })).toBeDisabled()
  })

  it('saves valid settings to localStorage and shows confirmation', async () => {
    const user = userEvent.setup()
    const setItemSpy = vi.spyOn(Storage.prototype, 'setItem')

    render(<SettingsForm />)

    await user.type(screen.getByLabelText(/display name/i), 'Alex Rivera')
    await user.type(screen.getByRole('textbox', { name: /^email$/i }), 'alex@example.com')
    await user.click(screen.getByLabelText(/^push$/i))

    const submitButton = screen.getByRole('button', { name: /save settings/i })
    expect(submitButton).toBeEnabled()

    await user.click(submitButton)

    expect(setItemSpy).toHaveBeenCalledWith(
      STORAGE_KEY,
      JSON.stringify({
        displayName: 'Alex Rivera',
        email: 'alex@example.com',
        notificationPreference: 'push',
      }),
    )

    await waitFor(() => {
      expect(screen.getByText('Settings saved successfully.')).toBeInTheDocument()
    })

    const statusRegion = screen.getByText('Settings saved successfully.').closest('[aria-live]')
    expect(statusRegion).toHaveAttribute('aria-live', 'polite')
  })
})