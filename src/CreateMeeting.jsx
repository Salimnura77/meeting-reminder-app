import { useState } from 'react'
import { createGoogleCalendarEvent, isGoogleSignedIn, handleGoogleSignIn, handleGoogleSignOut, initializeCalendarAPI } from './createGoogleCalendarEvent'
import './CreateMeeting.css'

export default function CreateMeeting({ onMeetingCreated, isGoogleLinked, onGoogleLinkChange }) {
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    title: '',
    date: '',
    time: '',
    attendees: '',
    location: '',
    description: '',
    attendeeEmails: ''
  })
  const [error, setError] = useState(null)
  const [success, setSuccess] = useState(null)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    setError(null)
  }

  const validateForm = () => {
    if (!formData.title.trim()) {
      setError('Meeting title is required')
      return false
    }
    if (!formData.date) {
      setError('Date is required')
      return false
    }
    if (!formData.time) {
      setError('Time is required')
      return false
    }
    if (!formData.attendees.trim()) {
      setError('Number of attendees is required')
      return false
    }
    if (!formData.location.trim()) {
      setError('Location is required')
      return false
    }
    if (!formData.description.trim()) {
      setError('Description is required')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setSuccess(null)

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const newMeeting = {
        id: Date.now(),
        title: formData.title,
        date: formData.date,
        time: formData.time,
        attendees: parseInt(formData.attendees),
        location: formData.location,
        description: formData.description,
        status: 'scheduled',
        googleCalendarId: null,
      }

      // Try to create Google Calendar event if linked
      if (isGoogleLinked) {
        try {
          const googleEvent = await createGoogleCalendarEvent(newMeeting)
          if (googleEvent) {
            newMeeting.googleCalendarId = googleEvent.id
            setSuccess('Meeting created and added to Google Calendar! ✅')
          }
        } catch (googleError) {
          console.warn('Google Calendar sync skipped:', googleError.message)
          setSuccess('Meeting created locally (Google Calendar sync failed)')
        }
      } else {
        setSuccess('Meeting created successfully! 🎉')
      }

      onMeetingCreated(newMeeting)

      // Reset form
      setFormData({
        title: '',
        date: '',
        time: '',
        attendees: '',
        location: '',
        description: '',
        attendeeEmails: ''
      })
      setShowForm(false)
    } catch (err) {
      setError('Failed to create meeting: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleConnect = async () => {
    setLoading(true)
    try {
      await initializeCalendarAPI()
      await handleGoogleSignIn()
      onGoogleLinkChange(true)
      setSuccess('Successfully connected to Google Calendar! 🔗')
    } catch (err) {
      setError('Failed to connect Google Calendar: ' + err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleGoogleDisconnect = () => {
    handleGoogleSignOut()
    onGoogleLinkChange(false)
    setSuccess('Disconnected from Google Calendar')
  }

  return (
    <div className="create-meeting-section">
      <div className="create-header">
        <div className="header-content">
          <h2>Create New Meeting</h2>
          <p>Plan and schedule your next meeting</p>
        </div>

        <div className="google-connect-btn-group">
          {isGoogleLinked ? (
            <button
              className="google-disconnect-btn"
              onClick={handleGoogleDisconnect}
              disabled={loading}
            >
              🔗 Disconnect Google Calendar
            </button>
          ) : (
            <button
              className="google-connect-btn"
              onClick={handleGoogleConnect}
              disabled={loading}
            >
              {loading ? 'Connecting...' : '🔗 Connect Google Calendar'}
            </button>
          )}
        </div>
      </div>

      {isGoogleLinked && (
        <div className="google-status">
          ✅ Google Calendar Connected - New meetings will sync automatically
        </div>
      )}

      {error && <div className="alert alert-error">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}

      {!showForm ? (
        <button
          className="open-form-btn"
          onClick={() => setShowForm(true)}
        >
          + Create Meeting
        </button>
      ) : (
        <form className="meeting-form" onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">Meeting Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Team Standup, Client Presentation"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="date">Date *</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="time">Time *</label>
              <input
                type="time"
                id="time"
                name="time"
                value={formData.time}
                onChange={handleInputChange}
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="attendees">Number of Attendees *</label>
              <input
                type="number"
                id="attendees"
                name="attendees"
                value={formData.attendees}
                onChange={handleInputChange}
                placeholder="e.g., 5"
                min="1"
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="location">Location *</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleInputChange}
                placeholder="e.g., Conference Room A, Zoom"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="description">Description *</label>
              <textarea
                id="description"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                placeholder="Describe the purpose and agenda of this meeting"
                rows="3"
                disabled={loading}
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group full-width">
              <label htmlFor="attendeeEmails">Attendee Emails (Optional)</label>
              <input
                type="text"
                id="attendeeEmails"
                name="attendeeEmails"
                value={formData.attendeeEmails}
                onChange={handleInputChange}
                placeholder="Comma-separated emails: john@example.com, jane@example.com"
                disabled={loading}
              />
              <small>Leave blank if not syncing to Google Calendar</small>
            </div>
          </div>

          <div className="form-actions">
            <button
              type="submit"
              className="btn-submit"
              disabled={loading}
            >
              {loading ? '⏳ Creating...' : '✅ Create Meeting'}
            </button>
            <button
              type="button"
              className="btn-cancel"
              onClick={() => setShowForm(false)}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
