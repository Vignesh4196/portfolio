import { useEffect } from 'react'

export default function useReveal(selector = '.reveal', options = { threshold: 0.12 }) {
  useEffect(() => {
    const els = document.querySelectorAll(selector)
    if (!('IntersectionObserver' in window)) {
      els.forEach(e => e.classList.add('revealed'))
      return
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          io.unobserve(entry.target)
        }
      })
    }, options)
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [selector, options])
}
