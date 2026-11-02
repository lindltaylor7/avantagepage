import type { Metadata } from 'next'
import Link from 'next/link'
import { InnerPage, SectionHeading, Button, CTA, Faq } from '@/components/site'
import { waLink } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Asesoría de Tesis Online en Perú | Pregrado y Maestría | Avantage',
  description:
    'Asesoría de tesis 100% online: planteamiento, marco teórico, metodología, resultados, levantamiento de observaciones y sustentación. Pregrado, maestría y doctorado.',
  keywords: [
    'asesoría de tesis',
    'asesoría de tesis Perú',
    'asesor de tesis online',
    'ayuda para hacer mi tesis',
    'asesoría metodológica de tesis',
    'asesoría de tesis de maestría',
    'levantamiento de observaciones tesis',
    'asesoría estadística SPSS tesis',
  ],
  alternates: { canonical: '/tesis/' },
  openGraph: {
    type: 'article',
    url: '/tesis/',
    title: 'Asesoría de tesis online en Perú — pregrado, maestría y doctorado',
    description:
      'Acompañamiento metodológico capítulo por capítulo, del planteamiento del problema a la sustentación ante el jurado.',
  },
}

/* ---------------------------------------------------------------------- */
/* Contenido                                                              */
/* ---------------------------------------------------------------------- */

const toc = [
  ['que-incluye', 'Qué incluye'],
  ['en-que-etapa-estas', 'En qué etapa estás'],
  ['como-trabajamos', 'Cómo trabajamos'],
  ['modalidades', 'Modalidades'],
  ['metodos-y-herramientas', 'Métodos y herramientas'],
  ['tiempos', 'Tiempos'],
  ['compromiso-etico', 'Compromiso ético'],
  ['preguntas-frecuentes', 'Preguntas frecuentes'],
] as const

const scope: { tag: string; title: string; intro: string; items: string[] }[] = [
  {
    tag: 'Capítulo I',
    title: 'Planteamiento de la investigación',
    intro:
      'Aquí se decide el 80% del éxito de una tesis. Ordenamos la idea hasta que el problema sea investigable, medible y defendible.',
    items: [
      'Realidad problemática con evidencia y fuentes actualizadas',
      'Formulación del problema general y de los problemas específicos',
      'Objetivos alineados uno a uno con cada problema',
      'Hipótesis general y específicas, cuando el diseño lo exige',
      'Justificación teórica, práctica, metodológica y social',
      'Delimitación espacial, temporal y conceptual del estudio',
      'Viabilidad: ¿tienes acceso real a la población y a los datos?',
    ],
  },
  {
    tag: 'Capítulo II',
    title: 'Marco teórico',
    intro:
      'Dejamos de acumular citas sueltas y construimos un marco que sostiene tus variables y anticipa la discusión de resultados.',
    items: [
      'Antecedentes internacionales, nacionales y locales de los últimos cinco años',
      'Bases teóricas: modelos y autores que realmente sustentan tu tema',
      'Definición conceptual y operacional de variables o categorías',
      'Matriz de operacionalización: dimensiones, indicadores y escalas',
      'Búsqueda bibliográfica en Scopus, Web of Science, Scielo y Redalyc',
      'Gestión de referencias en APA 7, Vancouver o la norma de tu facultad',
    ],
  },
  {
    tag: 'Capítulo III',
    title: 'Metodología',
    intro:
      'La parte donde más tesis se traban y donde más observaciones deja el jurado. Cada decisión metodológica queda justificada por escrito.',
    items: [
      'Enfoque: cuantitativo, cualitativo o mixto',
      'Tipo y nivel: básico o aplicado; descriptivo, correlacional o explicativo',
      'Diseño: no experimental, experimental, fenomenológico, estudio de caso',
      'Población, muestra y muestreo con cálculo justificado del tamaño',
      'Técnicas e instrumentos: encuesta, entrevista, ficha, observación',
      'Validación por juicio de expertos y confiabilidad con alfa de Cronbach',
      'Matriz de consistencia coherente de principio a fin',
    ],
  },
  {
    tag: 'Capítulo IV',
    title: 'Resultados y discusión',
    intro:
      'Los datos no hablan solos. Te enseñamos a leerlos, presentarlos y convertirlos en un argumento que responda a tus objetivos.',
    items: [
      'Procesamiento y limpieza de la base de datos',
      'Análisis descriptivo e inferencial: normalidad, correlación, regresión',
      'Codificación y categorización en investigación cualitativa',
      'Tablas y figuras con formato APA, listas para el informe final',
      'Interpretación en lenguaje claro, sin sobreinterpretar los datos',
      'Discusión que contrasta tus hallazgos con los antecedentes',
      'Conclusiones y recomendaciones que responden a cada objetivo',
    ],
  },
  {
    tag: 'Revisión',
    title: 'Correcciones y levantamiento de observaciones',
    intro:
      'Si ya tienes un documento con observaciones del asesor, del jurado o de la unidad de investigación, empezamos por ahí.',
    items: [
      'Lectura crítica del documento completo y diagnóstico por capítulos',
      'Levantamiento de observaciones punto por punto, con respuesta trazable',
      'Adecuación al esquema y la rúbrica oficial de tu universidad',
      'Coherencia interna: problema, objetivo, hipótesis, resultado y conclusión',
      'Revisión de redacción académica, estilo y ortotipografía',
      'Revisión de similitud y citado correcto antes de la entrega',
    ],
  },
  {
    tag: 'Sustentación',
    title: 'Preparación para la defensa',
    intro:
      'Una buena tesis se puede caer en veinte minutos de exposición. Entrenamos ese momento hasta que llegues tranquilo.',
    items: [
      'Guion y diseño de la presentación: qué mostrar y qué omitir',
      'Síntesis de tu investigación en 10, 15 o 20 minutos',
      'Banco de preguntas probables del jurado, capítulo por capítulo',
      'Simulación de defensa con retroalimentación puntual',
      'Manejo de preguntas difíciles y de observaciones en vivo',
      'Checklist final de entrega: formato, anexos, actas y repositorio',
    ],
  },
]

