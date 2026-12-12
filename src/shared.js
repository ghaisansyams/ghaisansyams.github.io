// Helpers shared by the home page and the all projects page.
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
export const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '')
export const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches

export const arrow = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`

export function media(p, cls = 'pmedia') {
  return p.video
    ? `<video class="${cls}" data-src="${p.video}" poster="${p.img}" muted loop playsinline preload="none" aria-label="${esc(p.name)} video"></video>`
    : `<img class="${cls}" src="${p.img}" alt="${esc(p.name)} screenshot" loading="lazy" />`
}

export function frame(p) {
  return `<div class="frame"><div class="bar"><i></i><i></i><i></i></div><div class="shot">${media(p)}</div></div>`
}

export const status = p => `<span class="tag status ${p.status === 'Live' ? '' : 'wip'}">${esc(p.status)}</span>`

export function links(p) {
  return `${p.live ? `<a class="btn solid sm" href="${p.live}" target="_blank" rel="noopener">Visit site</a>` : ''}
    ${p.repo ? `<a class="btn sm" href="${p.repo}" target="_blank" rel="noopener">GitHub</a>` : `<span class="tag">Private repository</span>`}`
}

// play videos only while they are on screen
export function watchVideos(root = document) {
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target
    if (e.isIntersecting) {
      if (!v.src) v.src = v.dataset.src
      if (!reduce) v.play().catch(() => {})
    } else v.pause()
  }), { rootMargin: '200px 400px' })
  root.querySelectorAll('video[data-src]').forEach(v => {
    if (v.dataset.watched) return
    v.dataset.watched = '1'
    vio.observe(v)
    const list = (v.dataset.list || '').split(',').filter(Boolean)
    if (list.length > 1) {
      let k = 0
      v.addEventListener('ended', () => { k = (k + 1) % list.length; v.src = list[k]; v.play().catch(() => {}) })
    }
  })
}

export function reveal(root = document) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
  }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' })
  root.querySelectorAll('.reveal:not(.in)').forEach(el => io.observe(el))
}

export function clientBlock(p) {
  return `<div class="client-block"><p class="eyebrow">Client</p><span class="client-logo lg-${p.logo.split('/').pop().split('.')[0]}" title="${esc(p.client)}"><img src="${p.logo}" alt="${esc(p.client)}" /></span></div>`
}
