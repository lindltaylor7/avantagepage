import Link from 'next/link'
import Image from 'next/image'

/**
 * El símbolo se sirve desde `logo-symbol-sm.png` (240x119, 4,8 KB) en lugar del
 * original de 860x425 y 146 KB: ningún uso del logo pasa de 90 px de ancho
 * renderizado, y con `images.unoptimized: true` Next no redimensiona nada.
 * La marca de agua decorativa del hero usa la variante `-lg`.
 */
export const LOGO_SM = { src: '/images/logo-symbol-sm.png', width: 240, height: 119 }
export const LOGO_LG = { src: '/images/logo-symbol-lg.png', width: 640, height: 316 }

export function Logo({
  className = '',
  size = 'default',
  variant = 'horizontal',
}: {
  className?: string
  size?: 'small' | 'default' | 'large'
  variant?: 'horizontal' | 'mark' | 'full'
}) {
  return (
    <Link
      href="/"
      className={`logo logo-${size} ${className}`}
      aria-label="Avantage Group, inicio"
    >
      <div className="logo-symbol-wrap">
        {/* El tamaño final lo fija el CSS (`.logo-symbol-img`); estos atributos
            solo reservan la proporción correcta para evitar saltos de layout. */}
        <Image
          src={LOGO_SM.src}
          alt="Avantage Group"
          width={LOGO_SM.width}
          height={LOGO_SM.height}
          className="logo-symbol-img"
          priority
        />
      </div>
      {variant !== 'mark' && (
        <div className="logo-brand">
          <span className="logo-brand-name">AVANTAGE</span>
          <span className="logo-brand-sub">
            <span className="logo-brand-line" />
            <span className="logo-brand-text">GROUP</span>
            <span className="logo-brand-line" />
          </span>
        </div>
      )}
    </Link>
  )
}

/** Marca de acompañamiento de los `eyebrow`. Decorativa: sin texto alternativo. */
export function EyebrowMark() {
  return (
    <span className="eyebrow-logo-mark" aria-hidden="true">
      <Image src={LOGO_SM.src} width={30} height={15} alt="" />
    </span>
  )
}
