import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { SpeedInsights } from '@vercel/speed-insights/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({ 
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Neriah Samraksha | Cognitive Neuroscience Researcher',
  description: 'Academic portfolio of Neriah Samraksha - M.Sc. Cognitive Neuroscience researcher specializing in computational modeling, human-AI interaction, and affective neuroscience. Explore publications, research, and academic achievements.',
  keywords: ['cognitive neuroscience', 'research', 'computational modeling', 'human-AI interaction', 'psychology', 'neuroscience', 'academic portfolio'],
  authors: [{ name: 'Neriah Samraksha' }],
  creator: 'Neriah Samraksha',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    title: 'Neriah Samraksha | Cognitive Neuroscience Researcher',
    description: 'M.Sc. Cognitive Neuroscience researcher specializing in computational modeling, human-AI interaction, and affective neuroscience.',
    siteName: 'Neriah Samraksha Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Neriah Samraksha | Cognitive Neuroscience Researcher',
    description: 'M.Sc. Cognitive Neuroscience researcher specializing in computational modeling, human-AI interaction, and affective neuroscience.',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: '/icon-light-32x32.png',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/icon-dark-32x32.png',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/icon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-icon.png',
  },
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf9f7' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a2e' },
  ],
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  )
}
