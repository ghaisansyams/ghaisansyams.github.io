import './style.css'
import { games } from './ldata.js'
import { applyStatic, mountSwitch } from './i18n.js'
import { gameCard, watchVideos, reveal } from './shared.js'
import './visitors.js'

const $ = s => document.querySelector(s)
applyStatic()
mountSwitch()

// games with a gameplay clip come first
$('#gamesGrid').innerHTML = [...games].sort((a, b) => !!b.videos - !!a.videos).map(gameCard).join('')
watchVideos($('#gamesGrid'))
reveal()

const nav = $('#nav'), bar = $('#progress')
const onScroll = () => {
  nav.classList.toggle('scrolled', scrollY > 24)
  bar.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`
}
addEventListener('scroll', onScroll, { passive: true })
onScroll()
