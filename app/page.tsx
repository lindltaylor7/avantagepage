import Link from 'next/link'
import Image from 'next/image'
import {
  Header,
  Footer,
  Button,
  SectionHeading,
  ServiceCard,
  Faq,
  CTA,
  Reveal,
  EyebrowMark,
  LOGO_LG,
} from '@/components/site'
import { services, SITE_URL, waLink } from '@/lib/content'
import { postsOrdenados, CATEGORIAS } from '@/lib/posts'

export const metadata = {
  title: 'Asesoría de Tesis e Investigación Académica en Perú | Avantage Group',
  description:
    'Asesoría metodológica de tesis para pregrado, maestría y doctorado, y acompañamiento en artículos científicos. 100 % online en todo el Perú. Diagnóstico inicial sin costo.',
  alternates: { canonical: '/' },
  openGraph: { url: '/' },
}

/* ---------------------------------------------------------------------- */
/* Contenido                                                              */
/* ---------------------------------------------------------------------- */

/** Etapas del acompañamiento. Describen el proceso, no prometen resultados. */
const etapas: [string, string][] = [
  [
    'Diagnóstico de tu proyecto',
    'Revisamos en qué punto estás, qué pide tu universidad y qué hace falta para avanzar. Sin costo y sin compromiso.',
  ],
  [
    'Ruta metodológica y cronograma',
    'Acordamos las decisiones de diseño, el orden de trabajo y las fechas de cada entregable.',
  ],
  [
    'Sesiones de trabajo y revisión',
    'Trabajamos capítulo por capítulo. Cada entrega vuelve con observaciones explicadas, no solo corregidas.',
  ],
  [
    'Levantamiento de observaciones',
    'Cuando tu asesor o jurado devuelve comentarios, los traducimos a cambios concretos y trazables.',
  ],
  [
    'Preparación de la sustentación',
    'Ensayo de la defensa, anticipación de preguntas y ajuste de la presentación.',
  ],
]

/**
 * Diferenciadores. Son afirmaciones sobre cómo trabajamos —verificables en las
 * páginas de servicio— y no métricas de resultado.
 */
const diferenciadores: [string, string][] = [
  [
    'La autoría es tuya, siempre',
    'Asesoramos, revisamos y enseñamos. No redactamos tesis por encargo: tienes que entender y poder defender cada decisión de tu investigación.',
  ],
  [
    'Metodología antes que redacción',
    'La mayoría de las devoluciones no son de estilo, son de coherencia entre problema, objetivos y método. Ahí es donde empezamos.',
  ],
  [
    'Puedes contratar solo una etapa',
    'Una sesión puntual, la revisión metodológica, el análisis estadístico o el acompañamiento completo. No hay paquete obligatorio.',
  ],
  [
    'Nos adaptamos a tu universidad',
    'El esquema, el reglamento y el estilo de citación los fija tu facultad. Trabajamos con los tuyos, no con una plantilla genérica.',
  ],
  [
    '100 % online, en todo el Perú',
    'Atendemos desde Huancayo y Lima a estudiantes de cualquier región y de otros países de habla hispana, en el horario que acordemos.',
  ],
  [
    'Explicamos el análisis, no solo lo entregamos',
    'Si hacemos el procesamiento estadístico, te explicamos qué prueba se aplicó y por qué, para que puedas sustentarlo.',
  ],
]

const faqHome = [
  {
    q: '¿Ustedes hacen la tesis por mí?',
    a: 'No. Asesoramos, revisamos y enseñamos: la autoría de la investigación es tuya y tienes que poder defenderla ante tu jurado. Nuestro trabajo es que entiendas cada decisión metodológica que tomas y sepas sustentarla.',
  },
  {
    q: '¿En qué etapa de mi tesis pueden ayudarme?',
    a: 'En cualquiera: desde elegir y delimitar el tema hasta preparar la sustentación. Los puntos donde más nos buscan son la metodología, el análisis estadístico y el levantamiento de observaciones del asesor o del jurado.',
  },
  {
    q: '¿Atienden tesis de pregrado, maestría y doctorado?',
    a: 'Sí, los tres niveles. La diferencia está en la profundidad teórica y en la exigencia metodológica, así que el acompañamiento se ajusta al nivel y al reglamento de cada programa.',
  },
  {
    q: '¿Cuánto cuesta la asesoría?',
    a: 'Depende del nivel, de la etapa en la que estás y del alcance que necesitas, así que no hay una tarifa única. Tras el diagnóstico inicial —que no tiene costo— te presentamos una propuesta con el alcance y las fechas por escrito.',
  },
  {
    q: '¿Atienden a estudiantes de otras regiones del Perú?',
    a: 'Sí. El acompañamiento es 100 % online, por lo que atendemos a estudiantes de cualquier región del Perú y de otros países de habla hispana. Si prefieres vernos en persona, tenemos sede en Huancayo y sucursal en Lima.',
  },
  {
    q: '¿Mi información es confidencial?',
    a: 'Sí. Tu tema, tus datos y tus documentos se usan solo para prestarte el servicio. Si necesitas un acuerdo de confidencialidad firmado antes de compartir información, dilo en el primer mensaje y lo resolvemos antes de entrar en detalles.',
  },
]

