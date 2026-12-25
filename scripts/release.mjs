#!/usr/bin/env node
// Release notes tool. No dependencies. The rules it enforces are explained in RULES.md.
//   node scripts/release.mjs new 2.8.0     start a note from the template
//   node scripts/release.mjs build         rewrite CHANGELOG*.md, releases.json and the marked parts of README*.md
//   node scripts/release.mjs check [dir]   check every note (and, without dir, that build was run)
//   node scripts/release.mjs notes 2.8.0   print the GitHub Release text of one version
//   node scripts/release.mjs list          print every version and its GitHub Release title, oldest first
import { existsSync, readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const REPO_URL = 'https://github.com/Entersight-Tech/emage-ai-release'
const TAGS = { vi: ['Mới', 'Tốt hơn', 'Sửa lỗi'], en: ['New', 'Better', 'Fixed'] }
const MAX = { title: 60, bullet: 110, bullets: 5, imageKB: 400 }
const STRICT_FROM = '2.7.1' // earlier notes were written afterwards: no picture or source needed
const word = (list) => new RegExp(`(?<![\\p{L}\\p{N}])(?:${list})(?![\\p{L}\\p{N}])`, 'iu')
const BANNED = [
  [word('commit|pull request|deploy|pipeline|backend|frontend|database|api|prompt|refactor|hotfix|staging|server|logic v?\\d+|v\\d{1,3}'), 'internal word: say what the shop sees'],
  [word('gpt|chatgpt|openai|gemini|nano banana|claude|anthropic|seedream|flux|kling|veo|midjourney|muse image|fal'), 'name of an AI supplier'],
  [word('sắp ra mắt|sắp có|coming soon|soon'), 'promise: only write what is live'],
  [word('nhiều cải tiến|cải thiện hiệu năng|sửa một số lỗi|various|bug fixes|performance improvements|minor'), 'vague: name the one thing that changed'],
  [word('hoàn hảo|tốt nhất|đột phá|100%|perfect|best|revolutionary|seamless|powerful'), 'boast: give a fact or a number'],
  [/—/u, 'long dash: use a comma, a colon or two sentences'],
  [/[\w.+-]+@[\w-]+\.\w+|localhost|\b\d{1,3}(?:\.\d{1,3}){3}\b/u, 'e-mail or internal address'],
]
// Only these sites may be named in public text. Anything else is treated as an internal address.
const SITES = ['emageai.studio', 'github.com', 'instagram.com', 'linkedin.com', 'threads.com']
const strangeSites = (text) => [...new Set((text.match(/(?:[a-z0-9-]+\.)+(?:com|vn|studio|tech|agency|net|org|io|dev|app|ai|cloud)(?![\w-])/giu) ?? []).map((h) => h.toLowerCase().replace(/^www\./, '')))].filter((h) => !SITES.includes(h))
const BANNED_VI = [[word('bạn'), 'write "shop", not "bạn"']]

const num = (v) => v.split('.').map(Number)
const cmp = (a, b) => { const [x, y] = [num(a), num(b)]; return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] }
const follows = (a, b) => { const [M, m, p] = num(a); return [`${M + 1}.0.0`, `${M}.${m + 1}.0`, `${M}.${m}.${p + 1}`].includes(b) }
const day = (iso) => iso.split('-').reverse().join('/')

function parse(file, text) {
  const head = /^---\n([\s\S]*?)\n---\n/.exec(text)
  if (!head) throw new Error(`${file}: no header between --- lines`)
  const meta = Object.fromEntries(head[1].split('\n').map((l) => { const i = l.indexOf(':'); return [l.slice(0, i).trim(), l.slice(i + 1).trim()] }))
  const body = text.slice(head[0].length)
  const part = (lang) => (new RegExp(`(?:^|\\n)## ${lang}\\n([\\s\\S]*?)(?=\\n## |$)`).exec(body)?.[1] ?? '').split('\n').filter((l) => l.trim())
  const items = (lang) => part(lang).map((line) => { const m = /^- \[([^\]]+)\] (.+)$/.exec(line); return m ? { tag: m[1], text: m[2] } : { bad: line } })
  return { file, ...meta, vi: items('vi'), en: items('en') }
}

function load(dir) {
  return readdirSync(dir).filter((f) => f.endsWith('.md') && !f.startsWith('_')).map((f) => parse(f, readFileSync(join(dir, f), 'utf8'))).sort((a, b) => cmp(a.version, b.version))
}

