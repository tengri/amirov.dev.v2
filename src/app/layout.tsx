import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'
import Head from 'next/head'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s - Ruslan Amirov',
    default:
      'Ruslan Amirov - Software engeneer',
  },
  description:'I’m Ruslan, a software engineer based in Almaty, Kazakhstan. I’m working as a software engineer at American startup FandraiseUp as a full-stack developer. In my free time, I am improving my skills in React, Typescript, Node.js, TailwindCSS, and other modern web technologies by creating my own games and apps.',
    alternates: {
    types: {
      'application/rss+xml': `https://www.amirov.dev/feed.xml`,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-MNXL1H2Q1C"/>
        <script dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){
              dataLayer.push(arguments);
            }
            gtag('js', new Date());
            gtag('config', 'G-MNXL1H2Q1C');
          `
        }}>
       
        </script>
       
      </head>

      <body className="flex h-full bg-zinc-50 dark:bg-black">
        
        <Providers>
          <div className="flex w-full">
            <Layout>{children}</Layout>
          </div>
        </Providers>
      </body>
    </html>
  )
}
