import Image from 'next/image'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import HeroMotion from './hero-motion'


export default function Hero() {
  return (
    <section id='home' aria-label='Introduction' className='portfolio-hero relative isolate flex w-full flex-col justify-end overflow-hidden bg-black text-white'>
      <HeroMotion />
      <Image data-hero-art src='/images/hero-red-fabric.webp' alt='' fill priority sizes='100vw' className='pointer-events-none -z-20 object-cover' />
      <div aria-hidden='true' className='hero-grid pointer-events-none absolute inset-y-0 -z-10 grid grid-cols-2 border-x border-white/10 md:grid-cols-4'>
        <span className='border-r border-white/10' /><span className='border-r border-white/10' />
        <span className='hidden border-r border-white/10 md:block' /><span className='hidden md:block' />
      </div>
      <div className='hero-content flex flex-col gap-10 md:gap-12'>
        <div className='grid gap-5 md:grid-cols-4 md:items-end md:gap-6'>
          <div className='flex flex-col gap-2' data-hero-reveal>
            <p className='flex items-center gap-2 text-sm'><span className='size-1.5 bg-red-600' />Afolabi Ridwan Damilare</p>
            <p className='text-base font-medium'>Frontend Engineer</p>
          </div>
          <p data-hero-reveal className='max-w-md text-xl leading-snug font-medium md:col-span-2 lg:col-start-2 lg:text-2xl'>
            4+ years building fintech, SaaS and commerce applications with React, Next.js and TypeScript.
          </p>
          <p data-hero-reveal className='max-w-xs text-sm leading-relaxed text-gray-100'>
            Based in Nigeria. Open to remote full-time roles, contracts and freelance work.
          </p>
        </div>
        <div className='flex flex-col gap-5'>
          <h1 data-hero-reveal className='hero-wordmark font-medium'>Codewithmercy<span className='sr-only'> — Afolabi Ridwan Damilare, frontend engineer</span></h1>
          <div data-hero-reveal className='flex items-center justify-between gap-2 border-t border-white/20 py-3 text-xs md:text-sm'>
            <a className='hero-link flex min-h-11 items-center gap-1' href='#works'>Explore work<ArrowDown className='size-4' aria-hidden='true' /></a>
            <a className='hero-link flex min-h-11 items-center' href='/contact'>Contact me</a>
            <a className='hero-link flex min-h-11 items-center gap-2' href='/Afolabi-Frontend.pdf' target='_blank' rel='noopener noreferrer'>View CV<ArrowUpRight className='size-4' aria-hidden='true' /></a>
          </div>
        </div>
      </div>
    </section>
  )
}
