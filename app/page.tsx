import type { Metadata } from 'next'
import Link from 'next/link'
import ThemeSelector from '@/components/ThemeSelector'
import { getAllPosts } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Admond Tamang — Full-Stack Developer',
  description:
    'Full-stack web developer with 4 years building production systems. React, Next.js, NestJS, Golang, AWS. Based in Kathmandu, open to remote work.',
  alternates: { canonical: 'https://admondtamang.com' },
  openGraph: {
    url: 'https://admondtamang.com',
    title: 'Admond Tamang — Full-Stack Developer',
    description:
      'Full-stack web developer with 4 years building production systems. React, Next.js, NestJS, Golang, AWS. Based in Kathmandu, open to remote work.',
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Admond Tamang',
  url: 'https://admondtamang.com',
  jobTitle: 'Full-Stack Web Developer',
  email: 'admondtamang@gmail.com',
  telephone: '+9779803505416',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kathmandu',
    addressCountry: 'NP',
  },
  sameAs: ['https://admondtamang.com/blog'],
  knowsAbout: ['JavaScript', 'TypeScript', 'React', 'Next.js', 'NestJS', 'Golang', 'Node.js', 'AWS', 'PostgreSQL', 'MongoDB'],
}

const S = {
  page:   { maxWidth: '720px', margin: '0 auto', padding: '0 24px 80px' } as React.CSSProperties,
  prompt: { color: 'var(--dim)', fontSize: '12px', marginBottom: '20px', paddingTop: '56px' } as React.CSSProperties,
  sym:    { color: 'var(--fg)' } as React.CSSProperties,
  cmd:    { color: 'var(--fg)', fontWeight: 600 } as React.CSSProperties,
  rule:   { border: 'none', borderTop: '1px solid var(--dim)', margin: '0 0 32px' } as React.CSSProperties,
}

