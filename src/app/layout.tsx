import { type Metadata } from 'next'

import { Providers } from '@/app/providers'
import { Layout } from '@/components/Layout'

import '@/styles/tailwind.css'

export const metadata: Metadata = {
  title: {
    template: '%s - Ruslan Amirov',
    default:
      'Ruslan Amirov - Software engeneer',
  },
  description:
    'I’m Ruslan, a software engeneer based in Almaty, Kazakhstan. I’m working as a software engeneer at American startup FandraiseUp as a full-stack developer. In ree time I am improving my skills in React, Typescript, Node.js, TailwindCSS, and other modern web technologies by creating my own games and apps.',
  alternates: {
    types: {
      'application/rss+xml': `${process.env.NEXT_PUBLIC_SITE_URL}/feed.xml`,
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
