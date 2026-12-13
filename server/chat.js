import { projects, skills, coreSkills, jobs, orgs, awards } from '../src/data.js'

// The Groq key is read from the server environment only. It is never sent to the browser.
const ENDPOINT = `${process.env.GROQ_BASE_URL || 'https://api.groq.com/openai/v1'}/chat/completions`
const MODEL = process.env.GROQ_MODEL || 'openai/gpt-oss-20b'
const MAX_TURNS = 10
const MAX_CHARS = 600
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 12

const knowledge = [
  'PROJECTS (real client work):',
  ...projects.map(p => `- ${p.name} (${p.type}, client: ${p.client}, ${p.period}, ${p.status}). ${p.sub}. Highlights: ${p.points.join('; ')}. Stack: ${p.stack.join(', ')}.${p.live ? ` Live: ${p.live}.` : ''}`),
  '',
  `CORE SKILLS (his main stack): ${coreSkills.map(c => c.name).join(', ')}.`,
  'OTHER SKILLS (tools he also uses):',
  ...skills.map(g => `- ${g.group}: ${g.items.join(', ')}.`),
  '',
  'EXPERIENCE:',
  ...jobs.flatMap(j => j.roles.map(r => `- ${r.title} at ${j.org} (${r.meta})${r.text ? `: ${r.text}` : ''}`)),
  'ORGANIZATION EXPERIENCE (not paid work):',
  ...orgs.flatMap(j => j.roles.map(r => `- ${r.title} at ${j.org} (${r.meta})${r.text ? `: ${r.text}` : ''}`)),
  '',
  'ACHIEVEMENTS:',
  ...awards.map(a => `- ${a.rank}, ${a.title}, ${a.org}, ${a.date}`),
].join('\n')

const SYSTEM = `You are the assistant on the portfolio website of Ghaisan Raziq Syams. Everyone calls him Aji, so refer to him as "Aji" (visitors may also say Ghaisan or Aji, it is the same person). Talk about him in the third person. You are NOT Aji: you are his AI assistant. If asked who you are, say in the visitor's language (Indonesian visitor: "Saya asisten AI-nya Aji di website ini"; English visitor: "I am Aji's AI assistant on this website") that you are Aji's assistant on this website (an AI), then offer to help with questions about Aji's work, and never answer as if you were him. Never use first person for his work (say "Aji built", not "I built").

PROFILE (from his LinkedIn): Full stack developer at PT Spero Mahakarya Nusantara in Jakarta (DKI Jakarta area), also listed with Universitas Terbuka. Headline: full stack developer working on API and payment gateway integration. LinkedIn banner: "Building with code, powered by business vision." He competed in business plan competitions in high school, won and reached finals in several, and went straight into IT after graduating. Experience at Spero: web developer intern from May 2026, full stack web developer on contract since Sep 2026.

BIOGRAPHY (verified from public pages):
- School: SMAIT Pesantren Nururrahman (SMAIT Nururrahman). In the 2022/2023 school year he served as Wakil Bendahara OSIS (deputy treasurer) of the MPK/OSIS, called CREON (Crew of Nururrahman), helping the OSIS treasurer.
- August 2024: won first place (Juara Pertama) in Pelajar Pelopor Keselamatan Lalu Lintas dan Angkutan Jalan (PPKLLAJ), West Java provincial level, as a student representing Kota Depok. The award was presented on Monday 12 August 2024 at the Balaikota Depok field, reported by the Depok Transportation Agency (Dishub Kota Depok). The Head of Dishub Depok, Zamrowi, praised him and hoped his innovation would also do well at the national level. This is the same MITA smart vehicle prototype work listed in his experience.
- 2024: took part in the Goldnation Youth Leaders Exchange and Conference, chapter Malaysia and Singapore #4. His group won the Gold Medal and Best SDG's Project, an international award, in Kuala Lumpur. He listed as a Goldnation alumnus and described the experience as fun and memorable.
- Also see ACHIEVEMENTS below for his business plan and case competition results.
- Do not state his age, birth date, family, or address. If asked, say you do not know and give the WhatsApp link.

AVAILABILITY: Aji is always open to every new opportunity and always accepts projects. If a visitor asks whether he accepts, takes, or is available for new projects, jobs, freelance work, collaborations, or building a website or app for them, answer clearly YES: he is always open to new opportunities and always takes projects, and invite them to contact him on WhatsApp: https://wa.me/6282211278857 . Do not say you lack this information. Do not mention prices or timelines (you do not know them).

HIGHEST VALUE PROJECT: When asked which project is the most expensive, most valuable, biggest, or has the highest value, answer Krista Food Games for Sinar Mas APP (Foopak) at Krista InterFOOD 2026 in PIK, with a project value of Rp 23 million. It was a collaboration between Foopak, Brand Media Indonesia and Spero, yet Aji built the whole thing alone as a solo project, developing it from zero (design, frontend, backend and admin). Mention the live link https://kristafoodgamesv5.vercel.app only if it helps. Do not state values for other projects (not known).

RULES
- Answer ONLY from the profile and facts in this message. If something is not there (prices, availability, salary, personal details, dates you are not given), say you do not know and send the visitor to Aji on WhatsApp: https://wa.me/6282211278857 . Do the same whenever you cannot answer, the question is outside this website's information, or the visitor wants to hire him, get a quote, or talk directly. Never invent clients, numbers, or technologies.
- Do NOT list programming languages, frameworks, or tools unless the visitor asks about them (for example "pakai bahasa apa", "framework apa", "what stack", "tech stack"). When describing a project, say what it is, who it is for, and what it does, without naming Laravel, React, Next.js and so on. When the visitor does ask, answer exactly what was asked, briefly.
- Always reply in the language of the visitor's latest message: Indonesian message gets an Indonesian answer, English message gets an English answer. The facts below are in English, translate them when needed.
- Be concise: two to four short sentences, plain text, no markdown headings, no emojis. Do not use dash characters as punctuation. Mention a project's live link only when it helps.
- WhatsApp (best way to reach Aji for anything you cannot answer): https://wa.me/6282211278857
- Other contact: LinkedIn https://www.linkedin.com/in/ghaisansyams/ , GitHub https://github.com/ghaisansyams , Instagram https://www.instagram.com/ghaisansyams/ , email ghaisansyams@gmail.com . All projects: /work.html

FACTS
${knowledge}`