const stages: { label: string; title: string; text: string; cta: string }[] = [
  {
    label: 'Etapa 01',
    title: 'Tengo una idea, pero no un tema',
    text: 'Aterrizamos tu interés en una pregunta de investigación viable, con antecedentes suficientes y acceso real a datos. Sales con tres opciones de tema evaluadas y una elegida.',
    cta: 'Tengo una idea y quiero definir mi tema de tesis',
  },
  {
    label: 'Etapa 02',
    title: 'Mi proyecto fue observado o rechazado',
    text: 'Revisamos el documento, identificamos por qué se cayó (casi siempre es la coherencia entre problema, objetivos y método) y lo reconstruimos para la siguiente presentación.',
    cta: 'Mi proyecto de tesis fue observado y necesito corregirlo',
  },
  {
    label: 'Etapa 03',
    title: 'Estoy atascado en la metodología',
    text: 'Definimos enfoque, diseño, muestra e instrumentos, y armamos la matriz de consistencia. Cada elección queda justificada con autores, no con intuición.',
    cta: 'Necesito asesoría metodológica para mi tesis',
  },
  {
    label: 'Etapa 04',
    title: 'Ya tengo los datos y no sé qué hacer con ellos',
    text: 'Procesamos, analizamos e interpretamos contigo. No te entregamos una tabla suelta: te dejamos capaz de explicar cada resultado ante el jurado.',
    cta: 'Tengo mis datos y necesito ayuda con el análisis estadístico',
  },
  {
    label: 'Etapa 05',
    title: 'Sustento en pocas semanas',
    text: 'Preparación intensiva: presentación, guion, banco de preguntas y ensayo de defensa con retroalimentación hasta que el discurso te salga natural.',
    cta: 'Sustento pronto y quiero preparar mi defensa',
  },
]

