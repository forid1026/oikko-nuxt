// static ডেমো বানায়: ১) API থেকে সব ডাটা ও ছবির কপি  ২) nuxt generate  ৩) ফল .output/public-এ
// চালানোর আগে oikko-api চালু থাকতে হবে। ব্যবহার: npm run demo -- https://demo.oikko-awo.com
// (ঠিকানাটি লাগে শেয়ারের ছবি ও লিংকের জন্য)
import { spawnSync } from 'node:child_process'
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { dirname, extname, join } from 'node:path'
import sharp from 'sharp'

const siteUrl = (process.argv[2] || 'https://demo.oikko-awo.com').replace(/\/$/, '')
const api = process.env.NUXT_PUBLIC_API_BASE || 'http://127.0.0.1:8000/v1'
const get = async (path) => {
  const res = await fetch(api + path, { headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`${path}: ${res.status}`)
  return res.json()
}
const bySlug = async (name, list) =>
  Object.fromEntries(await Promise.all(list.map(async (i) => {
    const slug = i.slug ?? i.path.split('/').pop()
    return [slug, (await get(`/${name}/${slug}`)).data]
  })))

const projects = (await get('/projects')).data
const blogs = (await get('/blogs')).data
let json = JSON.stringify({
  bootstrap: (await get('/bootstrap')).data,
  team: await get('/team'),
  gallery: (await get('/gallery')).data,
  projects,
  blogs,
  projectsBySlug: await bySlug('projects', projects),
  blogsBySlug: await bySlug('blogs', blogs),
})

// API-র ছবি নামিয়ে public/storage-এ (সর্বোচ্চ ১৬০০px), আর ঠিকানা /storage/... করা
const origins = [...new Set([new URL(api).origin, 'http://localhost:8000', 'http://127.0.0.1:8000'])]
const plain = json.replaceAll('\\/', '/')
const urls = new Set()
for (const o of origins) for (const m of plain.matchAll(new RegExp(`${o}/storage/[^"'\\\\ )<>]+`, 'g'))) urls.add(m[0])
rmSync('public/storage', { recursive: true, force: true })
let failed = 0
for (const url of urls) {
  const file = 'public' + decodeURIComponent(new URL(url).pathname)
  const res = await fetch(url)
  if (!res.ok) { failed++; console.warn('ছবি পাওয়া যায়নি:', url); continue }
  let buf = Buffer.from(await res.arrayBuffer())
  if (['.jpg', '.jpeg', '.png', '.webp'].includes(extname(file).toLowerCase())) {
    const small = await sharp(buf).rotate().resize({ width: 1600, height: 1600, fit: 'inside', withoutEnlargement: true }).toBuffer()
    if (small.length < buf.length) buf = small
  }
  mkdirSync(dirname(file), { recursive: true })
  writeFileSync(file, buf)
}
json = plain
for (const o of origins) json = json.replaceAll(`${o}/storage/`, '/storage/')
mkdirSync('app/static-snapshot', { recursive: true })
writeFileSync('app/static-snapshot/data.json', json)
console.log(`snapshot: ${projects.length} projects, ${blogs.length} posts, ${urls.size} images, ${failed} missing`)

const run = spawnSync('npx', ['nuxt', 'generate'], { stdio: 'inherit', shell: true, env: { ...process.env, NUXT_STATIC_DEMO: '1', NUXT_PUBLIC_SITE_URL: siteUrl } })
rmSync('app/static-snapshot', { recursive: true, force: true })
rmSync('public/storage', { recursive: true, force: true })
if (run.status !== 0) process.exit(run.status ?? 1)

const out = '.output/public'

// Facebook/WhatsApp-এর জন্য প্রতিটি পেজের শেয়ার-ছবি ১২০০×৬৩০ JPG
const pages = readdirSync(out, { recursive: true }).filter((f) => String(f).endsWith('.html')).map((f) => join(out, String(f)))
const made = new Map()
for (const file of pages) {
  let html = readFileSync(file, 'utf8')
  const url = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1]
  if (!url?.startsWith(siteUrl + '/')) continue
  if (url === `${siteUrl}/og.jpg`) made.set(url, url)
  if (!made.has(url)) {
    const source = join(out, decodeURIComponent(url.slice(siteUrl.length)))
    if (!existsSync(source)) { console.warn('শেয়ার-ছবি নেই:', url); continue }
    // ফাইলের নাম ছবির ঠিকানা থেকে: /storage/projects/x.webp -> /og/projects-x.jpg
    const name = `/og/${decodeURIComponent(url.slice(siteUrl.length)).split('/').filter(Boolean).slice(-2).join('-').replace(/\.\w+$/, '')}.jpg`
    mkdirSync(join(out, 'og'), { recursive: true })
    await sharp(source).resize(1200, 630, { fit: 'cover', position: 'attention' }).jpeg({ quality: 82 }).toFile(join(out, name))
    made.set(url, siteUrl + name)
  }
  html = html.replaceAll(`content="${url}"`, `content="${made.get(url)}"`)
    .replace('<meta property="og:image"', '<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:type" content="image/jpeg"><meta property="og:image"')
  writeFileSync(file, html)
}
console.log(`শেয়ার-ছবি: ${made.size}টি`)

// ডেমো কপি সার্চ ইঞ্জিনে যাবে না; Apache/cPanel-এ /about-এর মতো ঠিকানা সরাসরি খোলে
// শেয়ার-প্রিভিউয়ের বটদের পড়তে দিতে হয়, বাকি সবার জন্য বন্ধ
const bots = ['facebookexternalhit', 'Facebot', 'WhatsApp', 'Twitterbot', 'LinkedInBot', 'TelegramBot']
writeFileSync(`${out}/robots.txt`, bots.map((b) => `User-agent: ${b}\nAllow: /\n\n`).join('') + 'User-agent: *\nDisallow: /\n')
rmSync(`${out}/sitemap.xml`, { force: true })
writeFileSync(`${out}/.htaccess`, `Options -Indexes
DirectorySlash Off
ErrorDocument 404 /404.html
<IfModule mod_headers.c>
  Header set X-Robots-Tag "noindex, nofollow"
</IfModule>
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} -d
  RewriteCond %{REQUEST_FILENAME}/index.html -f
  RewriteRule ^(.+?)/?$ $1/index.html [L]
</IfModule>
`)
console.log(`তৈরি: ${out}  (এই ফোল্ডারের ভেতরের সব কিছু upload করুন)`)
