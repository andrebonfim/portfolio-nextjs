import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'André Luis Bonfim — Software Engineer',
  description:
    'Engenheiro de Software focado em Python (FastAPI/Django) e tecnologias front-end modernas como Next.js, React e Tailwind CSS. Desenvolvimento de sistemas de alta performance e disponibilidade.',
  icons: { icon: '/favicon.svg' },
  other: { 'fediverse:creator': '@andrebonfim@mastodon.social' },
  openGraph: {
    title: 'André Luis Bonfim — Software Engineer',
    description: 'Construo sistemas que funcionam. Python · FastAPI · Django · PostgreSQL. Foco em performance e arquitetura limpa.',
    url: 'https://andrebonfim.dev',
    type: 'website',
    locale: 'pt_BR',
    images: [
      {
        url: 'https://andrebonfim.dev/og-image.png',
        width: 1200,
        height: 630,
        alt: 'André Luis Bonfim — Software Engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'André Luis Bonfim — Software Engineer',
    description: 'Engenheiro de Software focado em Python, FastAPI, Django e Next.js.',
    images: ['https://andrebonfim.dev/og-image.png'],
  },
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <link rel="me" href="https://mastodon.social/@andrebonfim" />
        <link rel="me" href="https://bsky.app/profile/andrebonfim.dev" />
      </head>
      <body>{children}</body>
    </html>
  )
}
