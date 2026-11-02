import type { Metadata } from 'next'
import Link from 'next/link'
import { InnerPage, SectionHeading, Button, CTA, Faq } from '@/components/site'
import { waLink } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Consultoría en investigación y proyectos | Avantage Group',
  description:
    'Consultoría para instituciones y empresas que necesitan evidencia, diagnóstico y decisiones basadas en datos. Diseño de estudios, análisis y recomendaciones.',
  alternates: { canonical: '/consultoria/' },
  openGraph: {
    url: '/consultoria/',
    title: 'Consultoría en investigación y proyectos | Avantage Group',
    description:
      'Consultoría para instituciones y empresas que necesitan evidencia, diagnóstico y decisiones basadas en datos. Diseño de estudios, análisis y recomendaciones.',
  },
}

/* ---------------------------------------------------------------------- */
/* Contenido                                                              */
/* ---------------------------------------------------------------------- */

const toc = [
  ['que-incluye', 'Qué incluye'],
  ['cuando-nos-llaman', 'Cuándo nos llaman'],
  ['como-trabajamos', 'Cómo trabajamos'],
  ['modalidades', 'Modalidades'],
  ['metodos-y-herramientas', 'Métodos y herramientas'],
  ['entregables', 'Entregables'],
  ['preguntas-frecuentes', 'Preguntas frecuentes'],
] as const

const scope: { tag: string; title: string; intro: string; items: string[] }[] = [
  {
    tag: 'Frente 01',
    title: 'Diagnóstico y línea base',
    intro:
      'Antes de proponer cualquier cambio hay que saber de dónde se parte. Levantamos evidencia propia en lugar de trabajar con suposiciones heredadas.',
    items: [
      'Mapa de actores, procesos y puntos de decisión',
      'Línea base cuantitativa con los datos que ya existen en la organización',
      'Entrevistas a profundidad con equipos, usuarios o beneficiarios',
      'Identificación de cuellos de botella y causas raíz, no solo de síntomas',
      'Benchmark de referentes comparables del sector',
      'Informe de diagnóstico con hallazgos priorizados por impacto',
    ],
  },
  {
    tag: 'Frente 02',
    title: 'Estudios de mercado y de demanda',
    intro:
      'Investigación aplicada para decidir si una idea tiene demanda real, a qué precio y con qué propuesta de valor.',
    items: [
      'Dimensionamiento de mercado y segmentación',
      'Diseño de encuestas con muestreo y margen de error declarado',
      'Focus groups y entrevistas de profundidad',
      'Análisis de competencia, precios y posicionamiento',
      'Pruebas de concepto y de disposición a pagar',
      'Recomendación de entrada al mercado con escenarios',
    ],
  },
  {
    tag: 'Frente 03',
    title: 'Diseño y mejora de procesos',
    intro:
      'Convertimos el diagnóstico en una forma de trabajar distinta, documentada y adoptable por el equipo que se queda.',
    items: [
      'Levantamiento de procesos actuales (as-is) con los responsables reales',
      'Rediseño del proceso objetivo (to-be) con indicadores por etapa',
      'Manuales, flujogramas y matrices de responsabilidades',
      'Definición de indicadores y tablero de seguimiento',
      'Plan de implementación por fases, con los quick wins primero',
      'Transferencia de conocimiento al equipo interno',
    ],
  },
  {
    tag: 'Frente 04',
    title: 'Evaluación de proyectos y programas',
    intro:
      'Para saber si lo que se hizo funcionó, y por qué. Útil para reportar a directorios, financiadores o entes rectores.',
    items: [
      'Teoría de cambio y matriz de marco lógico',
      'Definición de indicadores de resultado e impacto',
      'Evaluación intermedia o final con evidencia verificable',
      'Análisis costo-beneficio y de eficiencia del gasto',
      'Lecciones aprendidas y recomendaciones de rediseño',
      'Informe ejecutivo listo para presentar ante el directorio',
    ],
  },
  {
    tag: 'Frente 05',
    title: 'Planeamiento estratégico',
    intro:
      'Un plan que no se queda en el archivo compartido: objetivos medibles, responsables con nombre y fechas que alguien revisa.',
    items: [
      'Talleres de diagnóstico interno y análisis del entorno',
      'Definición o revisión de misión, visión y objetivos estratégicos',
      'Objetivos e indicadores en cascada por área',
      'Portafolio de iniciativas priorizado por impacto y esfuerzo',
      'Presupuesto referencial y rutas de financiamiento',
      'Rutina de seguimiento trimestral con el equipo directivo',
    ],
  },
  {
    tag: 'Frente 06',
    title: 'Acompañamiento directivo',
    intro:
      'Una mirada externa recurrente para quien decide. Sin reemplazar al equipo interno: aportando el criterio que falta en la sala.',
    items: [
      'Sesiones periódicas de trabajo con gerencia o dirección',
      'Preparación de decisiones críticas con análisis de escenarios',
      'Revisión crítica de propuestas, presupuestos y contratos técnicos',
      'Segunda opinión sobre informes y estudios de terceros',
      'Apoyo en la comunicación de decisiones difíciles',
      'Disponibilidad acotada para consultas entre sesiones',
    ],
  },
]

