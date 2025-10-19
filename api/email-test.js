
import sgMail from '@sendgrid/mail'

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false, error: 'Method not allowed' })
  try {
    const to = req.body?.to || process.env.TO_EMAIL || process.env.SENDER_EMAIL
    const subject = req.body?.subject || 'Portfolio SendGrid API Test'
    const text = req.body?.text || `Test message from contact server at ${new Date().toISOString()}`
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
        return res.status(200).json({ ok: true, sent: true })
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
}
