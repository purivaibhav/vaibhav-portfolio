import { Inter } from 'next/font/google'
import Script from 'next/script'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const SITE_URL = 'https://buildwithvaibhav.com'

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Vaibhav Puri — Full Stack Web Developer | React, Next.js, Node.js',
    template: '%s | Vaibhav Puri',
  },
  description:
    'Vaibhav Puri is a Full Stack Web Developer building fast, modern & high-converting websites for startups and businesses worldwide. Available for freelance projects.',
  keywords: [
    'Vaibhav Puri', 'Full Stack Developer', 'React Developer', 'Next.js Developer',
    'Node.js Developer', 'Freelance Web Developer', 'MongoDB Developer',
    'Web Developer India', 'Startup Web Developer'
  ],
  authors: [{ name: 'Vaibhav Puri', url: SITE_URL }],
  creator: 'Vaibhav Puri',
  publisher: 'Vaibhav Puri',
  alternates: { canonical: SITE_URL },
  openGraph: {
    title: 'Vaibhav Puri — Full Stack Web Developer',
    description: 'Building fast, modern & high-converting websites with React, Next.js, and Node.js.',
    url: SITE_URL,
    siteName: 'Vaibhav Puri',
    type: 'website',
    locale: 'en_US',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Vaibhav Puri — Full Stack Web Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Vaibhav Puri — Full Stack Web Developer',
    description: 'Building fast, modern & high-converting websites with React, Next.js, and Node.js.',
    images: ['/opengraph-image'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [{ url: '/favicon.svg', type: 'image/svg+xml' }],
  },
}

export const viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1120' },
  ],
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Vaibhav Puri',
  url: SITE_URL,
  email: 'mailto:purivaibhav785@gmail.com',
  jobTitle: 'Full Stack Web Developer',
  description: 'Full Stack Web Developer specializing in React, Next.js, and Node.js.',
  sameAs: [
    'https://www.linkedin.com/in/vaibhav-puri-182b51375/',
  ],
  knowsAbout: ['React', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 'TypeScript', 'Tailwind CSS', 'REST APIs'],
}

// Prevent theme flash: read localStorage/system pref before hydration
const themeInit = `
(function(){try{
  var t = localStorage.getItem('theme');
  var d = t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (d) document.documentElement.classList.add('dark');
}catch(e){}})();`

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <Script id="theme-init" strategy="beforeInteractive">{themeInit}</Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-white text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
        {children}
      </body>
    </html>
  )
}
