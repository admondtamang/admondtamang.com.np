'use client'

import { useTheme } from './ThemeProvider'

const THEMES = ['mono', 'green', 'amber', 'paper'] as const

export default function ThemeSelector() {
  const { theme, setTheme } = useTheme()

  return (
    <section style={{ maxWidth: '720px', margin: '0 auto', padding: '0 24px 80px' }}>
      <div style={{ color: 'var(--dim)', fontSize: '12px', marginBottom: '20px', paddingTop: '40px' }}>
        <span style={{ color: 'var(--fg)' }}>$</span>{' '}
        <span style={{ color: 'var(--fg)', fontWeight: 600 }}>set-theme --list</span>
      </div>
      <hr style={{ border: 'none', borderTop: '1px solid var(--dim)', margin: '0 0 20px' }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        {THEMES.map((t) => (
          <button
            key={t}
            onClick={() => setTheme(t)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: 'var(--fg)',
              fontFamily: 'inherit',
              fontSize: '13px',
              padding: 0,
              textAlign: 'left',
            }}
          >
            <span style={{ color: theme === t ? 'var(--fg)' : 'var(--dim)', fontSize: '16px' }}>
              {theme === t ? '●' : '○'}
            </span>
            <span style={{ color: theme === t ? 'var(--fg)' : 'var(--dim)' }}>{t}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
