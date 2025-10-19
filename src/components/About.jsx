import React from 'react'

const skills = [
  { name: 'JavaScript', level: 95 },
  { name: 'React', level: 90 },
  { name: 'HTML', level: 92 },
  { name: 'CSS & Animations', level: 88 },
  { name: 'TypeScript', level: 82 },
  { name: 'Node.js', level: 78 },
  { name: 'MongoDB', level: 75 },
  { name: 'MySQL', level: 72 }
]

const certs = [
  { title: 'Meta (Coursera) — Front-End Developer', issuer: 'Meta / Coursera' },
  { title: 'NPTEL — Python for Data Science (Elite + Silver)', issuer: 'NPTEL' },
  { title: 'Infosys Springboard — Java for Beginners', issuer: 'Infosys' }
]

const achievements = [
  { title: '750+ problems solved', desc: 'Competitive programming & algorithm practice (Skillrack)' },
  { title: 'HackIndia 2025', desc: 'Participant — team hackathon project' },
  { title: 'Smart India Hackathon', desc: 'Participant — national event' },
  { title: 'Symposium lead', desc: 'Organized Symposium on Emerging Technologies' }
]

export default function About() {
  return (
    <section id="about" className="about reveal" aria-labelledby="about-heading">
      <div className="container">
        <h2 id="about-heading">About Me</h2>
        <div className="about-grid">
          <div className="about-text">
            <h3>VIGNESH M</h3>
            <p><strong>Email:</strong> <a href="mailto:vigneshms9962@gmail.com">vigneshms9962@gmail.com</a></p>
            <p><strong>Phone:</strong> +91 8428276594</p>
            <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/vignesh-m-a08bab259">vignesh-m</a> · <strong>GitHub:</strong> <a href="https://github.com/Vignesh4196">Vignesh4196</a></p>

            <h4>Education</h4>
            <p>St. Joseph's College of Engineering — B.E. in Computer Science and Engineering</p>
            <p>Cumulative GPA: 7.06 / 10 (Up to 5th sem)</p>

            <h4>Experience</h4>
            <p><strong>Leiten Technologies Pvt Ltd — Intern</strong> (July 2025 - Aug 2025) — Employee Management System with React, .NET Core and MS SQL. JWT auth and role-based access.</p>
            <p><strong>PWC International Ltd. — Intern</strong> (Aug 2024 - Sept 2024) — Full-stack admin dashboard using React and Spring Boot; REST APIs and MongoDB integration.</p>
            <p><strong>CodSoft — Front-end Intern</strong> (June 2023 - July 2023) — Built a scientific calculator UI and logic in vanilla JS.</p>

            <a className="btn" href="/resume.pdf" target="_blank" rel="noreferrer">Download Resume (PDF)</a>
          </div>
          <aside className="skills" aria-labelledby="skills-heading">
            <h3 id="skills-heading">Technical Skills</h3>
            <div className="skills-grid" role="list">
              {skills.map(s => (
                <div key={s.name} className="skill-chip" role="listitem">
                  <div style={{display:'flex',width:'100%',justifyContent:'space-between',alignItems:'center'}}>
                    <strong>{s.name}</strong>
                    <span aria-hidden style={{fontSize:'.9rem',color:'var(--muted)'}}>{s.level}%</span>
                  </div>
                  <div className="skill-bar" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={s.level} aria-label={`${s.name} proficiency`}> 
                    <div className="skill-fill" style={{width:`${s.level}%`}} />
                  </div>
                </div>
              ))}
            </div>

            <h4 id="certs-heading" style={{marginTop:14}}>Certifications & Training</h4>
            <ul className="cert-list" aria-labelledby="certs-heading">
              {certs.map(c => (
                <li key={c.title} className="cert-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden focusable="false" style={{marginRight:8}}>
                    <path d="M12 2l2.1 4.3L19 7l-3.2 2.8L16.2 14 12 11.7 7.8 14l.4-4.2L5 7l4.9-.7L12 2z" fill="url(#g)" />
                    <defs>
                      <linearGradient id="g" x1="0" x2="1">
                        <stop offset="0" stopColor="var(--accent1)" />
                        <stop offset="1" stopColor="var(--accent2)" />
                      </linearGradient>
                    </defs>
                  </svg>
                  <div style={{display:'inline-block'}}>
                    <strong>{c.title}</strong>
                    <div style={{color:'var(--muted)',fontSize:'.9rem'}}>{c.issuer}</div>
                  </div>
                </li>
              ))}
            </ul>

            <h4 style={{marginTop:14}}>Achievements</h4>
            <div className="achievements-grid">
              {achievements.map(a => (
                <div key={a.title} className="achievement-card">
                  <div className="dot" aria-hidden>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 2l2.8 5.7L21 9l-4 3.9L18.6 20 12 16.9 5.4 20 6 12.9 2 9l6.2-1.3L12 2z" fill="#fff" opacity="0.95"/></svg>
                  </div>
                  <div>
                    <h5>{a.title}</h5>
                    <p>{a.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
