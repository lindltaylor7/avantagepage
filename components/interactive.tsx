'use client'

/**
 * Único módulo de cliente del sitio.
 *
 * Todo lo demás (Footer, CTA, SectionHeading, ServiceCard, Button, InnerPage y
 * el acordeón de FAQ) se renderiza en servidor. Aquí viven solo las tres cosas
 * que necesitan JavaScript de verdad: el encabezado con menú móvil, el revelado
 * por scroll y el formulario de contacto.
 */

import Link from 'next/link'
import { useState, useEffect, useRef, useId } from 'react'
import { Logo } from '@/components/logo'
import {
  waLink,
  FORM_ENDPOINT,
  GA_MEASUREMENT_ID,
  SERVICE_OPTIONS,
  CONTACT_EMAIL,
} from '@/lib/content'

/* ---------------------------------------------------------------------- */
/* Medición                                                               */
/* ---------------------------------------------------------------------- */

type Gtag = (command: string, ...args: unknown[]) => void

declare global {
  interface Window {
    gtag?: Gtag
    dataLayer?: unknown[]
  }
}

/**
 * Envía un evento a GA4 si está configurado. Sin `GA_MEASUREMENT_ID` no hace
 * nada y no lanza error, así que el sitio funciona igual sin analítica.
 */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === 'undefined') return
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, params)
  } else if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event: name, ...params })
  }
}

