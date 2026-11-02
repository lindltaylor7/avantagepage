import type { Metadata } from 'next'
import Link from 'next/link'
import { InnerPage, SectionHeading, Button, Faq, ContactForm } from '@/components/site'
import {
  services,
  waLink,
  WHATSAPP_NUMBER,
  CONTACT_EMAIL,
  BRANCHES,
  branchMapUrl,
  BRANCH_CITIES,
} from '@/lib/content'

export const metadata: Metadata = {
  title: 'Contacto | Solicitar asesoría de tesis | Avantage Group',
  description:
    'Déjanos tu consulta en el formulario o escríbenos por WhatsApp. Sede principal en Huancayo y sucursal en Lima. Diagnóstico inicial sin costo para asesoría de tesis e investigación académica.',
  alternates: { canonical: '/contacto/' },
  openGraph: {
    url: '/contacto/',
    title: 'Contacto | Solicitar asesoría de tesis | Avantage Group',
    description:
      'Déjanos tu consulta en el formulario o escríbenos por WhatsApp. Diagnóstico inicial sin costo para asesoría de tesis e investigación académica.',
  },
}

/* ---------------------------------------------------------------------- */
/* Contenido                                                              */
/* ---------------------------------------------------------------------- */

const toc = [
  ['formulario', 'Formulario'],
  ['canales', 'Canales'],
  ['sucursales', 'Sucursales'],
  ['que-pasa-despues', 'Qué pasa después'],
  ['como-escribirnos', 'Cómo escribirnos'],
  ['por-servicio', 'Escribir por servicio'],
  ['preguntas-frecuentes', 'Preguntas frecuentes'],
] as const

const channels: {
  tag: string
  title: string
  value: string
  href: string
  external: boolean
  text: string
  action: string
}[] = [
  {
    tag: 'Canal principal',
    title: 'WhatsApp',
    value: '+51 904 961 715',
    href: waLink('Hola Avantage Group, quisiera información sobre sus servicios.'),
    external: true,
    text: 'La vía más rápida. Respondemos en horario de oficina, normalmente el mismo día. Es el canal donde hacemos el diagnóstico inicial.',
    action: 'Escribir por WhatsApp',
  },
  {
    tag: 'Para documentos',
    title: 'Correo electrónico',
    value: CONTACT_EMAIL,
    href: `mailto:${CONTACT_EMAIL}`,
    external: true,
    text: 'Mejor si necesitas adjuntar tu proyecto, el esquema de tu universidad, tu base de datos o el manuscrito de un artículo. Respondemos en menos de 24 horas hábiles.',
    action: 'Enviar un correo',
  },
  {
    tag: 'Dónde estamos',
    title: 'Atención presencial',
    value: BRANCH_CITIES,
    href: '#sucursales',
    external: false,
    text: 'Si prefieres una reunión en persona, coordínala antes por WhatsApp. El resto de la atención es por videollamada, en todo el Perú y en países de habla hispana.',
    action: 'Ver las direcciones',
  },
]

const steps: [string, string][] = [
  [
    'Respondemos y preguntamos',
    'Nadie recibe una cotización de vuelta en el primer mensaje. Primero hacemos entre tres y cinco preguntas para entender en qué punto estás y qué plazo manejas.',
  ],
  [
    'Diagnóstico sin costo',
    'Una conversación de treinta a cuarenta minutos, por WhatsApp o videollamada, para revisar lo que tienes. De aquí sale un diagnóstico honesto, incluso si la conclusión es que no necesitas contratarnos.',
  ],
  [
    'Propuesta por escrito',
    'Alcance, entregables, cronograma y honorarios en un documento. Sin letra chica y con lo que queda fuera explicitado, que es lo que evita malentendidos después.',
  ],
  [
    'Decides con calma',
    'La propuesta no tiene fecha de vencimiento artificial ni descuento por decidir hoy. Si necesitas compararla con otras, nos parece razonable.',
  ],
]

