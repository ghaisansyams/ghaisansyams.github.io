import './style.css'
import { projects, rnd, jobs, orgs, awards, skills, coreSkills, games } from './ldata.js'
import { tr, applyStatic, mountSwitch } from './i18n.js'
// the AI chat is switched off while the site is hosted on GitHub Pages (no server for /api/chat)
// import './chat.js'
import { esc, slug, reduce, arrow, frame as frameHTML, status, links, watchVideos, clientBlock, gameCard } from './shared.js'
import './visitors.js'

const $ = (s, r = document) => r.querySelector(s)
applyStatic()
mountSwitch()

// clean 3D carousel in the hero, loaded after first paint
// skipped entirely on phones and small tablets: no download, no WebGL
const wide = matchMedia('(min-width: 901px)')
let mounted = false
const mount3D = () => {
  if (mounted || !wide.matches) return
  mounted = true
  import('./hero3d.js').then(m => m.mountHero3D(document.getElementById('hero3d')))
}
mount3D()
wide.addEventListener('change', mount3D)

// marquee of client names
// the Ministry of Transportation was the first paid client (MITA), so it leads the row and opens the MITA page
const kemenhub = `<a href="/mita.html" class="mq-link" title="MITA, Microbit Accident Avoider" aria-label="MITA, Microbit Accident Avoider"><img src="/logos/kemenhub.svg" alt="${esc(tr('Ministry of Transportation, Republic of Indonesia'))}" class="lg-kemenhub" /></a>`
const logos = kemenhub + projects.map(p => `<a href="/work.html#${slug(p.name)}" class="mq-link" title="${esc(p.name)}" aria-label="${esc(p.name)}"><img src="${p.logo}" alt="${esc(p.client)}" class="lg-${p.logo.split('/').pop().split('.')[0]}" /></a>`).join('')
$('#marquee').innerHTML = logos + logos + logos + logos
// start moving only once every logo has loaded, so the row never jumps or pops in late
{
  const track = $('#marquee')
  const loaded = [...track.querySelectorAll('img')].map(i => i.decode ? i.decode().catch(() => {}) : Promise.resolve())
  Promise.race([Promise.all(loaded), new Promise(r => setTimeout(r, 2500))]).then(() => track.classList.add('ready'))
}

// stats
// every number is counted from the data, so adding a project or an R&D item updates it
{
  const clients = projects.length + rnd.length
  const live = projects.filter(p => p.status === tr('Live')).length
  const schools = projects.filter(p => p.type === tr('School'))
  const tile = (n, label, sub, cls = '', href = '') => `<${href ? `a href="${href}"` : 'div'} class="stat reveal ${cls}"><b data-n="${n}">0</b><div><p class="stat-l">${esc(label)}</p><p class="stat-s">${sub}</p></div></${href ? 'a' : 'div'}>`
  let k = 0
  const seg = (n, cls) => Array.from({ length: n }, () => `<i class="${cls}" style="--d:${300 + k++ * 70}"></i>`).join('')
  $('#stats').innerHTML = `
  <div class="stat stat-main reveal">
    <b data-n="${clients}">0</b>
    <div>
      <p class="stat-l">${tr('Clients served')}</p>
      <div class="stat-bar" aria-hidden="true">${seg(projects.length, 'sw')}${seg(rnd.length, 'rd')}</div>
      <p class="stat-s"><span class="lg"><span class="k sw"></span>${tr('{n} software builds', { n: projects.length })}</span><span class="lg"><span class="k rd"></span>${tr('{n} R&D prototype', { n: rnd.length })}</span></p>
    </div>
  </div>
  ${tile(live, tr('Live in production'), tr('Running for real users today'))}
  ${tile(rnd.length, tr('R&D prototype'), esc(rnd.map(r => r.name.split(',')[0]).join(', ')) + ` · ${esc(tr('Ministry of Transportation RI'))}`, 'stat-rd', rnd[0]?.link)}
  ${tile(schools.length, tr('School platforms'), esc(schools.map(p => p.client).join(tr(' and '))))}
  ${tile(games.length, tr('3D games on the side'), tr('Built with Three.js and WebGL'))}`
}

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
      <div class="links">${links(p)}<a class="more" href="/work.html#${slug(p.name)}">${tr('Details')} ${arrow}</a></div>
    </div>
    ${frameHTML(p)}
  </div>
</article>`).join('') + `
<aside class="proj see-all">
  <div>
    <p class="eyebrow">${tr('Showing {a} of {b} projects', { a: FEATURED, b: projects.length })}</p>
    <h3>${tr('Want to see')} <em>${tr('the rest?')}</em></h3>
    <p class="txt">${tr('Every client project in one place, with filters and the full story behind each build.')}</p>
    <div class="see-logos">${projects.filter(p => !featured.includes(p)).map(p => `<span><img src="${p.logo}" alt="${esc(p.client)}" /></span>`).join('')}</div>
    <a class="btn solid" href="/work.html">${tr('View all projects')} ${arrow}</a>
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

// skills: a short core stack as highlighted tiles, the rest as plain chips
$('#coreGrid').innerHTML = coreSkills.map((c, i) => `
<article class="core-card reveal${c.learning ? ' learning' : ''}" style="--i:${i}">
  <span class="shine" aria-hidden="true"></span>
  <p class="k"><span>${esc(c.tag)}</span><span>${String(i + 1).padStart(2, '0')}</span></p>
  <div>${c.learning ? `<span class="learn">${tr('Currently learning')}</span>` : ''}<h4>${esc(c.name)}</h4><p>${esc(c.note)}</p></div>
</article>`).join('')
document.querySelectorAll('.core-card').forEach(el => el.addEventListener('pointermove', e => {
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}))
$('#skillGrid').innerHTML = skills.map(g => `
<div class="skill reveal"><h3>${esc(g.group)}</h3><ul>${g.items.map((x, i) => `<li style="--d:${i * 45}ms">${esc(x)}</li>`).join('')}</ul></div>`).join('')

