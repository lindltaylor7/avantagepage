/**
 * Componentes de servidor del sitio.
 *
 * Este módulo NO lleva `'use client'`: nada de lo que hay aquí se envía al
 * navegador como JavaScript. Lo interactivo vive en `components/interactive.tsx`
 * y se reexporta al final para que las páginas sigan importando todo desde
 * `@/components/site` como antes.
 */

import Link from 'next/link'
import Image from 'next/image'
import { Logo, EyebrowMark, LOGO_LG } from '@/components/logo'
import { Header } from '@/components/interactive'
import {
  waLink,
  CONTACT_EMAIL,
  BRANCHES,
  branchMapUrl,
  type Service,
} from '@/lib/content'

const whatsapp = waLink()

/* ---------------------------------------------------------------------- */
/* Botones y encabezados de sección                                       */
/* ---------------------------------------------------------------------- */

export function Button({
  children,
  href = whatsapp,
  secondary = false,
}: {
  children: React.ReactNode
  href?: string
  secondary?: boolean
}) {
  const external = href.startsWith('http')
  const className = secondary ? 'button button-secondary' : 'button'
  if (external) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
        <span aria-hidden="true">↗</span>
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
      <span aria-hidden="true">↗</span>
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
        <EyebrowMark />
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {copy && <p className="lead muted">{copy}</p>}
    </div>
  )
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link href={service.href} className="service-card">
      <span className="card-tag">{service.tag}</span>
      <h3>{service.title}</h3>
      <p className="muted">{service.text}</p>
      <span className="arrow" aria-hidden="true">↗</span>
    </Link>
  )
}

/* ---------------------------------------------------------------------- */
/* Preguntas frecuentes                                                   */
/* ---------------------------------------------------------------------- */

/**
 * Acordeón con `<details>`/`<summary>` nativos.
 *
 * Antes era un botón con estado de React. Al pasarlo a elementos nativos se gana
 * en tres frentes a la vez: funciona con teclado y lectores de pantalla sin
 * código propio, no necesita JavaScript, y la respuesta sigue estando en el HTML
 * para buscadores y motores de respuesta (que era la razón del diseño original).
 */
export function Faq({
  items = defaultFaq,
  abierto = 0,
}: {
  items?: { q: string; a: string }[]
  /** Índice del elemento que arranca abierto. `-1` para dejarlos todos cerrados. */
  abierto?: number
}) {
  return (
    <div className="faq-list">
      {items.map((item, i) => (
        <details className="faq-item" key={item.q} open={i === abierto}>
          <summary>
            <span>{item.q}</span>
            <b aria-hidden="true" />
          </summary>
          <div className="faq-answer">
            <p className="muted">{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}

export const defaultFaq = [
  {
    q: '¿Ustedes hacen la tesis por mí?',
    a: 'No. Asesoramos, revisamos y enseñamos: la autoría de la investigación es tuya y tienes que poder defenderla. Nuestro trabajo es que entiendas cada decisión metodológica que tomas y puedas sustentarla ante tu jurado.',
  },
  {
    q: '¿En qué consiste la asesoría de tesis?',
    a: 'Partimos de un diagnóstico de tu proyecto, acordamos una ruta metodológica con cronograma por entregables y trabajamos en sesiones de revisión hasta la sustentación. Puedes contratar el acompañamiento completo o solo la etapa donde estás trabado.',
  },
  {
    q: '¿Atienden a estudiantes de todo el Perú?',
    a: 'Sí. El acompañamiento es 100 % online, así que atendemos a estudiantes de cualquier región del Perú y de otros países de habla hispana, adaptándonos al formato y reglamento de cada universidad.',
  },
  {
    q: '¿Puedo contratar solo una parte del proyecto?',
    a: 'Sí. Puedes pedir una sesión puntual, una revisión metodológica, el análisis estadístico o el levantamiento de observaciones, sin contratar el acompañamiento completo.',
  },
]

/* ---------------------------------------------------------------------- */
/* Llamada a la acción y pie                                              */
/* ---------------------------------------------------------------------- */

export function CTA({
  title = 'Tu investigación merece avanzar.',
  copy = 'Cuéntanos en qué punto estás y te decimos qué sigue. El diagnóstico inicial no tiene costo.',
}: {
  title?: string
  copy?: string
}) {
  return (
    <section className="cta-section">
      <div className="shell cta-inner">
        <p className="eyebrow">
          <EyebrowMark />
          ¿Listo para dar el siguiente paso?
        </p>
        <h2>{title}</h2>
        <p className="lead">{copy}</p>
        <div className="hero-actions cta-actions">
          <Button href="/contacto">Solicitar asesoría</Button>
          <Button href={whatsapp} secondary>
            Consultar por WhatsApp
          </Button>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div className="footer-brand-block">
          <Logo size="large" />
          <p className="muted footer-copy">
            Asesoría de tesis, investigación académica y publicación científica.
            <br />
            Acompañamiento 100 % online en todo el Perú.
          </p>
          {/* La referencia de cómo llegar no se repite aquí: alargaría el pie en
              cada página y ya está completa en /contacto. */}
          <div className="footer-branches">
            <p className="footer-label">Dónde estamos</p>
            {BRANCHES.map((branch) => (
              <address key={branch.id}>
                <span>
                  {branch.city} · {branch.label}
                </span>
                <a href={branchMapUrl(branch)} target="_blank" rel="noopener noreferrer">
                  {branch.street}
                </a>
              </address>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <p className="footer-label">Tesis e investigación</p>
          <Link href="/tesis">Asesoría de tesis</Link>
          <Link href="/investigacion-academica">Investigación y publicación</Link>
          <Link href="/investigacion-academica#publicacion">Artículos científicos</Link>
          <Link href="/blog">Biblioteca de investigación</Link>
        </div>
        <div className="footer-col">
          <p className="footer-label">La firma</p>
          <Link href="/consultoria">Consultoría en investigación</Link>
          <Link href="/portafolio">Portafolio</Link>
          <Link href="/faq">Preguntas frecuentes</Link>
          <Link href="/nosotros">Sobre Avantage Group</Link>
        </div>
        <div className="footer-col">
          <p className="footer-label">Conversemos</p>
          <Link href="/contacto">Formulario de contacto</Link>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          <Link href="/contacto#sucursales">Visitar una sede</Link>
        </div>
      </div>
      <div className="shell footer-bottom">
        <div className="footer-bottom-brand">
          <Image
            src="/images/logo-symbol-sm.png"
            width={32}
            height={16}
            alt=""
            className="footer-bottom-icon"
          />
          <span>© {new Date().getFullYear()} Avantage Group</span>
        </div>
        <span className="footer-legal">
          <Link href="/privacidad">Privacidad</Link>
          <span aria-hidden="true">·</span>
          <Link href="/terminos">Términos</Link>
        </span>
      </div>
    </footer>
  )
}

/* ---------------------------------------------------------------------- */
/* Plantilla de página interior                                           */
/* ---------------------------------------------------------------------- */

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
      <main id="contenido">
        <section className="inner-hero">
          <div className="inner-hero-watermark" aria-hidden="true">
            <Image src={LOGO_LG.src} width={320} height={158} alt="" />
          </div>
          <div className="shell inner-hero-shell">
            <p className="eyebrow">
              <EyebrowMark />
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

/* ---------------------------------------------------------------------- */

export { Logo, EyebrowMark, LOGO_LG, LOGO_SM } from '@/components/logo'
export {
  Header,
  Reveal,
  WhatsAppButton,
  WhatsAppLink,
  ContactForm,
  Analytics,
  trackEvent,
} from '@/components/interactive'
export { whatsapp }
