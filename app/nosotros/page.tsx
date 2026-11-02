import type { Metadata } from 'next'
import Link from 'next/link'
import { InnerPage, SectionHeading, Button, CTA } from '@/components/site'
import { services, waLink } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Nosotros | Avantage Group',
  description:
    'Equipo peruano dedicado a la asesoría de tesis, la investigación académica y la publicación científica. Conoce cómo trabajamos y qué no hacemos.',
  alternates: { canonical: '/nosotros/' },
  openGraph: {
    url: '/nosotros/',
    title: 'Nosotros | Avantage Group',
    description:
      'Equipo peruano dedicado a la asesoría de tesis, la investigación académica y la publicación científica. Conoce cómo trabajamos y qué no hacemos.',
  },
}

/* ---------------------------------------------------------------------- */
/* Contenido                                                              */
/* ---------------------------------------------------------------------- */

const toc = [
  ['como-empezo', 'Cómo empezó'],
  ['principios', 'Principios'],
  ['disciplinas', 'Disciplinas'],
  ['como-trabajamos', 'Cómo trabajamos'],
  ['que-no-hacemos', 'Qué no hacemos'],
  ['servicios', 'Servicios'],
] as const

const principles: [string, string][] = [
  ['01', 'La claridad antes que la velocidad'],
  ['02', 'Evidencia antes que opinión'],
  ['03', 'Método antes que herramienta'],
  ['04', 'Autonomía del cliente antes que dependencia'],
  ['05', 'Decir lo incómodo antes que agradar'],
]

/**
 * Solo cifras comprobables.
 *
 * Se retiraron «+120 proyectos acompañados», «8+ años de experiencia» y «94 %
 * de clientes nos recomiendan» porque no hay registro que las respalde, y tanto
 * las directrices de calidad de Google como la credibilidad del servicio penalizan
 * una cifra que no se puede sostener. Para recuperarlas basta volver a añadirlas
 * aquí con su base declarada, por ejemplo ['Desde 2018', 'acompañando investigación'].
 */
const stats: [string, string][] = [
  ['4', 'disciplinas en un mismo equipo'],
  ['100 %', 'del acompañamiento, online'],
  ['2', 'sedes: Huancayo y Lima'],
]

const disciplines: { tag: string; title: string; intro: string; items: string[] }[] = [
  {
    tag: 'Disciplina 01',
    title: 'Metodología de la investigación',
    intro:
      'El núcleo del equipo. Es lo que nos permite distinguir un dato de una conclusión y sostener por escrito cada decisión metodológica.',
    items: [
      'Diseño de estudios cuantitativos, cualitativos y mixtos',
      'Construcción y validación de instrumentos de medición',
      'Análisis estadístico e interpretación en lenguaje claro',
      'Redacción científica y normas de citación',
    ],
  },
  {
    tag: 'Disciplina 02',
    title: 'Estadística y análisis de datos',
    intro:
      'La etapa donde más tesis se traban después del trabajo de campo. La prueba se elige por el diseño y por los supuestos, nunca después de mirar el resultado.',
    items: [
      'Depuración de bases y tratamiento de casos perdidos',
      'Verificación de supuestos y elección de la prueba que corresponde',
      'Modelos de correlación, comparación de grupos y regresión',
      'Reporte de resultados y del tamaño del efecto en lenguaje sustentable',
    ],
  },
  {
    tag: 'Disciplina 03',
    title: 'Redacción académica y publicación',
    intro:
      'Un buen análisis que nadie entiende no cambia nada. Trabajamos la forma en que el hallazgo se escribe, se publica y se defiende.',
    items: [
      'Redacción científica y normas de citación (APA, Vancouver, IEEE)',
      'Reenfoque de la tesis al formato IMRyD de un artículo',
      'Elección de revista por indización y alcance real',
      'Respuesta a revisores y preparación de la sustentación',
    ],
  },
  {
    tag: 'Disciplina 04',
    title: 'Gestión de proyectos',
    intro:
      'La disciplina menos vistosa y la que más proyectos salva: fechas, responsables y una siguiente acción concreta después de cada sesión.',
    items: [
      'Planificación por entregables con hitos verificables',
      'Coordinación de equipos internos y externos',
      'Seguimiento de riesgos y de supuestos del proyecto',
      'Documentación de cada decisión metodológica, para que sea trazable',
    ],
  },
]

