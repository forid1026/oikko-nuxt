export interface PostItem {
  path: string
  title: string
  summary: string
  publishedAt: string
  topic: string
  cover?: string | null
}

/** /v1/blogs/{slug}: content HTML (অ্যাডমিনের এডিটর থেকে) */
export interface PostDetail extends PostItem {
  content: string | null
  seo?: { metaTitle?: string | null; metaDescription?: string | null }
}
