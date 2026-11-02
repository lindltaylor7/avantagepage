import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { Logo } from '@/components/site'
import { waLink } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Asesoría de tesis · Escríbenos por WhatsApp | Avantage Group',
  description:
    'Cuéntanos en qué punto está tu tesis y te decimos qué sigue. Diagnóstico inicial sin costo por WhatsApp.',
  // Landing de campaña: no debe competir en Google con /tesis ni indexarse
  // como contenido duplicado. El tráfico llega desde TikTok, no desde buscadores.
  robots: { index: false, follow: false },
}

/** Todos los mensajes salen marcados para que el bot sepa que el lead viene de TikTok. */
const tt = (detalle: string) => waLink(`Hola Avantage, vengo de TikTok. ${detalle}`)

const stages: { emoji: string; title: string; msg: string }[] = [
  {
    emoji: '💡',
    title: 'Tengo una idea, pero no un tema',
    msg: 'Tengo una idea pero todavía no defino mi tema de tesis.',
  },
  {
    emoji: '📝',
    title: 'Mi proyecto fue observado',
    msg: 'Mi proyecto de tesis fue observado y necesito levantar las observaciones.',
  },
  {
    emoji: '🧭',
    title: 'Estoy atascado en la metodología',
    msg: 'Estoy atascado en la metodología de mi tesis.',
  },
  {
    emoji: '📊',
    title: 'Ya tengo los datos y no sé analizarlos',
    msg: 'Ya recolecté mis datos y necesito ayuda con el análisis estadístico.',
  },
  {
    emoji: '🎤',
    title: 'Sustento en pocas semanas',
    msg: 'Sustento pronto y quiero preparar mi defensa.',
  },
  {
    emoji: '😵‍💫',
    title: 'No sé ni por dónde empezar',
    msg: 'No sé por dónde empezar con mi tesis.',
  },
]

const includes: [string, string][] = [
  ['Planteamiento', 'Problema, objetivos, hipótesis y justificación que sí te aprueban.'],
  ['Marco teórico', 'Antecedentes reales, bases teóricas y operacionalización de variables.'],
  ['Metodología', 'Enfoque, diseño, muestra, instrumentos y matriz de consistencia.'],
  ['Resultados', 'SPSS, Excel o Atlas.ti: procesamos, analizamos y te explicamos qué significa.'],
  ['Observaciones', 'Levantamos lo que te observó el jurado, punto por punto.'],
  ['Sustentación', 'Presentación, banco de preguntas y simulacro de defensa.'],
]

const steps: [string, string][] = [
  ['Escribes por WhatsApp', 'Nos cuentas tu carrera, tu tema y en qué punto estás. Toma 2 minutos.'],
  ['Diagnóstico sin costo', 'Te decimos qué sirve de lo que tienes, qué falta y cuánto tiempo toma.'],
  ['Plan con fechas', 'Recibes alcance, entregables y cronograma por escrito. Recién ahí decides.'],
]

const faq: [string, string][] = [
  [
    '¿Me hacen la tesis?',
    'No. Somos asesores: te damos método, revisión y práctica hasta que puedas defender cada página. La autoría es tuya, y es la única forma de aprobar la sustentación.',
  ],
  [
    '¿Cuánto cuesta?',
    'Depende de tu etapa y del alcance. Escríbenos, te damos el diagnóstico gratis y una propuesta por escrito antes de que decidas nada.',
  ],
  [
    '¿Estoy en otra región, igual me atienden?',
    'Sí. Todo es 100% online, por videollamada y WhatsApp. Atendemos a todo el Perú y a otros países de habla hispana.',
  ],
  [
    '¿Puedo pedir solo una parte?',
    'Claro. Solo la metodología, solo el análisis de datos, solo las observaciones o solo la sustentación.',
  ],
  [
    '¿Es confidencial?',
    'Sí. Tu tema, tus datos y tu documento son tuyos. No los reutilizamos ni los compartimos.',
  ],
]

