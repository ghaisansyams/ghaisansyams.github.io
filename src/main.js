import './style.css'
import { projects, stats, jobs, awards, skills } from './data.js'
import { games } from './games.js'
import { esc, slug, reduce, arrow, frame as frameHTML, status, links, watchVideos, clientBlock } from './shared.js'

const $ = (s, r = document) => r.querySelector(s)

// clean 3D carousel in the hero, loaded after first paint
// skipped entirely on phones and small tablets: no download, no WebGL
const wide = matchMedia('(min-width: 901px)')
let mounted = false
const mount3D = () => {
  if (mounted || !wide.matches) return
  mounted = true
  import('./hero3d.js').then(m => m.mountHero3D(document.getElementById('hero3d'), projects.map(p => p.img)))
}
mount3D()
wide.addEventListener('change', mount3D)

// marquee of client names
const logos = projects.map(p => `<img src="${p.logo}" alt="${esc(p.client)}" class="lg-${p.logo.split('/').pop().split('.')[0]}" />`).join('')
$('#marquee').innerHTML = logos + logos + logos + logos

// stats
$('#stats').innerHTML = stats.map(s => `<div class="stat reveal"><b data-n="${s.n}">0</b><span>${esc(s.label)}</span></div>`).join('')

// projects: four random picks per visit, then a card that leads to the full list
const FEATURED = 4
const picks = [...projects]
for (let i = picks.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [picks[i], picks[j]] = [picks[j], picks[i]] }
const featured = picks.slice(0, FEATURED)
const pad = n => String(n).padStart(2, '0')
$('#projects').innerHTML = featured.map((p, i) => `
<article class="proj">
  <div class="proj-in">
    <div class="info">
      <span class="proj-num">${pad(i + 1)} / ${pad(FEATURED)}</span>
      <h3>${esc(p.name)}</h3>
      <p class="sub">${esc(p.sub)}</p>
      <div class="meta">${status(p)}<span class="tag">${esc(p.period)}</span></div>
      <p class="txt">${esc(p.text)}</p>
      ${clientBlock(p)}
      <div class="stackrow">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      <div class="links">${links(p)}<a class="more" href="/work.html#${slug(p.name)}">Details ${arrow}</a></div>
    </div>
    ${frameHTML(p)}
  </div>
</article>`).join('') + `
<aside class="proj see-all">
  <div>
    <p class="eyebrow">Showing ${FEATURED} of ${projects.length} projects</p>
    <h3>Want to see <em>the rest?</em></h3>
    <p class="txt">Every client project in one place, with filters and the full story behind each build.</p>
    <div class="see-logos">${projects.filter(p => !featured.includes(p)).map(p => `<span><img src="${p.logo}" alt="${esc(p.client)}" /></span>`).join('')}</div>
    <a class="btn solid" href="/work.html">View all projects ${arrow}</a>
  </div>
</aside>`

// rail: counter, arrows, mouse drag, focus state
const rail = $('#projects'), railCards = [...rail.children]
const step = () => railCards[0].offsetWidth + parseFloat(getComputedStyle(rail).columnGap || 24)
const current = () => rail.scrollLeft >= rail.scrollWidth - rail.clientWidth - 8 ? railCards.length - 1 : Math.min(railCards.length - 1, Math.round(rail.scrollLeft / step()))
function railUpdate() {
  const k = current()
  $('#railCount').textContent = `${pad(Math.min(k + 1, FEATURED))} / ${pad(FEATURED)}`
  railCards.forEach((c, i) => c.classList.toggle('active', i === k))
  $('#railPrev').disabled = rail.scrollLeft < 8
  $('#railNext').disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 8
}
const go = d => rail.scrollTo({ left: Math.max(0, current() + d) * step(), behavior: reduce ? 'auto' : 'smooth' })
$('#railPrev').onclick = () => go(-1)
$('#railNext').onclick = () => go(1)
rail.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); go(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) } })
rail.addEventListener('scroll', () => requestAnimationFrame(railUpdate), { passive: true })
addEventListener('resize', railUpdate)
railUpdate()
let drag = null
rail.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'mouse' || e.button) return
  drag = { x: e.clientX, left: rail.scrollLeft, moved: false }
})
addEventListener('pointermove', e => {
  if (!drag) return
  const dx = e.clientX - drag.x
  if (Math.abs(dx) > 5 && !drag.moved) { drag.moved = true; rail.classList.add('dragging') }
  if (drag.moved) rail.scrollLeft = drag.left - dx
})
addEventListener('pointerup', () => {
  if (!drag) return
  const moved = drag.moved
  drag = null
  rail.classList.remove('dragging')
  if (moved) { rail.addEventListener('click', ev => ev.preventDefault(), { capture: true, once: true }); go(0) }
})
rail.addEventListener('dragstart', e => e.preventDefault())

