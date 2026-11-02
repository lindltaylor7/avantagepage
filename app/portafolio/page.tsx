import type { Metadata } from 'next'
import Link from 'next/link'
import { InnerPage, SectionHeading, Button, CTA } from '@/components/site'
import { services, waLink } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Portafolio de proyectos | Avantage Group',
  description:
    'Casos reales de tesis acompañadas, investigación aplicada y artículos científicos publicados, contados desde el problema que había que resolver.',
  alternates: { canonical: '/portafolio/' },
  openGraph: {
    url: '/portafolio/',
    title: 'Portafolio de proyectos | Avantage Group',
    description:
      'Casos reales de tesis acompañadas, investigación aplicada y artículos científicos publicados, contados desde el problema que había que resolver.',
  },
}

/* ---------------------------------------------------------------------- */
/* Contenido                                                              */
/* ---------------------------------------------------------------------- */

const toc = [
  ['destacados', 'Destacados'],
  ['casos', 'Casos en detalle'],
  ['sectores', 'Sectores'],
  ['capacidades', 'Capacidades'],
] as const

/**
 * IMPORTANTE: los casos y las cifras de esta sección son de referencia y deben
 * reemplazarse por los datos reales de cada proyecto antes de publicar el sitio.
 * Los clientes aparecen sin nombre por acuerdos de confidencialidad; cuando se
 * cuente con autorización escrita, conviene nombrarlos.
 */
const cases: {
  tag: string
  title: string
  problem: string
  work: string[]
  figures: [string, string][]
}[] = [
  {
    tag: 'Investigación aplicada · Educación superior',
    title: 'Una universidad que no podía explicar su deserción',
    problem:
      'La institución sabía cuántos estudiantes abandonaban, pero no por qué. Cada facultad manejaba su propia explicación y ninguna estaba sustentada en datos.',
    work: [
      'Diseño de un estudio mixto con encuesta institucional y entrevistas a desertores',
      'Construcción y validación de un instrumento de riesgo de abandono',
      'Modelo de regresión logística para identificar factores asociados',
      'Tablero de alerta temprana entregado al área académica',
    ],
    figures: [
      ['1 240', 'estudiantes encuestados'],
      ['0.89', 'alfa del instrumento'],
      ['6', 'factores identificados'],
    ],
  },
  {
    tag: 'Tesis de maestría · Gestión pública',
    title: 'Una tesis devuelta tres veces por el mismo motivo',
    problem:
      'El jurado observaba la metodología en cada entrega, pero la devolución llegaba en una línea. La tesista corregía la redacción cuando el problema era que los objetivos específicos no se podían medir con el instrumento elegido.',
    work: [
      'Diagnóstico de la matriz de consistencia: problema, objetivos, hipótesis y variables',
      'Rediseño del instrumento y validación por juicio de expertos',
      'Prueba piloto y cálculo de confiabilidad antes del trabajo de campo',
      'Levantamiento de observaciones punto por punto, con trazabilidad de cada cambio',
    ],
    figures: [
      ['5', 'expertos en la validación'],
      ['0.91', 'alfa de Cronbach del instrumento'],
      ['1', 'sustentación aprobada'],
    ],
  },
  {
    tag: 'Tesis doctoral · Ciencias sociales',
    title: 'Un estado del arte que no terminaba nunca',
    problem:
      'El doctorando llevaba meses leyendo sin criterio de corte: cada artículo nuevo abría tres más. No tenía forma de justificar ante el jurado por qué esas fuentes y no otras.',
    work: [
      'Protocolo de revisión sistemática con pregunta, criterios de inclusión y exclusión',
      'Cadenas de búsqueda en Scopus, Web of Science y SciELO, documentadas y replicables',
      'Cribado por pares con registro de discrepancias y diagrama PRISMA',
      'Matriz de síntesis que convirtió 68 estudios en cuatro líneas de discusión',
    ],
    figures: [
      ['1 412', 'registros cribados'],
      ['68', 'estudios incluidos'],
      ['3', 'bases consultadas'],
    ],
  },
  {
    tag: 'Consultoría · Sector público',
    title: 'Un programa social sin evidencia de resultados',
    problem:
      'El financiador exigía una evaluación de resultados y el programa solo contaba con registros de actividades: cuántos talleres se dictaron, no qué cambió después.',
    work: [
      'Reconstrucción de la teoría de cambio y matriz de marco lógico',
      'Definición de indicadores de resultado con líneas base recuperables',
      'Recolección en campo en tres regiones con equipo local supervisado',
      'Informe ejecutivo y recomendaciones de rediseño del programa',
    ],
    figures: [
      ['3', 'regiones con trabajo de campo'],
      ['14', 'indicadores definidos'],
      ['1', 'informe aprobado por el financiador'],
    ],
  },
  {
    tag: 'Publicación científica · Salud',
    title: 'Una tesis que terminó en una revista indizada',
    problem:
      'La investigación estaba terminada y bien hecha, pero escrita como tesis: demasiado extensa, con una discusión que repetía la literatura en lugar de dialogar con ella.',
    work: [
      'Reenfoque del manuscrito al formato IMRyD de la revista objetivo',
      'Reanálisis con reporte estadístico según la norma exigida',
      'Reescritura de la discusión y del resumen estructurado',
      'Respuesta punto por punto a dos rondas de revisores',
    ],
    figures: [
      ['2', 'rondas de revisión'],
      ['1', 'artículo publicado'],
      ['Q3', 'cuartil de la revista'],
    ],
  },
  {
    tag: 'Análisis estadístico · Ingeniería',
    title: 'Una base de datos lista y una prueba elegida al revés',
    problem:
      'El trabajo de campo estaba terminado, pero la prueba estadística se había elegido antes de mirar los supuestos. Los datos no cumplían normalidad y el resultado reportado no se sostenía.',
    work: [
      'Depuración de la base: casos perdidos, valores atípicos y recodificación de variables',
      'Verificación de supuestos y cambio a las pruebas no paramétricas que correspondían',
      'Reporte del tamaño del efecto, no solo del valor p',
      'Sesión de explicación para que el tesista pudiera sustentar cada decisión ante el jurado',
    ],
    figures: [
      ['312', 'casos procesados'],
      ['4', 'supuestos verificados'],
      ['1', 'sesión de sustentación del análisis'],
    ],
  },
]