const steps: [string, string][] = [
  [
    'Escuchamos antes de proponer',
    'La primera conversación es de diagnóstico, no de venta. Muchas veces el pedido inicial no es el problema real, y descubrirlo temprano ahorra meses.',
  ],
  [
    'Escribimos el alcance',
    'Objetivos, entregables, plazos y lo que queda fuera. Si no está escrito, no está acordado: es la fuente de casi todos los conflictos en proyectos de este tipo.',
  ],
  [
    'Avanzamos por entregables',
    'Nada de largos silencios con una entrega final sorpresa. Cada etapa cierra con algo revisable y con una decisión sobre cómo sigue.',
  ],
  [
    'Explicamos lo que hicimos',
    'No entregamos resultados como una caja negra. Te dejamos capaz de explicar el método y defender cada cifra ante quien te pregunte.',
  ],
  [
    'Nos hacemos prescindibles',
    'Cada decisión queda explicada y documentada. El objetivo es que puedas sustentar tu investigación sin nosotros al lado, no que tengas que volver.',
  ],
]

const noes: { tag: string; title: string; text: string }[] = [
  {
    tag: 'No 01',
    title: 'No vendemos trabajos hechos',
    text: 'No redactamos tesis para que alguien las presente como propias ni vendemos posiciones de autoría en artículos. Asesoramos: el resultado tiene que poder defenderlo quien lo firma.',
  },
  {
    tag: 'No 02',
    title: 'No prometemos lo que no controlamos',
    text: 'Ni publicación garantizada en una revista indizada, ni una nota de sustentación, ni una fecha de aprobación que depende del calendario y del jurado de tu universidad.',
  },
  {
    tag: 'No 03',
    title: 'No nos quedamos con tu investigación',
    text: 'La base de datos, los instrumentos y los documentos son tuyos y te quedan en la mano al cerrar cada etapa. Si decides seguir con otro asesor, puede retomar el trabajo sin depender de nosotros.',
  },
  {
    tag: 'No 04',
    title: 'No tomamos más proyectos de los que podemos atender',
    text: 'Quien hace el diagnóstico es quien acompaña la investigación. Eso limita cuántas tesis corren a la vez, y preferimos que sea así.',
  },
]

/* ---------------------------------------------------------------------- */

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'AboutPage',
      '@id': 'https://grupoavantage.com/nosotros/#aboutpage',
      url: 'https://grupoavantage.com/nosotros/',
      name: 'Nosotros | Avantage Group',
      description:
        'Equipo interdisciplinario que combina metodología de la investigación, análisis estadístico, redacción científica y gestión de proyectos académicos.',
      about: { '@id': 'https://grupoavantage.com/#organization' },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://grupoavantage.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Nosotros',
          item: 'https://grupoavantage.com/nosotros/',
        },
      ],
    },
  ],
}

