import type { Metadata } from 'next'
import Link from 'next/link'
import { InnerPage, SectionHeading, Button, CTA, Faq } from '@/components/site'
import { waLink } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Investigación académica y publicación científica | Avantage Group',
  description:
    'Diseño de estudios, validación de instrumentos, análisis estadístico y redacción de artículos científicos para publicación en revistas indizadas. Asesoría 100% online.',
  alternates: { canonical: '/investigacion-academica/' },
  openGraph: {
    url: '/investigacion-academica/',
    title: 'Investigación académica y publicación científica | Avantage Group',
    description:
      'Diseño de estudios, validación de instrumentos, análisis estadístico y redacción de artículos científicos para publicación en revistas indizadas. Asesoría 100% online.',
  },
}

/* ---------------------------------------------------------------------- */
/* Contenido                                                              */
/* ---------------------------------------------------------------------- */

const toc = [
  ['que-incluye', 'Qué incluye'],
  ['para-quien', 'Para quién es'],
  ['como-trabajamos', 'Cómo trabajamos'],
  ['modalidades', 'Modalidades'],
  ['metodos-y-herramientas', 'Métodos y herramientas'],
  ['publicacion', 'Ruta de publicación'],
  ['preguntas-frecuentes', 'Preguntas frecuentes'],
] as const

const scope: { tag: string; title: string; intro: string; items: string[] }[] = [
  {
    tag: 'Frente 01',
    title: 'Diseño de la investigación',
    intro:
      'La etapa que decide si el estudio va a poder responder su propia pregunta. Aquí se evitan los problemas que después ya no tienen arreglo.',
    items: [
      'Formulación del problema y de las preguntas de investigación',
      'Revisión del estado del arte y detección del vacío de conocimiento',
      'Objetivos e hipótesis coherentes con el diseño elegido',
      'Enfoque, tipo, nivel y diseño justificados con literatura',
      'Población, muestra y cálculo del tamaño con potencia declarada',
      'Matriz de consistencia y de operacionalización de variables',
    ],
  },
  {
    tag: 'Frente 02',
    title: 'Instrumentos y validación',
    intro:
      'Un instrumento sin evidencia de validez invalida todo lo que venga después. Lo construimos o adaptamos con el procedimiento completo.',
    items: [
      'Construcción o adaptación cultural de instrumentos',
      'Validez de contenido por juicio de expertos con V de Aiken',
      'Prueba piloto y depuración de ítems',
      'Confiabilidad con alfa de Cronbach u omega de McDonald',
      'Análisis factorial exploratorio y confirmatorio',
      'Fichas técnicas y manual de aplicación del instrumento',
    ],
  },
  {
    tag: 'Frente 03',
    title: 'Análisis de datos',
    intro:
      'Procesamos, analizamos y, sobre todo, te dejamos capaz de explicar cada resultado sin depender de nadie.',
    items: [
      'Limpieza de base, tratamiento de datos perdidos y atípicos',
      'Estadística descriptiva y supuestos de las pruebas',
      'Pruebas inferenciales: comparación, correlación y regresión',
      'Modelos avanzados: multinivel, ecuaciones estructurales, series de tiempo',
      'Análisis cualitativo: codificación abierta, axial y selectiva',
      'Tablas y figuras en formato APA, listas para el manuscrito',
    ],
  },
  {
    tag: 'Frente 04',
    title: 'Redacción científica',
    intro:
      'Escribir para una revista no es escribir para un jurado. Cambia la estructura, la extensión y el nivel de justificación exigido.',
    items: [
      'Estructura IMRyD y adecuación a las normas de la revista',
      'Redacción o reescritura de manuscrito a partir de una tesis',
      'Resumen estructurado, palabras clave y título indexable',
      'Discusión que dialoga con la literatura, no que la repite',
      'Referencias en APA 7, Vancouver, IEEE o la norma exigida',
      'Traducción y revisión de estilo académico al inglés',
    ],
  },
  {
    tag: 'Frente 05',
    title: 'Publicación y respuesta a revisores',
    intro:
      'La parte del proceso que casi nadie enseña y donde se cae la mayoría de los manuscritos.',
    items: [
      'Selección de revista por indización, alcance y tiempos reales',
      'Verificación de revistas depredadoras antes de enviar',
      'Carta de presentación y trámite de envío en la plataforma',
      'Respuesta punto por punto a los comentarios de revisores',
      'Reenvío tras rechazo, con reorientación del manuscrito',
      'Registro ORCID y difusión académica del trabajo publicado',
    ],
  },
  {
    tag: 'Frente 06',
    title: 'Proyectos e investigación institucional',
    intro:
      'Para universidades, institutos y áreas de investigación que necesitan producir evidencia con estándar publicable.',
    items: [
      'Formulación de proyectos para fondos concursables',
      'Diseño de estudios multicéntricos y protocolos de campo',
      'Expedientes para comités de ética institucional',
      'Capacitación a docentes y semilleros de investigación',
      'Asesoría metodológica a líneas de investigación',
      'Informes técnicos con estándar académico',
    ],
  },
]