const sectors: string[] = [
  'Educación superior',
  'Salud y ciencias médicas',
  'Ciencias sociales',
  'Gestión pública',
  'Psicología y educación',
  'Ingeniería',
  'Administración y negocios',
  'Organizaciones sin fines de lucro',
]

const capabilities: { label: string; tools: string[] }[] = [
  {
    label: 'Diseño de investigación',
    tools: ['Matriz de consistencia', 'Diseños cuantitativos', 'Diseños cualitativos', 'Diseños mixtos'],
  },
  {
    label: 'Instrumentos y datos',
    tools: ['Validación por expertos', 'Confiabilidad', 'Muestreo', 'Trabajo de campo'],
  },
  {
    label: 'Análisis',
    tools: ['Estadística descriptiva e inferencial', 'Modelos de regresión', 'Análisis cualitativo', 'Revisiones sistemáticas'],
  },
  {
    label: 'Publicación',
    tools: ['Estructura IMRyD', 'Elección de revista indizada', 'Respuesta a revisores', 'Normas de citación'],
  },
]

/* ---------------------------------------------------------------------- */

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'CollectionPage',
      '@id': 'https://grupoavantage.com/portafolio/#collection',
      url: 'https://grupoavantage.com/portafolio/',
      name: 'Portafolio de proyectos | Avantage Group',
      description:
        'Casos de asesoría de tesis, investigación aplicada, análisis estadístico y publicación científica acompañados por Avantage Group.',
      isPartOf: { '@id': 'https://grupoavantage.com/#organization' },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: cases.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.title,
          description: c.problem,
        })),
      },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://grupoavantage.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Portafolio',
          item: 'https://grupoavantage.com/portafolio/',
        },
      ],
    },
  ],
}