export default async function Home() {
  const posts = await getAllPosts()
  const recentPosts = posts.slice(0, 3)

  return (
    <div style={S.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── HERO ──────────────────────────────────── */}
      <section id="top" style={{ paddingBottom: '56px' }}>
        <div style={S.prompt}>
          <span style={S.sym}>$</span>{' '}
          <span style={S.cmd}>./init</span>
        </div>
        <hr style={S.rule} />

        <h1 style={{ fontSize: 'clamp(32px, 6vw, 52px)', fontWeight: 600, lineHeight: 1.05, letterSpacing: '-0.02em', marginBottom: '16px', margin: '0 0 16px' }}>
          Admond Tamang<span className="cursor" />
        </h1>
        <div style={{ fontSize: '12px', color: 'var(--dim)', letterSpacing: '0.06em', textTransform: 'uppercase' as const, marginBottom: '28px' }}>
          Full-Stack Web Developer
        </div>
        <p style={{ fontSize: '13px', lineHeight: 1.75, maxWidth: '540px', marginBottom: '36px', opacity: 0.75 }}>
          4 years engineering production-grade systems across the full stack.
          React to NestJS, MongoDB to PostgreSQL, local to AWS. I write code that ships, scales, and stays maintainable.
        </p>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' as const, marginBottom: '36px' }}>
          {['Kathmandu, Nepal', 'Open to work', 'Remote-friendly'].map((item) => (
            <span key={item} style={{ fontSize: '11px', color: 'var(--dim)', letterSpacing: '0.04em' }}>
              <span style={S.sym}>→ </span>{item}
            </span>
          ))}
        </div>
        <a href="mailto:admondtamang@gmail.com" className="hero-cta-primary">Get in touch</a>
        <a href="#work" className="hero-cta-secondary">View work ↓</a>
      </section>

      {/* ── SKILLS ────────────────────────────────── */}
      <section id="skills" style={{ paddingBottom: '56px' }}>
        <div style={S.prompt}>
          <span style={S.sym}>$</span>{' '}
          <span style={S.cmd}>cat skills.txt</span>
        </div>
        <hr style={S.rule} />

        {[
          { key: 'languages',  val: 'JavaScript  TypeScript  Golang  Node.js' },
          { key: 'frameworks', val: 'React  Next.js  NestJS  React Native' },
          { key: 'databases',  val: 'MongoDB  PostgreSQL' },
          { key: 'cloud',      val: 'AWS EC2  S3  Amplify  Docker  CI/CD' },
          { key: 'other',      val: 'Microservices  REST APIs  Agile' },
        ].map(({ key, val }, i, arr) => (
          <div
            key={key}
            className="skill-line"
            style={{
              display: 'grid',
              gridTemplateColumns: '130px 1fr',
              gap: '16px',
              padding: '7px 0',
              borderBottom: i < arr.length - 1 ? '1px solid var(--dim)' : 'none',
              fontSize: '12px',
            }}
          >
            <span style={{ color: 'var(--dim)', letterSpacing: '0.04em' }}>{key}</span>
            <span>{val}</span>
          </div>
        ))}
      </section>

      {/* ── WORK ──────────────────────────────────── */}
      <section id="work" style={{ paddingBottom: '56px' }}>
        <div style={S.prompt}>
          <span style={S.sym}>$</span>{' '}
          <span style={S.cmd}>cat work.log</span>
        </div>
        <hr style={S.rule} />

        {[
          {
            co: 'Webpoint',
            date: 'Dec 2022 — present',
            role: 'Software Engineer II',
            desc: 'Full-stack development with Golang, Node.js, and React. Led feature delivery, code reviews, and shipped products that increased user engagement.',
          },
          {
            co: 'Kingsway',
            date: 'Feb 2024 — present',
            role: 'Teacher',
            desc: 'Teaching full-stack development. Mentoring junior developers and building structured curriculum aligned with industry practices.',
          },
          {
            co: 'General Technology',
            date: 'Oct 2021 — Dec 2022',
            role: 'Web Developer',
            desc: 'Project lead in an Agile team. Gathered requirements, resolved VAPT security issues, maintained code quality, and coordinated team deliverables.',
          },
          {
            co: 'Pathao',
            date: 'Oct 2021 — Dec 2021',
            role: 'Junior Web Developer',
            desc: 'Built a headless e-commerce site (WordPress + React), developed a mobile PWA, and designed user-facing interfaces.',
          },
        ].map(({ co, date, role, desc }, i, arr) => (
          <div
            key={co}
            style={{
              padding: '20px 0',
              borderBottom: i < arr.length - 1 ? '1px solid var(--dim)' : 'none',
            }}
          >
            <div
              className="work-header"
              style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '16px', alignItems: 'baseline', marginBottom: '8px' }}
            >
              <span style={{ fontSize: '14px', fontWeight: 600 }}>{co}</span>
              <span style={{ fontSize: '11px', color: 'var(--dim)', whiteSpace: 'nowrap' as const }}>{date}</span>
            </div>
            <div style={{ fontSize: '11px', color: 'var(--dim)', letterSpacing: '0.04em', textTransform: 'uppercase' as const, marginBottom: '10px' }}>
              {role}
            </div>
            <div style={{ fontSize: '12px', opacity: 0.7, lineHeight: 1.7 }}>{desc}</div>
          </div>
        ))}
      </section>

      {/* ── RECENT POSTS ──────────────────────────── */}
      {recentPosts.length > 0 && (
        <section id="posts" style={{ paddingBottom: '56px' }}>
          <div style={S.prompt}>
            <span style={S.sym}>$</span>{' '}
            <span style={S.cmd}>ls ~/blog/ | head -3</span>
          </div>
          <hr style={S.rule} />

          {recentPosts.map(({ slug, title, date, description, tags }, i) => (
            <Link
              key={slug}
              href={`/blog/${slug}`}
              style={{
                display: 'block',
                padding: '16px 0',
                borderBottom: i < recentPosts.length - 1 ? '1px solid var(--dim)' : 'none',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '16px', marginBottom: '6px' }}>
                <span style={{ fontSize: '13px', fontWeight: 600 }}>{title}</span>
                <span style={{ fontSize: '11px', color: 'var(--dim)', whiteSpace: 'nowrap' as const, flexShrink: 0 }}>{date}</span>
              </div>
              <div style={{ fontSize: '12px', color: 'var(--dim)', marginBottom: '8px', lineHeight: 1.6 }}>{description}</div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' as const }}>
                {tags.map((tag) => (
                  <span key={tag} style={{ fontSize: '10px', color: 'var(--dim)', letterSpacing: '0.06em', textTransform: 'uppercase' as const }}>
                    [{tag}]
                  </span>
                ))}
              </div>
            </Link>
          ))}

          <div style={{ marginTop: '20px' }}>
            <Link href="/blog" style={{ fontSize: '11px', letterSpacing: '0.06em', borderBottom: '1px solid var(--dim)', paddingBottom: '1px' }}>
              all posts →
            </Link>
          </div>
        </section>
      )}

      {/* ── THEME SELECTOR ────────────────────────── */}
      <section id="themes">
        <div style={S.prompt}>
          <span style={S.sym}>$</span>{' '}
          <span style={S.cmd}>set-theme --list</span>
        </div>
        <hr style={S.rule} />
        <ThemeSelector />
      </section>

      {/* ── CONTACT ───────────────────────────────── */}
      <section id="contact" style={{ paddingBottom: '72px' }}>
        <div style={S.prompt}>
          <span style={S.sym}>$</span>{' '}
          <span style={S.cmd}>./contact.sh</span>
        </div>
        <hr style={S.rule} />

        {[
          { key: 'email',     val: <a key="email-a" href="mailto:admondtamang@gmail.com" style={{ borderBottom: '1px solid var(--dim)', transition: 'border-color 0.12s' }}>admondtamang@gmail.com</a> },
          { key: 'phone',     val: <a key="phone-a" href="tel:+9779803505416" style={{ borderBottom: '1px solid var(--dim)', transition: 'border-color 0.12s' }}>+977 9803505416</a> },
          { key: 'location',  val: 'Gongabu, Kathmandu, Nepal' },
          { key: 'education', val: 'BSc & MSc Computing — Coventry University (2022–2026)' },
          { key: 'status',    val: 'open to work — remote or on-site' },
        ].map(({ key, val }, i, arr) => (
          <div
            key={key}
            style={{
              display: 'grid',
              gridTemplateColumns: '90px 1fr',
              gap: '16px',
              padding: '8px 0',
              borderBottom: i < arr.length - 1 ? '1px solid var(--dim)' : 'none',
              fontSize: '12px',
            }}
          >
            <span style={{ color: 'var(--dim)', letterSpacing: '0.04em' }}>{key}</span>
            <span>{val}</span>
          </div>
        ))}
      </section>

    </div>
  )
}
