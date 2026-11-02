import type { Metadata } from 'next'
import Link from 'next/link'
import { InnerPage, SectionHeading, Button, Reveal } from '@/components/site'
import { SITE_URL, waLink } from '@/lib/content'
import { postsOrdenados, agenda, CATEGORIAS, formatoFecha } from '@/lib/posts'

export const metadata: Metadata = {
  title: 'Biblioteca de Investigación | Metodología, estadística y publicación | Avantage Group',
  description:
    'Guías sobre metodología de la investigación, estadística para tesis, artículos científicos y publicación en revistas académicas. Escritas para decidir, no solo para definir conceptos.',
  alternates: { canonical: '/blog/' },
  openGraph: {
    url: '/blog/',
    title: 'Biblioteca de Investigación Avantage',
    description:
      'Guías sobre metodología de la investigación, estadística para tesis, artículos científicos y publicación en revistas académicas.',
  },
}

/* ---------------------------------------------------------------------- */
/* Contenido                                                              */
/* ---------------------------------------------------------------------- */

const editorial: [string, string][] = [
  [
    'Escribimos sobre lo que nos preguntan',
    'Los temas salen de las consultas que llegan por WhatsApp. Si una duda se repite cinco veces en un mes, se convierte en artículo.',
  ],
  [
    'Con el detalle suficiente para aplicarlo',
    'Nada de textos de quinientas palabras que solo definen un concepto. Si el tema necesita un árbol de decisión o un ejemplo completo, va incluido.',
  ],
  [
    'Sin vender en cada párrafo',
    'Un artículo que solo existe para llevarte a un formulario no es contenido, es un anuncio. Si un tema se resuelve solo, lo decimos.',
  ],
]

/** Categorías con su descripción, para orientar la navegación temática. */
const territorios: [string, string, string[]][] = [
  [
    'Investigación',
    'Las decisiones que estructuran un estudio.',
    ['Metodología', 'Diseño de investigación', 'Instrumentos', 'Revisiones sistemáticas'],
  ],
  [
    'Datos',
    'Qué hacer con lo que recogiste.',
    ['Estadística', 'Pruebas de hipótesis', 'Validación', 'Procesamiento de datos'],
  ],
  [
    'Vida académica',
    'Del plan de tesis a la publicación.',
    ['Tesis', 'Sustentación', 'Artículos científicos', 'Revistas', 'Normas APA'],
  ],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Blog',
      '@id': `${SITE_URL}/blog/#blog`,
      url: `${SITE_URL}/blog/`,
      name: 'Biblioteca de Investigación Avantage',
      description:
        'Guías sobre metodología de la investigación, estadística para tesis, artículos científicos y publicación en revistas académicas.',
      publisher: { '@id': `${SITE_URL}/#organization` },
      inLanguage: 'es',
      blogPost: postsOrdenados.map((p) => ({
        '@type': 'BlogPosting',
        '@id': `${SITE_URL}/blog/${p.slug}/#article`,
        headline: p.titulo,
        description: p.descripcion,
        url: `${SITE_URL}/blog/${p.slug}/`,
        datePublished: p.publicado,
        dateModified: p.actualizado ?? p.publicado,
        author: { '@id': `${SITE_URL}/#organization` },
      })),
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Recursos', item: `${SITE_URL}/blog/` },
      ],
    },
  ],
}