// organizations
$('#orgs').innerHTML = orgs.map(o => `
<article class="org reveal">
  <div class="org-top"><h4>${esc(o.org)}</h4><span class="org-span">${esc(o.span)}</span></div>
  <p class="place">${esc(o.place)}</p>
  <ul>${o.roles.map(r => `<li><strong>${esc(r.title)}</strong><span>${esc(r.meta)}</span>${r.text ? `<p>${esc(r.text)}</p>` : ''}${r.points ? `<ul class="role-pts">${r.points.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : ''}${r.more ? `<a class="more-link" href="${r.more.href}" target="_blank" rel="noopener">${esc(r.more.label)} ${arrow}</a>` : ''}</li>`).join('')}</ul>
</article>`).join('')

// MITA hook: spotlight and robot tilt follow the cursor
{
  const hook = $('.mita-hook'), robot = hook?.querySelector('.mh-robot')
  if (hook && !reduce && matchMedia('(hover:hover)').matches) {
    hook.addEventListener('pointermove', e => {
      const r = hook.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height
      hook.style.setProperty('--mx', x * 100 + '%'); hook.style.setProperty('--my', y * 100 + '%')
      robot.style.setProperty('--ry', (y - 0.5) * 14 + 'px'); robot.style.setProperty('--rr', (x - 0.5) * 4 + 'deg')
    })
    hook.addEventListener('pointerleave', () => { robot.style.removeProperty('--ry'); robot.style.removeProperty('--rr') })
  }
}

// timeline: a recruiter scans, so each role opens with three points
const SHOWN = 3
$('#timeline').insertAdjacentHTML('beforeend', jobs.map(j => `
<div class="job reveal">
  <div>${j.logo ? `<span class="job-logo"><img src="${j.logo}" alt="" loading="lazy"></span>` : ''}<h3>${esc(j.org)}</h3><p class="place">${esc(j.place)}</p></div>
  <div>${j.roles.map(r => `<div class="role"><h4>${esc(r.title)}${r.now ? `<span class="now">${tr('Current')}</span>` : ''}</h4><p class="m">${esc(r.meta)}</p>${r.text ? `<p>${esc(r.text)}</p>` : ''}${r.points ? `<ul class="role-pts">${r.points.map((x, i) => `<li${i >= SHOWN ? ' class="extra"' : ''}>${esc(x)}</li>`).join('')}</ul>` : ''}${r.points?.length > SHOWN ? `<button type="button" class="pts-toggle" aria-expanded="false">${tr('Show all')} (${r.points.length})</button>` : ''}${r.more ? `<a class="more-link" href="${r.more.href}" target="_blank" rel="noopener">${esc(r.more.label)} ${arrow}</a>` : ''}${r.link ? `<a class="case-link" href="${r.link}">${tr('Read the MITA case study')} ${arrow}</a>` : ''}</div>`).join('')}</div>
</div>`).join(''))

$('#timeline').addEventListener('click', e => {
  const b = e.target.closest('.pts-toggle')
  if (!b) return
  const list = b.previousElementSibling, open = list.classList.toggle('all')
  b.setAttribute('aria-expanded', open)
  b.textContent = open ? tr('Show less') : `${tr('Show all')} (${list.children.length})`
  dispatchEvent(new Event('resize')) // the timeline line follows the new height
})

// awards
const awardGroups = [
  { id: 'biz', title: tr('Business plan and case competitions') },
  { id: 'rnd', title: tr('Scientific papers and R&D') },
]
$('#awards').innerHTML = awardGroups.map(g => {
  const list = awards.filter(a => a.cat === g.id)
  return `
<div class="award-group">
  <h3 class="award-cat reveal">${esc(g.title)}<span>${list.length}</span></h3>
  <ul class="awards">${list.map(a => `
    <li class="reveal"><span class="rank ${a.gold ? 'gold' : a.tag ? 'win' : ''}">${esc(a.rank)}</span><div><h3>${esc(a.title)}</h3><p>${esc(a.org)}<span class="lvl lvl-${a.level.toLowerCase()}">${esc(a.level)}</span></p></div><span class="d">${esc(a.date)}</span></li>`).join('')}
  </ul>
</div>`
}).join('')

// games
// five favourites with gameplay clips, then a card that leads to the full list
const best = ['Kota Nusantara', 'Arkade Semesta', 'Selam Cahaya', 'Basket Sakti', 'Diecast Rally'].map(n => games.find(g => g.name === n))
const restGames = games.filter(g => !best.includes(g))
$('#gamesTrack').innerHTML = best.map(gameCard).join('') + `
<a class="gcard gmore" href="/games.html">
  <p class="eyebrow">${tr('Showing {a} of {b} games', { a: best.length, b: games.length })}</p>
  <div class="gmore-ph">${restGames.slice(0, 4).map(g => `<img src="${g.img}" alt="" loading="lazy" />`).join('')}</div>
  <h3>${tr('Want to see')} <em>${tr('the rest?')}</em></h3>
  <span class="btn solid sm">${tr('Show all games')} ${arrow}</span>
</a>`

// reveal on view
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: .15, rootMargin: '0px 0px -6% 0px' })
document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (el.closest('.stats') ? (i % 5) * 70 : el.classList.contains('skill') ? (i % 3) * 90 : el.classList.contains('core-card') ? (i % 4) * 80 : 0) + 'ms'; io.observe(el) })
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
