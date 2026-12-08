// static ডেমো (npm run demo): API-র বদলে scripts/build-demo.mjs-এর নেওয়া কপি থেকে উত্তর দেয়।
// সাধারণ build-এ ফাইলটি থাকে না, তাই কিছুই যোগ হয় না।
const files = import.meta.glob<{ default: any }>('../static-snapshot/*.json')

export async function staticApi(path: string, options: any = {}): Promise<any> {
  if ((options.method ?? 'GET') !== 'GET') {
    throw Object.assign(new Error('demo'), { data: { message: 'এটি দেখানোর জন্য ডেমো কপি, ফর্ম এখনো চালু হয়নি।' } })
  }
  const load = files['../static-snapshot/data.json']
  if (!load) throw new Error('static snapshot পাওয়া যায়নি')
  const db = (await load()).default
  const q = options.query ?? {}
  const [, name = '', slug] = path.split('/')
  const missing = () => createError({ statusCode: 404, statusMessage: 'পাওয়া যায়নি' })

  if (name === 'bootstrap') return { data: db.bootstrap }
  if (name === 'team') return db.team
  if (name === 'projects' || name === 'blogs') {
    if (slug) {
      const item = db[`${name}BySlug`][slug]
      if (!item) throw missing()
      return { data: item }
    }
    let list = db[name] as any[]
    if (q.status) list = list.filter((p) => p.status === q.status)
    if (q.per_page) list = list.slice(0, Number(q.per_page))
    return { data: list }
  }
  if (name === 'gallery') {
    let list = db.gallery as any[]
    if (q.category) list = list.filter((g) => g.category === q.category)
    if (q.limit) return { data: list.slice(0, Number(q.limit)) }
    const per = Number(q.per_page) || list.length || 1
    const page = Number(q.page) || 1
    return {
      data: list.slice((page - 1) * per, page * per),
      meta: { current_page: page, last_page: Math.max(1, Math.ceil(list.length / per)), total: list.length },
    }
  }
  throw missing()
}
