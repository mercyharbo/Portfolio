import { featuredProjects } from '@/lib/projects'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import {
  createMetadata,
  createWebsiteJsonLd,
} from '@/lib/seo'
import type { Metadata } from 'next'
import type React from 'react'
import './globals.css'

export const viewport: Record<string, string | number | boolean> = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

export const metadata: Metadata = createMetadata()

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const menuProjects = featuredProjects.slice(0, 2).map(({ slug, name, detailPath, cover }) => ({
    slug, name, detailPath, image: cover.src,
  }))

  return (
    <html lang='en' className='scroll-smooth' data-scroll-behavior='smooth'>
      <body className='relative'>
        {process.env.NODE_ENV === 'production' ? (
          <script
            async
            defer
            src='https://gettinlytics.vercel.app/api/tracker/97fefa4e-9b4e-4c87-838c-e8d2155c56a7'
          ></script>
        ) : null}
        <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(createWebsiteJsonLd()) }} />
        <Header menuProjects={menuProjects} />
        <main id='main-content' className='min-h-screen'>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
