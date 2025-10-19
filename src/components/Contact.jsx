import React from 'react'

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="container contact-grid">
        <div>
          <h2>Contact</h2>
          <p>Based in Chennai, TN. I'm open to internships, freelance, and full-time roles.</p>
          <p><strong>Email:</strong> <a href="mailto:vigneshms9962@gmail.com">vigneshms9962@gmail.com</a></p>
          <p><strong>Phone:</strong> <a href="tel:+918428276594">+91 8428276594</a></p>
          <div className="socials">
            <a href="https://github.com/Vignesh-M" target="_blank" rel="noreferrer" aria-label="github" title="GitHub">
              <img src="/icon-github-official.svg" alt="GitHub" width="20" style={{verticalAlign:'middle',marginRight:8}}/> GitHub
            </a>
            <a href="https://www.linkedin.com/in/vignesh-m" target="_blank" rel="noreferrer" aria-label="linkedin" title="LinkedIn">
              <img src="/icon-linkedin-official.svg" alt="LinkedIn" width="20" style={{verticalAlign:'middle',marginRight:8}}/> LinkedIn
            </a>
          </div>
        </div>

        <form className="contact-form" onSubmit={async (e) => {
          e.preventDefault()
          const form = e.target
          const data = {
            name: form.name.value,
            email: form.email.value,
            message: form.message.value
          }
          try {
            const res = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
            // Try to parse JSON safely; some errors may return empty bodies
            let json = null
            try { json = await res.json() } catch (e) { json = null }

            if (res.ok) {
              form.reset()
              // Prefer server message when available
              if (json && (json.stored || json.sent)) {
                alert('Thanks — your message was received.')
              } else {
                alert('Thanks — your message was received.')
              }
            } else {
              const msg = (json && json.error) ? json.error : `Server returned ${res.status}`
              alert('There was a problem: ' + msg)
            }
          } catch (err) {
            alert('Network error: ' + String(err))
          }
        }}>
          <noscript>
            <p>Please enable JavaScript to use the form.</p>
          </noscript>
          <label>
            Your name
            <input name="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="5" required />
          </label>
          <div>
            <button className="btn primary" type="submit">Send Message</button>
          </div>
        </form>
      </div>
    </section>
  )
}
