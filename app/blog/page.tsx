import type { Metadata } from 'next'
import Link from 'next/link'
import { getAllPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Writing on React, TypeScript, Golang, and software engineering. Practical takes from building production systems.',
  alternates: { canonical: 'https://admondtamang.com/blog' },
  openGraph: {
    url: 'https://admondtamang.com/blog',
    title: 'Blog — Admond Tamang',
    description: 'Writing on React, TypeScript, Golang, and software engineering. Practical takes from building production systems.',
  },
}

const S = {
  page:   { maxWidth: '720px', margin: '0 auto', padding: '0 24px 80px' } as React.CSSProperties,
  prompt: { color: 'var(--dim)', fontSize: '12px', marginBottom: '20px', paddingTop: '56px' } as React.CSSProperties,
  sym:    { color: 'var(--fg)' } as React.CSSProperties,
  cmd:    { color: 'var(--fg)', fontWeight: 600 } as React.CSSProperties,
  rule:   { border: 'none', borderTop: '1px solid var(--dim)', margin: '0 0 32px' } as React.CSSProperties,
  back:   { fontSize: '11px', letterSpacing: '0.06em', borderBottom: '1px solid var(--dim)', paddingBottom: '1px' } as React.CSSProperties,
}

export default async function BlogPage() {
  const posts = await getAllPosts()

  return (
    <div style={S.page}>

      <div style={{ paddingTop: '32px', paddingBottom: '8px' }}>
        <Link href="/" style={S.back}>← home</Link>
      </div>

      <div style={S.prompt}>
        <span style={S.sym}>$</span>{' '}
        <span style={S.cmd}>ls ~/blog/</span>
      </div>
      <hr style={S.rule} />

      {posts.length === 0 ? (
        <div style={{ fontSize: '12px', color: 'var(--dim)' }}>no posts yet.</div>
      ) : (
        <>
          {posts.map(({ slug, title, date, description, tags, readTime }, i) => (
            <Link
              key={slug}
              href={`/blog/${slug}`}
              style={{
                display: 'block',
                padding: '18px 0',
                borderBottom: i < posts.length - 1 ? '1px solid var(--dim)' : 'none',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', marginBottom: '6px' }}>
                <span style={{ fontSize: '13px', fontWeight: 600 }}>{title}</span>
                <span style={{ fontSize: '11px', color: 'var(--dim)', whiteSpace: 'nowrap', flexShrink: 0 }}>
                  {date} · {readTime ?? 1} min
                </span>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--dim)', lineHeight: 1.6, marginBottom: '8px' }}>{description}</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {tags.map((tag) => (
                  <span key={tag} style={{ fontSize: '10px', color: 'var(--dim)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                    [{tag}]
                  </span>
                ))}
              </div>
            </Link>
          ))}

          <div style={{ marginTop: '32px', fontSize: '11px', color: 'var(--dim)' }}>
            {posts.length} entries · sorted by date
          </div>
        </>
      )}

    </div>
  )
}
