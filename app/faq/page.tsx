import type { Metadata } from 'next'
import Link from 'next/link'
import { InnerPage, SectionHeading, Button, CTA, Faq } from '@/components/site'
import { waLink } from '@/lib/content'

export const metadata: Metadata = {
  title: 'Preguntas frecuentes | Avantage Group',
  description:
    'Respuestas sobre cómo trabajamos, qué incluye cada servicio, plazos, modalidades de pago y atención online en todo el Perú.',
  alternates: { canonical: '/faq/' },
  openGraph: {
    url: '/faq/',
    title: 'Preguntas frecuentes | Avantage Group',
    description:
      'Respuestas sobre cómo trabajamos, qué incluye cada servicio, plazos, modalidades de pago y atención online en todo el Perú.',
  },
}

/* ---------------------------------------------------------------------- */
/* Contenido                                                              */
/* ---------------------------------------------------------------------- */

type Group = {
  id: string
  label: string
  title: string
  items: { q: string; a: string }[]
}

const groups: Group[] = [
  {
    id: 'como-trabajamos',
    label: 'Tema 01',
    title: 'Cómo trabajamos',
    items: [
      {
        q: '¿Cómo empieza un proyecto con ustedes?',
        a: 'Con una conversación de diagnóstico sin costo, de treinta a cuarenta minutos, por WhatsApp o videollamada. Revisamos lo que tienes, el plazo con el que cuentas y qué se necesita realmente. De ahí sale una propuesta por escrito con alcance, entregables, cronograma y honorarios, y recién entonces decides.',
      },
      {
        q: '¿El diagnóstico inicial tiene costo?',
        a: 'No, y no es una estrategia de captación: nos sirve para saber si podemos ayudar de verdad. Si de esa conversación resulta que no necesitas contratarnos —porque el problema se resuelve de otra forma o porque no es nuestro terreno—, te lo decimos y ahí termina.',
      },
      {
        q: '¿Trabajan por entregables o por horas?',
        a: 'Por entregables en la mayoría de los casos: cada etapa tiene un producto verificable y una fecha —el plan de tesis, el capítulo de metodología, el informe estadístico—. Solo cuando el alcance no se puede cerrar de antemano, como en un acompañamiento abierto de varios meses, trabajamos por sesiones, que es un modelo más honesto.',
      },
      {
        q: '¿Puedo contratar solo una parte del proyecto?',
        a: 'Sí, y es lo más común. Puedes tomar una sesión metodológica puntual, la revisión de un capítulo, el análisis estadístico o el levantamiento de observaciones sin contratar el acompañamiento completo. Muchos empiezan con un servicio corto y amplían después.',
      },
      {
        q: '¿Qué pasa si necesito cambios a mitad del proyecto?',
        a: 'Se evalúan, se estiman y se incorporan al plan. Lo que siempre hacemos explícito es el impacto en plazo y costo antes de aceptarlos, para que la decisión sea tuya y esté informada.',
      },
      {
        q: '¿Con qué frecuencia tendré noticias del avance?',
        a: 'Cada etapa cierra con algo revisable, no con un informe de estado: sesiones de trabajo y, después de cada una, la devolución escrita del avance con las observaciones explicadas. Entre sesiones el canal de consulta por WhatsApp sigue abierto.',
      },
    ],
  },
  {
    id: 'tesis-e-investigacion',
    label: 'Tema 02',
    title: 'Tesis e investigación',
    items: [
      {
        q: '¿Ustedes hacen la tesis por mí?',
        a: 'No. Somos asesores, no redactores fantasma. Trabajamos contigo sobre tu tema, tus datos y tu autoría: aportamos método, estructura, revisión crítica y práctica hasta que puedas defender cada página. Es además la única forma de llegar seguro a la sustentación.',
      },
      {
        q: '¿En cuánto tiempo tendré mi tesis?',
        a: 'Con dedicación constante, una tesis de pregrado suele tomar entre 4 y 6 meses, y una de maestría entre 5 y 8. Si solo necesitas levantar observaciones o preparar la sustentación, hablamos de semanas. En el diagnóstico te damos un cronograma realista, no uno optimista.',
      },
      {
        q: '¿Se adaptan al formato de mi universidad?',
        a: 'Sí. Trabajamos con el esquema, la guía de productos observables y la rúbrica de tu facultad. Si nos compartes el reglamento de grados y títulos, adecuamos estructura, citado y anexos a ese documento.',
      },
      {
        q: '¿En qué etapa de la tesis pueden entrar?',
        a: 'En cualquiera, desde la delimitación del tema hasta el ensayo de la sustentación. Los puntos donde más nos buscan son tres: la metodología, cuando el diseño no termina de cuadrar con los objetivos; el análisis de resultados; y el levantamiento de observaciones del asesor o del jurado, que casi siempre llega con fecha encima.',
      },
      {
        q: '¿Aparecen como coautores de mi artículo?',
        a: 'Solo si corresponde según los criterios de autoría del ICMJE, y siempre conversado por escrito antes de empezar. Cuando el aporte es asesoría metodológica sin participación sustantiva, lo correcto es un agradecimiento. No vendemos ni compramos posiciones de autoría.',
      },
    ],
  },
  {
    id: 'posgrado-y-publicacion',
    label: 'Tema 03',
    title: 'Posgrado y publicación científica',
    items: [
      {
        q: '¿En qué se diferencia asesorar una tesis de maestría o de doctorado?',
        a: 'En la exigencia, no en la forma de acompañar. Una tesis de pregrado necesita sobre todo coherencia entre problema, objetivos y método. En maestría se espera además un marco teórico que discuta con la literatura actual, y en doctorado un aporte original defendible ante especialistas del área. El cronograma y la profundidad de cada sesión se ajustan a ese nivel.',
      },
      {
        q: '¿Trabajan tesis cualitativas y mixtas, o solo cuantitativas?',
        a: 'Las tres. En cualitativa acompañamos el muestreo por saturación, las guías de entrevista, la codificación y la auditoría del análisis. En mixta trabajamos la decisión que más se suele olvidar: en qué momento y con qué criterio se integran los dos conjuntos de datos.',
      },
      {
        q: '¿Pueden convertir mi tesis ya sustentada en un artículo científico?',
        a: 'Sí, y es uno de los pedidos más frecuentes. Una tesis se escribe para un jurado y un artículo para una comunidad científica: cambian la extensión, la estructura —pasa a IMRyD— y sobre todo la discusión, que deja de repetir la literatura para dialogar con ella. Acompañamos ese reenfoque junto con el resumen estructurado y el formato de la revista objetivo.',
      },
      {
        q: '¿Cómo eligen la revista a la que enviar el manuscrito?',
        a: 'Por alcance temático real, indización verificada en Scopus, Web of Science o SciELO, tiempos de revisión publicados y política de cargos por publicación. Revisamos esos cuatro puntos antes de proponer una lista corta, y te advertimos si alguna de las revistas que estás considerando es depredadora.',
      },
      {
        q: '¿Garantizan que mi artículo será publicado?',
        a: 'No, porque la decisión editorial depende de revisores externos y nadie la controla. Lo que sí hacemos es elegir revistas donde tu estudio tiene posibilidad real, preparar el manuscrito con su estándar y acompañar el ciclo de revisión, incluido el reenvío si el primer resultado es negativo.',
      },
      {
        q: '¿Me ayudan con la estadística aunque no sepa SPSS ni R?',
        a: 'Sí. Procesamos la base, aplicamos las pruebas que corresponden a tu diseño y te entregamos las salidas junto con la explicación de qué significa cada resultado en el lenguaje de tu investigación. El programa se elige después del diseño, nunca antes.',
      },
      {
        q: '¿Qué pasa con el informe de similitud (Turnitin)?',
        a: 'Lo revisamos contigo antes de la entrega formal y trabajamos las coincidencias reales: citas mal referenciadas, paráfrasis demasiado literales y bloques de normativa que conviene reformular. No manipulamos el documento para burlar la detección: es una falta y, además, se nota.',
      },
    ],
  },
  {
    id: 'pagos-y-plazos',
    label: 'Tema 04',
    title: 'Pagos, plazos y documentos',
    items: [
      {
        q: '¿Cuánto cuestan sus servicios?',
        a: 'Todo se cotiza según alcance, etapa y plazo, así que no publicamos tarifas: un precio de lista para trabajos que no son comparables terminaría siendo engañoso. Escríbenos con tu contexto y te enviamos una propuesta con alcance y entregables detallados.',
      },
      {
        q: '¿Qué formas de pago aceptan?',
        a: 'Transferencia bancaria, Yape, Plin y depósito. Los proyectos se pagan por etapas contra entregables, no todo por adelantado.',
      },
      {
        q: '¿Emiten boleta o factura?',
        a: 'Sí, boleta o factura electrónica según corresponda. Para instituciones entregamos también la documentación técnica y administrativa que exija su proceso de contratación.',
      },
      {
        q: '¿Trabajan con instituciones públicas?',
        a: 'Sí. Podemos participar en procesos de selección y adecuar los entregables al estándar que exija el expediente. Escríbenos con las bases y te decimos si aplicamos.',
      },
      {
        q: '¿Qué pasa si un proyecto se detiene a mitad de camino?',
        a: 'Recibes lo que esté terminado y documentado hasta ese punto, y no se factura lo que no se ejecutó. Cada etapa cierra con un entregable completo —el capítulo revisado, la base procesada, el informe de resultados—, así que nunca te quedas con un avance que otro asesor no pueda continuar.',
      },
    ],
  },
  {
    id: 'confidencialidad',
    label: 'Tema 05',
    title: 'Confidencialidad y atención',
    items: [
      {
        q: '¿Mi información es confidencial?',
        a: 'Sí. Tu tema, tus datos y tus documentos son tuyos: no los reutilizamos, no los compartimos y no los publicamos. Cuando el proyecto lo requiere firmamos un acuerdo de confidencialidad antes del primer acceso a información.',
      },
      {
        q: '¿Atienden a estudiantes y organizaciones de todo el Perú?',
        a: 'Sí. El acompañamiento es 100% online, por videollamada y WhatsApp, y atendemos a todas las regiones del Perú y a otros países de habla hispana. Las sesiones pueden quedar grabadas para que las repases.',
      },
      {
        q: '¿Cuál es su horario de atención?',
        a: 'Lunes a viernes de 9:00 a 19:00 y sábados de 9:00 a 13:00, hora de Perú (GMT-5). Los mensajes fuera de horario se responden al siguiente día hábil.',
      },
      {
        q: '¿En cuánto tiempo responden un mensaje?',
        a: 'Por WhatsApp, normalmente el mismo día en horario de oficina. Por correo, en menos de 24 horas hábiles.',
      },
      {
        q: '¿Hacen seguimiento insistente si no contrato?',
        a: 'No. Si después del diagnóstico decides no avanzar, quedas con una lectura útil de tu situación y ahí termina el contacto. Tampoco usamos propuestas con descuento por decidir hoy.',
      },
    ],
  },
]