const stages: { label: string; title: string; text: string; cta: string }[] = [
  {
    label: 'Perfil 01',
    title: 'Docente que necesita publicar',
    text: 'La categoría, el concurso o la acreditación exigen artículos indizados y el tiempo no sobra. Trabajamos desde tus datos o tu tesis hasta el manuscrito enviado.',
    cta: 'Soy docente y necesito publicar un artículo científico',
  },
  {
    label: 'Perfil 02',
    title: 'Tengo una tesis y quiero publicarla',
    text: 'Una tesis no es un artículo: hay que recortar, reenfocar y reescribir. Convertimos tu documento en un manuscrito con el formato de la revista objetivo.',
    cta: 'Tengo una tesis terminada y quiero convertirla en artículo',
  },
  {
    label: 'Perfil 03',
    title: 'El manuscrito volvió con observaciones',
    text: 'Revisión mayor o rechazo con invitación a reenviar. Respondemos a los revisores punto por punto y ajustamos el manuscrito con argumento, no con concesiones.',
    cta: 'Mi artículo volvió con observaciones de los revisores',
  },
  {
    label: 'Perfil 04',
    title: 'Necesito validar un instrumento',
    text: 'Vas a medir algo para lo que no hay instrumento adaptado a tu contexto. Construimos o adaptamos el instrumento con evidencia completa de validez y confiabilidad.',
    cta: 'Necesito construir o validar un instrumento de medición',
  },
  {
    label: 'Perfil 05',
    title: 'Somos una institución con línea de investigación',
    text: 'Hay que producir evidencia con estándar publicable y formar al equipo interno. Acompañamos el diseño, el campo y la capacitación de docentes y semilleros.',
    cta: 'Somos una institución y necesitamos asesoría en investigación',
  },
]

const plans: { name: string; who: string; includes: string; span: string }[] = [
  {
    name: 'Diseño de estudio',
    who: 'Tienes el tema, no el protocolo',
    includes: 'Problema, objetivos, diseño, muestra, matriz de consistencia y plan de análisis',
    span: '3 a 6 semanas',
  },
  {
    name: 'Validación de instrumento',
    who: 'Necesitas medir con evidencia de validez',
    includes: 'Construcción o adaptación, juicio de expertos, piloto, confiabilidad y factorial',
    span: '4 a 8 semanas',
  },
  {
    name: 'Análisis de datos',
    who: 'La base ya está recolectada',
    includes: 'Limpieza, pruebas, modelos, tablas APA e interpretación explicada',
    span: '1 a 4 semanas',
  },
  {
    name: 'Artículo científico',
    who: 'Quieres publicar en una revista indizada',
    includes: 'Manuscrito IMRyD, formato de revista, resumen, referencias y carta de presentación',
    span: '4 a 10 semanas',
  },
  {
    name: 'Respuesta a revisores',
    who: 'El manuscrito volvió con observaciones',
    includes: 'Respuesta punto por punto, ajustes del manuscrito y reenvío',
    span: '1 a 3 semanas',
  },
  {
    name: 'Acompañamiento institucional',
    who: 'Universidades, institutos y centros de investigación',
    includes: 'Asesoría a líneas de investigación, capacitación y revisión de proyectos',
    span: 'Semestral',
  },
]

