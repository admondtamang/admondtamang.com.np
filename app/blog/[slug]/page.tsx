import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getAllPosts, getPost } from '@/lib/posts'

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPost(params.slug)
  if (!post) notFound()
  const url = `https://admondtamang.com/blog/${post.slug}`
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.title,
      description: post.description,
      publishedTime: post.date,
      authors: ['Admond Tamang'],
      tags: post.tags,
    },
    twitter: {
      card: 'summary',
      title: post.title,
      description: post.description,
    },
  }
}

const S = {
  page:   { maxWidth: '720px', margin: '0 auto', padding: '0 24px 80px' } as React.CSSProperties,
  prompt: { color: 'var(--dim)', fontSize: '12px', marginBottom: '20px', paddingTop: '56px' } as React.CSSProperties,
  sym:    { color: 'var(--fg)' } as React.CSSProperties,
  cmd:    { color: 'var(--fg)', fontWeight: 600 } as React.CSSProperties,
  rule:   { border: 'none', borderTop: '1px solid var(--dim)', margin: '0 0 32px' } as React.CSSProperties,
  back:   { fontSize: '11px', letterSpacing: '0.06em', borderBottom: '1px solid var(--dim)', paddingBottom: '1px' } as React.CSSProperties,
}

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPost(params.slug)
  if (!post) notFound()

  const { title, date, tags, readTime, contentHtml, description, slug } = post

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished: date,
    author: {
      '@type': 'Person',
      name: 'Admond Tamang',
      url: 'https://admondtamang.com',
    },
    url: `https://admondtamang.com/blog/${slug}`,
    keywords: tags.join(', '),
  }

  return (
    <div style={S.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div style={{ paddingTop: '32px', paddingBottom: '8px' }}>
        <Link href="/blog" style={S.back}>← all posts</Link>
      </div>

      <div style={S.prompt}>
        <span style={S.sym}>$</span>{' '}
        <span style={S.cmd}>cat {params.slug}.md</span>
      </div>
      <hr style={S.rule} />

      {/* Post header */}
      <div style={{ marginBottom: '32px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 600, color: 'var(--fg)', marginBottom: '10px', lineHeight: 1.2 }}>
          {title}
        </h1>
        <div style={{ fontSize: '12px', color: 'var(--dim)', marginBottom: '10px' }}>
          {date} · {readTime ?? 1} min read
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {tags.map((tag) => (
            <span key={tag} style={{ fontSize: '10px', color: 'var(--dim)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
              [{tag}]
            </span>
          ))}
        </div>
      </div>
      <hr style={S.rule} />

      {/* Markdown body */}
      <div className="prose-terminal" dangerouslySetInnerHTML={{ __html: contentHtml }} />

      {/* Bottom back link */}
      <div style={{ marginTop: '56px' }}>
        <Link href="/blog" style={S.back}>← all posts</Link>
      </div>

    </div>
  )
}
