import React, { useEffect, useState } from 'react'

export default function Header() {
  const [showActions, setShowActions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('showProjectActions')) ?? true } catch { return true }
  })

  useEffect(() => {
    localStorage.setItem('showProjectActions', JSON.stringify(showActions))
    // dispatch a custom event so other components can react immediately
    window.dispatchEvent(new CustomEvent('projectActionsToggle', { detail: { show: showActions } }))
  }, [showActions])

  return (
    <header className="site-header">
      <div style={{display:'flex',alignItems:'center',gap:12}}>
        <div className="brand">Full Stack Developer</div>
        <div style={{display:'flex',alignItems:'center',gap:8}} className="social-icons">
          <a href="https://github.com/Vignesh-M" target="_blank" rel="noreferrer" aria-label="GitHub">
            <img src="/icon-github-official.svg" alt="GitHub" width="20" />
          </a>
          <a href="https://www.linkedin.com/in/vignesh-m" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <img src="/icon-linkedin-official.svg" alt="LinkedIn" width="20" />
          </a>
        </div>
      </div>
      <nav>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#blog">Insights</a>
        <a href="#contact">Contact</a>
        <a className="resume-btn" href="/resume.pdf" target="_blank" rel="noreferrer">Resume</a>
        <label style={{marginLeft:12,display:'inline-flex',alignItems:'center',gap:8}} title="Toggle project action buttons">
          <input type="checkbox" checked={showActions} onChange={e => setShowActions(e.target.checked)} />
          <span style={{color:'var(--muted)',fontSize:'.9rem'}}>Show project actions</span>
        </label>
      </nav>
    </header>
  )
}
