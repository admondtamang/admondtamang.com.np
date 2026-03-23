import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { remark } from 'remark'
import html from 'remark-html'

const postsDir = path.join(process.cwd(), 'content/posts')

export interface PostMeta {
  slug: string
  title: string
  date: string
  description: string
  tags: string[]
  readTime: number
}

export interface Post extends PostMeta {
  contentHtml: string
}

export async function getAllPosts(): Promise<PostMeta[]> {
  const files = fs.readdirSync(postsDir).filter((f) => f.endsWith('.md'))

  const posts = files.map((filename) => {
    const slug = filename.replace(/\.md$/, '')
    const fullPath = path.join(postsDir, filename)
    const fileContents = fs.readFileSync(fullPath, 'utf8')
    const { data } = matter(fileContents)

    const tagsRaw: string = data.tags ?? ''
    const tags = tagsRaw.split(', ').map((t: string) => t.trim()).filter(Boolean)

    return {
      slug,
      title: data.title as string,
      date: String(data.date).slice(0, 10),
      description: data.description as string,
      tags,
      readTime: data.readTime as number,
    }
  })

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1))
}

export async function getPost(slug: string): Promise<Post | null> {
  const fullPath = path.join(postsDir, `${slug}.md`)

  if (!fs.existsSync(fullPath)) return null

  const fileContents = fs.readFileSync(fullPath, 'utf8')
  const { data, content } = matter(fileContents)

  const processedContent = await remark().use(html).process(content)
  const contentHtml = processedContent.toString()

  const tagsRaw: string = data.tags ?? ''
  const tags = tagsRaw.split(', ').map((t: string) => t.trim()).filter(Boolean)

  return {
    slug,
    title: data.title as string,
    date: String(data.date).slice(0, 10),
    description: data.description as string,
    tags,
    readTime: data.readTime as number,
    contentHtml,
  }
}
