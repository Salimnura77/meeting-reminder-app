import './MeetingCard.css'

export default function MeetingCard({ meeting, onDelete, onEdit }) {
  const handleDelete = () => {
    onDelete(meeting.id)
  }

  const handleEdit = () => {
    onEdit(meeting.id)
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  const formatTime = (timeString) => {
    return timeString
  }

  return (
    <div className="meeting-card">
      <div className="card-header">
        <h3 className="meeting-title">{meeting.title}</h3>
        <span className={`status ${meeting.status}`}>{meeting.status}</span>
      </div>

      <div className="card-body">
        <div className="meeting-detail">
          <span className="label">📅 Date:</span>
          <span className="value">{formatDate(meeting.date)}</span>
        </div>

        <div className="meeting-detail">
          <span className="label">⏰ Time:</span>
          <span className="value">{formatTime(meeting.time)}</span>
        </div>

        <div className="meeting-detail">
          <span className="label">👤 Attendees:</span>
          <span className="value">{meeting.attendees}</span>
        </div>

        <div className="meeting-detail">
          <span className="label">📍 Location:</span>
          <span className="value">{meeting.location}</span>
        </div>

        <div className="meeting-detail">
          <span className="label">📝 Description:</span>
          <p className="description">{meeting.description}</p>
        </div>
      </div>

      <div className="card-footer">
        <button className="btn btn-edit" onClick={handleEdit}>
          ✏️ Edit
        </button>
        <button className="btn btn-delete" onClick={handleDelete}>
          🗑️ Delete
        </button>
      </div>
    </div>
  )
}
