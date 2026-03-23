'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Titlebar() {
  const pathname = usePathname()

  const path = pathname.startsWith('/blog')
    ? 'admond@portfolio:~/blog'
    : 'admond@portfolio:~'

  return (
    <div
      style={{
        position: 'sticky', top: 0, zIndex: 10,
        background: 'var(--fg)', color: 'var(--bg)',
        padding: '5px 16px', fontSize: '11px', fontWeight: 600,
        letterSpacing: '0.06em', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        transition: 'background 0.2s, color 0.2s',
      }}
    >
      <span>{path}</span>
      <ul style={{ display: 'flex', gap: '20px', listStyle: 'none' }}>
        {[
          { href: '/', label: 'home' },
          { href: '/blog', label: 'blog' },
          { href: '/#contact', label: 'contact' },
        ].map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              style={{
                color: 'var(--bg)',
                opacity: pathname === href || (href === '/blog' && pathname.startsWith('/blog')) ? 1 : 0.6,
                fontSize: '11px',
                transition: 'opacity 0.1s',
              }}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
