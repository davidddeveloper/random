import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'OpenSteps — Find the exact steps to get things done.',
  description:
    'Verified step-by-step guides for government processes, licenses, and more — starting in Sierra Leone.',
  openGraph: {
    title: 'OpenSteps',
    description: 'Verified guides for government processes, licenses, and more.',
    siteName: 'OpenSteps',
    locale: 'en_SL',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Inter from Google Fonts — load via HTML link for runtime; next/font not used to avoid build-time network dependency */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans min-h-screen antialiased">{children}</body>
    </html>
  )
}
