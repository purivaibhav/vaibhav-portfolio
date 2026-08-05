import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ 
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: 'Vaibhav Puri — Full Stack Web Developer',
  description: 'Full Stack Web Developer building fast, modern & high-converting websites with React, Next.js, and Node.js. Available for freelance projects worldwide.',
  keywords: 'Full Stack Developer, React Developer, Next.js Developer, Node.js, Freelance Web Developer, Vaibhav Puri',
  authors: [{ name: 'Vaibhav Puri' }],
  openGraph: {
    title: 'Vaibhav Puri — Full Stack Web Developer',
    description: 'Building fast, modern & high-converting websites for businesses.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased bg-white text-slate-900">{children}</body>
    </html>
  )
}
