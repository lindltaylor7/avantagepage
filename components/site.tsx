'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect } from 'react'
import type { Service } from '@/lib/content'

const whatsapp = 'https://wa.me/51999999999?text=Hola%20Avantage%20Group,%20quisiera%20asesor%C3%ADa.'

export function Logo({
  className = '',
  size = 'default',
  variant = 'horizontal',
}: {
  className?: string
  size?: 'small' | 'default' | 'large'
  variant?: 'horizontal' | 'mark' | 'full'
}) {
  const isLarge = size === 'large'
  const isSmall = size === 'small'
  const imgWidth = isLarge ? 48 : isSmall ? 28 : 38
  const imgHeight = isLarge ? 42 : isSmall ? 24 : 33

  return (
    <Link
      href="/"
      className={`logo logo-${size} ${className}`}
      aria-label="Avantage Group, inicio"
    >
      <div className="logo-symbol-wrap">
        <Image
          src="/images/logo-symbol.png"
          alt="Avantage Group"
          width={imgWidth}
          height={imgHeight}
          className="logo-symbol-img"
          priority
        />
      </div>
      {variant !== 'mark' && (
        <div className="logo-brand">
          <span className="logo-brand-name">AVANTAGE</span>
          <span className="logo-brand-sub">
            <span className="logo-brand-line" />
            <span className="logo-brand-text">GROUP</span>
            <span className="logo-brand-line" />
          </span>
        </div>
      )}
    </Link>
  )
}

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <div className="shell header-inner">
        <Logo />
        <nav className={open ? 'nav open' : 'nav'} aria-label="Navegación principal">
          <Link href="/tesis">Tesis</Link>
          <Link href="/investigacion-academica">Investigación</Link>
          <Link href="/desarrollo-software">Software</Link>
          <Link href="/marketing-digital">Marketing</Link>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/blog">Blog</Link>
          <Link className="nav-cta" href="/contacto">
            Hablemos <span>↗</span>
          </Link>
        </nav>
        <button
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label="Abrir menú"
          aria-expanded={open}
        >
          {open ? '×' : '☰'}
        </button>
      </div>
    </header>
  )
}

export function Button({
  children,
  href = whatsapp,
  secondary = false,
}: {
  children: React.ReactNode
  href?: string
  secondary?: boolean
}) {
  return (
    <Link href={href} className={secondary ? 'button button-secondary' : 'button'}>
      {children}
      <span>↗</span>
    </Link>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
}: {
  eyebrow: string
  title: string
  copy?: string
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span className="eyebrow-logo-mark">
          <Image src="/images/logo-symbol.png" width={14} height={12} alt="" />
        </span>
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {copy && <p className="lead muted">{copy}</p>}
    </div>
  )
}

export function WhatsAppButton({
  href = whatsapp,
  message = '¿Necesitas asesoría?',
}: {
  href?: string
  message?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Contactar por WhatsApp"
    >
      <span className="whatsapp-tooltip">
        <span className="whatsapp-status-dot" />
        {message}
      </span>
      <div className="whatsapp-icon-wrap">
        <span className="whatsapp-pulse" aria-hidden="true" />
        <svg
          className="whatsapp-svg"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.476-.15-.676.15-.2.301-.776.978-.952 1.179-.176.2-.352.226-.653.076-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.501.1-.2.05-.376-.025-.526-.075-.15-.676-1.63-.927-2.232-.244-.587-.493-.507-.677-.516-.175-.008-.376-.01-.577-.01-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.508 0 1.48 1.078 2.909 1.229 3.11.15.2 2.122 3.24 5.14 4.542.718.31 1.279.495 1.716.634.722.23 1.379.197 1.9.12.58-.087 1.78-.727 2.03-1.43.25-.703.25-1.305.176-1.43-.076-.126-.276-.201-.577-.352z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.11 1.523 5.84L0 24l6.326-1.487C8.012 23.473 9.948 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.847 0-3.57-.506-5.05-1.385l-.362-.215-3.754.882.905-3.659-.236-.375C2.604 15.776 2 13.957 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
        </svg>
      </div>
    </a>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-brand-block">
          <Logo size="large" />
          <p className="muted footer-copy">
            Investigación que transforma.
            <br />
            Tecnología que escala.
          </p>
        </div>
        <div className="footer-col">
          <p className="footer-label">Explora</p>
          <Link href="/tesis">Asesoría de tesis</Link>
          <Link href="/investigacion-academica">Investigación académica</Link>
          <Link href="/desarrollo-software">Desarrollo de software</Link>
        </div>
        <div className="footer-col">
          <p className="footer-label">Compañía</p>
          <Link href="/nosotros">Nosotros</Link>
          <Link href="/portafolio">Portafolio</Link>
          <Link href="/contacto">Contacto</Link>
        </div>
        <div className="footer-col">
          <p className="footer-label">Conversemos</p>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href="mailto:hola@avantage.group">hola@avantage.group</a>
          <span className="muted">Lima, Perú · Online global</span>
        </div>
      </div>
      <div className="shell footer-bottom">
        <div className="footer-bottom-brand">
          <Image src="/images/logo-symbol.png" width={16} height={14} alt="" className="footer-bottom-icon" />
          <span>© 2026 Avantage Group</span>
        </div>
        <span>Privacidad · Términos</span>
      </div>
    </footer>
  )
}

