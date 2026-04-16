import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { Toaster } from 'sonner'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Urvashi ke Task — Your tasks. Your way.',
  description: 'A premium solo task management app. Manage tasks, boards, and deadlines — distraction-free.',
  keywords: ['task management', 'productivity', 'kanban', 'calendar', 'solo'],
  openGraph: {
    title: 'Urvashi ke Task',
    description: 'Your tasks. Your way. No noise.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body suppressHydrationWarning>
        {children}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: '#fff',
              border: 'none',
              boxShadow: 'rgba(0,0,0,0.12) 0px 4px 24px',
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
          }}
        />
      </body>
    </html>
  )
}
