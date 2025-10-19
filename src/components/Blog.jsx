import React from 'react'

const posts = [
  { id: 1, title: 'Designing with Motion', excerpt: 'How subtle motion improves usability and delight.' },
  { id: 2, title: 'Scaling React Apps', excerpt: 'Patterns for maintainable component architectures.' }
]

export default function Blog() {
  return (
    <section id="blog" className="blog reveal">
      <div className="container">
        <h2>Insights</h2>
        <div className="posts">
          {posts.map(p => (
            <article key={p.id} className="post">
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              <a className="read-more" href="#">Read more →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
