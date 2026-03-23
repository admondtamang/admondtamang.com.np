'use client'

import { useTheme } from './ThemeProvider'

export default function Statusbar() {
  const { theme } = useTheme()

  return (
    <div
      style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'var(--fg)', color: 'var(--bg)',
        padding: '4px 16px', fontSize: '10px', fontWeight: 500,
        letterSpacing: '0.05em', display: 'flex',
        justifyContent: 'space-between', alignItems: 'center',
        transition: 'background 0.2s, color 0.2s',
      }}
    >
      <span>admond tamang · portfolio</span>
      <span>theme: {theme}</span>
    </div>
  )
}