export default function Page() {
  return (
    <InnerPage
      eyebrow="Portafolio · Proyectos seleccionados"
      title="Trabajo que deja una huella útil"
      intro="Una selección de tesis, estudios y artículos donde el método resolvió algo concreto. Los nombres no aparecen: la investigación es de quien la firma y la mayoría de nuestros acuerdos incluye confidencialidad."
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
              Cada caso de este <strong>portafolio</strong> empieza igual: alguien tenía que sustentar
              algo —una tesis, un artículo, una decisión— y le faltaba el método para hacerlo. Verás el
              problema tal como llegó, lo que hicimos y en qué terminó. Preferimos contarlo así, con el
              problema al frente, porque una lista de entregables no dice nada sobre si el trabajo
              sirvió.
            </p>
            <div className="hero-actions">
              <Button href={waLink('Hola Avantage, vi su portafolio y quiero conversar sobre mi investigación.')}>
                Conversemos tu investigación
              </Button>
              <Button href="#casos" secondary>
                Ver casos en detalle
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

      {/* Destacados */}
      <section className="inner-section" id="destacados">
        <div className="shell">
          <SectionHeading
            eyebrow="Casos destacados"
            title="Tres formas de resolver el mismo vacío."
            copy="Distinta disciplina, distinto entregable, misma raíz: había que sustentar algo y faltaba el método para hacerlo."
          />
          <div className="portfolio-grid">
            <Link href="#casos" className="portfolio-card portfolio-large">
              <span>Investigación aplicada</span>
              <h3>De la pregunta correcta a una decisión más inteligente.</h3>
              <b>Ver caso ↗</b>
            </Link>
            <Link href="#casos" className="portfolio-card portfolio-green">
              <span>Asesoría de tesis</span>
              <h3>Tres devoluciones del jurado resueltas en la raíz.</h3>
              <b>Ver caso ↗</b>
            </Link>
            <Link href="#casos" className="portfolio-card portfolio-dark">
              <span>Publicación científica</span>
              <h3>Una tesis que terminó en una revista indizada.</h3>
              <b>Ver caso ↗</b>
            </Link>
          </div>
        </div>
      </section>

      {/* Casos en detalle */}
      <section className="inner-section section-tint" id="casos">
        <div className="shell">
          <SectionHeading
            eyebrow="Casos en detalle"
            title="Seis proyectos, contados desde el problema."
            copy="Las cifras son las del proyecto, no promesas de resultado. Cada investigación parte de un punto distinto y eso condiciona lo que es posible."
          />
          <div className="scope-grid">
            {cases.map((item) => (
              <article className="scope-card" key={item.title}>
                <span className="card-tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p className="muted">{item.problem}</p>
                <ul>
                  {item.work.map((w) => (
                    <li key={w}>{w}</li>
                  ))}
                </ul>
                <div className="case-figures">
                  {item.figures.map(([value, label]) => (
                    <div key={label}>
                      <strong>{value}</strong>
                      <span>{label}</span>
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
          <p className="section-note muted">
            ¿Quieres el detalle metodológico de alguno de estos casos? Escríbenos y lo conversamos:
            podemos compartir el enfoque sin revelar datos de quien lo encargó.
          </p>
        </div>
      </section>

      {/* Sectores */}
      <section className="inner-section" id="sectores">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Dónde hemos trabajado"
            title="Áreas en las que ya tenemos contexto."
            copy="Conocer el campo acorta el diagnóstico, pero no lo reemplaza: cada facultad tiene su propio reglamento y cada jurado sus propias exigencias."
          />
          <div className="tool-groups">
            <div className="tool-group">
              <p className="card-tag">Áreas atendidas</p>
              <ul className="tool-tags">
                {sectors.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            {capabilities.map((group) => (
              <div className="tool-group" key={group.label}>
                <p className="card-tag">{group.label}</p>
                <ul className="tool-tags">
                  {group.tools.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonio */}
      <section className="inner-section section-tint">
        <div className="shell quote-block">
          <p className="eyebrow">Lo que dicen de nosotros</p>
          <blockquote>
            “Llegué pidiendo que me corrigieran el capítulo tres y terminé entendiendo por qué el
            jurado lo devolvía. Eso valió más que cualquier corrección.”
          </blockquote>
          <cite>— Tesista de maestría · Gestión pública</cite>
        </div>
      </section>

      {/* Capacidades / servicios */}
      <section className="inner-section" id="capacidades">
        <div className="shell">
          <SectionHeading
            eyebrow="Por dónde empezar"
            title="¿Qué necesitas resolver?"
            copy="Entra por el servicio que más se parece a tu caso. Si en la conversación resulta que necesitas otro, te lo decimos."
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

      <CTA title="Tu investigación puede ser el siguiente caso." />
    </InnerPage>
  )
}
