// Generates the SVGs used in README.md (light and dark). Text becomes outlines, so no font is needed to view them.
// To change something, edit the data below and run, from the repo root:
//   npm i --no-save opentype.js@1 @fontsource/space-grotesk @fontsource/space-mono simple-icons && node assets/generate.mjs
import { createRequire } from 'node:module'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const require = createRequire(join(process.cwd(), 'package.json'))
const opentype = require('opentype.js')
const icons = require('simple-icons')
const out = dirname(fileURLToPath(import.meta.url))

// ---------------------------------------------------------------- content
// [name, simple-icons key]; leave the key out when there is no icon
const STACK = [
  { id: 'backend', title: 'Backend', color: 'orange', items: [['Node.js', 'Nodedotjs'], ['TypeScript', 'Typescript'], ['JavaScript', 'Javascript'], ['NestJS', 'Nestjs'], ['Express', 'Express'], ['RabbitMQ', 'Rabbitmq'], ['REST APIs'], ['Microservices'], ['OpenAPI', 'Openapiinitiative'], ['Swagger', 'Swagger']] },
  { id: 'data', title: 'Data', color: 'cyan', items: [['SQL'], ['PostgreSQL', 'Postgresql'], ['MySQL', 'Mysql'], ['MongoDB', 'Mongodb'], ['Redis', 'Redis'], ['Prisma', 'Prisma'], ['TypeORM', 'Typeorm'], ['Sequelize', 'Sequelize'], ['BigQuery', 'Googlebigquery'], ['Supabase', 'Supabase']] },
  { id: 'frontend', title: 'Frontend', color: 'pink', items: [['React', 'React'], ['Next.js', 'Nextdotjs'], ['Tailwind CSS', 'Tailwindcss']] },
  { id: 'testing', title: 'Testing', color: 'violet', items: [['Jest', 'Jest'], ['Vitest', 'Vitest'], ['Unit tests'], ['Integration tests']] },
  { id: 'cloud', title: 'Cloud', color: 'green', items: [['Google Cloud', 'Googlecloud'], ['Cloud Functions'], ['Cloud Run'], ['App Engine'], ['Apigee'], ['Serverless'], ['Docker', 'Docker']] },
  { id: 'practices', title: 'Practices', color: 'yellow', items: [['Clean Architecture'], ['Clean Code'], ['SOLID'], ['Git', 'Git'], ['Scrum'], ['Kanban']] },
]

// ---------------------------------------------------------------- style
const HUE = { orange: '#ff7a1a', yellow: '#ffd43b', cyan: '#66e8f9', green: '#2bc46d', pink: '#ff9bd2', violet: '#b79cff' }
const INK = '#111111'
const THEMES = {
  light: { bg: '#fff6e5', dot: '#e6d9be', line: INK, card: '#ffffff', text: INK, soft: '#5c5546', chip: '#fff6e5', tag: INK, tagText: '#ffd43b' },
  dark: { bg: '#16130f', dot: '#332d24', line: '#f7ecd8', card: '#241f19', text: '#fff6e5', soft: '#c2b69f', chip: '#322b23', tag: '#ffd43b', tagText: INK },
}
const load = (p) => { const b = require('node:fs').readFileSync(require.resolve(p)); return opentype.parse(b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength)) }
const F = {
  bold: load('@fontsource/space-grotesk/files/space-grotesk-latin-700-normal.woff'),
  text: load('@fontsource/space-grotesk/files/space-grotesk-latin-500-normal.woff'),
  mono: load('@fontsource/space-mono/files/space-mono-latin-700-normal.woff'),
}
const width = (s, f, size, ls = 0) => F[f].getAdvanceWidth(s, size, { letterSpacing: ls })
const text = (s, x, y, f, size, fill, ls = 0) => `<path fill="${fill}" d="${F[f].getPath(s, x, y, size, { letterSpacing: ls }).toPathData(1)}"/>`
const icon = (k, x, y, size, fill) => `<path fill="${fill}" transform="translate(${x} ${y}) scale(${size / 24})" d="${icons['si' + k].path}"/>`
const box = (t, x, y, w, h, fill, { r = 8, sw = 3, sh = 6 } = {}) =>
  (sh ? `<rect x="${x + sh}" y="${y + sh}" width="${w}" height="${h}" rx="${r}" fill="${t.line}"/>` : '') +
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${t.line}" stroke-width="${sw}"/>`
const card = (t, x, y, w, h, color, head, opt) => box(t, x, y, w, h, t.card, opt) +
  `<path d="M${x} ${y + head}V${y + 8}a8 8 0 0 1 8-8H${x + w - 8}a8 8 0 0 1 8 8V${y + head}Z" fill="${HUE[color]}" stroke="${t.line}" stroke-width="3"/>`
