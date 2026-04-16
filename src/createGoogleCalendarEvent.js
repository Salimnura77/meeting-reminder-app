// Google Calendar API Helper
const CLIENT_ID = import.meta.env.VITE_REACT_APP_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID';
const API_KEY = import.meta.env.VITE_REACT_APP_GOOGLE_API_KEY || 'YOUR_GOOGLE_API_KEY';
const SCOPES = 'https://www.googleapis.com/auth/calendar.events';

let gapi = null;
let tokenClient = null;
let googleUser = null;

// Initialize Google API
export const initializeGoogleAPI = async () => {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://accounts.google.com/gsi/client';
    script.onload = () => {
      gapi = window.google;
      resolve(gapi);
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

// Initialize Calendar API
export const initializeCalendarAPI = async () => {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://apis.google.com/js/api.js';
    script.onload = () => {
      window.gapi.load('calendar', { callback: resolve, onerror: reject });
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
};

// Handle Google Sign In
export const handleGoogleSignIn = async () => {
  await initializeGoogleAPI();

  tokenClient = google.accounts.oauth2.initTokenClient({
    client_id: CLIENT_ID,
    scope: SCOPES,
    callback: (response) => {
      if (response.error) {
        console.error('Error:', response.error);
        throw new Error(response.error);
      }
    },
  });

  // Request access token
  if (gapi.client.getToken() === null) {
    tokenClient.requestAccessToken({ prompt: 'consent' });
  } else {
    tokenClient.requestAccessToken({ prompt: '' });
  }

  return true;
};

// Check if user is signed in
export const isGoogleSignedIn = () => {
  return gapi?.client?.getToken() !== null;
};

// Sign out from Google
export const handleGoogleSignOut = () => {
  if (gapi?.client?.getToken()) {
    google.accounts.id.revoke(gapi.client.getToken().access_token, () => {
      gapi.client.setToken(null);
      googleUser = null;
    });
  }
};

// Get user email
export const getGoogleUserEmail = async () => {
  try {
    if (!gapi?.client?.getToken()) {
      return null;
    }
    
    const response = await window.gapi.client.people.people.get({
      resourceName: 'people/me',
      personFields: 'emailAddresses,names',
    });

    return response.result.emailAddresses?.[0]?.value || 'User';
  } catch (error) {
    console.error('Error fetching user:', error);
    return null;
  }
};

// Create event in Google Calendar
export const createGoogleCalendarEvent = async (meeting) => {
  try {
    if (!gapi?.client?.getToken()) {
      console.warn('Not signed in to Google Calendar');
      return null;
    }

    // Parse date and time
    const [year, month, day] = meeting.date.split('-');
    const [time, period] = meeting.time.split(' ');
    const [hours, minutes] = time.split(':');
    
    let hour = parseInt(hours);
    if (period === 'PM' && hour !== 12) hour += 12;
    if (period === 'AM' && hour === 12) hour = 0;

    const startTime = new Date(year, month - 1, day, hour, parseInt(minutes));
    const endTime = new Date(startTime.getTime() + 60 * 60 * 1000); // 1 hour meeting

    const event = {
      summary: meeting.title,
      description: meeting.description,
      start: {
        dateTime: startTime.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      end: {
        dateTime: endTime.toISOString(),
        timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      },
      location: meeting.location,
      attendees: [],
    };

    // Add attendees if available
    if (meeting.attendeeEmails && meeting.attendeeEmails.length > 0) {
      event.attendees = meeting.attendeeEmails.map(email => ({
        email: email,
      }));
    }

    const response = await window.gapi.client.calendar.events.insert({
      calendarId: 'primary',
      resource: event,
      sendUpdates: 'all',
    });

    return response.result;
  } catch (error) {
    console.error('Error creating Google Calendar event:', error);
    throw new Error('Failed to create Google Calendar event: ' + error.message);
  }
};

// Get user's calendar events
export const getGoogleCalendarEvents = async () => {
  try {
    if (!gapi?.client?.getToken()) {
      return [];
    }

    const response = await window.gapi.client.calendar.events.list({
      calendarId: 'primary',
      timeMin: new Date().toISOString(),
      showDeleted: false,
      singleEvents: true,
      orderBy: 'startTime',
    });

    return response.result.items || [];
  } catch (error) {
    console.error('Error fetching Google Calendar events:', error);
    return [];
  }
};