const tips: { tag: string; title: string; text: string }[] = [
  {
    tag: 'Dato 01',
    title: 'En qué etapa estás',
    text: 'Si es una tesis, qué capítulos tienes aprobados. Si es un artículo, si el estudio ya está terminado. Si es el análisis, si ya tienes la base de datos. Es el dato que más acelera la respuesta.',
  },
  {
    tag: 'Dato 02',
    title: 'Qué plazo manejas',
    text: 'Una fecha de sustentación, el cierre de una convocatoria, el plazo que te dio tu facultad. Saber si hay dos semanas o cuatro meses cambia por completo lo que tiene sentido proponer.',
  },
  {
    tag: 'Dato 03',
    title: 'Qué te pidieron exactamente',
    text: 'Si tienes el esquema de tu universidad, el reglamento de grados, las observaciones del jurado o las normas de la revista, adjúntalos. Leerlos nos ahorra a los dos varias vueltas.',
  },
  {
    tag: 'Dato 04',
    title: 'Con quién hablamos',
    text: 'Si escribes por tu propia tesis, basta contigo. Para proyectos institucionales, quién decide y quién será la contraparte del día a día: sin ese dato la propuesta llega desenfocada.',
  },
]

const contactoFaq = [
  {
    q: '¿El diagnóstico inicial tiene costo?',
    a: 'No. La primera conversación es sin costo y sin compromiso: revisamos lo que tienes, te damos una lectura honesta de la situación y recién después llega una propuesta. Si de esa conversación sale que no necesitas contratarnos, también te lo decimos.',
  },
  {
    q: '¿En cuánto tiempo responden?',
    a: 'Por WhatsApp, normalmente el mismo día en horario de oficina. Por correo, en menos de 24 horas hábiles. Si escribes un fin de semana, la respuesta llega el lunes.',
  },
  {
    q: '¿Atienden en otras regiones del Perú o fuera del país?',
    a: 'Sí. Todo nuestro acompañamiento es online, por videollamada y WhatsApp, y trabajamos con personas y organizaciones de todas las regiones del Perú y de otros países de habla hispana. Las sesiones pueden quedar grabadas para que las repases. Y si prefieres una reunión presencial, nuestra sede principal está en Huancayo (Calle Neptuno 185 - San Carlos) y tenemos sucursal en Lima (Jirón Washington 1420), ambas con cita previa.',
  },
  {
    q: '¿Puedo pedir una cotización sin dar muchos detalles?',
    a: 'Puedes pedirla, pero una cifra sin contexto no te sirve para decidir y a nosotros nos obliga a inventar supuestos. Con tres datos —etapa, alcance y plazo— la propuesta llega ajustada; sin ellos llega un rango tan amplio que no ayuda.',
  },
  {
    q: '¿Firman acuerdos de confidencialidad antes de que les cuente el proyecto?',
    a: 'Sí, cuando el proyecto lo requiere. Si necesitas el acuerdo firmado antes de compartir información, dilo en el primer mensaje y lo resolvemos antes de entrar en detalles.',
  },
  {
    q: '¿Qué formas de pago aceptan?',
    a: 'Transferencia bancaria, Yape, Plin y depósito. Emitimos boleta o factura electrónica según corresponda, y los proyectos se pagan por etapas contra entregables, no todo por adelantado.',
  },
  {
    q: '¿Trabajan con instituciones que requieren proceso de contratación?',
    a: 'Sí. Podemos participar en procesos de selección y entregar la documentación técnica y administrativa que exija el expediente. Escríbenos con las bases y te decimos si aplicamos.',
  },
  {
    q: '¿Qué pasa con la información que les envío?',
    a: 'Se usa solo para evaluar tu consulta y preparar la propuesta. No la compartimos con terceros ni la usamos en otros proyectos. Puedes revisar el detalle en nuestra política de privacidad.',
  },
]

