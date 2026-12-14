// Visitor counter behind a hidden door: click the name in the footer to see it.
// The site is static, so the number lives in Abacus (abacus.jsn.cam). It only ever receives the request itself.
import './visitors.css'
import { tr } from './i18n.js'

const API = 'https://abacus.jasoncameron.dev'
const KEY = 'ghaisansyams.github.io/visitors'
const START = 250 // the counter opens here

// one count per browser, and only on the live site, so local previews and refreshes do not add up
const live = location.hostname === 'ghaisansyams.github.io' && !navigator.webdriver
let counted = !!localStorage.getItem('counted')

async function read(add) {
  const r = await fetch(`${API}/${add ? 'hit' : 'get'}/${KEY}`)
  if (r.status === 404) return START // nobody has been counted yet
  if (!r.ok) throw new Error(r.status)
  return START + (await r.json()).value
}

const first = live && !counted
  ? read(true).then(n => { localStorage.setItem('counted', '1'); counted = true; return n })
  : null
first?.catch(() => {})

const name = document.querySelector('.foot > span:first-child')
if (name) {
  const btn = document.createElement('button')
  btn.type = 'button'
  btn.className = 'secret-name'
  btn.textContent = name.textContent
  name.replaceChildren(btn)

  const pop = document.createElement('div')
  pop.className = 'secret-pop'
  pop.setAttribute('role', 'dialog')
  pop.hidden = true
  pop.innerHTML = `<button type="button" class="secret-x" aria-label="${tr('Close')}">×</button>
    <p class="secret-k">${tr('Secret found')}</p><b aria-live="polite"></b><p class="secret-s">${tr('people have seen this website')}</p>`
  document.body.append(pop)
  const out = pop.querySelector('b'), sub = pop.querySelector('.secret-s')

  const close = () => { pop.hidden = true }
  btn.addEventListener('click', async e => {
    e.stopPropagation()
    if (!pop.hidden) return close()
    pop.hidden = false
    out.textContent = '···'
    try {
      const n = await (first && !counted ? first : read(false)), t0 = performance.now()
      sub.textContent = tr('people have seen this website')
      const tick = t => { const k = Math.min(1, (t - t0) / 900); out.textContent = Math.round(START + (n - START) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick) }
      requestAnimationFrame(tick)
    } catch {
      out.textContent = '?'
      sub.textContent = tr('The counter is not reachable right now')
    }
  })
  pop.addEventListener('click', e => { e.stopPropagation(); if (e.target.closest('.secret-x')) close() })
  addEventListener('click', close)
  addEventListener('keydown', e => { if (e.key === 'Escape') close() })
}
