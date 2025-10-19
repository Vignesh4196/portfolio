import express from 'express'
import fs from 'fs'
import path from 'path'
import sgMail from '@sendgrid/mail'

const app = express()
const port = process.env.PORT || 3001

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// simple POST endpoint to receive contact form submissions
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body
    const payload = { name, email, message, date: new Date().toISOString() }
    const TO_EMAIL = process.env.TO_EMAIL || 'vigneshms9962@gmail.com'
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
        return res.json({ ok: true, sent: true })
      } catch (sgErr) {
        console.error('SendGrid send error', sgErr)
        // fall back to logging so messages aren't lost
      }
    }

    // Otherwise persist to a simple messages.log file for manual retrieval
    const logFile = path.resolve('./messages.log')
    const human = `---\nTime: ${payload.date}\nName: ${payload.name}\nEmail: ${payload.email}\nMessage:\n${payload.message}\n---\n`;
    fs.appendFileSync(logFile, human)
    return res.json({ ok: true, stored: true })

  } catch (err) {
    console.error('contact error', err)
    res.status(500).json({ ok: false, error: String(err) })
  }
})

// health check
app.get('/health', (req, res) => {
  res.json({ ok: true, time: new Date().toISOString() })
})

// quick SendGrid test endpoint: POST /api/email-test { to?, subject?, text? }
app.post('/api/email-test', async (req, res) => {
  try {
    const to = req.body.to || process.env.TO_EMAIL || process.env.SENDER_EMAIL
    const subject = req.body.subject || 'Portfolio SendGrid API Test'
    const text = req.body.text || `Test message from contact server at ${new Date().toISOString()}`
    const SENDGRID_API_KEY = process.env.SENDGRID_API_KEY
    const SENDER_EMAIL = process.env.SENDER_EMAIL || to

    if (SENDGRID_API_KEY) {
      try {
        sgMail.setApiKey(SENDGRID_API_KEY)
        const msg = {
          to,
          from: SENDER_EMAIL,
          subject,
          text
        }
        await sgMail.send(msg)
        return res.json({ ok: true, sent: true })
      } catch (sgErr) {
        console.error('SendGrid test error', sgErr)
        return res.status(500).json({ ok: false, error: String(sgErr) })
      }
    }
    return res.status(400).json({ ok: false, error: 'SendGrid API key not configured' })
  } catch (err) {
    console.error('email-test error', err)
    return res.status(500).json({ ok: false, error: String(err) })
  }
})

app.listen(port, () => console.log(`Contact server listening on ${port}`))
