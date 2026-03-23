import type { Metadata } from 'next'
import { IBM_Plex_Mono } from 'next/font/google'
import './globals.css'
import ThemeProvider from '@/components/ThemeProvider'
import Titlebar from '@/components/Titlebar'
import Statusbar from '@/components/Statusbar'

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-mono',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://admondtamang.com'),
  title: {
    default: 'Admond Tamang — Full-Stack Developer',
    template: '%s — Admond Tamang',
  },
  description:
    'Full-stack web developer with 4 years building production systems. React, Next.js, NestJS, Golang, AWS. Based in Kathmandu, open to remote work.',
  keywords: ['full-stack developer', 'web developer', 'React', 'Next.js', 'NestJS', 'Golang', 'TypeScript', 'Kathmandu', 'Nepal'],
  authors: [{ name: 'Admond Tamang', url: 'https://admondtamang.com' }],
  creator: 'Admond Tamang',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://admondtamang.com',
    siteName: 'Admond Tamang',
    title: 'Admond Tamang — Full-Stack Developer',
    description:
      'Full-stack web developer with 4 years building production systems. React, Next.js, NestJS, Golang, AWS. Based in Kathmandu, open to remote work.',
  },
  twitter: {
    card: 'summary',
    title: 'Admond Tamang — Full-Stack Developer',
    description:
      'Full-stack web developer with 4 years building production systems. React, Next.js, NestJS, Golang, AWS.',
    creator: '@admondtamang',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" data-theme="mono" className={ibmPlexMono.variable}>
      <body className="bg-bg text-fg font-mono">
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var t=localStorage.getItem('theme')||'mono';document.documentElement.setAttribute('data-theme',t);})();`,
          }}
        />
        <ThemeProvider>
          <Titlebar />
          {children}
          <Statusbar />
        </ThemeProvider>
      </body>
    </html>
  )
}
