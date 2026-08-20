import Link from 'next/link'
import Image from 'next/image'
import { Header, Footer, Button, SectionHeading, ServiceCard, Faq, CTA } from '@/components/site'
import { services } from '@/lib/content'

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <section className="hero">
          <div className="hero-backdrop" aria-hidden="true" />
          <div className="hero-grain" aria-hidden="true" />
          <div className="hero-watermark" aria-hidden="true">
            <Image src="/images/logo-symbol.png" width={460} height={400} alt="" />
          </div>
          <div className="shell hero-grid">
            <div className="hero-copy glass-panel">
              <p className="eyebrow">
                <span className="eyebrow-logo-mark">
                  <Image src="/images/logo-symbol.png" width={16} height={14} alt="" />
                </span>
                AVANTAGE GROUP · INVESTIGACIÓN + TECNOLOGÍA
              </p>
              <h1>
                Ideas claras.
                <br />
                <em>Resultados que avanzan.</em>
              </h1>
              <p className="lead">
                Acompañamos a personas y organizaciones a investigar mejor, construir soluciones
                digitales y crecer con intención.
              </p>
              <div className="hero-actions">
                <Button>Asesoría de tesis</Button>
                <Button href="/contacto" secondary>
                  Conoce Avantage
                </Button>
              </div>
              <div className="hero-note">
                <span className="status-dot" /> Agenda una conversación inicial sin costo
              </div>
            </div>
          </div>
          <div className="hero-scroll">
            Desplázate <span>↓</span>
          </div>
        </section>
        <section className="trust-strip">
          <div className="shell trust-inner">
            <span>Una mirada integral para proyectos que importan</span>
            <span>Metodología · Evidencia · Diseño · Ejecución</span>
          </div>
        </section>
        <section className="section">
          <div className="shell">
            <SectionHeading
              eyebrow="Lo que hacemos"
              title="Una idea puede cambiarlo todo."
              copy="Por eso combinamos pensamiento crítico, herramientas digitales y una visión orientada a resultados."
            />
            <div className="service-grid">
              {services.map((s) => (
                <ServiceCard key={s.title} service={s} />
              ))}
            </div>
          </div>
        </section>
        <section className="section dark-panel">
          <div className="shell feature-grid">
            <div>
              <p className="eyebrow">01 · Nuestro foco</p>
              <h2>Tu tesis no tiene que sentirse como un laberinto.</h2>
              <p className="lead muted">
                Te ayudamos a ordenar el problema, tomar decisiones metodológicas y avanzar con
                seguridad. Sin fórmulas genéricas, con acompañamiento real.
              </p>
              <Button href="/tesis">Conoce la asesoría</Button>
            </div>
            <div className="manifesto">
              <div>
                <b>01</b>
                <span>Diagnóstico estratégico</span>
              </div>
              <div>
                <b>02</b>
                <span>Ruta metodológica</span>
              </div>
              <div>
                <b>03</b>
                <span>Acompañamiento continuo</span>
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="shell stats-grid">
            <div>
              <p className="eyebrow">Impacto en movimiento</p>
              <h2>El progreso también se puede medir.</h2>
            </div>
            <div className="stat">
              <strong>+120</strong>
              <span>proyectos acompañados</span>
            </div>
            <div className="stat">
              <strong>8+</strong>
              <span>años de experiencia</span>
            </div>
            <div className="stat">
              <strong>94%</strong>
              <span>de clientes nos recomiendan</span>
            </div>
          </div>
        </section>
        <section className="section section-tint">
          <div className="shell">
            <SectionHeading
              eyebrow="Historias reales"
              title="Proyectos con propósito."
              copy="Una selección de los desafíos que hemos ayudado a convertir en resultados."
            />
            <div className="portfolio-grid">
              <Link href="/portafolio" className="portfolio-card portfolio-large">
                <span>Investigación aplicada</span>
                <h3>De la pregunta correcta a una decisión más inteligente.</h3>
                <b>Ver caso ↗</b>
              </Link>
              <Link href="/portafolio" className="portfolio-card portfolio-green">
                <span>Producto digital</span>
                <h3>Una plataforma para simplificar lo complejo.</h3>
                <b>Ver caso ↗</b>
              </Link>
              <Link href="/portafolio" className="portfolio-card portfolio-dark">
                <span>Estrategia</span>
                <h3>Una marca lista para su siguiente etapa.</h3>
                <b>Ver caso ↗</b>
              </Link>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="shell quote-block">
            <p className="eyebrow">Lo que dicen de nosotros</p>
            <blockquote>
              “Avantage me ayudó a dejar de postergar mi tesis y empezar a entenderla. Hoy sé
              exactamente qué estoy investigando y por qué.”
            </blockquote>
            <cite>— Valeria M. · Maestría en Gestión</cite>
          </div>
        </section>
        <section className="section faq-section">
          <div className="shell two-col">
            <SectionHeading
              eyebrow="Preguntas frecuentes"
              title="Antes de empezar, resolvamos tus dudas."
            />
            <Faq />
          </div>
        </section>
        <CTA />
      </main>
      <Footer />
    </>
  )
}

export const metadata = {
  title: 'Avantage Group | Investigación, tecnología y marketing',
  description:
    'Acompañamos tesis, investigaciones y proyectos digitales con estrategia, evidencia y propósito.',
}