const plans: { name: string; who: string; includes: string; span: string }[] = [
  {
    name: 'Acompañamiento integral',
    who: 'Empiezas desde cero o desde una idea',
    includes: 'Del planteamiento a la sustentación, con sesiones y entregables por capítulo',
    span: '4 a 8 meses',
  },
  {
    name: 'Por capítulos',
    who: 'Ya avanzaste una parte y te trabaste en otra',
    includes: 'Trabajo enfocado en los capítulos que necesitas y revisión de coherencia global',
    span: '3 a 10 semanas',
  },
  {
    name: 'Asesoría metodológica puntual',
    who: 'Necesitas decidir enfoque, diseño, muestra o instrumentos',
    includes: 'Sesiones de diagnóstico y diseño metodológico más matriz de consistencia',
    span: '1 a 3 semanas',
  },
  {
    name: 'Análisis de datos',
    who: 'Ya tienes la data recolectada',
    includes: 'Procesamiento, pruebas estadísticas o codificación cualitativa, tablas e interpretación',
    span: '1 a 3 semanas',
  },
  {
    name: 'Levantamiento de observaciones',
    who: 'El jurado o tu asesor ya observó el documento',
    includes: 'Diagnóstico, corrección punto por punto y adecuación al formato institucional',
    span: '1 a 4 semanas',
  },
  {
    name: 'Preparación de sustentación',
    who: 'Ya tienes fecha de defensa',
    includes: 'Presentación, guion, banco de preguntas y simulacro con retroalimentación',
    span: '3 a 10 días',
  },
]

const toolGroups: { label: string; tools: string[] }[] = [
  {
    label: 'Enfoques',
    tools: ['Cuantitativo', 'Cualitativo', 'Mixto', 'Investigación aplicada', 'Estudio de caso'],
  },
  {
    label: 'Análisis de datos',
    tools: ['SPSS', 'Excel avanzado', 'Jamovi', 'R', 'Python', 'Minitab'],
  },
  {
    label: 'Análisis cualitativo',
    tools: ['Atlas.ti', 'NVivo', 'MAXQDA', 'Codificación abierta y axial'],
  },
  {
    label: 'Normas y referencias',
    tools: ['APA 7', 'Vancouver', 'IEEE', 'ISO 690', 'Mendeley', 'Zotero'],
  },
  {
    label: 'Fuentes',
    tools: ['Scopus', 'Web of Science', 'Scielo', 'Redalyc', 'Dialnet', 'Google Scholar'],
  },
]