/** Carga GA4 solo si hay ID. Se monta una vez, después de la hidratación. */
export function Analytics() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return
    if (document.getElementById('ga4-src')) return

    window.dataLayer = window.dataLayer || []
    const gtag: Gtag = (...args) => {
      window.dataLayer!.push(args)
    }
    window.gtag = gtag
    gtag('js', new Date())
    gtag('config', GA_MEASUREMENT_ID, { anonymize_ip: true })

    const s = document.createElement('script')
    s.id = 'ga4-src'
    s.async = true
    s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`
    document.head.appendChild(s)
  }, [])

  return null
}

/* ---------------------------------------------------------------------- */
/* Encabezado                                                             */
/* ---------------------------------------------------------------------- */

const NAV_LINKS: [string, string][] = [
  ['/tesis', 'Tesis'],
  ['/investigacion-academica', 'Investigación'],
  ['/blog', 'Recursos'],
  ['/consultoria', 'Consultoría'],
  ['/faq', 'Preguntas'],
  ['/nosotros', 'Nosotros'],
]

export function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const navId = useId()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Escape cierra el menú y devuelve el foco al botón que lo abrió.
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        toggleRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className={scrolled ? 'site-header scrolled' : 'site-header'}>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <div className="shell header-inner">
        <Logo />
        <nav
          id={navId}
          className={open ? 'nav open' : 'nav'}
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link className="nav-cta" href="/contacto" onClick={() => setOpen(false)}>
            Hablemos <span aria-hidden="true">↗</span>
          </Link>
        </nav>
        <button
          ref={toggleRef}
          type="button"
          className="menu-btn"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls={navId}
        >
          <span aria-hidden="true">{open ? '×' : '☰'}</span>
        </button>
      </div>
    </header>
  )
}

/* ---------------------------------------------------------------------- */
/* Revelado por scroll                                                    */
/* ---------------------------------------------------------------------- */

/**
 * Revela el contenido al entrar en pantalla animando solo `opacity` y
 * `transform`. El elemento parte visible en el HTML y la clase `reveal` se
 * añade en cliente, así que si el JS no carga nunca se queda nada oculto, y los
 * buscadores reciben el contenido sin depender de la animación.
 *
 * Con `prefers-reduced-motion: reduce` no se añade la clase: no hay animación.
 */
export function Reveal({
  children,
  as = 'div',
  className = '',
  delay = 0,
}: {
  children: React.ReactNode
  as?: 'div' | 'section' | 'li' | 'article'
  className?: string
  delay?: number
}) {
  // `ElementType` unifica el tipo de `ref` entre las etiquetas admitidas; con la
  // union literal, TypeScript intersecta los refs de cada una y no hay un tipo
  // que las satisfaga todas a la vez.
  const Tag = as as React.ElementType
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!('IntersectionObserver' in window)) return

    el.classList.add('reveal')
    if (delay) el.style.setProperty('--reveal-delay', `${delay}ms`)

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('reveal-in')
          io.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [delay])

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  )
}

/* ---------------------------------------------------------------------- */
/* Botón flotante de WhatsApp                                             */
/* ---------------------------------------------------------------------- */

export function WhatsAppButton({
  message = '¿Necesitas asesoría?',
  waMessage,
}: {
  message?: string
  waMessage?: string
}) {
  return (
    <a
      href={waLink(waMessage)}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Contactar por WhatsApp"
      onClick={() => trackEvent('whatsapp_click', { origen: 'boton_flotante' })}
    >
      <span className="whatsapp-tooltip">
        <span className="whatsapp-status-dot" />
        {message}
      </span>
      <div className="whatsapp-icon-wrap">
        <span className="whatsapp-pulse" aria-hidden="true" />
        <svg className="whatsapp-svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.301-.15-1.78-.878-2.056-.978-.276-.1-.476-.15-.676.15-.2.301-.776.978-.952 1.179-.176.2-.352.226-.653.076-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.784-1.676-2.085-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.501.1-.2.05-.376-.025-.526-.075-.15-.676-1.63-.927-2.232-.244-.587-.493-.507-.677-.516-.175-.008-.376-.01-.577-.01-.2 0-.526.075-.802.376-.276.301-1.053 1.028-1.053 2.508 0 1.48 1.078 2.909 1.229 3.11.15.2 2.122 3.24 5.14 4.542.718.31 1.279.495 1.716.634.722.23 1.379.197 1.9.12.58-.087 1.78-.727 2.03-1.43.25-.703.25-1.305.176-1.43-.076-.126-.276-.201-.577-.352z" />
          <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.553 4.11 1.523 5.84L0 24l6.326-1.487C8.012 23.473 9.948 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.847 0-3.57-.506-5.05-1.385l-.362-.215-3.754.882.905-3.659-.236-.375C2.604 15.776 2 13.957 2 12 2 6.486 6.486 2 12 2s10 4.486 10 10-4.486 10-10 10z" />
        </svg>
      </div>
    </a>
  )
}

/** Enlace de WhatsApp que además registra el evento en GA4. */
export function WhatsAppLink({
  children,
  message,
  className = 'button',
  origen = 'enlace',
}: {
  children: React.ReactNode
  message?: string
  className?: string
  origen?: string
}) {
  return (
    <a
      href={waLink(message)}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackEvent('whatsapp_click', { origen })}
    >
      {children}
      <span aria-hidden="true">↗</span>
    </a>
  )
}

/* ---------------------------------------------------------------------- */
/* Formulario de contacto                                                 */
/* ---------------------------------------------------------------------- */

type FormState = 'idle' | 'sending' | 'sent' | 'error'

const MIN_DETALLE = 15

export function ContactForm({ servicioInicial = '' }: { servicioInicial?: string }) {
  const [state, setState] = useState<FormState>('idle')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [errorMsg, setErrorMsg] = useState('')
  const startedAt = useRef(Date.now())
  const statusRef = useRef<HTMLDivElement>(null)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)

    const nombre = String(data.get('nombre') ?? '').trim()
    const email = String(data.get('email') ?? '').trim()
    const servicio = String(data.get('servicio') ?? '').trim()
    const detalle = String(data.get('detalle') ?? '').trim()
    const consent = data.get('consentimiento') === 'on'
    const honeypot = String(data.get('sitio-web') ?? '').trim()

    // Validación. Los mensajes dicen qué falta y cómo arreglarlo.
    const next: Record<string, string> = {}
    if (nombre.length < 2) next.nombre = 'Escribe tu nombre para saber cómo dirigirnos a ti.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))
      next.email = 'Revisa el correo: falta el @ o el dominio está incompleto.'
    if (!servicio) next.servicio = 'Elige el servicio que más se parece a lo que necesitas.'
    if (detalle.length < MIN_DETALLE)
      next.detalle = `Cuéntanos un poco más (al menos ${MIN_DETALLE} caracteres) para que la primera respuesta te sirva.`
    if (!consent) next.consentimiento = 'Necesitamos tu autorización para poder responderte.'

    setErrors(next)
    if (Object.keys(next).length > 0) {
      setState('idle')
      // Lleva el foco al primer campo con error.
      const first = form.querySelector<HTMLElement>(`[name="${Object.keys(next)[0]}"]`)
      first?.focus()
      return
    }

    // Antispam: campo señuelo invisible + envío sospechosamente rápido.
    const tooFast = Date.now() - startedAt.current < 3000
    if (honeypot || tooFast) {
      setState('sent') // No damos pistas al bot.
      return
    }

    setState('sending')
    setErrorMsg('')

    const resumen = `Hola Avantage Group. Soy ${nombre}. Me interesa: ${servicio}. ${detalle}`

    // Sin endpoint configurado, el formulario deriva a WhatsApp en lugar de fallar.
    if (!FORM_ENDPOINT) {
      trackEvent('form_submit', { servicio, via: 'whatsapp_fallback' })
      window.open(waLink(resumen), '_blank', 'noopener,noreferrer')
      setState('sent')
      form.reset()
      return
    }

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      trackEvent('form_submit', { servicio, via: 'endpoint' })
      setState('sent')
      form.reset()
    } catch {
      setState('error')
      setErrorMsg(
        'No pudimos enviar el mensaje. Puedes reintentarlo o escribirnos directamente por WhatsApp.',
      )
      trackEvent('form_error', { servicio })
    }
  }

  if (state === 'sent') {
    return (
      <div className="form-done" role="status">
        <p className="form-done-title">Mensaje recibido</p>
        <p className="muted">
          Te responderemos al correo que dejaste. Si prefieres adelantar la conversación, escríbenos
          por WhatsApp y retomamos desde ahí.
        </p>
        <div className="hero-actions">
          <WhatsAppLink message="Hola Avantage Group, acabo de enviar el formulario." origen="post_formulario">
            Continuar por WhatsApp
          </WhatsAppLink>
          <button type="button" className="button button-secondary" onClick={() => setState('idle')}>
            Enviar otra consulta <span aria-hidden="true">↗</span>
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="contact-form" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="cf-nombre">
          Nombre <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="cf-nombre"
          name="nombre"
          type="text"
          autoComplete="name"
          required
          aria-invalid={!!errors.nombre}
          aria-describedby={errors.nombre ? 'err-nombre' : undefined}
        />
        {errors.nombre && (
          <p className="field-error" id="err-nombre">
            {errors.nombre}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-email">
          Correo <span className="req" aria-hidden="true">*</span>
        </label>
        <input
          id="cf-email"
          name="email"
          type="email"
          autoComplete="email"
          required
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? 'err-email' : undefined}
        />
        {errors.email && (
          <p className="field-error" id="err-email">
            {errors.email}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cf-servicio">
          ¿Qué necesitas? <span className="req" aria-hidden="true">*</span>
        </label>
        <select
          id="cf-servicio"
          name="servicio"
          defaultValue={servicioInicial}
          required
          aria-invalid={!!errors.servicio}
          aria-describedby={errors.servicio ? 'err-servicio' : undefined}
        >
          <option value="">Elige una opción…</option>
          {SERVICE_OPTIONS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        {errors.servicio && (
          <p className="field-error" id="err-servicio">
            {errors.servicio}
          </p>
        )}
      </div>

      <div className="field field-wide">
        <label htmlFor="cf-detalle">
          En qué punto estás <span className="req" aria-hidden="true">*</span>
        </label>
        <textarea
          id="cf-detalle"
          name="detalle"
          rows={4}
          placeholder="Por ejemplo: tengo el plan de tesis aprobado y me trabé en la metodología. Es una maestría en gestión pública."
          required
          aria-invalid={!!errors.detalle}
          aria-describedby={errors.detalle ? 'err-detalle' : 'hint-detalle'}
        />
        {errors.detalle ? (
          <p className="field-error" id="err-detalle">
            {errors.detalle}
          </p>
        ) : (
          <p className="field-hint" id="hint-detalle">
            Con dos o tres frases basta. Cuanto más concreto, más útil será la primera respuesta.
          </p>
        )}
      </div>

      {/* Señuelo antispam: oculto a la vista y a los lectores de pantalla. */}
      <div className="honeypot" aria-hidden="true">
        <label htmlFor="cf-sitio-web">No rellenar</label>
        <input id="cf-sitio-web" name="sitio-web" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="field field-wide field-consent">
        <label htmlFor="cf-consent" className="consent-label">
          <input
            id="cf-consent"
            name="consentimiento"
            type="checkbox"
            aria-invalid={!!errors.consentimiento}
            aria-describedby={errors.consentimiento ? 'err-consent' : undefined}
          />
          <span>
            Autorizo a Avantage Group a usar estos datos para responder mi consulta, según la{' '}
            <Link href="/privacidad">política de privacidad</Link>.{' '}
            <span className="req" aria-hidden="true">*</span>
          </span>
        </label>
        {errors.consentimiento && (
          <p className="field-error" id="err-consent">
            {errors.consentimiento}
          </p>
        )}
      </div>

      <div className="field field-wide form-actions">
        <button type="submit" className="button" disabled={state === 'sending'}>
          {state === 'sending' ? (
            <>
              Enviando
              <span className="spinner" aria-hidden="true" />
            </>
          ) : (
            <>
              Enviar consulta <span aria-hidden="true">↗</span>
            </>
          )}
        </button>
        <p className="field-hint">
          O escríbenos a{' '}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </div>

      <div
        className="form-status"
        role="status"
        aria-live="polite"
        ref={statusRef}
      >
        {state === 'error' && <p className="field-error">{errorMsg}</p>}
      </div>
    </form>
  )
}
