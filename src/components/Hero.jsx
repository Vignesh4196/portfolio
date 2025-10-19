import React from 'react'
import useTypedText from '../hooks/useTypedText'
import useReveal from '../hooks/useReveal'

export default function Hero() {
  useReveal('.reveal-hero')
  const { text, blink } = useTypedText(['Designer', 'Developer', ], 100)

  return (
    <section className="hero reveal reveal-hero">
      {/* decorative animated gradient background (purely visual) */}
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-grid">
        <div className="intro">
          <h1>Hi, I'm Vignesh</h1>
          <h2 className="typed">{text}<span className={`cursor ${blink ? 'on' : ''}`} /></h2>
          <p className="lead">Creative developer building delightful web experiences — UI, animations, and full-stack projects.</p>
          <div className="hero-ctas">
            <a className="btn primary" href="#projects">View Work</a>
            <a className="btn ghost" href="#contact">Hire Me</a>
          </div>
        </div>
        <div className="visual">
          <div className="card-visual">
            <div className="glow" />
            <img src="/hero-screenshot.svg" alt="project preview" />
          </div>
        </div>
      </div>
    </section>
  )
}
