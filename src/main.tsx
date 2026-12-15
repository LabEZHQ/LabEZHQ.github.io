import './styles.css'
import './materials.css'

// React renders the complete document during the build. Only these small,
// independent enhancements run in the visitor's browser.
const nav = document.querySelector<HTMLElement>('.nav')!
const toggle = document.querySelector<HTMLButtonElement>('.nav__toggle')!
function setMenu(open: boolean) {
  nav.classList.toggle('nav--open', open)
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'))
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => setMenu(false)))
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false)
    toggle.focus()
  }
})
document.addEventListener('click', event => {
  if (event.target instanceof Node && !nav.contains(event.target)) setMenu(false)
})

const faqButtons = [...document.querySelectorAll<HTMLButtonElement>('.faq-item button')]
faqButtons.forEach(button => button.addEventListener('click', () => {
  const opening = button.getAttribute('aria-expanded') !== 'true'
  faqButtons.forEach(item => {
    const open = item === button && opening
    item.setAttribute('aria-expanded', String(open))
    item.closest('.faq-item')!.classList.toggle('is-open', open)
    document.getElementById(item.getAttribute('aria-controls')!)!.hidden = !open
    item.querySelector('i')!.textContent = open ? '−' : '+'
  })
}))

const form = document.querySelector<HTMLFormElement>('.contact-form')!
form.addEventListener('submit', event => {
  event.preventDefault()
  const data = new FormData(form)
  const field = (name: string) => String(data.get(name) ?? '').trim()
  const subject = encodeURIComponent(`LabEZ laboratory visit inquiry: ${field('service') || 'Workflow discussion'}`)
  const body = encodeURIComponent(`Name: ${field('name')}\nEmail: ${field('email')}\nTopic: ${field('service')}\n\nWorkflow:\n${field('details')}`)
  document.querySelector<HTMLElement>('.form-notice')!.textContent = 'Your email application should open with this draft. Review it and press Send there to contact LabEZ.'
  window.location.href = `mailto:labez@duck.com?subject=${subject}&body=${body}`
})

const visibleSections = new Set<HTMLElement>()
const themes = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const section = entry.target as HTMLElement
    if (entry.isIntersecting) visibleSections.add(section)
    else visibleSections.delete(section)
  })
  const center = innerHeight * .425
  const distance = (section: HTMLElement) => {
    const rect = section.getBoundingClientRect()
    return Math.max(rect.top - center, center - rect.bottom, 0)
  }
  const active = [...visibleSections].sort((a, b) => distance(a) - distance(b))[0]
  if (active) document.documentElement.dataset.theme = active.dataset.theme ?? 'emerald'
}, { rootMargin: '-30% 0px -45% 0px', threshold: [0, 0.15, 0.35, 0.6] })
document.querySelectorAll('main .section[data-theme], footer[data-theme]').forEach(section => themes.observe(section))

import '@fortawesome/fontawesome-free/css/all.min.css'

// Derive the ribbon pose from page position so reversing the scroll retraces the same path.
const ribbons = document.querySelector<HTMLElement>('.ribbons')
if (ribbons) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  let pending = false
  function syncRibbons() {
    if (pending || reduced.matches) return
    pending = true
    requestAnimationFrame(() => {
      pending = false
      const range = Math.max(1, document.documentElement.scrollHeight - innerHeight)
      const progress = Math.min(1, Math.max(0, scrollY / range))
      const phase = progress * Math.PI * 4
      const wave = Math.sin(phase)
      const rise = (1 - Math.cos(phase)) / 2
      ribbons?.style.setProperty('--ribbon-position',
        `translate3d(${wave * 7}%, ${-rise * 11}%, 0) scale(${1.04 + rise * .18}) skewY(${wave * 2}deg)`)

    })
  }
  addEventListener('scroll', syncRibbons, { passive: true })
  addEventListener('resize', syncRibbons)
  addEventListener('pageshow', syncRibbons)
  reduced.addEventListener('change', syncRibbons)
  new ResizeObserver(syncRibbons).observe(document.body)
  syncRibbons()
}
