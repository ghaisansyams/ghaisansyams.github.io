import './style.css'
import { projects } from './ldata.js'
import { tr, applyStatic, mountSwitch } from './i18n.js'
// import './chat.js' (AI chat off on GitHub Pages)
import { esc, slug, reduce, arrow, frame, status, links, watchVideos, reveal, clientBlock } from './shared.js'
import './visitors.js'

const $ = s => document.querySelector(s)
applyStatic()
mountSwitch()
const types = [tr('All'), ...new Set(projects.map(p => p.type))]
let filter = types[0]

$('#filters').innerHTML = types.map(t => {
  const n = t === types[0] ? projects.length : projects.filter(p => p.type === t).length
  return `<button role="tab" class="pill-f" data-f="${esc(t)}" aria-selected="${t === filter}">${esc(t)}<span>${n}</span></button>`
}).join('')

function render() {
  const list = projects.filter(p => filter === types[0] || p.type === filter)
  $('#workCount').textContent = tr('{a} of {b} projects · {c} live in production', { a: list.length, b: projects.length, c: projects.filter(p => p.status === 'Live').length })
  $('#workGrid').innerHTML = list.map((p, i) => `
  <a class="wcard reveal" href="#${slug(p.name)}" data-slug="${slug(p.name)}" style="transition-delay:${(i % 2) * 90}ms">
    ${frame(p)}
    <div class="wbody">
      <div class="wtop"><p class="wtype">${esc(p.type)} · ${esc(p.period)}</p>${status(p)}</div>
      <h2>${esc(p.name)}</h2>
      <p class="sub">${esc(p.sub)}</p>
      ${clientBlock(p)}
      <div class="stackrow">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <span class="more">${tr('View project')} ${arrow}</span>
    </div>
  </a>`).join('')
  reveal()
  watchVideos($('#workGrid'))
}

$('#filters').addEventListener('click', e => {
  const b = e.target.closest('[data-f]')
  if (!b) return
  filter = b.dataset.f
  document.querySelectorAll('.pill-f').forEach(x => x.setAttribute('aria-selected', x === b))
  render()
})

// detail modal, linked by hash so each project has its own address
const modal = $('#modal'), body = $('#modalBody')
let lastFocus = null
function open(s) {
  const i = projects.findIndex(p => slug(p.name) === s)
  if (i < 0) return close(true)
  const p = projects[i], prev = projects[(i - 1 + projects.length) % projects.length], next = projects[(i + 1) % projects.length]
  body.innerHTML = `
    ${frame(p).replace('class="pmedia"', 'class="pmedia" controls')}
    <div class="m-grid">
      <div>
        <div class="wtop"><p class="wtype">${esc(p.type)} · ${esc(p.period)}</p>${status(p)}</div>
        <h2 id="mTitle">${esc(p.name)}</h2>
        <p class="sub">${esc(p.sub)}</p>
        <p class="txt">${esc(p.text)}</p>
        ${clientBlock(p)}
        <p class="host-note">${tr('I designed and built this myself. Hosting on the company server through Cloudflare is handled by the senior team.')}</p>
      </div>
      <div>
        <p class="eyebrow">${tr('Highlights')}</p>
        <ul class="pts">${p.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="eyebrow">${tr('Stack')}</p>
        <div class="m-stack">${p.stack.map(s => `<span class="tag">${esc(s)}</span>`).join('')}</div>
        <div class="links">${links(p)}</div>
      </div>
    </div>
    <nav class="m-nav">
      <a href="#${slug(prev.name)}"><small>${tr('Previous')}</small>${esc(prev.name)}</a>
      <a href="#${slug(next.name)}"><small>${tr('Next')}</small>${esc(next.name)}</a>
    </nav>`
  if (!modal.classList.contains('open')) lastFocus = document.activeElement
  modal.classList.add('open')
  modal.setAttribute('aria-hidden', 'false')
  document.body.style.overflow = 'hidden'
  modal.querySelector('.modal-card').scrollTop = 0
  modal.querySelector('.modal-card').focus()
  const v = body.querySelector('video')
  if (v) { v.src = v.dataset.src; if (!reduce) v.play().catch(() => {}) }
}
function close(silent) {
  modal.classList.remove('open')
  modal.setAttribute('aria-hidden', 'true')
  document.body.style.overflow = ''
  body.querySelector('video')?.pause()
  if (!silent && location.hash) history.pushState('', '', location.pathname)
  lastFocus?.focus?.()
}
modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) close() })
addEventListener('keydown', e => { if (e.key === 'Escape' && modal.classList.contains('open')) close() })
const route = () => (location.hash.length > 1 ? open(location.hash.slice(1)) : close(true))
addEventListener('hashchange', route)

// nav and progress, as on the home page
const nav = $('#nav'), bar = $('#progress')
const onScroll = () => {
  nav.classList.toggle('scrolled', scrollY > 24)
  bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`
}
addEventListener('scroll', onScroll, { passive: true })

render()
reveal()
onScroll()
route()