/* ---------------------------------------------------------------------- */

/**
 * Solo describe lo que la página muestra: los servicios de las tarjetas y las
 * preguntas frecuentes visibles. La entidad `Organization` y `WebSite` vive en
 * el layout, así que aquí se referencia por `@id` en lugar de repetirla.
 */
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/#webpage`,
      url: `${SITE_URL}/`,
      name: 'Asesoría de Tesis e Investigación Académica en Perú | Avantage Group',
      description:
        'Asesoría metodológica de tesis para pregrado, maestría y doctorado, y acompañamiento en artículos científicos.',
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'es',
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/tesis/#service`,
      name: 'Asesoría de tesis',
      serviceType: 'Asesoría metodológica de tesis',
      description:
        'Acompañamiento metodológico de tesis de pregrado, maestría y doctorado: planteamiento, marco teórico, metodología, análisis de resultados, levantamiento de observaciones y preparación de la sustentación.',
      url: `${SITE_URL}/tesis/`,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: 'Perú' },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: `${SITE_URL}/contacto/`,
        availableLanguage: ['es'],
      },
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/investigacion-academica/#service`,
      name: 'Investigación académica y publicación científica',
      serviceType: 'Asesoría en investigación y publicación',
      description:
        'Diseño de estudios, validación de instrumentos, análisis estadístico y preparación de artículos científicos para su envío a revistas académicas.',
      url: `${SITE_URL}/investigacion-academica/`,
      provider: { '@id': `${SITE_URL}/#organization` },
      areaServed: { '@type': 'Country', name: 'Perú' },
    },
    {
      '@type': 'FAQPage',
      '@id': `${SITE_URL}/#faq`,
      mainEntity: faqHome.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ],
}

