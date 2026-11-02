import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Header, Footer, Button, Faq, Reveal } from '@/components/site'
import { SITE_URL } from '@/lib/content'
import {
  posts,
  getPost,
  formatoFecha,
  CATEGORIAS,
  type Bloque,
  type Post,
} from '@/lib/posts'

/** Una ruta estática por artículo; sin esto `output: 'export'` no las emite. */
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) return {}

  const url = `/blog/${post.slug}/`
  return {
    title: `${post.titulo} | Avantage Group`,
    description: post.descripcion,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      url,
      title: post.titulo,
      description: post.descripcion,
      publishedTime: post.publicado,
      modifiedTime: post.actualizado ?? post.publicado,
    },
  }
}

/* ---------------------------------------------------------------------- */
/* Render de bloques                                                      */
/* ---------------------------------------------------------------------- */

function Bloques({ bloques }: { bloques: Bloque[] }) {
  return (
    <>
      {bloques.map((b, i) => {
        switch (b.t) {
          case 'p':
            return <p key={i}>{b.x}</p>
          case 'h3':
            return <h3 key={i}>{b.x}</h3>
          case 'ul':
            return (
              <ul key={i} className="prose-list">
                {b.x.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ul>
            )
          case 'ol':
            return (
              <ol key={i} className="prose-list prose-list-num">
                {b.x.map((li) => (
                  <li key={li}>{li}</li>
                ))}
              </ol>
            )
          case 'nota':
            return (
              <aside key={i} className="prose-note">
                <p>{b.x}</p>
              </aside>
            )
          case 'tabla':
            return (
              <div key={i} className="prose-table-wrap">
                <table className="prose-table">
                  <thead>
                    <tr>
                      {b.cabecera.map((th, j) => (
                        <th key={j} scope="col">
                          {th}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {b.filas.map((fila, j) => (
                      <tr key={j}>
                        {fila.map((td, k) =>
                          k === 0 ? (
                            <th key={k} scope="row">
                              {td}
                            </th>
                          ) : (
                            <td key={k}>{td}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
        }
      })}
    </>
  )
}

/* ---------------------------------------------------------------------- */
/* Datos estructurados                                                    */
/* ---------------------------------------------------------------------- */

function jsonLdDe(post: Post) {
  const url = `${SITE_URL}/blog/${post.slug}/`

  const grafo: Record<string, unknown>[] = [
    {
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: post.titulo,
      description: post.descripcion,
      url,
      datePublished: post.publicado,
      dateModified: post.actualizado ?? post.publicado,
      inLanguage: 'es',
      articleSection: CATEGORIAS[post.categoria],
      // El autor es la organización mientras no haya personas verificables.
      author:
        post.autor.tipo === 'Person'
          ? {
              '@type': 'Person',
              name: post.autor.nombre,
              ...(post.autor.rol ? { jobTitle: post.autor.rol } : {}),
              ...(post.autor.url ? { url: post.autor.url } : {}),
            }
          : { '@id': `${SITE_URL}/#organization` },
      publisher: { '@id': `${SITE_URL}/#organization` },
      isPartOf: { '@id': `${SITE_URL}/blog/#blog` },
      mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Recursos', item: `${SITE_URL}/blog/` },
        { '@type': 'ListItem', position: 3, name: post.titulo, item: url },
      ],
    },
  ]

  if (post.faq?.length) {
    grafo.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: post.faq.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }

  return { '@context': 'https://schema.org', '@graph': grafo }
}

/* ---------------------------------------------------------------------- */

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)
  if (!post) notFound()

  const actualizado = post.actualizado && post.actualizado !== post.publicado

  return (
    <>
      <Header />
      <main id="contenido">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdDe(post)).replace(/</g, '\\u003c'),
          }}
        />

        <article className="article">
          {/* Cabecera */}
          <header className="article-hero">
            <div className="shell article-shell">
              <nav aria-label="Ruta de navegación" className="breadcrumb">
                <Link href="/">Inicio</Link>
                <span aria-hidden="true">/</span>
                <Link href="/blog">Recursos</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">{CATEGORIAS[post.categoria]}</span>
              </nav>
              <p className="eyebrow">{CATEGORIAS[post.categoria]}</p>
              <h1>{post.h1 ?? post.titulo}</h1>
              <p className="lead">{post.descripcion}</p>
              <div className="article-meta">
                <span>
                  Por <strong>{post.autor.nombre}</strong>
                  {post.autor.rol ? ` · ${post.autor.rol}` : ''}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <time dateTime={post.publicado}>{formatoFecha(post.publicado)}</time>
                  {actualizado && (
                    <>
                      {' · actualizado el '}
                      <time dateTime={post.actualizado}>{formatoFecha(post.actualizado!)}</time>
                    </>
                  )}
                </span>
                <span aria-hidden="true">·</span>
                <span>{post.lectura} min de lectura</span>
              </div>
            </div>
          </header>

          <div className="shell article-body">
            {/* Respuesta directa: lo primero que lee el usuario y lo que un
                motor de respuesta puede citar sin tener que resumir. */}
            <div className="article-answer">
              <p className="card-tag">En corto</p>
              <p>{post.respuestaCorta}</p>
            </div>

            {/* Índice */}
            <nav className="article-toc" aria-label="Contenido del artículo">
              <p className="footer-label">En esta página</p>
              <ol>
                {post.secciones.map((s) => (
                  <li key={s.id}>
                    <a href={`#${s.id}`}>{s.h2}</a>
                  </li>
                ))}
                {post.faq?.length ? (
                  <li>
                    <a href="#preguntas">Preguntas frecuentes</a>
                  </li>
                ) : null}
              </ol>
            </nav>

            {/* Cuerpo */}
            <div className="prose">
              {post.secciones.map((s, i) => (
                <Reveal as="section" key={s.id} delay={i === 0 ? 0 : 40}>
                  <h2 id={s.id}>{s.h2}</h2>
                  <Bloques bloques={s.bloques} />
                </Reveal>
              ))}

              {post.faq?.length ? (
                <section>
                  <h2 id="preguntas">Preguntas frecuentes</h2>
                  <Faq items={post.faq} abierto={-1} />
                </section>
              ) : null}

              {post.fuentes?.length ? (
                <section className="article-sources">
                  <h2 id="fuentes">Fuentes y documentación</h2>
                  <ul className="prose-list">
                    {post.fuentes.map((f) => (
                      <li key={f.texto}>
                        {f.url ? (
                          <a href={f.url} target="_blank" rel="noopener noreferrer">
                            {f.texto}
                          </a>
                        ) : (
                          f.texto
                        )}
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
            </div>

            {/* Cierre: enlaces internos y una sola llamada a la acción. */}
            {post.relacionados?.length ? (
              <aside className="article-related" aria-label="Contenido relacionado">
                <p className="footer-label">Sigue por aquí</p>
                <ul>
                  {post.relacionados.map((r) => (
                    <li key={r.href}>
                      <Link href={r.href}>
                        {r.texto} <span aria-hidden="true">↗</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            ) : null}

            <aside className="article-cta">
              <h2>¿Tienes una duda que este artículo no resuelve?</h2>
              <p className="muted">
                Cuéntanos en qué punto está tu investigación y te decimos qué sigue. El diagnóstico
                inicial no tiene costo.
              </p>
              <div className="hero-actions">
                <Button href="/contacto">Solicitar asesoría</Button>
                <Button href="/blog" secondary>
                  Ver más recursos
                </Button>
              </div>
            </aside>
          </div>
        </article>
      </main>
      <Footer />
    </>
  )
}