export default function Page() {
  return (
    <main className="tt-page">
      {/* Barra superior mínima: marca, sin menú que fugue el tráfico */}
      <div className="tt-topbar">
        <Logo size="small" />
        <span className="tt-topbar-note">
          <span className="status-dot" /> Respondemos hoy
        </span>
      </div>

      {/* Hero */}
      <header className="tt-hero">
        <div className="tt-hero-watermark" aria-hidden="true">
          <Image src="/images/logo-symbol-lg.png" width={280} height={138} alt="" priority />
        </div>
        <div className="tt-shell">
          <p className="tt-eyebrow">Viste el video · Ahora hablemos de tu tesis</p>
          <h1>
            ¿Tu tesis lleva meses <em>sin avanzar?</em>
          </h1>
          <p className="tt-hero-lead">
            Cuéntanos en qué punto estás y te decimos exactamente qué sigue. El diagnóstico inicial
            no te cuesta nada.
          </p>
          <a className="tt-cta" href={tt('Quiero el diagnóstico gratis de mi tesis.')} target="_blank" rel="noopener noreferrer">
            Escribir por WhatsApp
            <span aria-hidden="true">↗</span>
          </a>
          <ul className="tt-hero-proof">
            <li>100% online</li>
            <li>Pregrado, maestría y doctorado</li>
          </ul>
        </div>
      </header>

      {/* Selector de etapa: el corazón de la conversión */}
      <section className="tt-section">
        <div className="tt-shell">
          <p className="tt-label">Elige tu caso</p>
          <h2>¿En qué punto estás?</h2>
          <p className="tt-copy">
            Toca el que se parezca al tuyo. Se abre WhatsApp con el mensaje listo: solo le das
            enviar.
          </p>
          <div className="tt-stage-list">
            {stages.map((s) => (
              <a
                key={s.title}
                className="tt-stage"
                href={tt(s.msg)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="tt-stage-emoji" aria-hidden="true">
                  {s.emoji}
                </span>
                <span className="tt-stage-title">{s.title}</span>
                <span className="tt-stage-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Qué incluye */}
      <section className="tt-section tt-section-dark">
        <div className="tt-shell">
          <p className="tt-label">Qué hacemos</p>
          <h2>Te acompañamos en la parte que te tiene trabado.</h2>
          <div className="tt-include-list">
            {includes.map(([title, text], i) => (
              <div className="tt-include" key={title}>
                <b>0{i + 1}</b>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link className="tt-link" href="/tesis">
            Ver el detalle completo del servicio ↗
          </Link>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="tt-section">
        <div className="tt-shell">
          <p className="tt-label">Cómo funciona</p>
          <h2>Tres pasos, sin compromiso.</h2>
          <ol className="tt-steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Prueba social */}
      <section className="tt-section tt-section-tint">
        <div className="tt-shell">
          <p className="tt-label">Lo que dicen</p>
          <blockquote className="tt-quote">
            Una tesis que no entiendes no está terminada, aunque esté aprobada. Te
            ayudamos a entenderla, no a que alguien más la escriba.
            <cite>— Equipo de Avantage Group</cite>
          </blockquote>
          <div className="tt-stats">
            <div>
              <strong>100 %</strong>
              <span>del acompañamiento, online</span>
            </div>
            <div>
              <strong>Pre · Mae · Doc</strong>
              <span>los tres niveles</span>
            </div>
            <div>
              <strong>Sin costo</strong>
              <span>el diagnóstico inicial</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="tt-section">
        <div className="tt-shell">
          <p className="tt-label">Antes de escribir</p>
          <h2>Lo que todos preguntan.</h2>
          <div className="tt-faq">
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Cierre */}
      <section className="tt-close">
        <div className="tt-shell">
          <h2>Tu tesis puede avanzar esta semana.</h2>
          <p>
            Escríbenos ahora, cuéntanos tu caso y sal de esa conversación con un plan concreto.
          </p>
          <a
            className="tt-cta tt-cta-light"
            href={tt('Quiero avanzar con mi tesis esta semana.')}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hablar con un asesor
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="tt-footer">
        <span>© 2026 Avantage Group · Huancayo y Lima, Perú</span>
        <span className="tt-footer-links">
          <Link href="/privacidad">Privacidad</Link>
          <Link href="/terminos">Términos</Link>
          <Link href="/">Sitio web</Link>
        </span>
      </footer>

      {/* Barra fija: el CTA nunca se pierde al hacer scroll en móvil */}
      <div className="tt-sticky">
        <a
          className="tt-cta"
          href={tt('Quiero información sobre la asesoría de tesis.')}
          target="_blank"
          rel="noopener noreferrer"
        >
          Escríbenos por WhatsApp
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </main>
  )
}
