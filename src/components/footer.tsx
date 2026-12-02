import React from 'react'
import Section from './ui/section'
import Wrapper from './ui/wrapper'
import AnimatedDiv from './ui/motion_div'
import Link from 'next/link'
import Image from 'next/image'
import { Instagram, Mail, MapPin, Phone, MessageCircle } from 'lucide-react'

const Footer = () => {
  return (
    <Section className='bg-cream border-t border-gold/25'>
      <Wrapper className='pb-0!'>
        <footer className='w-full pt-4'>
          <AnimatedDiv idx={1} className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-10 border-b border-gold/25'>

            {/* Brand */}
            <div className='flex flex-col gap-4 lg:pr-4'>
              <Link href='/' className='inline-flex w-fit' aria-label='Titico Textiles home'>
                <Image
                  src='/images/logo/new-logo.png'
                  width={500}
                  height={67}
                  alt='Titico Textiles'
                  className='h-10 w-auto'
                />
              </Link>
              <div className='w-10 h-px bg-gold' />
              <p className='font-pop text-sm text-sub leading-relaxed max-w-[240px]'>
                Varanasi, Uttar Pradesh, India
              </p>
              <Link
                href='https://www.instagram.com/titicoexports/'
                target='_blank'
                rel='noopener noreferrer'
                aria-label='Follow Titico Exports on Instagram'
                className='inline-flex items-center gap-2 w-fit mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-dark/70 hover:text-gold transition-colors duration-200'
              >
                <span className='flex items-center justify-center w-8 h-8 rounded-full border border-gold/40 text-gold hover:bg-gold/10 transition-colors duration-200'>
                  <Instagram className='w-4 h-4' strokeWidth={1.5} />
                </span>
                Instagram
              </Link>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className='font-mono text-[11px] uppercase tracking-[0.2em] text-gold mb-3'>
                Quick Links
              </h3>
              <div className='w-8 h-px bg-gold mb-5' />
              <div className='flex flex-col gap-2.5 font-pop text-sm'>
                <Link href='/' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Home</Link>
                <Link href='/legacy' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>About</Link>
                <Link href='/collections' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Products</Link>
                <Link href='/collections' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Collections</Link>
                <Link href='/contact' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Contact</Link>
              </div>
            </div>

            {/* Collections */}
            <div>
              <h3 className='font-mono text-[11px] uppercase tracking-[0.2em] text-gold mb-3'>
                Collections
              </h3>
              <div className='w-8 h-px bg-gold mb-5' />
              <div className='flex flex-col gap-2.5 font-pop text-sm'>
                <Link href='/collections?filter=jacquard' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Jacquard</Link>
                <Link href='/collections?filter=linen' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Linen</Link>
                <Link href='/collections?filter=mulberry' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Mulberry</Link>
                <Link href='/collections?filter=technical' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Technical</Link>
                <Link href='/collections?filter=polyester' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Polyester</Link>
                <Link href='/collections?filter=tussar' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Tussar</Link>
                <Link href='/collections?filter=embroidery' className='text-dark/75 hover:text-gold transition-colors duration-200 w-fit'>Embroidery</Link>
              </div>
            </div>

            {/* Contact */}
            <div>
              <h3 className='font-mono text-[11px] uppercase tracking-[0.2em] text-gold mb-3'>
                Contact
              </h3>
              <div className='w-8 h-px bg-gold mb-5' />
              <div className='flex flex-col gap-3.5 font-pop text-sm text-dark/75'>
                <p className='flex gap-2.5 leading-relaxed'>
                  <MapPin className='w-4 h-4 text-gold shrink-0 mt-0.5' strokeWidth={1.5} />
                  <span>Weaving Lane, Peeli Kothi,<br />Varanasi – 221001,<br />Uttar Pradesh, India</span>
                </p>
                <Link href='mailto:info@titicoexports.com' className='flex gap-2.5 items-start hover:text-gold transition-colors duration-200 w-fit'>
                  <Mail className='w-4 h-4 text-gold shrink-0 mt-0.5' strokeWidth={1.5} />
                  info@titicoexports.com
                </Link>
                <Link
                  href='https://wa.me/919554954002'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex gap-2.5 items-start hover:text-gold transition-colors duration-200 w-fit'
                >
                  <MessageCircle className='w-4 h-4 text-gold shrink-0 mt-0.5' strokeWidth={1.5} />
                  WhatsApp +91 95549 54002
                </Link>
                <Link href='tel:+915422401608' className='flex gap-2.5 items-start hover:text-gold transition-colors duration-200 w-fit'>
                  <Phone className='w-4 h-4 text-gold shrink-0 mt-0.5' strokeWidth={1.5} />
                  Office +91 542 240 1608
                </Link>
              </div>
            </div>
          </AnimatedDiv>

          <AnimatedDiv idx={2} className='py-5 flex flex-col md:flex-row items-center justify-between gap-3 font-mono text-[11px] uppercase tracking-wider text-dark/55'>
            <div className='flex flex-col gap-1.5 items-center md:items-start text-center md:text-left'>
              <p>© {new Date().getFullYear()} Titico Exports Private Limited. All rights reserved.</p>
              <p>
                Designed and maintained by Wizards Next LLP{' '}
                <Link
                  href='https://www.wizards.co.in'
                  target='_blank'
                  rel='noopener noreferrer'
                  className='hover:text-gold transition-colors duration-200 normal-case'
                >
                  www.wizards.co.in
                </Link>
              </p>
            </div>
            <div className='flex items-center gap-5'>
              <Link href='/privacy-policy' className='hover:text-gold transition-colors duration-200'>Privacy Policy</Link>
              <span className='text-gold/50'>·</span>
              <Link href='/terms' className='hover:text-gold transition-colors duration-200'>Terms</Link>
              <span className='text-gold/50'>·</span>
              <Link href='/sitemap.xml' className='hover:text-gold transition-colors duration-200'>Sitemap</Link>
            </div>
          </AnimatedDiv>
        </footer>
      </Wrapper>
    </Section>
  )
}

export default Footer