function problems(notes) {
  const out = []
  const today = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10) // Vietnam time
  notes.forEach((n, i) => {
    const say = (m) => out.push(`${n.file}: ${m}`)
    const strict = cmp(n.version, STRICT_FROM) >= 0
    if (!/^\d+\.\d+\.\d+$/.test(n.version) || n.file !== `${n.version}.md`) say('file name and version must be the same, like 2.8.0.md')
    if (!/^\d{4}-\d{2}-\d{2}$/.test(n.date ?? '') || Number.isNaN(Date.parse(n.date))) say('date must be YYYY-MM-DD')
    else if (n.date > today) say(`date ${n.date} is in the future: write the note when the update is live`)
    const prev = notes[i - 1]
    if (prev && !follows(prev.version, n.version)) say(`${n.version} cannot follow ${prev.version}`)
    if (prev && n.date < prev.date) say(`date is before ${prev.version} (${prev.date})`)
    if (!['yes', 'no'].includes(n.ui)) say('ui must be yes or no')
    if (n.image === 'none' || !n.image) { if (n.ui === 'yes' && strict) say('ui: yes needs a picture in images/') }
    else if (!n.image.startsWith(`images/${n.version}-`)) say(`picture name must start with images/${n.version}-`)
    else if (!existsSync(join(ROOT, n.image))) say(`picture not found: ${n.image}`)
    else if (statSync(join(ROOT, n.image)).size > MAX.imageKB * 1024) say(`picture is over ${MAX.imageKB} KB`)
    if (n.image && n.image !== 'none' && !(n.alt_vi && n.alt_en)) say('a picture needs alt_vi and alt_en: say what is in it')
    if (strict && !/^[0-9a-f]{7,12}$/.test(n.source ?? '')) say('source must be the short id of the version that is live')
    for (const lang of ['vi', 'en']) {
      const title = n[`title_${lang}`] ?? ''
      const banned = lang === 'vi' ? [...BANNED, ...BANNED_VI] : BANNED
      const words = (text, where) => banned.forEach(([re, why]) => { const hit = re.exec(text); if (hit) say(`${where}: "${hit[0]}" (${why})`) })
      if (!title || [...title].length > MAX.title) say(`title_${lang} must have 1 to ${MAX.title} characters (now ${[...title].length})`)
      if (/[.!]$/.test(title)) say(`title_${lang} must not end with a full stop or "!"`)
      words(title, `title_${lang}`)
      words(n[`alt_${lang}`] ?? '', `alt_${lang}`)
      if (n[lang].length < 1 || n[lang].length > MAX.bullets) say(`${lang}: 1 to ${MAX.bullets} lines (now ${n[lang].length})`)
      n[lang].forEach((b, k) => {
        const where = `${lang} line ${k + 1}`
        if (b.bad) return say(`${where}: must look like "- [${TAGS[lang][0]}] One sentence."`)
        if (!TAGS[lang].includes(b.tag)) say(`${where}: tag must be ${TAGS[lang].join(', ')}`)
        if ([...b.text].length > MAX.bullet) say(`${where}: ${[...b.text].length} characters, at most ${MAX.bullet}`)
        if (!b.text.endsWith('.') || /[.!?]\s+\p{Lu}/u.test(b.text)) say(`${where}: exactly one sentence, ending with a full stop`)
        words(b.text, where)
      })
    }
    if (n.vi.map((b) => TAGS.vi.indexOf(b.tag)).join() !== n.en.map((b) => TAGS.en.indexOf(b.tag)).join()) say('vi and en must have the same lines in the same order')
  })
  return out
}