// skills
$('#skillGrid').innerHTML = skills.map(g => `
<div class="skill reveal"><h3>${esc(g.group)}</h3><ul>${[...(g.top || []), ...g.items.filter(x => !(g.top || []).includes(x))].map((x, i) => `<li style="--d:${i * 45}ms" class="${(g.top || []).includes(x) ? 'hot' : ''}"${(g.top || []).includes(x) ? ' title="Used often in my client projects"' : ''}>${esc(x)}</li>`).join('')}</ul></div>`).join('')

// timeline
$('#timeline').insertAdjacentHTML('beforeend', jobs.map(j => `
<div class="job reveal">
  <div><h3>${esc(j.org)}</h3><p class="place">${esc(j.place)}</p></div>
  <div>${j.roles.map(r => `<div class="role"><h4>${esc(r.title)}${r.now ? '<span class="now">Current</span>' : ''}</h4><p class="m">${esc(r.meta)}</p>${r.text ? `<p>${esc(r.text)}</p>` : ''}</div>`).join('')}</div>
</div>`).join(''))

// awards
$('#awards').innerHTML = awards.map(a => `
<li class="reveal"><span class="rank ${a.tag ? 'win' : ''}">${esc(a.rank)}</span><div><h3>${esc(a.title)}</h3><p>${esc(a.org)}</p></div><span class="d">${esc(a.date)}</span></li>`).join('')

// games
$('#gamesTrack').innerHTML = games.map(g => `
<a class="gcard" href="${g.url}" target="_blank" rel="noopener" style="--c:${g.color}">
  <div class="ph">${g.videos ? `<video data-src="${g.videos[0]}" data-list="${g.videos.join(',')}" poster="${g.img}" muted playsinline preload="none" ${g.videos.length > 1 ? '' : 'loop'} aria-label="${esc(g.name)} gameplay"></video><span class="vtag">Gameplay</span>` : `<img src="${g.img}" alt="${esc(g.name)}" loading="lazy" />`}</div>
  <div class="b"><h3>${esc(g.name)}<span></span></h3><p>${esc(g.text)}</p><span class="play">Play now</span></div>
</a>`).join('')

// reveal on view
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' })
document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (el.closest('.stats') ? (i % 4) * 90 : el.classList.contains('skill') ? (i % 3) * 90 : 0) + 'ms'; io.observe(el) })
document.querySelectorAll('.job').forEach(el => io.observe(el))

watchVideos()

// counters
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return
  const el = e.target, n = +el.dataset.n, t0 = performance.now()
  const tick = t => { const k = Math.min(1, (t - t0) / 1400); el.textContent = Math.round(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(tick) }
  reduce ? (el.textContent = n) : requestAnimationFrame(tick)
  cio.unobserve(el)
}), { threshold: .6 })
document.querySelectorAll('[data-n]').forEach(el => cio.observe(el))

// scroll linked effects
const nav = $('#nav'), bar = $('#progress'), heroT = $('#heroTitle'), fill = $('#tlFill')
const games$ = $('.games'), track = $('#gamesTrack')
const desktop = () => innerWidth > 900
let gMax = 0
function measure() {
  if (!desktop()) { games$.style.height = ''; return }
  gMax = Math.max(0, track.scrollWidth - innerWidth)
  games$.style.height = (gMax + innerHeight) + 'px'
}
addEventListener('resize', measure); addEventListener('load', measure); measure()
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v))

function frame() {
  const y = scrollY, vh = innerHeight
  bar.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - vh)})`
  nav.classList.toggle('scrolled', y > 24)
  if (!reduce) heroT.style.transform = `translateY(${clamp(y / vh) * -60}px)`
  const tl = $('#timeline').getBoundingClientRect()
  fill.style.transform = `scaleY(${clamp((vh * .6 - tl.top) / tl.height)})`
  if (desktop()) {
    const gr = games$.getBoundingClientRect()
    track.style.transform = `translateX(${-clamp(-gr.top / Math.max(1, gr.height - vh)) * gMax}px)`
  }
}
let tick = false
addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(() => { frame(); tick = false }) } }, { passive: true })
addEventListener('resize', frame); frame()
