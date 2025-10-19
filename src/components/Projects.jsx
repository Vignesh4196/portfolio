import React, { useEffect, useState } from 'react'
import { projects as sample } from '../data/projects'
import useReveal from '../hooks/useReveal'

export default function Projects() {
  const [active, setActive] = useState(null)
  const [filter, setFilter] = useState('all')
  const [showActions, setShowActions] = useState(() => {
    try { return JSON.parse(localStorage.getItem('showProjectActions')) ?? true } catch { return true }
  })
  useReveal('.project-card')

  useEffect(() => {
    function onKey(e){ if(e.key === 'Escape') setActive(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  },[])

  // toggle revealed class on modal to trigger CSS entrance/exit animations
  useEffect(() => {
    const el = document.querySelector('.modal')
    if (!el) return
    if (active) requestAnimationFrame(() => el.classList.add('revealed'))
    else el.classList.remove('revealed')
  }, [active])

  // listen for header toggle events so project cards update immediately
  useEffect(() => {
    function onToggle(e){
      const show = !!(e && e.detail && e.detail.show)
      setShowActions(show)
    }
    window.addEventListener('projectActionsToggle', onToggle)
    return () => window.removeEventListener('projectActionsToggle', onToggle)
  },[])

  const tags = ['all', ...new Set(sample.flatMap(p => p.tags))]

  const visible = filter === 'all' ? sample : sample.filter(p => p.tags.includes(filter))

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2>Selected Projects</h2>

        {/* Project action visibility is controlled by the header toggle (stored in localStorage). */}

        <div className="filters" style={{marginBottom:12}}>
          {tags.map(t => (
            <button key={t} className={`btn ${filter===t? 'primary':''}`} onClick={() => setFilter(t)} style={{marginRight:8}}>{t}</button>
          ))}
        </div>

        <div className="projects-grid">
          {visible.map(p => (
            <article key={p.id} className="project-card reveal" tabIndex={0} onClick={() => setActive(p)} onKeyDown={e => e.key === 'Enter' && setActive(p)}>
              <div className="project-thumb" aria-hidden>
                {/* prefer video if provided (future-proof), else use image */}
                {p.video ? (
                  <video muted playsInline loop preload="metadata" className="lazy" src={p.video} />
                ) : (
                  <img loading="lazy" alt={`${p.title} snapshot`} src={p.img || '/placeholder-project.svg'} />
                )}
                <div className="project-overlay">
                  <div className="overlay-inner">
                    {showActions && (
                      <div className="overlay-btn">
                        <a className="btn" href="#contact" onClick={e => e.stopPropagation()}>Discuss</a>
                      </div>
                    )}
                    <div className="overlay-btn">
                      <a className="btn ghost" href="/resume.pdf" target="_blank" onClick={e => e.stopPropagation()}>Case Study</a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="meta">
                <h3>{p.title}</h3>
                <p className="tech">{p.tech.join(', ')}</p>
              </div>
            </article>
          ))}
        </div>

        {active && (
          <Modal active={active} onClose={() => setActive(null)} />
        )}
      </div>
    </section>
  )
}

function Modal({active, onClose}){
  const [index, setIndex] = React.useState(0)
  const gallery = active.gallery || [active.img]

  useEffect(() => {
    setIndex(0)
    function onKey(e){
      if (e.key === 'ArrowRight') setIndex(i => Math.min(i+1, gallery.length-1))
      if (e.key === 'ArrowLeft') setIndex(i => Math.max(i-1, 0))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <div className="modal" role="dialog" aria-modal="true" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div style={{display:'grid',gridTemplateColumns:'1fr 220px',gap:12}}>
          <div>
            <img src={gallery[index]} alt={`${active.title} screenshot ${index+1}`} style={{width:'100%',height:360,objectFit:'cover',borderRadius:8}} />
            <div style={{marginTop:8,display:'flex',gap:8,overflowX:'auto'}}>
              {gallery.map((g, i) => (
                <button key={g} onClick={() => setIndex(i)} aria-label={`View image ${i+1}`} style={{border: i===index ? '2px solid var(--accent2)' : '2px solid transparent',padding:0,borderRadius:6,background:'transparent'}}>
                  <img src={g} alt="" style={{width:90,height:60,objectFit:'cover',display:'block',borderRadius:6}} />
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3>{active.title}</h3>
            <p className="tech">{active.tech.join(', ')}</p>
            <p>{active.desc}</p>
            <div className="modal-actions" style={{marginTop:12}}>
              <a className="btn" href="#contact">Discuss this project</a>
              <a className="btn ghost" href="#" target="_blank">View Case Study</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