const lines = (n, lang) => n[lang].map((b) => `- **${b.tag}:** ${b.text}`).join('\n')
const heading = (n, lang) => `${n.version} · ${day(n.date)} · ${n[`title_${lang}`]}`
const hasPicture = (n) => Boolean(n.image && n.image !== 'none')
const picture = (n, lang, base = '') => (hasPicture(n) ? `\n\n![${n[`alt_${lang}`]}](${base}${n.image})` : '')
const era = (n) => ({ 0: 'KYE', 1: 'MUSE Studio' })[num(n.version)[0]] ?? 'Emage AI'
// The GitHub Release title. It always starts with "Emage AI", the name people search for.
const releaseTitle = (n) => `Emage AI ${n.version}${era(n) === 'Emage AI' || n.title_vi.startsWith(era(n)) ? '' : ` (${era(n)})`} · ${n.title_vi}`
// A picture without words is invisible to search engines and screen readers.
const noAlt = (text) => /!\[\s*\]\(/.test(text) || (text.match(/<img\b[^>]*>/g) ?? []).some((t) => !/\balt="[^"]+"/.test(t))

function outputs(notes) {
  const newest = [...notes].reverse()
  const [top, ...rest] = newest
  const files = {}
  // Read by emageai.studio: keep the shape when changing it.
  files['releases.json'] = `${JSON.stringify(newest.map((n) => ({
    version: n.version, date: n.date, era: era(n), title: { vi: n.title_vi, en: n.title_en }, items: { vi: n.vi, en: n.en },
    ...(hasPicture(n) ? { image: n.image, alt: { vi: n.alt_vi, en: n.alt_en } } : {}),
  })), null, 2)}\n`
  for (const lang of ['vi', 'en']) {
    const vi = lang === 'vi'
    const log = vi ? 'CHANGELOG.md' : 'CHANGELOG.en.md'
    files[log] = `${vi
      ? '# Emage AI: lịch sử cập nhật\n\nMới nhất ở trên. [English](CHANGELOG.en.md)\n\nBản 2.x là Emage AI, 1.x là MUSE Studio, 0.x là KYE. Số phiên bản trước 2.7.1 được đặt lại ngày 25/12/2026 theo ngày phát triển từng tính năng.'
      : '# Emage AI changelog\n\nNewest first. [Tiếng Việt](CHANGELOG.md)\n\n2.x is Emage AI, 1.x is MUSE Studio, 0.x is KYE. Versions before 2.7.1 were numbered afterwards, on 25/12/2026, from the date each feature was built.'}\n\n${
      newest.map((n) => `## ${heading(n, lang)}\n\n${lines(n, lang)}${picture(n, lang)}`).join('\n\n')}\n`
    const readme = vi ? 'README.md' : 'README.en.md'
    const block = `### ${heading(top, lang)}\n\n${lines(top, lang)}\n\n${vi ? '**Các bản trước**' : '**Earlier updates**'}\n\n${
      rest.slice(0, 5).map((n) => `- **${n.version}** (${day(n.date)}): ${n[`title_${lang}`]}`).join('\n')}\n\n${vi ? `[Xem toàn bộ lịch sử](${log})` : `[See the full history](${log})`}`
    const old = readFileSync(join(ROOT, readme), 'utf8')
    const marks = /(<!-- release:notes -->\n)[\s\S]*?(<!-- \/release:notes -->)/
    if (!marks.test(old)) throw new Error(`${readme}: the release:notes markers are missing`)
    files[readme] = old.replace(marks, (_, a, b) => `${a}${block}\n${b}`)
  }
  return files
}

const [cmd, arg] = process.argv.slice(2)
const dir = cmd === 'check' && arg ? arg : join(ROOT, 'releases')
if (cmd === 'new') {
  const file = join(dir, `${arg}.md`)
  if (!/^\d+\.\d+\.\d+$/.test(arg ?? '') || existsSync(file)) { console.error('Give a new version, like 2.8.0'); process.exit(1) }
  const today = new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10)
  writeFileSync(file, readFileSync(join(dir, '_template.md'), 'utf8').replace(/^version: .*$/m, `version: ${arg}`).replace(/^date: .*$/m, `date: ${today}`))
  console.log(`releases/${arg}.md`)
} else if (cmd === 'build') {
  for (const [name, text] of Object.entries(outputs(load(dir)))) writeFileSync(join(ROOT, name), text)
  console.log('CHANGELOG.md, CHANGELOG.en.md, README.md, README.en.md, releases.json are up to date')
} else if (cmd === 'check') {
  const notes = load(dir)
  const bad = problems(notes)
  const pages = [...readdirSync(dir).map((f) => join(dir, f)), ...(arg ? [] : readdirSync(ROOT).map((f) => join(ROOT, f)))].filter((f) => f.endsWith('.md'))
  for (const f of pages) {
    const text = readFileSync(f, 'utf8')
    const name = f.slice(f.lastIndexOf('/') + 1)
    for (const h of strangeSites(text)) bad.push(`${name}: "${h}" is not a public site (list SITES in scripts/release.mjs)`)
    if (noAlt(text)) bad.push(`${name}: a picture has no description (alt)`)
  }
  if (!arg) for (const [name, text] of Object.entries(outputs(notes))) if (!existsSync(join(ROOT, name)) || readFileSync(join(ROOT, name), 'utf8') !== text) bad.push(`${name}: run "node scripts/release.mjs build"`)
  if (bad.length) { console.error(bad.join('\n')); process.exit(1) }
  console.log(`${notes.length} notes, all rules kept. Newest: ${notes.at(-1).version}`)
} else if (cmd === 'notes') {
  const n = load(dir).find((x) => x.version === arg)
  if (!n) { console.error(`No note for ${arg}`); process.exit(1) }
  const pic = hasPicture(n) ? `\n\n![${n.alt_vi}](${REPO_URL}/blob/main/${n.image}?raw=true)` : ''
  console.log(`**${day(n.date)}**\n\n${lines(n, 'vi')}${pic}\n\n**English: ${n.title_en}**\n\n${lines(n, 'en')}`)
} else if (cmd === 'list') {
  for (const n of load(dir)) console.log(`${n.version}\t${releaseTitle(n)}`)
} else {
  console.error('Use: new <version> | build | check [dir] | notes <version> | list'); process.exit(1)
}