const stages: { label: string; title: string; text: string; cta: string }[] = [
  {
    label: 'Caso 01',
    title: 'Tenemos el problema, no el diagnóstico',
    text: 'Todos en la organización saben que algo no funciona, pero cada área explica la causa de forma distinta. Levantamos evidencia y ponemos una sola versión de los hechos sobre la mesa.',
    cta: 'Necesitamos un diagnóstico externo de nuestra organización',
  },
  {
    label: 'Caso 02',
    title: 'Vamos a invertir y queremos sustentarlo',
    text: 'Antes de comprometer presupuesto hace falta un estudio que aguante las preguntas del directorio o de un financiador. Diseñamos y ejecutamos ese estudio.',
    cta: 'Queremos un estudio de mercado o de demanda antes de invertir',
  },
  {
    label: 'Caso 03',
    title: 'El plan estratégico quedó en el cajón',
    text: 'Existe un documento, pero nadie lo usa porque no tiene indicadores ni responsables. Lo convertimos en objetivos medibles con una rutina de seguimiento.',
    cta: 'Queremos rehacer o activar nuestro plan estratégico',
  },
  {
    label: 'Caso 04',
    title: 'Nos piden evaluar un programa',
    text: 'Un financiador, un ente rector o el propio directorio exige evidencia de resultados. Diseñamos la evaluación y la documentamos para que sea defendible.',
    cta: 'Necesitamos evaluar un proyecto o programa en curso',
  },
  {
    label: 'Caso 05',
    title: 'El proceso creció y ya no escala',
    text: 'Lo que funcionaba con diez personas se rompe con cincuenta. Rediseñamos el proceso, lo documentamos y acompañamos su adopción.',
    cta: 'Queremos ordenar y documentar nuestros procesos',
  },
]

const plans: { name: string; who: string; includes: string; span: string }[] = [
  {
    name: 'Diagnóstico corto',
    who: 'Necesitan claridad rápida antes de definir el alcance',
    includes: 'Revisión documental, entrevistas clave e informe de hallazgos priorizados',
    span: '2 a 4 semanas',
  },
  {
    name: 'Estudio a medida',
    who: 'Hay una decisión concreta que exige evidencia propia',
    includes: 'Diseño metodológico, trabajo de campo, análisis e informe con recomendaciones',
    span: '6 a 12 semanas',
  },
  {
    name: 'Plan estratégico',
    who: 'Organizaciones que inician ciclo o cambian de etapa',
    includes: 'Talleres, objetivos e indicadores, portafolio de iniciativas y rutina de seguimiento',
    span: '8 a 14 semanas',
  },
  {
    name: 'Rediseño de procesos',
    who: 'El proceso actual ya no soporta la operación',
    includes: 'Levantamiento as-is, proceso to-be, manuales, indicadores y plan de implementación',
    span: '6 a 10 semanas',
  },
  {
    name: 'Evaluación de programa',
    who: 'Hay que reportar resultados a un tercero',
    includes: 'Marco lógico, indicadores, recolección, análisis e informe ejecutivo',
    span: '6 a 12 semanas',
  },
  {
    name: 'Acompañamiento continuo',
    who: 'Dirección que quiere una mirada externa permanente',
    includes: 'Sesiones periódicas, preparación de decisiones y segunda opinión técnica',
    span: 'Mínimo 3 meses',
  },
]