/* ---------------------------------------------------------------------- */

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'FAQPage',
      '@id': 'https://grupoavantage.com/faq/#faq',
      url: 'https://grupoavantage.com/faq/',
      name: 'Preguntas frecuentes | Avantage Group',
      mainEntity: groups.flatMap((g) =>
        g.items.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        }))
      ),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: 'https://grupoavantage.com/' },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Preguntas frecuentes',
          item: 'https://grupoavantage.com/faq/',
        },
      ],
    },
  ],
}

const totalQuestions = groups.reduce((n, g) => n + g.items.length, 0)

export default function Page() {
  return (
    <InnerPage
      eyebrow="Preguntas frecuentes · Avantage Group"
      title="Las preguntas correctas abren mejores caminos"
      intro="Todo lo que suelen preguntarnos antes de empezar: cómo trabajamos, qué incluye cada servicio, cuánto demora, cómo se paga y qué pasa con tu información."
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
              Reunimos aquí las <strong>{totalQuestions} preguntas</strong> que más nos hacen, en cinco
              temas: cómo trabajamos, tesis e investigación, posgrado y publicación científica,
              pagos y plazos, y confidencialidad. Están respondidas con el mismo criterio con el que responderíamos por
              WhatsApp, incluidas las incómodas —cuánto cuesta, qué no hacemos y qué no podemos
              garantizar—.
            </p>
            <div className="hero-actions">
              <Button href={waLink('Hola Avantage, tengo una pregunta que no está en su FAQ.')}>
                Preguntar por WhatsApp
              </Button>
              <Button href="/contacto" secondary>
                Ver canales de contacto
              </Button>
            </div>
          </div>
          <nav className="anchor-nav" aria-label="Temas de esta página">
            {groups.map((g) => (
              <a key={g.id} href={`#${g.id}`}>
                {g.title}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Grupos de preguntas */}
      <section className="inner-section faq-section">
        <div className="shell">
          <div className="faq-groups">
            {groups.map((g) => (
              <div className="faq-group" key={g.id} id={g.id}>
                <p className="card-tag">{g.label}</p>
                <h3>{g.title}</h3>
                <Faq items={g.items} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enlaces a detalle por servicio */}
      <section className="inner-section">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Más detalle"
            title="¿Buscabas algo más específico?"
          />
          <div className="prose-block">
            <p>
              Cada servicio tiene su propia sección de preguntas frecuentes, con las dudas técnicas
              que solo aplican a ese terreno.
            </p>
            <ul>
              <li>
                <strong>
                  <Link href="/tesis">Asesoría de tesis</Link>:
                </strong>{' '}
                etapas, levantamiento de observaciones, similitud y preparación de la sustentación.
              </li>
              <li>
                <strong>
                  <Link href="/investigacion-academica">Investigación académica</Link>:
                </strong>{' '}
                validación de instrumentos, elección de revista, autoría y respuesta a revisores.
              </li>
              <li>
                <strong>
                  <Link href="/investigacion-academica#publicacion">Artículos científicos</Link>:
                </strong>{' '}
                ruta de publicación, estructura IMRyD, indización de la revista y rondas de revisión.
              </li>
              <li>
                <strong>
                  <Link href="/consultoria">Consultoría en investigación</Link>:
                </strong>{' '}
                alcance de un diagnóstico, entregables e implementación posterior.
              </li>
            </ul>
            <p>
              Y si tu pregunta no está en ninguna de esas páginas, escríbenos: la respondemos aunque
              todavía no hayas decidido contratar, y probablemente termine también en esta lista.
            </p>
          </div>
        </div>
      </section>

      <CTA title="Resolvamos tu duda en una conversación." />
    </InnerPage>
  )
}