export default function Page() {
  const destacados = postsOrdenados.slice(0, 3)

  return (
    <>
      <Header />
      <main id="contenido">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />

        {/* ---------- Hero ---------- */}
        <section className="hero">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-watermark" aria-hidden="true">
            <Image src={LOGO_LG.src} width={460} height={227} alt="" />
          </div>
          <div className="shell hero-grid">
            <div className="hero-copy glass-panel">
              <p className="eyebrow">
                <EyebrowMark />
                AVANTAGE GROUP · ASESORÍA ACADÉMICA
              </p>
              <h1>
                Asesoría de tesis e
                <br />
                <em>investigación académica.</em>
              </h1>
              <p className="lead">
                Acompañamiento metodológico para tesis de pregrado, maestría y doctorado, y para
                artículos científicos. 100 % online en todo el Perú. La investigación es tuya;
                nosotros te ayudamos a construirla y a poder defenderla.
              </p>
              <div className="hero-actions">
                <Button href="/contacto">Solicitar asesoría</Button>
                <Button href={waLink('Hola Avantage Group, quisiera asesoría para mi tesis.')} secondary>
                  Consultar por WhatsApp
                </Button>
              </div>
              <div className="hero-note">
                <span className="status-dot" /> El diagnóstico inicial de tu proyecto no tiene costo
              </div>
            </div>
          </div>
          <div className="hero-scroll" aria-hidden="true">
            Desplázate <span>↓</span>
          </div>
        </section>

        <section className="trust-strip">
          <div className="shell trust-inner">
            <span>Pregrado · Maestría · Doctorado</span>
            <span>Metodología · Estadística · Publicación científica</span>
          </div>
        </section>

        {/* ---------- Servicios ---------- */}
        <section className="section" id="servicios">
          <div className="shell">
            <SectionHeading
              eyebrow="Lo que hacemos"
              title="Tu investigación, acompañada en cada etapa."
              copy="Todo lo que hacemos gira alrededor de la misma pieza: tu investigación. Tesis de pregrado y posgrado, estudios, análisis estadístico y artículos científicos."
            />
            <div className="service-grid">
              {services.map((s, i) => (
                <Reveal key={s.title} delay={i * 60}>
                  <ServiceCard service={s} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Foco: tesis ---------- */}
        <section className="section dark-panel">
          <div className="shell feature-grid">
            <div>
              <p className="eyebrow">01 · Asesoría de tesis</p>
              <h2>Tu tesis no tiene que sentirse como un laberinto.</h2>
              <p className="lead muted">
                El punto donde más tesis se traban es la metodología: objetivos que no corresponden
                al diseño, instrumentos sin validar, pruebas estadísticas elegidas después de ver los
                datos. Ahí es donde entramos, ordenando las decisiones antes de que se conviertan en
                observaciones del jurado.
              </p>
              <Button href="/tesis">Conoce la asesoría de tesis</Button>
            </div>
            <div className="manifesto">
              <div>
                <b>01</b>
                <span>Planteamiento y objetivos</span>
              </div>
              <div>
                <b>02</b>
                <span>Marco teórico y antecedentes</span>
              </div>
              <div>
                <b>03</b>
                <span>Metodología e instrumentos</span>
              </div>
              <div>
                <b>04</b>
                <span>Análisis de resultados</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Artículos científicos ---------- */}
        <section className="section section-tint" id="articulos-cientificos">
          <div className="shell feature-grid feature-grid-reverse">
            <div>
              <p className="eyebrow">02 · Artículos científicos</p>
              <h2>De la tesis al artículo publicable.</h2>
              <p className="lead muted">
                Una tesis se escribe para un jurado y un artículo para una comunidad científica:
                cambian la extensión, la estructura y sobre todo la discusión. Acompañamos la
                preparación del manuscrito, la selección de revista según alcance e indización real,
                y la respuesta a las observaciones de los revisores.
              </p>
              <p className="muted">
                No prometemos aceptación editorial ni plazos de publicación: esa decisión es de la
                revista. Lo que sí hacemos es que el manuscrito llegue cumpliendo los requisitos.
              </p>
              <Button href="/investigacion-academica">Ver investigación y publicación</Button>
            </div>
            <div className="manifesto">
              <div>
                <b>IMRyD</b>
                <span>Estructura del manuscrito</span>
              </div>
              <div>
                <b>↗</b>
                <span>Selección de revista e indización</span>
              </div>
              <div>
                <b>↺</b>
                <span>Respuesta a revisores</span>
              </div>
            </div>
          </div>
        </section>

        {/* ---------- Proceso ---------- */}
        <section className="section" id="proceso">
          <div className="shell two-col">
            <SectionHeading
              eyebrow="Cómo trabajamos"
              title="Cinco etapas, con fechas acordadas."
              copy="No hay dos proyectos iguales, pero el recorrido sí es el mismo. Puedes entrar en la etapa donde estás."
            />
            <div className="process">
              {etapas.map(([title, text], i) => (
                <Reveal as="div" className="process-item" key={title} delay={i * 50}>
                  <b>0{i + 1}</b>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Diferenciadores ---------- */}
        <section className="section section-tint" id="diferencia">
          <div className="shell">
            <SectionHeading
              eyebrow="Por qué Avantage"
              title="Cómo trabajamos, dicho sin adornos."
              copy="Seis compromisos concretos. Si alguno no se cumple, puedes reclamarlo."
            />
            <div className="inner-grid">
              {diferenciadores.map(([title, text], i) => (
                <Reveal as="article" className="info-card" key={title} delay={i * 45}>
                  <h3>{title}</h3>
                  <p className="muted">{text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Recursos ---------- */}
        <section className="section" id="recursos">
          <div className="shell">
            <SectionHeading
              eyebrow="Biblioteca de Investigación Avantage"
              title="Guías para decidir, no solo para definir."
              copy="Metodología, estadística y publicación científica, explicadas con el detalle necesario para aplicarlas a tu caso."
            />
            <div className="inner-grid">
              {destacados.map((post, i) => (
                <Reveal as="article" key={post.slug} delay={i * 60}>
                  <Link className="info-card post-card" href={`/blog/${post.slug}`}>
                    <div className="post-meta">
                      <span className="card-tag">{CATEGORIAS[post.categoria]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{post.lectura} min</span>
                    </div>
                    <h3>{post.titulo}</h3>
                    <p className="muted">{post.descripcion}</p>
                    <div className="post-foot">
                      <b>Leer guía ↗</b>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
            <p className="section-note muted">
              <Link href="/blog">Ver todas las guías de la biblioteca ↗</Link>
            </p>
          </div>
        </section>

        {/* ---------- Preguntas frecuentes ---------- */}
        <section className="section faq-section" id="preguntas">
          <div className="shell two-col">
            <SectionHeading
              eyebrow="Preguntas frecuentes"
              title="Antes de empezar, resolvamos tus dudas."
              copy="Las seis que más nos llegan. El resto están en la página de preguntas frecuentes."
            />
            <div>
              <Faq items={faqHome} abierto={0} />
              <p className="section-note muted">
                <Link href="/faq">Ver todas las preguntas frecuentes ↗</Link>
              </p>
            </div>
          </div>
        </section>

        <CTA
          title="Tu tesis puede avanzar esta semana."
          copy="Cuéntanos en qué punto estás y te decimos qué sigue. El diagnóstico inicial no tiene costo ni compromiso."
        />
      </main>
      <Footer />
    </>
  )
}