/* ---------------------------------------------------------------------- */

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ContactPage',
      '@id': 'https://grupoavantage.com/contacto/#contactpage',
      url: 'https://grupoavantage.com/contacto/',
      name: 'Contacto | Avantage Group',
      description:
        'Canales de contacto de Avantage Group: WhatsApp, correo electrónico, videollamada y atención presencial en Huancayo y Lima. Diagnóstico inicial sin costo.',
      about: { '@id': 'https://grupoavantage.com/#organization' },
      mainEntity: {
        '@type': 'Organization',
        '@id': 'https://grupoavantage.com/#organization',
        location: BRANCHES.map((branch) => ({
          '@type': 'Place',
          '@id': `https://grupoavantage.com/#sucursal-${branch.id}`,
          name: `Avantage Group · Sucursal ${branch.city}`,
          address: {
            '@type': 'PostalAddress',
            streetAddress: branch.street,
            addressLocality: branch.city,
            addressCountry: 'PE',
          },
        })),
        contactPoint: [
          {
            '@type': 'ContactPoint',
            telephone: `+${WHATSAPP_NUMBER}`,
            contactType: 'customer service',
            email: 'hola@avantage.group',
            availableLanguage: ['es'],
            areaServed: 'PE',
          },
        ],
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://grupoavantage.com/contacto/#faq',
      mainEntity: contactoFaq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://grupoavantage.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Contacto',
          item: 'https://grupoavantage.com/contacto/',
        },
      ],
    },
  ],
}

