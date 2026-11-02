/** Dominio en producción. Toda URL absoluta (canonical, sitemap, JSON-LD) sale de aquí. */
export const SITE_URL = 'https://grupoavantage.com'

/** Número del bot de atención (WhatsApp Business API). */
export const WHATSAPP_NUMBER = '51904961715'

/**
 * Correo de contacto público.
 * PENDIENTE DE CONFIRMAR: el dominio (`avantage.group`) no coincide con el de la
 * web (`grupoavantage.com`). Si el correcto es otro, cámbialo solo aquí.
 */
export const CONTACT_EMAIL = 'hola@avantage.group'

/**
 * ID de medición de GA4. Sin valor, el sitio no carga ningún script de analítica
 * y `trackEvent` no hace nada: no se rompe nada por dejarlo vacío.
 * Formato esperado: 'G-XXXXXXXXXX'.
 */
export const GA_MEASUREMENT_ID = ''

/**
 * Endpoint que recibe el formulario de contacto.
 *
 * El sitio se publica como export estático, así que no hay servidor propio donde
 * procesar un POST. Pega aquí la URL de un servicio de formularios (Web3Forms,
 * Formspree, Basin o el endpoint propio que tengan en el hosting). La clave
 * pública de estos servicios está pensada para ir en el cliente; no pongas aquí
 * ninguna credencial privada.
 *
 * Mientras esté vacío, el formulario sigue siendo usable: compone el mensaje y
 * lo abre en WhatsApp, que es el canal que ya funciona hoy.
 */
export const FORM_ENDPOINT = ''

/** Construye un enlace de WhatsApp con un mensaje precargado según el contexto. */
export function waLink(message = 'Hola Avantage Group, quisiera asesoría.') {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

/* ---------------------------------------------------------------------- */
/* Sucursales                                                             */
/* ---------------------------------------------------------------------- */

export type Branch = {
  id: string
  city: string
  /** Cómo se presenta la sede: la primera del array es la principal. */
  label: string
  /** Calle y número tal como se dictan por teléfono. */
  street: string
  /** Cómo llegar. Opcional: solo algunas sucursales tienen una referencia útil. */
  reference?: string
  /** Una sola línea, para el pie y los textos legales. */
  oneLine: string
}

/**
 * Sucursales con atención presencial. El resto de la atención sigue siendo
 * online. Se usan en el pie, en la página de contacto, en los textos legales y
 * en el JSON-LD de la organización: añadir una aquí la propaga a los cuatro.
 */
export const BRANCHES: Branch[] = [
  {
    id: 'huancayo',
    city: 'Huancayo',
    label: 'Sede principal',
    street: 'Calle Neptuno 185 - San Carlos',
    oneLine: 'Calle Neptuno 185 - San Carlos, Huancayo, Perú',
  },
  {
    id: 'lima',
    city: 'Lima',
    label: 'Sucursal',
    street: 'Jirón Washington 1420',
    reference:
      'Cruce de la Av. España con Washington, a espaldas de la Dirincri que está en la Av. España.',
    oneLine: 'Jirón Washington 1420, Lima, Perú',
  },
]

/** La sede principal: la primera del array. */
export const MAIN_BRANCH = BRANCHES[0]

/** Enlace a Google Maps para una sucursal. */
export function branchMapUrl(branch: Branch) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${branch.street}, ${branch.city}, Perú`
  )}`
}

/** Las ciudades en prosa, con la sede principal primero: «Huancayo y Lima». */
export const BRANCH_CITIES = BRANCHES.map((b) => b.city).join(' y ')

/* ---------------------------------------------------------------------- */
/* Servicios                                                              */
/* ---------------------------------------------------------------------- */

/**
 * Las cuatro entradas son académicas: la asesoría de tesis es la línea
 * principal y el resto son las etapas donde más nos buscan dentro del mismo
 * recorrido (investigación, publicación y estadística).
 */
export const services = [
  {
    title: 'Asesoría de tesis',
    text: 'Acompañamiento metodológico de pregrado, maestría y doctorado: del planteamiento a la sustentación.',
    href: '/tesis',
    tag: 'Línea principal',
  },
  {
    title: 'Investigación para pregrado y posgrado',
    text: 'Diseño de estudios, validación de instrumentos y trabajo de campo para proyectos de grado, maestría y doctorado.',
    href: '/investigacion-academica',
    tag: 'Académico',
  },
  {
    title: 'Artículos científicos',
    text: 'Del manuscrito a la revista: estructura IMRyD, elección de revista indizada y respuesta a revisores.',
    href: '/investigacion-academica#publicacion',
    tag: 'Publicación',
  },
  {
    title: 'Análisis estadístico',
    text: 'Procesamiento de datos, pruebas que corresponden a tu diseño y resultados explicados para sustentarlos.',
    href: '/investigacion-academica#metodos-y-herramientas',
    tag: 'Datos',
  },
] as const

export type Service = (typeof services)[number]

/** Opciones del selector de servicio del formulario de contacto. */
export const SERVICE_OPTIONS = [
  'Asesoría de tesis (pregrado)',
  'Asesoría de tesis (maestría)',
  'Asesoría de tesis (doctorado)',
  'Metodología o plan de tesis',
  'Análisis estadístico o procesamiento de datos',
  'Levantamiento de observaciones',
  'Artículo científico o publicación',
  'Preparación de la sustentación',
  'Consultoría en investigación para una organización',
  'Otro',
] as const