const toolGroups: { label: string; tools: string[] }[] = [
  {
    label: 'Diseños',
    tools: ['Observacional', 'Experimental', 'Cuasiexperimental', 'Fenomenológico', 'Teoría fundamentada', 'Mixto'],
  },
  {
    label: 'Análisis cuantitativo',
    tools: ['SPSS', 'R', 'Python', 'Stata', 'Jamovi', 'AMOS', 'SmartPLS'],
  },
  {
    label: 'Análisis cualitativo',
    tools: ['Atlas.ti', 'NVivo', 'MAXQDA', 'Triangulación', 'Saturación teórica'],
  },
  {
    label: 'Revisiones sistemáticas',
    tools: ['PRISMA', 'PROSPERO', 'Rayyan', 'Zotero', 'RevMan'],
  },
  {
    label: 'Bases indizadas',
    tools: ['Scopus', 'Web of Science', 'PubMed', 'Scielo', 'Redalyc', 'Dialnet'],
  },
  {
    label: 'Normas',
    tools: ['APA 7', 'Vancouver', 'IEEE', 'ISO 690', 'CONSORT', 'STROBE'],
  },
]

const steps: [string, string][] = [
  [
    'Diagnóstico del punto de partida',
    'Revisamos lo que ya tienes: idea, protocolo, base de datos o manuscrito. Sale un diagnóstico honesto de qué sirve, qué se rehace y qué revista es realista como objetivo.',
  ],
  [
    'Plan de trabajo con hitos',
    'Definimos entregables, fechas y responsable de cada parte, con la revista objetivo elegida desde el inicio: sus normas condicionan decisiones que después son caras de cambiar.',
  ],
  [
    'Ejecución metodológica',
    'Diseño, validación, trabajo de campo o análisis, según el alcance. Cada decisión queda documentada con la referencia que la sustenta.',
  ],
  [
    'Redacción y revisión interna',
    'Escribimos o reescribimos el manuscrito y lo sometemos a una revisión crítica propia antes de enviarlo. Es más barato recibir la observación de nuestro lado.',
  ],
  [
    'Envío y ciclo de revisores',
    'Trámite en la plataforma de la revista, seguimiento y respuesta a los comentarios. Si el resultado es rechazo, reorientamos el manuscrito a la siguiente revista.',
  ],
]

const investigacionFaq = [
  {
    q: '¿Garantizan que el artículo será publicado?',
    a: 'No, y quien lo garantice está describiendo algo que no controla: la decisión editorial depende de revisores externos. Lo que sí hacemos es elegir revistas donde tu estudio tiene posibilidad real según alcance e indización, preparar el manuscrito con su estándar y acompañar el ciclo de revisión, incluido el reenvío si el primer resultado es negativo.',
  },
  {
    q: '¿Aparecen ustedes como coautores?',
    a: 'Solo si corresponde según los criterios de autoría del ICMJE, y siempre conversado por escrito antes de empezar. Cuando el aporte es de asesoría metodológica sin participación sustantiva en el diseño ni en la interpretación, lo correcto es un agradecimiento, no una coautoría. No vendemos ni compramos posiciones de autoría.',
  },
  {
    q: '¿Escriben el artículo por mí?',
    a: 'Trabajamos sobre tu investigación, tus datos y tu autoría, con revisión crítica, estructura y método. Cuando el servicio incluye redacción, se trata de dar forma científica a tu contenido y tus resultados, y tú validas y respondes por cada afirmación del manuscrito, porque eres quien lo firma ante la revista.',
  },
  {
    q: '¿Cómo eligen la revista objetivo?',
    a: 'Por cuatro criterios: que el alcance realmente coincida con tu estudio, la indización que necesitas para tu propósito, el tiempo promedio de respuesta y el costo de procesamiento si es de acceso abierto. Verificamos también que no sea una revista depredadora, algo que revisamos antes de cualquier envío.',
  },
  {
    q: '¿Cuánto tiempo toma publicar?',
    a: 'El manuscrito puede estar listo en cuatro a diez semanas, pero el proceso editorial es lo que manda: entre el envío y la publicación pasan típicamente de cuatro a doce meses según la revista. Es información que conviene tener antes de comprometer un plazo con tu universidad o con un concurso.',
  },
  {
    q: '¿Trabajan revisiones sistemáticas y metaanálisis?',
    a: 'Sí, con protocolo PRISMA, registro en PROSPERO cuando corresponde, cribado por pares en Rayyan y evaluación de riesgo de sesgo. El metaanálisis se hace en R o RevMan según el tipo de medida de efecto.',
  },
  {
    q: '¿Necesito aprobación de un comité de ética?',
    a: 'Si el estudio involucra personas, datos sensibles o intervenciones, sí, y la mayoría de las revistas indizadas lo exige para aceptar el manuscrito. Preparamos el expediente para el comité, incluidos el protocolo, el consentimiento informado y el manejo de datos personales.',
  },
  {
    q: '¿Pueden traducir el artículo al inglés?',
    a: 'Sí, con revisión de estilo académico, no traducción literal. El vocabulario técnico de cada disciplina tiene convenciones propias y una traducción genérica se nota de inmediato en revisión editorial.',
  },
  {
    q: '¿Atienden a instituciones o solo a investigadores individuales?',
    a: 'A ambos. Con universidades e institutos trabajamos acompañamiento semestral a líneas de investigación, capacitación a docentes y semilleros, y revisión metodológica de proyectos internos.',
  },
  {
    q: '¿En qué se diferencia esto de la asesoría de tesis?',
    a: 'En el destinatario y en el estándar. Una tesis se escribe para un jurado y sigue el esquema de una universidad; un artículo se escribe para una comunidad científica y sigue las normas de una revista. Si tu proyecto es una tesis, revisa nuestra página de asesoría de tesis: el proceso es distinto.',
  },
]

