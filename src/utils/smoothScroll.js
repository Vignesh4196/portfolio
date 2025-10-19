// Lightweight smooth scrolling helper
const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

function getHeaderOffset(){
  const el = document.querySelector('.site-header')
  if (!el) return 0
  const style = getComputedStyle(el)
  const h = el.getBoundingClientRect().height
  // account for transforms or sticky size
  return h + (parseFloat(style.marginBottom) || 0)
}

function ease(t){
  // smooth cubic ease
  return t<0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2
}

export default function initSmoothScroll(){
  if (typeof window === 'undefined') return
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  document.addEventListener('click', (e) => {
    const a = e.target.closest && e.target.closest('a[href^="#"]')
    if (!a) return
    const href = a.getAttribute('href')
    if (!href || href === '#' ) return
    const id = href.slice(1)
    const target = document.getElementById(id)
    if (!target) return
    e.preventDefault()

    const start = window.scrollY || window.pageYOffset
    const headerOffset = getHeaderOffset()
    const targetRect = target.getBoundingClientRect()
    const targetY = start + targetRect.top - headerOffset - 12 // small gap
    const maxY = document.documentElement.scrollHeight - window.innerHeight
    const dest = clamp(targetY, 0, maxY)
    const duration = 520

    let startTime = null
    function step(ts){
      if (!startTime) startTime = ts
      const t = clamp((ts - startTime) / duration, 0, 1)
      const eased = ease(t)
      window.scrollTo(0, start + (dest - start) * eased)
      if (t < 1) requestAnimationFrame(step)
      else {
        // update focus for accessibility
        try { target.focus({preventScroll:true}) } catch(e){}
      }
    }
    requestAnimationFrame(step)
  }, {passive:false})
}
