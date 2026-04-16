import { useState, useEffect } from 'react'
import MeetingCard from './MeetingCard'
import CreateMeeting from './CreateMeeting'
import './App.css'

export default function App() {
  const [meetings, setMeetings] = useState([
    {
      id: 1,
      title: 'Team Standup',
      date: '2024-04-20',
      time: '10:00 AM',
      attendees: 8,
      location: 'Conference Room A',
      description: 'Daily team sync-up to discuss progress and blockers.',
      status: 'scheduled',
      googleCalendarId: null
    },
    {
      id: 2,
      title: 'Client Presentation',
      date: '2024-04-22',
      time: '2:00 PM',
      attendees: 12,
      location: 'Virtual - Zoom',
      description: 'Quarterly results presentation to key stakeholders.',
      status: 'scheduled',
      googleCalendarId: null
    },
    {
      id: 3,
      title: '1:1 Review',
      date: '2024-04-21',
      time: '3:30 PM',
      attendees: 2,
      location: 'Office - Room 201',
      description: 'Performance review and career development discussion.',
      status: 'completed',
      googleCalendarId: null
    }
  ])

  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [isGoogleLinked, setIsGoogleLinked] = useState(false)

  // Load Google link status from localStorage
  useEffect(() => {
    const savedGoogleLinkStatus = localStorage.getItem('isGoogleLinked')
    if (savedGoogleLinkStatus === 'true') {
      setIsGoogleLinked(true)
    }
  }, [])

  // Save Google link status to localStorage
  useEffect(() => {
    localStorage.setItem('isGoogleLinked', isGoogleLinked)
  }, [isGoogleLinked])

  const handleDelete = (meetingId) => {
    if (window.confirm('Are you sure you want to delete this meeting?')) {
      setMeetings(meetings.filter(meeting => meeting.id !== meetingId))
    }
  }

  const handleEdit = (meetingId) => {
    setEditingId(editingId === meetingId ? null : meetingId)
    alert(`Edit functionality for meeting ${meetingId}. (This is a demo)`)
  }

  const handleMeetingCreated = (newMeeting) => {
    setMeetings([newMeeting, ...meetings])
  }

  const handleGoogleLinkChange = (isLinked) => {
    setIsGoogleLinked(isLinked)
  }

  const filteredMeetings = meetings.filter(meeting => {
    if (filter === 'all') return true
    return meeting.status === filter
  })

  const upcomingCount = meetings.filter(m => m.status === 'scheduled').length
  const completedCount = meetings.filter(m => m.status === 'completed').length

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📅 Meeting Scheduler</h1>
        <p className="subtitle">Organize and manage your meetings efficiently</p>
      </header>

      <CreateMeeting
        onMeetingCreated={handleMeetingCreated}
        isGoogleLinked={isGoogleLinked}
        onGoogleLinkChange={handleGoogleLinkChange}
      />

      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-number">{upcomingCount}</div>
          <div className="stat-label">Upcoming Meetings</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{completedCount}</div>
          <div className="stat-label">Completed Meetings</div>
        </div>
        <div className="stat-card">
          <div className="stat-number">{meetings.length}</div>
          <div className="stat-label">Total Meetings</div>
        </div>
      </div>

      <div className="filter-container">
        <button
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => setFilter('all')}
        >
          All Meetings
        </button>
        <button
          className={`filter-btn ${filter === 'scheduled' ? 'active' : ''}`}
          onClick={() => setFilter('scheduled')}
        >
          Upcoming
        </button>
        <button
          className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
          onClick={() => setFilter('completed')}
        >
          Completed
        </button>
      </div>

      <div className="meetings-container">
        {filteredMeetings.length > 0 ? (
          filteredMeetings.map(meeting => (
            <MeetingCard
              key={meeting.id}
              meeting={meeting}
              onDelete={handleDelete}
              onEdit={handleEdit}
            />
          ))
        ) : (
          <div className="no-meetings">
            <p>No meetings found for this filter.</p>
          </div>
        )}
      </div>
    </div>
  )
}