/* ---------------------------------------------------------------------- */

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://grupoavantage.com/investigacion-academica/#service',
      name: 'Asesoría en investigación académica y publicación científica',
      serviceType: 'Investigación académica',
      description:
        'Diseño de estudios, validación de instrumentos, análisis estadístico, redacción de artículos científicos, respuesta a revisores y acompañamiento institucional en investigación.',
      url: 'https://grupoavantage.com/investigacion-academica/',
      provider: {
        '@type': 'Organization',
        name: 'Avantage Group',
        url: 'https://grupoavantage.com',
        logo: 'https://grupoavantage.com/images/logo.png',
      },
      areaServed: { '@type': 'Country', name: 'Perú' },
      availableChannel: {
        '@type': 'ServiceChannel',
        serviceUrl: 'https://grupoavantage.com/investigacion-academica/',
        servicePhone: '+51904961715',
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Modalidades de asesoría en investigación',
        itemListElement: plans.map((p) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: p.name, description: p.includes },
        })),
      },
    },
    {
      '@type': 'FAQPage',
      '@id': 'https://grupoavantage.com/investigacion-academica/#faq',
      mainEntity: investigacionFaq.map((f) => ({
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
          name: 'Investigación académica',
          item: 'https://grupoavantage.com/investigacion-academica/',
        },
      ],
    },
  ],
}