const svg = (w, h, label, body, css = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label.replace(/&/g, '&amp;')}">${css && `<style>${css}</style>`}${body}</svg>\n`

// ---------------------------------------------------------------- pieces
function banner(t) {
  const W = 1200, H = 450
  const queues = [['node.js', 52], ['react', 173], ['gcp', 294]]
  const routes = queues.map(([, y]) => `M590 225H872C925 225 895 ${y + 52} 950 ${y + 52}`)
  let b = `<defs><pattern id="d" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="1.6" fill="${t.dot}"/></pattern></defs>`
  b += `<rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="${t.bg}"/><rect x="2" y="2" width="${W - 4}" height="${H - 4}" rx="14" fill="url(#d)" stroke="${t.line}" stroke-width="4"/>`
  b += routes.map((d) => `<path d="${d}" fill="none" stroke="${t.line}" stroke-width="9"/><path d="${d}" fill="none" stroke="${HUE.yellow}" stroke-width="4"/>`).join('')
  b += routes.map((_, i) => [0, 1].map((k) => `<rect class="m r${i}" style="animation-delay:-${(i * 1.4 + k * 2.1).toFixed(1)}s" x="-8" y="-8" width="16" height="16" rx="2" fill="${HUE.orange}" stroke="${t.line}" stroke-width="3"/>`).join('')).join('')
  b += card(t, 48, 48, 542, 346, 'orange', 50, { sh: 9 }) + text('PRODUCER', 72, 81, 'mono', 21, INK, 0.06)
  b += text('Paulo', 70, 194, 'bold', 104, t.text, -0.03) + text('Marioto', 70, 292, 'bold', 104, t.text, -0.03)
  const tag = 'Software Engineer / Full-stack', tw = width(tag, 'bold', 28)
  b += `<g transform="rotate(-1.5 72 350)"><rect x="70" y="322" width="${(tw + 32).toFixed(1)}" height="48" fill="${t.tag}"/>${text(tag, 86, 355, 'bold', 28, t.tagText)}</g>`
  b += card(t, 676, 172, 184, 106, 'yellow', 42) + text('EXCHANGE', 692, 200, 'mono', 19, INK, 0.05) + text('full-stack', 692, 254, 'bold', 31, t.text)
  for (const [n, y] of queues) b += card(t, 950, y, 200, 104, 'cyan', 40) + text('QUEUE', 966, y + 27, 'mono', 19, INK, 0.05) + text(n, 966, y + 80, 'bold', 31, t.text)
  const css = `.m{offset-rotate:0deg;animation:f 4.2s linear infinite}` + routes.map((d, i) => `.r${i}{offset-path:path("${d}")}`).join('') +
    `@keyframes f{from{offset-distance:0%}to{offset-distance:100%}}@media(prefers-reduced-motion:reduce){.m{animation:none;offset-distance:88%}}`
  return svg(W, H, 'Paulo Marioto, Software Engineer, Full-stack', b, css)
}
function stack(t, s, minHeight = 0) {
  const W = 400
  let b = '', x = 18, y = 64
  for (const [n, k] of s.items) {
    const pad = k ? 37 : 12
    const w = pad + width(n, 'text', 17) + 12
    if (x + w > W - 22) { x = 18; y += 46 }
    b += box(t, x, y, +w.toFixed(1), 36, t.chip, { r: 6, sw: 2, sh: 0 }) + (k ? icon(k, x + 11, y + 9, 18, t.text) : '') + text(n, x + pad, y + 24, 'text', 17, t.text)
    x += +w.toFixed(1) + 8
  }
  const H = Math.max(y + 36 + 30, minHeight)
  b = card(t, 3, 3, W - 12, H - 16, s.color, 46) + text(s.title, 20, 34, 'bold', 23, INK) + b
  return svg(W, H, `${s.title}: ${s.items.map((i) => i[0]).join(', ')}`, b)
}
function button(t) {
  const label = 'LinkedIn', w = Math.ceil(width(label, 'bold', 22)) + 44
  return svg(w + 8, 56, label, box(t, 2, 2, w, 46, HUE.cyan, { r: 8, sw: 3, sh: 5 }) + text(label, 24, 33, 'bold', 22, INK))
}

for (const [name, t] of Object.entries(THEMES)) {
  const save = (id, s) => writeFileSync(join(out, `${id}-${name}.svg`), s)
  save('banner', banner(t))
  save('linkedin', button(t))
  // cards sit two per row, so both get the height of the taller one
  const height = (s) => (s ? +stack(t, s).match(/height="(\d+)"/)[1] : 0)
  STACK.forEach((s, i) => save(`stack-${s.id}`, stack(t, s, height(STACK[i ^ 1]))))
}