const toolGroups: { label: string; tools: string[] }[] = [
  {
    label: 'Diagnóstico',
    tools: ['Árbol de problemas', 'Causa raíz', 'Mapa de actores', 'Benchmark', 'Análisis FODA'],
  },
  {
    label: 'Investigación de campo',
    tools: [
      'Encuestas con muestreo',
      'Entrevistas semiestructuradas',
      'Focus group',
      'Observación',
      'Cliente incógnito',
    ],
  },
  {
    label: 'Análisis de datos',
    tools: ['SPSS', 'R', 'Python', 'Excel avanzado', 'Power BI', 'Looker Studio'],
  },
  {
    label: 'Procesos e indicadores',
    tools: ['BPMN', 'Cadena de valor', 'Balanced Scorecard', 'OKR', 'Matriz RACI'],
  },
  {
    label: 'Evaluación',
    tools: ['Marco lógico', 'Teoría de cambio', 'Costo-beneficio', 'Indicadores de impacto'],
  },
]

const steps: [string, string][] = [
  [
    'Conversación de encuadre',
    'Entendemos la decisión que hay detrás del pedido. Muchas veces el problema que se nombra no es el que hay que estudiar, y eso conviene descubrirlo antes de firmar nada.',
  ],
  [
    'Propuesta con alcance cerrado',
    'Recibes por escrito objetivos, metodología, entregables, cronograma y honorarios. Sin ambigüedad sobre qué está y qué no está incluido.',
  ],
  [
    'Levantamiento de información',
    'Revisión documental, datos internos y trabajo de campo. Documentamos fuentes y supuestos para que cualquier conclusión se pueda auditar después.',
  ],
  [
    'Análisis y taller de hallazgos',
    'Antes del informe final presentamos los hallazgos al equipo. Es la etapa donde se corrigen interpretaciones y donde la organización empieza a hacer suyo el resultado.',
  ],
  [
    'Informe y hoja de ruta',
    'Entregamos el informe, la presentación ejecutiva y un plan de acción priorizado, con responsables y plazos escritos. No una recomendación genérica.',
  ],
]

const consultoriaFaq = [
  {
    q: '¿Trabajan con empresas, instituciones públicas o ambas?',
    a: 'Con ambas, y también con ONG, colegios profesionales y asociaciones. El método cambia poco; lo que cambia es el marco normativo y el nivel de formalidad del entregable. Si el estudio va a sustentar un expediente o un informe ante un ente rector, lo preparamos con ese estándar desde el inicio.',
  },
  {
    q: '¿Cuánto cuesta una consultoría?',
    a: 'Depende del alcance, del trabajo de campo y del plazo: un diagnóstico corto y una evaluación con recolección en varias regiones no son comparables. Escríbenos con el contexto y te enviamos una propuesta con alcance, entregables y honorarios antes de que decidas.',
  },
  {
    q: '¿Qué necesitan de nuestro lado para empezar?',
    a: 'Una contraparte con capacidad de decisión, acceso a la información interna relevante y una ventana de agenda para las sesiones de trabajo. Sin esos tres elementos cualquier consultoría se alarga y pierde valor, así que lo conversamos antes de arrancar.',
  },
  {
    q: '¿Firman acuerdos de confidencialidad?',
    a: 'Sí, y es lo habitual. Trabajamos con datos internos, financieros y de personas, así que el acuerdo se firma antes del primer acceso a información. Los datos se usan solo para el estudio contratado.',
  },
  {
    q: '¿El informe incluye recomendaciones o solo hallazgos?',
    a: 'Incluye ambos, separados de forma explícita. Los hallazgos se sustentan en evidencia; las recomendaciones son nuestro juicio profesional y se presentan como tal, con sus supuestos y riesgos a la vista. Es una distinción importante para que la organización pueda decidir con criterio propio.',
  },
  {
    q: '¿Pueden acompañar la implementación?',
    a: 'Sí, como servicio aparte. Algunas organizaciones prefieren implementar con su propio equipo y contratarnos solo para el seguimiento trimestral; otras nos piden acompañamiento cercano en los primeros meses. Conviene definirlo al cerrar el estudio.',
  },
  {
    q: '¿Atienden fuera de Huancayo y Lima?',
    a: 'Sí. Las sesiones de trabajo son por videollamada y el trabajo de campo se coordina en la región que corresponda. Hemos ejecutado recolección en provincias con equipo local supervisado a distancia.',
  },
  {
    q: '¿En qué se diferencian de una consultora grande?',
    a: 'En que el equipo que te presenta la propuesta es el que ejecuta el trabajo: no derivamos el estudio a analistas sin contexto y el informe no llega con plantillas recicladas de otro cliente. A cambio, tomamos menos proyectos a la vez.',
  },
]