export default function Page() {
  return (
    <InnerPage
      eyebrow="Sobre Avantage · Huancayo y Lima, Perú"
      title="Pensar diferente es solo el comienzo"
      intro="Somos un equipo interdisciplinario dedicado a la investigación. Trabajamos con tesistas de pregrado y posgrado, investigadores e instituciones que necesitan avanzar con criterio propio y no con recetas prestadas."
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
              <strong>Avantage Group</strong> es una firma peruana de investigación académica. Cuatro
              disciplinas en un mismo equipo —metodología, estadística, redacción científica y gestión
              de proyectos— resolviendo el mismo tipo de problema: convertir una idea difusa en una
              investigación que se puede sustentar y defender. Nuestra sede principal está en{' '}
              Huancayo, tenemos sucursal en Lima y atendemos 100% online a todo el Perú y a países
              de habla hispana.
            </p>
            <div className="hero-actions">
              <Button href={waLink('Hola Avantage, quisiera saber más sobre ustedes.')}>
                Conversemos
              </Button>
              <Button href="/portafolio" secondary>
                Ver nuestro trabajo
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

      {/* Cómo empezó */}
      <section className="inner-section" id="como-empezo">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Nuestra historia"
            title="Empezamos resolviendo un problema que veíamos repetirse."
          />
          <div className="prose-block">
            <p>
              Avantage nació acompañando tesis. No por elegir un nicho de mercado, sino porque veíamos
              la misma escena una y otra vez: personas capaces, con temas valiosos, atascadas durante
              meses en decisiones metodológicas que nadie les había explicado. El problema no era la
              falta de esfuerzo; era la falta de método.
            </p>
            <p>
              Con el tiempo el acompañamiento se extendió por el mismo recorrido: de la tesis de
              pregrado a las de maestría y doctorado, del plan de investigación al análisis estadístico,
              y de la tesis sustentada al artículo enviado a una revista indizada. También a las
              instituciones que necesitan evidencia propia para decidir, que es el mismo problema con
              otro nombre.
            </p>
            <p>
              Lo que no cambió fue el punto de partida. Antes de proponer una solución preguntamos qué
              decisión hay que tomar y qué información falta para tomarla. Es una pregunta incómoda
              —a veces revela que el proyecto planteado no era el necesario— pero es la que evita
              gastar meses construyendo lo que no había que construir.
            </p>
          </div>
        </div>
      </section>

      {/* Principios + cifras */}
      <section className="inner-section dark-panel" id="principios">
        <div className="shell">
          <div className="feature-grid">
            <div>
              <SectionHeading
                eyebrow="Cómo pensamos"
                title="Cinco principios que ordenan cada decisión."
                copy="No son valores de pared: son criterios de desempate. Cuando dos caminos parecen igual de válidos, estos son los que usamos para elegir."
              />
              <Button href="/contacto">Hablemos de tu proyecto</Button>
            </div>
            <div className="manifesto">
              {principles.map(([n, text]) => (
                <div key={n}>
                  <b>{n}</b>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="metric-band">
            {stats.map(([value, label]) => (
              <div className="stat" key={label}>
                <strong>{value}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disciplinas */}
      <section className="inner-section" id="disciplinas">
        <div className="shell">
          <SectionHeading
            eyebrow="El equipo"
            title="Cuatro disciplinas, un mismo criterio."
            copy="La mayoría de nuestros proyectos necesita al menos dos de estas cuatro áreas. Tenerlas en el mismo equipo evita el clásico problema de coordinar proveedores que se culpan entre sí."
          />
          <div className="scope-grid">
            {disciplines.map((block) => (
              <article className="scope-card" key={block.title}>
                <span className="card-tag">{block.tag}</span>
                <h3>{block.title}</h3>
                <p className="muted">{block.intro}</p>
                <ul>
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="inner-section section-tint" id="como-trabajamos">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Cómo trabajamos"
            title="El mismo proceso, sea una tesis o un artículo."
            copy="Cambia el entregable, no la forma de llegar a él."
          />
          <div className="process">
            {steps.map(([title, text], i) => (
              <div className="process-item" key={title}>
                <b>0{i + 1}</b>
                <div>
                  <h3>{title}</h3>
                  <p className="muted">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Qué no hacemos */}
      <section className="inner-section" id="que-no-hacemos">
        <div className="shell">
          <SectionHeading
            eyebrow="Límites claros"
            title="Qué no hacemos, y por qué lo decimos antes."
            copy="Saber qué no vamos a hacer suele ser más útil para decidir que la lista de todo lo que sí podemos ofrecer."
          />
          <div className="inner-grid inner-grid-4">
            {noes.map((item) => (
              <article className="info-card" key={item.title}>
                <span className="card-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p className="muted">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonio */}
      {/* Aquí iba un testimonio sin autorización verificable. Cuando haya
          testimonios reales y autorizados por escrito, este es su sitio: basta
          recuperar el bloque `quote-block` con el texto y la atribución reales.
          Mientras tanto, la postura del equipo es contenido propio y sostenible. */}
      <section className="inner-section section-tint">
        <div className="shell quote-block">
          <p className="eyebrow">Nuestra posición</p>
          <blockquote>
            Una tesis que el estudiante no entiende no está terminada, aunque esté
            aprobada. Por eso explicamos cada decisión metodológica en lugar de
            limitarnos a entregarla resuelta.
          </blockquote>
          <cite>— Equipo de Avantage Group</cite>
        </div>
      </section>

      {/* Servicios */}
      <section className="inner-section" id="servicios">
        <div className="shell">
          <SectionHeading
            eyebrow="Qué hacemos"
            title="Cuatro servicios, un mismo estándar."
            copy="Entra por el que te trajo hasta aquí. Si en la conversación resulta que necesitas otro, te lo decimos."
          />
          <div className="inner-grid inner-grid-4">
            {services.map((s) => (
              <article className="info-card" key={s.title}>
                <span className="card-tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
                <Link className="card-link" href={s.href}>
                  Ver servicio ↗
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTA title="Conversemos sobre lo que quieres hacer avanzar." />
    </InnerPage>
  )
}