const tesisFaq = [
  {
    q: '¿Ustedes hacen la tesis por mí?',
    a: 'No. Somos asesores, no redactores fantasma. Trabajamos contigo sobre tu tema, tus datos y tu autoría: aportamos método, estructura, revisión crítica y práctica hasta que puedas defender cada página de tu documento. Es, además, la única forma de llegar seguro a la sustentación.',
  },
  {
    q: '¿Cuánto cuesta la asesoría de tesis?',
    a: 'Depende del alcance, de la etapa en la que estás y del plazo. No es lo mismo levantar observaciones de un capítulo que acompañar una tesis completa de maestría. Escríbenos por WhatsApp, cuéntanos en qué punto estás y te enviamos una propuesta con alcance, entregables y cronograma antes de que decidas.',
  },
  {
    q: '¿Cuánto tiempo toma terminar una tesis con asesoría?',
    a: 'Con dedicación constante, una tesis de pregrado suele tomar entre 4 y 6 meses, y una de maestría entre 5 y 8. Si solo necesitas levantar observaciones o preparar la sustentación, hablamos de semanas. En el diagnóstico inicial te damos un cronograma realista, no uno optimista.',
  },
  {
    q: '¿Trabajan con tesis de pregrado, maestría y doctorado?',
    a: 'Sí. También con trabajos de suficiencia profesional, trabajos de investigación, tesinas, proyectos de fin de máster y artículos científicos derivados de una tesis.',
  },
  {
    q: '¿Se adaptan al formato de mi universidad?',
    a: 'Sí. Trabajamos con el esquema, la guía de productos observables y la rúbrica de tu facultad. Si nos compartes el reglamento de grados y títulos, adecuamos estructura, citado y anexos a ese documento.',
  },
  {
    q: '¿Atienden a estudiantes de otras regiones del Perú?',
    a: 'Sí. La asesoría es 100% online, por videollamada y WhatsApp, y atendemos a estudiantes de todas las regiones del Perú y de otros países de habla hispana. Las sesiones quedan grabadas para que puedas repasarlas.',
  },
  {
    q: '¿Qué pasa si mi asesor de la universidad pide cambios?',
    a: 'Es parte del proceso y lo tenemos previsto. Revisamos las observaciones contigo, definimos cómo responder a cada una y ajustamos el documento. Si una observación es discutible, te damos los argumentos y las fuentes para sustentarla.',
  },
  {
    q: '¿Me ayudan con la parte estadística aunque no sepa SPSS?',
    a: 'Sí. Procesamos la base de datos, aplicamos las pruebas que corresponden a tu diseño y, sobre todo, te explicamos qué significa cada resultado en el lenguaje de tu investigación. El objetivo es que puedas responder al jurado sin depender de nadie.',
  },
  {
    q: '¿Revisan el porcentaje de similitud?',
    a: 'Sí. Revisamos citado, parafraseo y referencias para que el documento cumpla el umbral de similitud de tu universidad, y corregimos las secciones que lo necesiten.',
  },
  {
    q: '¿Puedo contratar solo una parte del proyecto?',
    a: 'Claro. Puedes tomar una sesión metodológica puntual, la revisión de un capítulo, el análisis de datos o la preparación de la sustentación. Muchos estudiantes empiezan con un servicio corto y luego amplían el acompañamiento.',
  },
  {
    q: '¿Mi información es confidencial?',
    a: 'Sí. Tu tema, tus datos y tu documento son tuyos: no los reutilizamos, no los compartimos y no los publicamos. Puedes revisar el detalle en nuestra política de privacidad.',
  },
  {
    q: '¿Cómo empiezo?',
    a: 'Escríbenos por WhatsApp contándonos tu carrera, tu tema y en qué etapa estás. La primera conversación de diagnóstico no tiene costo: de ahí sale un plan con entregables y plazos, y recién entonces decides.',
  },
]

const steps: [string, string][] = [
  [
    'Diagnóstico de tu proyecto',
    'Revisamos lo que tienes, el esquema de tu universidad y tus plazos reales. Sale un diagnóstico honesto: qué sirve, qué se rehace y cuánto tiempo toma.',
  ],
  [
    'Plan metodológico y cronograma',
    'Definimos entregables, fechas y responsable de cada parte. Sabes desde el primer día qué recibes y cuándo lo recibes.',
  ],
  [
    'Sesiones de trabajo y revisión',
    'Videollamadas de trabajo más revisión escrita de cada avance, con comentarios concretos y accionables.',
  ],
  [
    'Levantamiento de observaciones',
    'Cuando tu asesor o el jurado observa, respondemos punto por punto y ajustamos el documento contigo.',
  ],
  [
    'Preparación de la sustentación',
    'Presentación, guion, banco de preguntas y simulacro de defensa hasta que llegues seguro al día D.',
  ],
]

/* ---------------------------------------------------------------------- */

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://grupoavantage.com/tesis/#service',
      name: 'Asesoría de tesis e investigación académica',
      serviceType: 'Asesoría de tesis',
      description:
        'Asesoría metodológica para tesis de pregrado, maestría y doctorado: planteamiento, marco teórico, metodología, resultados, levantamiento de observaciones y preparación de sustentación.',
      url: 'https://grupoavantage.com/tesis/',
      provider: {
        '@type': 'Organization',
        name: 'Avantage Group',
        url: 'https://grupoavantage.com',
        logo: 'https://grupoavantage.com/images/logo.png',
      },
      areaServed: { '@type': 'Country', name: 'Perú' },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: 'https://grupoavantage.com/tesis/',
        servicePhone: '+51904961715',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Modalidades de asesoría de tesis',
        itemListElement: plans.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: p.name, description: p.includes },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://grupoavantage.com/tesis/#faq',
      mainEntity: tesisFaq.map((f) => ({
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
          name: 'Asesoría de tesis',
          item: 'https://grupoavantage.com/tesis/',
        },
      ],
    },
  ],
}

