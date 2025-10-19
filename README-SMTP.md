npm install

# SendGrid Email Setup for Portfolio Contact Form

This project now uses [SendGrid](https://sendgrid.com/) for email delivery. This is much simpler and does **not** require Google Cloud Console or OAuth2 setup.

## Quick steps
1. [Sign up for SendGrid](https://sendgrid.com/) (free tier available).
2. Create a new API Key in the SendGrid dashboard.
3. Copy your API key and set it in your `.env` file as `SENDGRID_API_KEY`.
4. Set your sender and recipient email addresses in `.env` as `SENDER_EMAIL` and `TO_EMAIL`.
5. Deploy or run your server. The contact form will now deliver messages via SendGrid.

## Example .env

```env
SENDGRID_API_KEY=your-sendgrid-api-key
SENDER_EMAIL=you@yourdomain.com
TO_EMAIL=you@yourdomain.com
PORT=3001
```

## Testing locally
1. Install dependencies:

	npm install

2. Run the server:

	node server.js

3. Send a test request (PowerShell):

	Invoke-RestMethod -Method Post -Uri http://localhost:3001/api/email-test -Body (@{ } | ConvertTo-Json) -ContentType 'application/json'

If configured correctly, the endpoint will send a short test email to `TO_EMAIL` (or `SENDER_EMAIL` if TO_EMAIL not set) and return a JSON response with send details. If it fails, review the server console for error details.

## Troubleshooting

- If you do not receive emails, check your SendGrid dashboard for activity/errors.
- If SendGrid is not configured, messages will be logged to `messages.log` as a fallback.

Security note
- Do not commit `.env` with your credentials. Use environment variables on your deployment platform (Vercel, Netlify, Heroku, etc.).
- If you prefer, I can convert `server.js` to a serverless function suitable for your hosting provider and provide deployment steps.

Vercel deployment (recommended serverless)
- The repo now contains `api/contact.js` and `api/email-test.js` which are Vercel-compatible serverless endpoints.
- On Vercel, set the following Environment Variables in the Project Settings (do NOT commit them):
	- `GOOGLE_CLIENT_ID`
	- `GOOGLE_CLIENT_SECRET`
	- `GOOGLE_REFRESH_TOKEN`
	- `SENDER_EMAIL`
	- Optional: `TO_EMAIL`

Deployment steps (quick):
1) Install Vercel CLI and log in:
```bash
npm i -g vercel
vercel login
```
2) Deploy from this project folder:
```bash
vercel --prod
```
3) In Vercel Dashboard > Project > Settings > Environment Variables, add the variables above (use the Production environment for production deploys).

Notes about logs and fallback storage
- The serverless `/api/contact` will attempt to send via Gmail when credentials are configured. If not configured it appends to `messages.log` — however, Vercel's filesystem is ephemeral. That means `messages.log` will not survive deployments and may not be suitable for long-term storage. For persistence use a database (e.g., Supabase, FaunaDB, DynamoDB) or an external storage bucket.

If you'd like, I can:
- Add a small helper to write messages to a simple table in Supabase (quick and free for small projects), or
- Replace the fallback with a call to an external API you control.
