import { esc } from './shared.js'
import { tr } from './i18n.js'

const SUGGEST = [
  tr('Which project has the highest value?'),
  tr('Is Aji open to new projects?'),
  tr('What has Aji built so far?'),
  tr("What is Aji's tech stack?"),
]
const GREETING = tr("Hi, I am Ghaisan's assistant. Ask me anything about his projects, skills, experience or achievements. Bahasa Indonesia is fine too.")

const root = document.createElement('div')
root.className = 'chat'
root.innerHTML = `
  <button class="chat-fab" id="chatFab" aria-label="${tr('Open chat')}" aria-expanded="false">
    <svg class="i-open" viewBox="0 0 24 24" aria-hidden="true"><path class="bub" d="M12 3.5c-4.7 0-8.5 3.2-8.5 7.3 0 2.3 1.2 4.3 3.1 5.7-.1 1-.5 2.1-1.4 3 1.7-.1 3.1-.7 4.2-1.5.8.2 1.7.3 2.6.3 4.7 0 8.5-3.2 8.5-7.3S16.700 3.500 12 3.500Z"/><circle cx="8.600" cy="10.900" r="1.100"/><circle cx="12" cy="10.900" r="1.100"/><circle cx="15.400" cy="10.900" r="1.100"/></svg>
    <svg class="i-close" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>
    <span class="chat-fab-label">${tr('Ask me')}</span><span class="chat-ripple" aria-hidden="true"></span>
  </button>
  <section class="chat-panel" id="chatPanel" role="dialog" aria-label="${tr('Chat with Ghaisan\'s assistant')}" aria-hidden="true">
    <header><div><b>${tr("Ghaisan's assistant")}</b><small>${tr('Answers from this portfolio')}</small></div><button id="chatX" aria-label="${tr('Close chat')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button></header>
    <div class="chat-log" id="chatLog" aria-live="polite"></div>
    <div class="chat-suggest" id="chatSuggest">${SUGGEST.map(s => `<button type="button">${esc(s)}</button>`).join('')}</div>
    <form class="chat-form" id="chatForm" autocomplete="off">
      <input id="chatInput" type="text" maxlength="500" placeholder="${tr('Type a question')}" aria-label="${tr('Your question')}" />
      <button type="submit" id="chatSend" aria-label="${tr('Send')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></button>
    </form>
  </section>`
document.body.appendChild(root)

const $ = s => root.querySelector(s)
const fab = $('#chatFab'), panel = $('#chatPanel'), log = $('#chatLog'), form = $('#chatForm'), input = $('#chatInput'), send = $('#chatSend'), suggest = $('#chatSuggest')
const history = []
let busy = false

function bubble(role, text = '') {
  const el = document.createElement('div')
  el.className = `msg ${role}`
  el.textContent = text
  log.appendChild(el)
  log.scrollTop = log.scrollHeight
  return el
}
// links in answers become clickable, everything else stays plain text
function linkify(el, text) {
  el.innerHTML = esc(text).replace(/(https?:\/\/[^\s<)]+|\/work\.html)/g, u => `<a href="${u}" target="${u.startsWith('http') ? '_blank' : '_self'}" rel="noopener">${u.replace(/^https?:\/\/(www\.)?/, '')}</a>`)
}

function toggle(open = !panel.classList.contains('open')) {
  panel.classList.toggle('open', open)
  root.classList.toggle('is-open', open)
  panel.setAttribute('aria-hidden', String(!open))
  fab.setAttribute('aria-expanded', String(open))
  if (open) {
    if (!log.children.length) bubble('bot', GREETING)
    setTimeout(() => input.focus(), 250)
  }
}
fab.addEventListener('pointerdown', () => { fab.classList.remove('rip'); void fab.offsetWidth; fab.classList.add('rip') })
fab.onclick = () => toggle()
$('#chatX').onclick = () => toggle(false)
addEventListener('keydown', e => { if (e.key === 'Escape' && panel.classList.contains('open')) toggle(false) })
suggest.addEventListener('click', e => { const b = e.target.closest('button'); if (b) ask(b.textContent) })
form.addEventListener('submit', e => { e.preventDefault(); ask(input.value) })

async function ask(text) {
  text = text.trim()
  if (!text || busy) return
  busy = true
  send.disabled = true
  input.value = ''
  suggest.hidden = true
  bubble('user', text)
  history.push({ role: 'user', content: text })
  const out = bubble('bot typing', '')
  out.innerHTML = '<i></i><i></i><i></i>'
  let answer = ''
  try {
    const res = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: history }) })
    if (!res.ok || !res.body) throw new Error(await res.text().catch(() => ''))
    const reader = res.body.getReader(), dec = new TextDecoder()
    out.classList.remove('typing')
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      answer += dec.decode(value, { stream: true })
      out.textContent = answer
      log.scrollTop = log.scrollHeight
    }
    if (!answer.trim()) throw new Error('')
    linkify(out, answer)
    history.push({ role: 'assistant', content: answer })
  } catch (err) {
    out.classList.remove('typing')
    out.classList.add('err')
    out.textContent = err.message && err.message.length < 120 ? err.message : tr('Sorry, the assistant is unavailable right now. You can reach Ghaisan through the links in the Contact section.')
    history.pop()
  }
  busy = false
  send.disabled = false
  log.scrollTop = log.scrollHeight
  input.focus()
}