/* ---------------------------------------------------------------------- */

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://grupoavantage.com/consultoria/#service',
      name: 'Consultoría en investigación, procesos y estrategia',
      serviceType: 'Consultoría',
      description:
        'Consultoría basada en evidencia para empresas e instituciones: diagnóstico, estudios de mercado, rediseño de procesos, evaluación de programas y planeamiento estratégico.',
      url: 'https://grupoavantage.com/consultoria/',
      provider: {
        '@type': 'Organization',
        name: 'Avantage Group',
        url: 'https://grupoavantage.com',
        logo: 'https://grupoavantage.com/images/logo.png',
      },
      areaServed: { '@type': 'Country', name: 'Perú' },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: 'https://grupoavantage.com/consultoria/',
        servicePhone: '+51904961715',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Modalidades de consultoría',
        itemListElement: plans.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: p.name, description: p.includes },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://grupoavantage.com/consultoria/#faq',
      mainEntity: consultoriaFaq.map((f) => ({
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
          name: 'Consultoría',
          item: 'https://grupoavantage.com/consultoria/',
        },
      ],
    },
  ],
}

export default function Page() {
  return (
    <InnerPage
      eyebrow="Consultoría · Perú · Presencial y online"
      title="Una mirada externa para decidir mejor"
      intro="Diagnóstico, estudios y estrategia para organizaciones que necesitan decidir con evidencia propia y no con intuiciones heredadas. Trabajamos con empresas, instituciones públicas y organizaciones sin fines de lucro."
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
              Nuestra <strong>consultoría</strong> parte siempre de la misma pregunta: qué decisión
              tienes que tomar y qué evidencia te falta para tomarla. A partir de ahí diseñamos el
              estudio del tamaño justo —un diagnóstico de tres semanas o una evaluación de tres
              meses—, levantamos la información, la analizamos y te entregamos hallazgos, un informe
              defendible ante tu directorio y una hoja de ruta con responsables y plazos.
            </p>
            <div className="hero-actions">
              <Button
                href={waLink(
                  'Hola Avantage, quisiera conversar sobre una consultoría para mi organización.'
                )}
              >
                Conversemos tu caso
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
            title="Seis frentes de consultoría."
            copy="Rara vez se contratan todos. Lo normal es empezar por uno y ampliar cuando el diagnóstico muestra por dónde seguir."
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
            Si lo que necesitas es un estudio con estándar académico —para publicar o para sustentar
            un informe institucional—, míralo en{' '}
            <Link href="/investigacion-academica">investigación académica</Link>.
          </p>
        </div>
      </section>

      {/* Cuándo nos llaman */}
      <section className="inner-section section-tint" id="cuando-nos-llaman">
        <div className="shell">
          <SectionHeading
            eyebrow="Puntos de entrada"
            title="¿En cuál de estos casos estás?"
            copy="Estos son los cinco escenarios por los que más nos escriben. Identificar el tuyo acorta la primera conversación a la mitad."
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
              title="Evidencia primero, recomendación después."
              copy="Cinco etapas, con un taller de hallazgos antes del informe final: así la organización llega al cierre con las conclusiones ya discutidas, no sorprendida por ellas."
            />
            <Button
              href={waLink(
                'Hola Avantage, quiero agendar una conversación de encuadre para una consultoría.'
              )}
            >
              Agendar conversación de encuadre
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
            title="Del diagnóstico corto al acompañamiento continuo."
            copy="Cada propuesta se cotiza según alcance, trabajo de campo y plazo. Siempre llega por escrito, con entregables y cronograma, antes de que comprometas presupuesto."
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
            Las duraciones asumen que la contraparte responde en plazos razonables y que el acceso a
            la información interna está resuelto. Cuando no lo está, eso es lo primero que
            resolvemos.
          </p>
        </div>
      </section>

      {/* Métodos y herramientas */}
      <section className="inner-section section-tint" id="metodos-y-herramientas">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Rigor técnico"
            title="Métodos y herramientas que usamos."
            copy="La herramienta se elige después de definir la pregunta, nunca antes: un tablero en Power BI no arregla un indicador mal definido."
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

      {/* Entregables */}
      <section className="inner-section" id="entregables">
        <div className="shell two-col">
          <SectionHeading eyebrow="Qué recibes" title="¿Qué queda en tus manos al final?" />
          <div className="prose-block">
            <p>
              Una consultoría vale por lo que la organización puede hacer después de ella. Por eso
              todos nuestros cierres incluyen material que se usa, no solo un documento que se
              archiva.
            </p>
            <ul>
              <li>
                <strong>Informe técnico:</strong> metodología, fuentes, supuestos, hallazgos y
                recomendaciones, con los anexos que permiten auditar cada cifra.
              </li>
              <li>
                <strong>Presentación ejecutiva:</strong> la versión de veinte minutos para directorio
                o comité, con el argumento en las primeras tres láminas.
              </li>
              <li>
                <strong>Base de datos y sintaxis:</strong> la data limpia y el código del análisis. Si
                mañana quieres rehacer una prueba, puedes.
              </li>
              <li>
                <strong>Hoja de ruta:</strong> iniciativas priorizadas por impacto y esfuerzo, con
                responsable, plazo e indicador de avance.
              </li>
              <li>
                <strong>Tablero de indicadores:</strong> cuando el alcance lo incluye, queda montado
                sobre las fuentes reales de la organización.
              </li>
            </ul>
            <p>
              Lo que no entregamos son recomendaciones genéricas. Si un hallazgo no tiene evidencia
              suficiente para sostener una recomendación, lo decimos y explicamos qué información
              faltaría para cerrarlo.
            </p>
          </div>
        </div>
      </section>

      {/* Compromiso */}
      <section className="inner-section" id="compromiso">
        <div className="shell">
          <div className="ethics-panel">
            <p className="card-tag">Nuestro compromiso</p>
            <h2>Te decimos lo que encontramos, no lo que quieres oír.</h2>
            <p className="lead muted">
              Una consultoría que confirma todas las hipótesis del cliente no sirve para decidir. Si
              los datos contradicen la idea que motivó el estudio, eso es lo que va en el informe, con
              la evidencia a la vista. También decimos cuándo un hallazgo es débil o cuándo la muestra
              no permite concluir.
            </p>
            <p className="muted">
              Los datos internos que nos compartes se usan solo para el estudio contratado, no se
              reutilizan en otros proyectos y no se publican sin autorización escrita.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="inner-section faq-section" id="preguntas-frecuentes">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Dudas frecuentes"
            title="Preguntas frecuentes sobre consultoría."
            copy="Y si la tuya no está aquí, escríbenos igual: respondemos aunque todavía estés evaluando opciones."
          />
          <Faq items={consultoriaFaq} />
        </div>
      </section>

      <CTA title="Tu próxima decisión puede tener mejor evidencia." />
    </InnerPage>
  )
}