export function Faq({ items = defaultFaq }: { items?: { q: string; a: string }[] }) {
  const [active, setActive] = useState<number | null>(null)
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <div className="faq-item" key={item.q}>
          <button
            onClick={() => setActive(active === i ? null : i)}
            aria-expanded={active === i}
          >
            <span>{item.q}</span>
            <b>{active === i ? '−' : '+'}</b>
          </button>
          {active === i && <p className="muted">{item.a}</p>}
        </div>
      ))}
    </div>
  )
}

export const defaultFaq = [
  {
    q: '¿En cuánto tiempo tendré mi tesis?',
    a: 'Cada proyecto tiene un ritmo propio. Luego de la evaluación inicial te presentamos un cronograma realista por entregables.',
  },
  {
    q: '¿La asesoría es personalizada?',
    a: 'Sí. Trabajamos contigo y con tu contexto académico, desde la idea hasta la sustentación.',
  },
  {
    q: '¿Atienden a estudiantes de todo el Perú?',
    a: 'Sí. Nuestro acompañamiento es 100% online y atendemos a estudiantes de Perú y otros países de habla hispana.',
  },
  {
    q: '¿Puedo solicitar solo una parte del proyecto?',
    a: 'Claro. Puedes contratar sesiones puntuales, revisión metodológica o un acompañamiento integral.',
  },
]

export function CTA({ title = 'Tu investigación merece avanzar.' }: { title?: string }) {
  return (
    <section className="cta-section">
      <div className="shell cta-inner">
        <p className="eyebrow">
          <span className="eyebrow-logo-mark">
            <Image src="/images/logo-symbol.png" width={14} height={12} alt="" />
          </span>
          ¿Listo para dar el siguiente paso?
        </p>
        <h2>{title}</h2>
        <p className="lead">
          Conversemos sobre tu proyecto y encontremos la ruta más clara para hacerlo realidad.
        </p>
        <Button>Escribir por WhatsApp</Button>
      </div>
    </section>
  )
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={service.href} className="service-card">
      <span className="card-tag">{service.tag}</span>
      <h3>{service.title}</h3>
      <p className="muted">{service.text}</p>
      <span className="arrow">↗</span>
    </Link>
  )
}

export function InnerPage({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow: string
  title: string
  intro: string
  children: React.ReactNode
}) {
  return (
    <>
      <Header />
      <main>
        <section className="inner-hero">
          <div className="inner-hero-watermark" aria-hidden="true">
            <Image src="/images/logo-symbol.png" width={320} height={280} alt="" />
          </div>
          <div className="shell inner-hero-shell">
            <p className="eyebrow">
              <span className="eyebrow-logo-mark">
                <Image src="/images/logo-symbol.png" width={14} height={12} alt="" />
              </span>
              {eyebrow}
            </p>
            <h1>{title}</h1>
            <p className="lead">{intro}</p>
          </div>
        </section>
        {children}
      </main>
      <Footer />
    </>
  )
}

export { whatsapp }