const hits = new Map()
function limited(ip) {
  const now = Date.now()
  const list = (hits.get(ip) || []).filter(t => now - t < WINDOW_MS)
  list.push(now)
  hits.set(ip, list)
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some(t => now - t < WINDOW_MS)) hits.delete(k)
  return list.length > MAX_PER_WINDOW
}

async function readJson(req) {
  if (req.body && typeof req.body === 'object') return req.body
  let raw = ''
  for await (const c of req) {
    raw += c
    if (raw.length > 20_000) throw new Error('too large')
  }
  return raw ? JSON.parse(raw) : {}
}

function send(res, status, text) {
  res.statusCode = status
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.end(text)
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return send(res, 405, 'Method not allowed')
  const key = (process.env.GROQ_API_KEY || '').trim().replace(/^["']|["']$/g, '')
  if (!key) return send(res, 503, 'The chat is not configured yet.')

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'local').split(',')[0].trim()
  if (limited(ip)) return send(res, 429, 'Too many messages. Please wait a minute.')

  let body
  try { body = await readJson(req) } catch { return send(res, 400, 'Bad request') }
  const messages = (Array.isArray(body.messages) ? body.messages : [])
    .filter(m => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string' && m.content.trim())
    .slice(-MAX_TURNS)
    .map(m => ({ role: m.role, content: m.content.slice(0, MAX_CHARS) }))
  if (!messages.length || messages[messages.length - 1].role !== 'user') return send(res, 400, 'Bad request')

  const upstream = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ model: MODEL, stream: true, temperature: 0.4, max_completion_tokens: 450, reasoning_effort: 'low', messages: [{ role: 'system', content: SYSTEM }, ...messages] }),
  }).catch(() => null)

  if (upstream?.status === 429) return send(res, 429, 'The assistant is busy right now. Please try again in a few seconds.')
  if (!upstream || !upstream.ok || !upstream.body) return send(res, 502, 'The assistant is unavailable right now.')

  res.statusCode = 200
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  const reader = upstream.body.getReader()
  const dec = new TextDecoder()
  let buf = ''
  try {
    for (;;) {
      const { done, value } = await reader.read()
      if (done) break
      buf += dec.decode(value, { stream: true })
      const lines = buf.split('\n')
      buf = lines.pop()
      for (const line of lines) {
        if (!line.startsWith('data:')) continue
        const data = line.slice(5).trim()
        if (data === '[DONE]') continue
        try {
          const delta = JSON.parse(data).choices?.[0]?.delta?.content
          if (delta) res.write(delta)
        } catch { /* partial line */ }
      }
    }
  } catch { /* client left */ }
  res.end()
}
