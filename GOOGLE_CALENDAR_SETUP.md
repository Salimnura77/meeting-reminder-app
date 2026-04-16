# 🔗 Google Calendar Integration Setup Guide

## Overview
This guide helps you set up Google Calendar integration to sync meetings from your React app directly to your Google Calendar.

## Prerequisites
- Google Account
- Google Cloud Project (free)
- Basic understanding of environment variables

## Step 1: Create a Google Cloud Project

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Click the project dropdown at the top
3. Click "NEW PROJECT"
4. Enter a project name (e.g., "Meeting Scheduler")
5. Click "CREATE"
6. Wait for the project to be created, then select it

## Step 2: Enable Google Calendar API

1. In the Cloud Console, search for "Google Calendar API"
2. Click on "Google Calendar API"
3. Click the "ENABLE" button
4. You should see a notification confirming it's enabled

## Step 3: Create OAuth 2.0 Credentials

1. Go to [Google Cloud Console APIs & Services](https://console.cloud.google.com/apis/credentials)
2. Click "CREATE CREDENTIALS" → "OAuth client ID"
3. If prompted, configure the OAuth consent screen:
   - Click "CONFIGURE CONSENT SCREEN"
   - Select "External" as the user type
   - Click "CREATE"
   - Fill in the required fields:
     - **App name**: "Meeting Scheduler"
     - **User support email**: Your email
     - **Developer contact**: Your email
   - Click "ADD OR REMOVE SCOPES"
   - Search for and add these scopes:
     - `https://www.googleapis.com/auth/calendar.events`
     - `https://www.googleapis.com/auth/calendar`
   - Click "UPDATE"
   - Click "SAVE AND CONTINUE" through the remaining screens

4. Back on the Credentials page, click "CREATE CREDENTIALS" → "OAuth client ID"
5. Select "Web application"
6. Under "Authorized JavaScript origins", add:
   - `http://localhost:5173` (for development)
   - Your production domain (when deployed)
7. Click "CREATE"
8. Click to reveal your credentials and **copy your Client ID**

## Step 4: Set Up Environment Variables

1. In your project root, create a `.env.local` file:

```bash
VITE_REACT_APP_GOOGLE_CLIENT_ID=YOUR_CLIENT_ID_HERE
```

2. Replace `YOUR_CLIENT_ID_HERE` with the Client ID from Step 3
3. Save the file

## Step 5: Update Google Calendar API Helper

Edit the `src/createGoogleCalendarEvent.js` file and update these lines:

```javascript
const CLIENT_ID = import.meta.env.VITE_REACT_APP_GOOGLE_CLIENT_ID || 'YOUR_GOOGLE_CLIENT_ID';
```

## Step 6: Restart Development Server

1. Stop your development server (Ctrl+C)
2. Restart it:
   ```bash
   npm run dev
   ```

## Step 7: Test Google Calendar Integration

1. Open your app at `http://localhost:5173`
2. Click the "🔗 Connect Google Calendar" button
3. A new window will appear asking you to sign in to Google
4. Review permissions and click "Allow"
5. The button should now show "🔗 Disconnect Google Calendar"
6. Create a new meeting and select a date/time
7. The meeting should appear in your Google Calendar!

## Troubleshooting

### "Invalid Client ID"
- Double-check that your Client ID is correctly copied in `.env.local`
- Make sure you're using `VITE_REACT_APP_GOOGLE_CLIENT_ID` prefix (not `REACT_APP_`)

### "Redirect URI mismatch"
- Ensure `http://localhost:5173` is added in your Google Cloud credentials
- If using a different port, update both the credentials and `.env.local`

### Connection button doesn't work
- Check browser console (F12) for error messages
- Ensure Google Calendar API is enabled in Google Cloud Console
- Clear browser cache and try again

### Meetings don't appear in Google Calendar
- Make sure you've connected to Google Calendar first
- Check that the date/time format is correct
- Verify the meeting has a title and location

## Production Deployment

When deploying to production:

1. Update your Google Cloud credentials:
   - Add your production domain in "Authorized JavaScript origins"
   - Example: `https://yourdomain.com`

2. Create a `.env.local` file in your production environment with:
   ```
   VITE_REACT_APP_GOOGLE_CLIENT_ID=YOUR_PRODUCTION_CLIENT_ID
   ```

3. Build the project:
   ```bash
   npm run build
   ```

## Security Notes

⚠️ **Important:**
- Never commit `.env.local` to version control (it's in `.gitignore`)
- Always use OAuth for authentication, never hardcode credentials
- The Client ID can be shared (it's not a secret), but keep it in environment variables anyway
- For backend implementation, use a Client Secret which should never be exposed

## Features

✅ Sync meetings to Google Calendar
✅ Automatic attendee email inclusion
✅ Event time zone support
✅ Send calendar invitations to attendees
✅ View calendar status in app

## Next Steps

- Add attendee email input when creating meetings
- Enable meeting sync check when adding attendees
- Implement meeting editing with Google Calendar sync
- Add calendar view in the app
- Set up reminders and notifications

## Support Resources

- [Google Calendar API Documentation](https://developers.google.com/calendar/api)
- [Google OAuth 2.0 Documentation](https://developers.google.com/identity/protocols/oauth2)
- [Google Cloud Console](https://console.cloud.google.com/)
