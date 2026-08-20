import Link from 'next/link'
import { Header, Footer, Button } from '@/components/site'

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <section className="inner-hero" style={{ minHeight: '65vh', display: 'flex', alignItems: 'center' }}>
          <div className="shell" style={{ textAlign: 'center', margin: 'auto' }}>
            <p className="eyebrow">Error 404</p>
            <h1>Página no encontrada</h1>
            <p className="lead" style={{ margin: '0 auto 30px' }}>
              La página que buscas no existe o ha sido movida. Regresa al inicio para continuar explorando.
            </p>
            <Button href="/">Volver al inicio</Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
