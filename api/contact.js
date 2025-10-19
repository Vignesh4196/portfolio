
import sgMail from '@sendgrid/mail'
import fs from 'fs'
import path from 'path'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' })
  try {
    const { name, email, message } = req.body || {}
    const payload = { name, email, message, date: new Date().toISOString() }
    const TO_EMAIL = process.env.TO_EMAIL || 'you@example.com'
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY
    const SENDER_EMAIL = process.env.SENDER_EMAIL || TO_EMAIL

    if (SENDGRID_API_KEY) {
      try {
        sgMail.setApiKey(SENDGRID_API_KEY)
        const msg = {
          to: TO_EMAIL,
          from: SENDER_EMAIL,
          subject: `Portfolio Contact from ${name} <${email}>`,
          text: `${message}\n\nFrom: ${name} <${email}>`
        }
        await sgMail.send(msg)
        return res.status(200).json({ ok: true, sent: true })
      } catch (sgErr) {
        console.error('SendGrid send error', sgErr)
      }
    }

    // fallback to log (note: Vercel ephemeral filesystem won't persist between deployments)
    const logFile = path.resolve('./messages.log')
    const human = `---\nTime: ${payload.date}\nName: ${payload.name}\nEmail: ${payload.email}\nMessage:\n${payload.message}\n---\n`;
    fs.appendFileSync(logFile, human)
    return res.status(200).json({ ok: true, stored: true })
  } catch (err) {
    console.error('contact error', err)
    return res.status(500).json({ ok: false, error: String(err) })
  }
}
