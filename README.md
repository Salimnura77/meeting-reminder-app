<<<<<<< HEAD
# Meeting Scheduler - React Project

A simple React application for managing and scheduling meetings. The project demonstrates the use of React components, props, state management, and event handlers.

## Features

- 📅 **Meeting Cards**: Display meetings in an organized card layout
- 🗂️ **Filter Meetings**: Filter between all meetings, upcoming, and completed meetings
- 📊 **Statistics**: Quick overview of meeting counts
- ✏️ **Edit Meetings**: Edit button for meeting modifications
- 🗑️ **Delete Meetings**: Remove meetings with confirmation
- ➕ **Create Meetings**: Simple form to create new meetings
- 🔗 **Google Calendar Sync**: Link to Google Calendar and automatically sync meetings
- 📨 **Send Invitations**: Add attendee emails to automatically send Google Calendar invitations
- 📱 **Responsive Design**: Works seamlessly on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful gradient design with smooth animations

## Technologies Used

- **React 18.3**: JavaScript library for building user interfaces
- **Vite**: Next-generation frontend build tool
- **CSS3**: For styling and animations
- **JavaScript ES6+**: Modern JavaScript features

## Project Structure

```
src/
├── App.jsx                           # Main app component with state management
├── App.css                           # App component styles
├── MeetingCard.jsx                   # Reusable meeting card component
├── MeetingCard.css                   # Card component styles
├── CreateMeeting.jsx                 # Form component to create meetings
├── CreateMeeting.css                 # Create meeting form styles
├── createGoogleCalendarEvent.js      # Google Calendar API helper
├── main.jsx                          # React entry point
└── index.css                         # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
   ```bash
   cd "INtern demo"
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Project

Start the development server:

```bash
npm run dev
```

The application will open at `http://localhost:5173`

### Building for Production

Build the optimized production bundle:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Component Overview

### App Component (App.jsx)

The main component that:
- Manages meeting state with `useState` hook
- Handles filtering (all, scheduled, completed)
- Provides event handlers for delete and edit operations
- Manages Google Calendar connection state
- Displays statistics cards
- Renders MeetingCard and CreateMeeting components

**Key Features:**
- Event handlers: `handleDelete`, `handleEdit`, `handleMeetingCreated`, `handleGoogleLinkChange`
- State management for meetings, filters, and Google Calendar status
- localStorage persistence for Google Calendar link status
- Conditional rendering based on filter selection

### CreateMeeting Component (CreateMeeting.jsx)

A form component for creating new meetings with Google Calendar integration:
- Displays form to input meeting details (title, date, time, attendees, location, description)
- Google Calendar connection button with sign-in/sign-out functionality
- Form validation with error messages
- Success feedback when meeting is created
- Automatic meeting sync to Google Calendar when connected
- Optional attendee email input for sending calendar invitations

**Props Used:**
- `onMeetingCreated`: Callback to add new meeting to parent state
- `isGoogleLinked`: Boolean to show Google Calendar connection status
- `onGoogleLinkChange`: Callback to update Google Calendar connection status

### MeetingCard Component (MeetingCard.jsx)

A reusable component that displays individual meeting details:
- Accepts `meeting` data as props
- Accepts callback functions: `onDelete`, `onEdit`
- Formats date and time information
- Displays meeting status badge
- Interactive buttons for actions

**Props Used:**
- `meeting`: Object containing meeting details
- `onDelete`: Callback function for deletion
- `onEdit`: Callback function for editing

## Features Explained

### 1. Props Usage

Components pass data down via props:
```javascript
<MeetingCard
  meeting={meeting}
  onDelete={handleDelete}
  onEdit={handleEdit}
/>

<CreateMeeting
  onMeetingCreated={handleMeetingCreated}
  isGoogleLinked={isGoogleLinked}
  onGoogleLinkChange={handleGoogleLinkChange}
/>
```

### 2. Event Handlers

- **Delete Handler**: Confirms deletion and removes meeting from state
- **Edit Handler**: Placeholder for edit functionality
- **Create Handler**: Adds new meeting to state and syncs to Google Calendar if connected
- **Filter Handler**: Updates displayed meetings based on selection
- **Google Link Handler**: Manages Google Calendar connection status

### 3. State Management

The app manages:
- List of meetings
- Current filter selection
- Google Calendar connection status
- Editing state (for future expansion)

## Sample Meeting Data

```javascript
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
}
```

## Google Calendar Integration

### Quick Start

1. **Copy the example environment file:**
   ```bash
   cp .env.local.example .env.local
   ```

2. **Get your Google Client ID** ([Follow the setup guide](./GOOGLE_CALENDAR_SETUP.md)):
   - Create a Google Cloud Project
   - Enable Google Calendar API
   - Create OAuth 2.0 credentials
   - Copy your Client ID

3. **Update `.env.local`:**
   ```
   VITE_REACT_APP_GOOGLE_CLIENT_ID=YOUR_CLIENT_ID_HERE
   ```

4. **Restart development server:**
   ```bash
   npm run dev
   ```

5. **Connect Google Calendar:**
   - Click "🔗 Connect Google Calendar" in the Create Meeting section
   - Sign in with your Google Account
   - Create a new meeting and it will sync automatically!

### Full Setup Instructions

See [GOOGLE_CALENDAR_SETUP.md](./GOOGLE_CALENDAR_SETUP.md) for detailed step-by-step instructions including:
- Creating a Google Cloud Project
- Enabling the Calendar API
- Setting up OAuth credentials
- Configuring environment variables
- Troubleshooting common issues

## Customization

### Add New Features

1. **Add a new meeting**: Modify the initial state in `App.jsx`
2. **Change styling**: Edit the CSS files in `src/`
3. **Add more filters**: Extend the filter logic in `App.jsx`
4. **Implement edit functionality**: Complete the `handleEdit` function
5. **Google Calendar**: Meetings sync automatically when connected

### Styling Customization

The app uses CSS custom styling. Modify the color scheme by editing:
- `index.css`: Global styles and background gradient
- `App.css`: Container and layout styles
- `MeetingCard.css`: Card-specific styling

## Future Enhancements

- ✅ Add form to create new meetings (DONE)
- ✅ Google Calendar integration (DONE)
- Implement full edit functionality with form
- Add local storage persistence for meetings
- Add date/time pickers for better UX
- Implement search functionality
- Add meeting notifications/reminders
- Add calendar view showing meetings on calendar
- Backend API integration with database
- User authentication system
- Recurring meetings support
- Meeting notes and attachments

## License

This project is open source and available for learning purposes.

## Author

Created as a demonstration of React fundamentals.
=======
# meeting-reminder-app
react project. a app that helps to schedule meetings 
>>>>>>> 7764b957cc70e5e23de63c74a6aa4b87ec7c36bb