export default function Page() {
  return (
    <InnerPage
      eyebrow="Biblioteca de Investigación Avantage"
      title="Decidir mejor en cada etapa de tu investigación"
      intro="Guías sobre metodología, estadística, artículos científicos y publicación académica. Escritas a partir de las preguntas que más nos llegan, con el detalle necesario para que puedas aplicarlas."
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />

      {/* Artículos publicados */}
      <section className="inner-section" id="articulos">
        <div className="shell">
          <SectionHeading
            eyebrow={`${postsOrdenados.length} guías publicadas`}
            title="Empieza por aquí."
            copy="Cada guía responde una pregunta concreta en las primeras líneas y después desarrolla el criterio para aplicarla a tu caso."
          />
          <div className="inner-grid">
            {postsOrdenados.map((post, i) => (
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
                    <time dateTime={post.actualizado ?? post.publicado}>
                      {formatoFecha(post.actualizado ?? post.publicado)}
                    </time>
                    <b>Leer guía ↗</b>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Territorios temáticos */}
      <section className="inner-section section-tint" id="temas">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Sobre qué escribimos"
            title="Tres territorios, un mismo criterio."
            copy="Son los terrenos donde trabajamos a diario, y por eso son los únicos sobre los que escribimos."
          />
          <div className="tool-groups">
            {territorios.map(([label, desc, items]) => (
              <div className="tool-group" key={label}>
                <p className="card-tag">{label}</p>
                <p className="muted tool-group-desc">{desc}</p>
                <ul className="tool-tags">
                  {items.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agenda editorial */}
      <section className="inner-section" id="agenda">
        <div className="shell">
          <SectionHeading
            eyebrow="En preparación"
            title="Lo que viene."
            copy="Este es el orden previsto. Si necesitas una de estas respuestas antes de que la guía salga, escríbenos y la resolvemos."
          />
          <div className="inner-grid">
            {agenda.map((tema) => (
              <article className="info-card" key={tema.titulo}>
                <div className="post-meta">
                  <span className="card-tag">{CATEGORIAS[tema.categoria]}</span>
                  <span aria-hidden="true">·</span>
                  <span>En preparación</span>
                </div>
                <h3>{tema.titulo}</h3>
                <p className="muted">{tema.texto}</p>
                {/* Sin `href`: una ficha sin artículo no debe generar un enlace
                    roto ni una URL vacía en el sitemap. */}
                <a
                  className="card-link"
                  href={waLink(
                    `Hola Avantage, me interesa el tema "${tema.titulo}". ¿Me ayudan con eso?`,
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Preguntar sobre este tema ↗
                </a>
              </article>
            ))}
          </div>
          <p className="section-note muted">
            Publicamos cuando la guía está completa, no para llenar un calendario. Si hay un tema que
            necesitas antes, <Link href="/contacto">escríbenos</Link> y lo priorizamos.
          </p>
        </div>
      </section>

      {/* Línea editorial */}
      <section className="inner-section dark-panel" id="como-escribimos">
        <div className="shell feature-grid">
          <div>
            <SectionHeading
              eyebrow="Línea editorial"
              title="Tres reglas para lo que publicamos."
              copy="Hay mucho contenido académico en internet que define conceptos sin ayudar a decidir nada. Intentamos escribir el otro tipo."
            />
            <Button href="/contacto">Proponer un tema</Button>
          </div>
          <div className="process">
            {editorial.map(([title, text], i) => (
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

      {/* Puente a los servicios */}
      <section className="inner-section" id="servicios">
        <div className="shell two-col">
          <SectionHeading
            eyebrow="Si necesitas acompañamiento"
            title="Dónde seguir según tu etapa." />
          <div className="prose-block">
            <ul>
              <li>
                <strong>
                  <Link href="/tesis">Asesoría de tesis</Link>:
                </strong>{' '}
                qué contiene cada capítulo, cómo se levantan observaciones y cómo se prepara una
                sustentación.
              </li>
              <li>
                <strong>
                  <Link href="/investigacion-academica">Investigación y publicación</Link>:
                </strong>{' '}
                validación de instrumentos, análisis estadístico y preparación de artículos
                científicos.
              </li>
              <li>
                <strong>
                  <Link href="/faq">Preguntas frecuentes</Link>:
                </strong>{' '}
                las dudas cortas sobre cómo trabajamos, plazos y modalidades.
              </li>
            </ul>
            <p>
              Y si lo que buscas no está en ninguna guía, pregúntalo directamente: la respuesta suele
              terminar convertida en el próximo artículo.
            </p>
          </div>
        </div>
      </section>
    </InnerPage>
  )
}