export default function Page() {
  return (
    <InnerPage
      eyebrow="Investigación académica · Perú · 100% online"
      title="Investigación con estándar publicable"
      intro="Diseño de estudios, validación de instrumentos, análisis estadístico y redacción de artículos científicos para investigadores, docentes e instituciones que necesitan producir evidencia con rigor verificable."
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
              Acompañamos <strong>investigación académica</strong> en todo el recorrido: diseñamos el
              estudio, construimos o validamos los instrumentos, analizamos los datos, escribimos el
              manuscrito con el estándar de la revista objetivo y respondemos a los revisores hasta el
              cierre del proceso editorial. Trabajamos con investigadores individuales, docentes que
              necesitan publicar e instituciones con líneas de investigación activas.
            </p>
            <div className="hero-actions">
              <Button
                href={waLink('Hola Avantage, quiero información sobre asesoría en investigación académica.')}
              >
                Cuéntanos tu caso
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
            title="¿Qué incluye la asesoría?"
            copy="Seis frentes de trabajo que cubren el ciclo completo, del protocolo a la publicación. Puedes tomar el recorrido entero o solo el tramo donde estás."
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
            Si tu proyecto es una tesis de pregrado, maestría o doctorado, el proceso es distinto:
            míralo en <Link href="/tesis">asesoría de tesis</Link>. Para estudios de mercado o
            evaluación de programas, revisa <Link href="/consultoria">consultoría</Link>.
          </p>
        </div>
      </section>

      {/* Para quién es */}
      <section className="inner-section section-tint" id="para-quien">
        <div className="shell">
          <SectionHeading
            eyebrow="Puntos de entrada"
            title="¿Con cuál de estos perfiles te identificas?"
            copy="Escríbenos con el escenario que se parece al tuyo: acorta la primera conversación y hace que la propuesta llegue más ajustada."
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
              title="La revista objetivo se elige al inicio, no al final."
              copy="Sus normas condicionan la extensión, la estructura y hasta el reporte estadístico. Elegirla cuando el manuscrito ya está escrito obliga a rehacer trabajo."
            />
            <Button
              href={waLink('Hola Avantage, quiero agendar un diagnóstico de mi proyecto de investigación.')}
            >
              Agendar diagnóstico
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
            title="Contrata el tramo que necesitas."
            copy="Cada propuesta se cotiza según alcance, complejidad metodológica y plazo, y llega por escrito con entregables y cronograma antes de que decidas."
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
            Estas duraciones cubren nuestro trabajo, no el proceso editorial de la revista, que suele
            tomar entre cuatro y doce meses adicionales y no depende de ninguna de las dos partes.
          </p>
        </div>
      </section>

      {/* Métodos y herramientas */}
      <section className="inner-section section-tint" id="metodos-y-herramientas">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Rigor técnico"
            title="Diseños, software y normas que dominamos."
            copy="El software se elige después del diseño. Una prueba mal elegida en SPSS y la misma prueba mal elegida en R son el mismo error metodológico."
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

      {/* Ruta de publicación */}
      <section className="inner-section" id="publicacion">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Expectativas realistas"
            title="¿Cómo es la ruta real hasta publicar?"
          />
          <div className="prose-block">
            <p>
              Conviene conocer el proceso editorial antes de comprometer un plazo con tu universidad o
              con un concurso, porque la mayor parte del tiempo no depende de ti.
            </p>
            <ul>
              <li>
                <strong>Preparación del manuscrito:</strong> de 4 a 10 semanas, según si partimos de
                datos crudos o de una tesis ya escrita.
              </li>
              <li>
                <strong>Evaluación editorial inicial:</strong> de 1 a 6 semanas. Aquí se rechaza por
                alcance, y es el filtro que más se evita eligiendo bien la revista.
              </li>
              <li>
                <strong>Revisión por pares:</strong> de 2 a 6 meses. Es la etapa más variable y la que
                ninguna asesoría puede acelerar.
              </li>
              <li>
                <strong>Respuesta a revisores:</strong> de 1 a 3 semanas de nuestro lado, con la carta
                de respuesta punto por punto.
              </li>
              <li>
                <strong>Aceptación y publicación:</strong> de 1 a 3 meses más hasta la asignación de
                volumen y DOI.
              </li>
            </ul>
            <p>
              Un rechazo no es el final del proceso: es información. La mayoría de los artículos
              publicados pasó por al menos un rechazo previo, y los comentarios de esa primera
              revisión suelen ser lo que hace aceptable el manuscrito en la siguiente revista.
            </p>
          </div>
        </div>
      </section>

      {/* Integridad */}
      <section className="inner-section" id="integridad">
        <div className="shell">
          <div className="ethics-panel">
            <p className="card-tag">Integridad académica</p>
            <h2>No vendemos autorías ni garantizamos publicaciones.</h2>
            <p className="lead muted">
              La autoría se define según los criterios del ICMJE y se conversa por escrito antes de
              empezar: cuando el aporte es asesoría metodológica, lo correcto es un agradecimiento, no
              una coautoría. Tampoco trabajamos con revistas depredadoras, y verificamos la indización
              de cada revista antes de recomendar un envío.
            </p>
            <p className="muted">
              Los datos y el manuscrito son tuyos: no los reutilizamos en otros proyectos, no los
              compartimos y no los publicamos. Si un resultado no sostiene la conclusión que esperabas,
              te lo decimos antes de que lo haga un revisor.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="inner-section faq-section" id="preguntas-frecuentes">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Dudas frecuentes"
            title="Preguntas frecuentes sobre investigación académica."
            copy="Y si la tuya no está aquí, escríbenos igual: respondemos aunque todavía estés evaluando si el estudio es viable."
          />
          <Faq items={investigacionFaq} />
        </div>
      </section>

      <CTA title="Tu investigación puede llegar a una revista indizada." />
    </InnerPage>
  )
}