export default function Page() {
  return (
    <InnerPage
      eyebrow="Hablemos · Respuesta el mismo día"
      title="Cuéntanos qué quieres hacer avanzar"
      intro="Una conversación puede ser el primer paso para ordenar la idea y encontrar el camino correcto. El diagnóstico inicial no tiene costo y de él sale una lectura honesta de tu situación, no una cotización automática."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Resumen y navegación interna */}
      <section className="inner-section summary-section">
        <div className="shell">
          <div className="summary-panel">
            <p className="card-tag">En corto</p>
            <p className="summary-lead">
              Déjanos tu consulta en el <strong>formulario</strong> de abajo, escríbenos por{' '}
              <strong>WhatsApp</strong> si quieres una respuesta más rápida, o por{' '}
              <strong>correo</strong> si necesitas adjuntar documentos. Cuéntanos en qué etapa estás y
              qué plazo manejas: con esos dos datos la primera respuesta ya llega con contenido. El
              diagnóstico inicial es sin costo y la propuesta llega por escrito, con alcance,
              entregables y cronograma, antes de que decidas nada.
            </p>
            <div className="hero-actions">
              <Button href="#formulario">Ir al formulario</Button>
              <Button href={waLink('Hola Avantage Group, quisiera información sobre sus servicios.')} secondary>
                Escribir por WhatsApp
              </Button>
            </div>
          </div>
          <nav className="anchor-nav" aria-label="Contenido de esta página">
            {toc.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Formulario */}
      <section className="inner-section" id="formulario">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Formulario de consulta"
            title="Cuéntanos en qué punto estás."
            copy="Cuatro campos. Con el servicio y dos frases sobre tu situación ya podemos darte una primera respuesta con contenido, en lugar de un acuse de recibo."
          />
          <div>
            <ContactForm />
            <p className="section-note muted">
              Usamos tus datos solo para responder esta consulta y no los compartimos con terceros.
              Puedes consultar el detalle en la{' '}
              <Link href="/privacidad">política de privacidad</Link> y pedir su eliminación cuando
              quieras.
            </p>
          </div>
        </div>
      </section>

      {/* Canales */}
      <section className="inner-section" id="canales">
        <div className="shell">
          <SectionHeading
            eyebrow="Canales de contacto"
            title="Elige por dónde prefieres escribirnos."
            copy="Todos llegan al mismo equipo. La diferencia está en la velocidad de respuesta y en si necesitas adjuntar archivos o reunirte en persona."
          />
          <div className="inner-grid">
            {channels.map((c) => (
              <article className="info-card contact-card" key={c.title}>
                <span className="card-tag">{c.tag}</span>
                <h3>{c.title}</h3>
                <p className="contact-value">{c.value}</p>
                <p className="muted">{c.text}</p>
                <a
                  className="card-link"
                  href={c.href}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  {c.action} ↗
                </a>
              </article>
            ))}
          </div>
          <p className="section-note muted">
            Horario de atención: lunes a viernes de 9:00 a 19:00 y sábados de 9:00 a 13:00 (hora de
            Perú, GMT-5). Los mensajes fuera de horario se responden al siguiente día hábil.
          </p>
        </div>
      </section>

      {/* Sucursales */}
      <section className="inner-section section-tint" id="sucursales">
        <div className="shell">
          <SectionHeading
            eyebrow="Atención presencial"
            title="Dos sedes, si prefieres vernos en persona."
            copy="No hace falta venir: todo el acompañamiento funciona online. Pero si estás cerca y lo prefieres, coordina la visita antes por WhatsApp y te esperamos."
          />
          <div className="inner-grid inner-grid-2">
            {BRANCHES.map((branch) => (
              <article className="info-card branch-card" key={branch.id}>
                <span className="card-tag">{branch.label}</span>
                <h3>{branch.city}</h3>
                <address>
                  <strong>{branch.street}</strong>
                  {branch.reference && <span className="muted">{branch.reference}</span>}
                </address>
                <a
                  className="card-link"
                  href={branchMapUrl(branch)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Ver en el mapa ↗
                </a>
              </article>
            ))}
          </div>
          <p className="section-note muted">
            Las visitas se coordinan con cita previa por{' '}
            <a
              href={waLink('Hola Avantage, quisiera coordinar una visita a su sucursal.')}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            , para asegurarnos de que esté quien tiene que atenderte.
          </p>
        </div>
      </section>

      {/* Qué pasa después */}
      <section className="inner-section dark-panel" id="que-pasa-despues">
        <div className="shell feature-grid">
          <div>
            <SectionHeading
              eyebrow="Sin sorpresas"
              title="Qué pasa después de tu mensaje."
              copy="Preferimos contarlo de antemano: así sabes qué esperar y nadie queda esperando una llamada que no iba a llegar."
            />
            <Button href={waLink('Hola Avantage, quiero agendar el diagnóstico inicial sin costo.')}>
              Agendar diagnóstico sin costo
            </Button>
          </div>
          <div className="process">
            {steps.map(([title, text], i) => (
              <div className="process-item" key={title}>
                <b>0{i + 1}</b>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo escribirnos */}
      <section className="inner-section section-tint" id="como-escribirnos">
        <div className="shell">
          <SectionHeading
            eyebrow="Para responderte mejor"
            title="Cuatro datos que cambian la primera respuesta."
            copy="No es un formulario ni un requisito. Es simplemente lo que necesitamos saber para que la primera respuesta te sirva de algo."
          />
          <div className="inner-grid inner-grid-4">
            {tips.map((t) => (
              <article className="info-card" key={t.title}>
                <span className="card-tag">{t.tag}</span>
                <h3>{t.title}</h3>
                <p className="muted">{t.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Escribir por servicio */}
      <section className="inner-section" id="por-servicio">
        <div className="shell">
          <SectionHeading
            eyebrow="Atajos"
            title="Escríbenos directo sobre un servicio."
            copy="Cada botón abre WhatsApp con el contexto ya escrito. Te ahorra el mensaje inicial y nos permite responder con contenido desde el primer intercambio."
          />
          <div className="inner-grid inner-grid-4">
            {services.map((s) => (
              <article className="info-card" key={s.title}>
                <span className="card-tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
                <Button href={waLink(`Hola Avantage, quisiera información sobre ${s.title}.`)}>
                  Escribir sobre esto
                </Button>
                <Link className="card-link" href={s.href}>
                  Ver el servicio ↗
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="inner-section faq-section" id="preguntas-frecuentes">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Antes de escribir"
            title="Preguntas frecuentes sobre el contacto."
            copy="Y si la tuya no está aquí, escríbenos igual: respondemos aunque todavía no hayas decidido nada."
          />
          <Faq items={contactoFaq} />
        </div>
      </section>

      {/* Compromiso */}
      <section className="inner-section">
        <div className="shell">
          <div className="ethics-panel">
            <p className="card-tag">Nuestro compromiso</p>
            <h2>Escribirnos no te compromete a nada.</h2>
            <p className="lead muted">
              No hacemos seguimiento insistente, no llamamos sin avisar y no usamos propuestas con
              descuento por decidir hoy. Si pasado el diagnóstico decides no avanzar, quedas con una
              lectura útil de tu situación y ahí termina el contacto.
            </p>
            <p className="muted">
              La información que nos envías se usa solo para evaluar tu consulta y preparar la
              propuesta. Puedes revisar el detalle en nuestra{' '}
              <Link href="/privacidad">política de privacidad</Link>.
            </p>
          </div>
        </div>
      </section>
    </InnerPage>
  )
}