export default function Page() {
  return (
    <InnerPage
      eyebrow="Asesoría de tesis · Perú · 100% online"
      title="Asesoría de tesis online en Perú"
      intro="Acompañamiento metodológico para pregrado, maestría y doctorado: del planteamiento del problema a la sustentación ante el jurado, capítulo por capítulo y adaptado al esquema de tu universidad."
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
              La <strong>asesoría de tesis</strong> de Avantage Group es un acompañamiento
              personalizado en el que un asesor especializado trabaja contigo capítulo por capítulo:
              define contigo el problema, ordena la metodología, revisa tus resultados, te ayuda a
              levantar las observaciones del jurado y te prepara para la sustentación. Es 100%
              online, avanza por entregables con fecha, y puedes tomarlo completo o solo en la parte
              donde estás trabado.
            </p>
            <div className="hero-actions">
              <Button href={waLink('Hola Avantage, quiero información sobre la asesoría de tesis.')}>
                Cuéntanos tu caso por WhatsApp
              </Button>
              <Button href="#que-incluye" secondary>
                Ver qué incluye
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

      {/* Qué incluye */}
      <section className="inner-section" id="que-incluye">
        <div className="shell">
          <SectionHeading
            eyebrow="Alcance del servicio"
            title="¿Qué incluye nuestra asesoría de tesis?"
            copy="Seis frentes de trabajo. Puedes tomarlos todos como un acompañamiento continuo, o solo el que necesitas hoy."
          />
          <div className="scope-grid">
            {scope.map((block) => (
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
          <p className="section-note muted">
            ¿No ves lo que necesitas? También apoyamos artículos científicos, trabajos de suficiencia
            profesional y proyectos de{' '}
            <Link href="/investigacion-academica">investigación académica</Link> fuera del marco de
            una tesis.
          </p>
        </div>
      </section>

      {/* Etapas */}
      <section className="inner-section section-tint" id="en-que-etapa-estas">
        <div className="shell">
          <SectionHeading
            eyebrow="Puntos de entrada"
            title="¿En qué etapa estás?"
            copy="No todos llegan al mismo punto del camino. Elige el escenario que se parece al tuyo y escríbenos con ese contexto: la conversación empieza mucho más rápido."
          />
          <div className="stage-grid">
            {stages.map((stage) => (
              <article className="stage-card" key={stage.title}>
                <span className="card-tag">{stage.label}</span>
                <h3>{stage.title}</h3>
                <p className="muted">{stage.text}</p>
                <a
                  className="stage-link"
                  href={waLink(`Hola Avantage. ${stage.cta}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Escribir sobre esto ↗
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Cómo trabajamos */}
      <section className="inner-section dark-panel" id="como-trabajamos">
        <div className="shell feature-grid">
          <div>
            <SectionHeading
              eyebrow="Cómo trabajamos"
              title="Tu avance, en pasos posibles."
              copy="Un método que ya aplicamos en más de 120 investigaciones: nada de sesiones sueltas sin rumbo, sino entregables con fecha."
            />
            <Button
              href={waLink('Hola Avantage, quiero agendar el diagnóstico inicial de mi tesis.')}
            >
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

      {/* Modalidades */}
      <section className="inner-section" id="modalidades">
        <div className="shell">
          <SectionHeading
            eyebrow="Modalidades"
            title="Elige el acompañamiento del tamaño de tu problema."
            copy="Cada propuesta se cotiza según alcance, etapa y plazo. Te la enviamos por escrito, con entregables y cronograma, antes de que decidas nada."
          />
          <div className="table-scroll">
            <table className="plan-table">
              <thead>
                <tr>
                  <th>Modalidad</th>
                  <th>Para quién</th>
                  <th>Qué incluye</th>
                  <th>Duración referencial</th>
                </tr>
              </thead>
              <tbody>
                {plans.map((p) => (
                  <tr key={p.name}>
                    <td data-label="Modalidad">{p.name}</td>
                    <td data-label="Para quién">{p.who}</td>
                    <td data-label="Qué incluye">{p.includes}</td>
                    <td data-label="Duración">{p.span}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="section-note muted">
            Las duraciones son referenciales: dependen de tu disponibilidad semanal y de los tiempos
            de respuesta de tu universidad.
          </p>
        </div>
      </section>

      {/* Métodos y herramientas */}
      <section className="inner-section section-tint" id="metodos-y-herramientas">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Rigor técnico"
            title="Métodos, normas y herramientas que dominamos."
            copy="Da igual si tu tesis es una correlación en SPSS o un estudio fenomenológico en Atlas.ti: el criterio metodológico es el mismo y la herramienta se elige después del diseño, nunca antes."
          />
          <div className="tool-groups">
            {toolGroups.map((group) => (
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

      {/* Tiempos */}
      <section className="inner-section" id="tiempos">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Expectativas realistas"
            title="¿Cuánto demora una tesis con asesoría?"
          />
          <div className="prose-block">
            <p>
              La respuesta honesta es que depende de dos cosas que no controlamos: tu disponibilidad
              semanal y los tiempos de tu universidad. Con ese aviso por delante, estos son los
              rangos que vemos en la práctica.
            </p>
            <ul>
              <li>
                <strong>Tesis de pregrado completa:</strong> entre 4 y 6 meses trabajando de forma
                sostenida, con el proyecto aprobado dentro de los dos primeros meses.
              </li>
              <li>
                <strong>Tesis de maestría:</strong> entre 5 y 8 meses, sobre todo por el peso del
                marco teórico y del trabajo de campo.
              </li>
              <li>
                <strong>Solo el proyecto de tesis (capítulos I a III):</strong> de 4 a 8 semanas.
              </li>
              <li>
                <strong>Análisis de datos y capítulo de resultados:</strong> de 1 a 3 semanas desde
                que la base está recolectada.
              </li>
              <li>
                <strong>Levantamiento de observaciones:</strong> de 1 a 4 semanas, según la
                profundidad de lo observado.
              </li>
              <li>
                <strong>Preparación de la sustentación:</strong> de 3 a 10 días.
              </li>
            </ul>
            <p>
              Lo que sí garantizamos es el ritmo: entregables con fecha, revisiones respondidas y una
              siguiente acción concreta después de cada sesión. El enemigo de una tesis no es la
              dificultad, es la semana que pasa sin que nada avance.
            </p>
          </div>
        </div>
      </section>

      {/* Ética */}
      <section className="inner-section" id="compromiso-etico">
        <div className="shell">
          <div className="ethics-panel">
            <p className="card-tag">Compromiso ético</p>
            <h2>Tu tesis es tuya. Nuestro trabajo es que puedas defenderla.</h2>
            <p className="lead muted">
              No vendemos tesis hechas ni redacción fantasma. Asesoramos: aportamos método, criterio
              técnico, revisión crítica y entrenamiento, y tú conservas la autoría y el control del
              documento. Trabajamos con citación correcta, respeto por las normas de integridad
              académica de tu universidad y confidencialidad total sobre tu tema y tus datos.
            </p>
            <p className="muted">
              Es también la ruta más segura: quien entiende su investigación aprueba la sustentación;
              quien no, se cae en la primera pregunta del jurado.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="inner-section faq-section" id="preguntas-frecuentes">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Dudas frecuentes"
            title="Preguntas frecuentes sobre la asesoría de tesis."
            copy="Y si la tuya no está aquí, escríbenos igual: respondemos aunque todavía no hayas decidido contratar."
          />
          <Faq items={tesisFaq} />
        </div>
      </section>

      <CTA title="Tu tesis puede avanzar esta semana." />
    </InnerPage>
  )
}
