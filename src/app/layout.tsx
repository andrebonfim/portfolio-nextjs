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
    'Engenheiro de Software especializado em Python, FastAPI e Django. Disponível para vagas remotas.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    title: 'André Luis Bonfim — Software Engineer',
    description: 'Construo sistemas que funcionam. Python · FastAPI · Django · PostgreSQL',
    type: 'website',
    locale: 'pt_BR',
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
      <body>{children}</body>
    </html>
  )
}
