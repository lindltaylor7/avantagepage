import type { Metadata } from 'next'
import { InnerPage, CTA } from '@/components/site'

export const metadata: Metadata = {
  title: 'Política de Privacidad | Avantage Group',
  description:
    'Conoce qué datos personales trata Avantage Group, con qué finalidad, durante cuánto tiempo y cómo puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición.',
  alternates: { canonical: '/privacidad/' },
  openGraph: {
    url: '/privacidad/',
    title: 'Política de Privacidad | Avantage Group',
    description:
      'Cómo recopilamos, usamos, compartimos y protegemos tus datos personales en Avantage Group.',
  },
}

const sections: [string, string][] = [
  ['responsable', 'Responsable del tratamiento'],
  ['alcance', 'Alcance de esta política'],
  ['datos', 'Datos personales que tratamos'],
  ['origen', 'Cómo obtenemos tus datos'],
  ['finalidades', 'Finalidades y base legal'],
  ['plataformas', 'Integraciones con terceros'],
  ['comparte', 'Con quién compartimos tu información'],
  ['transferencias', 'Transferencias internacionales'],
  ['conservacion', 'Plazo de conservación'],
  ['seguridad', 'Medidas de seguridad'],
  ['derechos', 'Tus derechos como titular'],
  ['eliminacion', 'Eliminación de datos'],
  ['cookies', 'Cookies y tecnologías similares'],
  ['menores', 'Menores de edad'],
  ['cambios', 'Cambios en esta política'],
  ['contacto', 'Contacto'],
]

export default function Page() {
  return (
    <InnerPage
      eyebrow="Legal"
      title="Política de Privacidad"
      intro="Tratamos tus datos personales con el mismo rigor con el que trabajamos cada investigación: con transparencia, propósito y el control siempre en tus manos."
    >
      <section className="legal-section">
        <div className="shell legal-layout">
          <aside className="legal-toc">
            <p>Contenido</p>
            <ol>
              {sections.map(([id, label]) => (
                <li key={id}>
                  <a href={'#' + id}>{label}</a>
                </li>
              ))}
            </ol>
          </aside>

          <div className="legal-body legal-counter">
            <div className="legal-meta">
              <span>Última actualización: 5 de septiembre de 2026</span>
              <span>Vigente desde: 5 de septiembre de 2026</span>
              <span>Versión 1.0</span>
            </div>

            <p>
              En <strong>Avantage Group</strong> (identificada también como Grupo Avantage)
              valoramos la confianza que depositas en nosotros. Esta Política de Privacidad
              explica de forma clara qué datos personales recopilamos, con qué finalidad los
              usamos, con quién los compartimos, cuánto tiempo los conservamos y cómo puedes
              ejercer tus derechos en cualquier momento.
            </p>
            <p>
              Este documento se rige por la{' '}
              <strong>Ley N.° 29733, Ley de Protección de Datos Personales del Perú</strong>, su
              Reglamento aprobado por Decreto Supremo N.° 003-2013-JUS y demás normativa
              aplicable. Cuando atendemos a personas ubicadas en el Espacio Económico Europeo,
              aplicamos además los principios del Reglamento General de Protección de Datos
              (RGPD).
            </p>

            <h2 id="responsable">Responsable del tratamiento</h2>
            <p>
              El responsable del tratamiento de tus datos personales es Avantage Group, con
              operación en Huancayo y Lima, Perú, y atención remota a clientes de Perú y otros países de
              habla hispana.
            </p>
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Dato</th>
                  <th>Detalle</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Responsable</td>
                  <td>Avantage Group (Grupo Avantage)</td>
                </tr>
                <tr>
                  <td>Domicilio</td>
                  <td>
                    Calle Neptuno 185 - San Carlos, Huancayo &middot; Jirón Washington 1420, Lima
                  </td>
                </tr>
                <tr>
                  <td>Correo de contacto</td>
                  <td>
                    <a href="mailto:hola@avantage.group">hola@avantage.group</a>
                  </td>
                </tr>
                <tr>
                  <td>Sitios web</td>
                  <td>grupoavantage.com &middot; avantage.group</td>
                </tr>
              </tbody>
            </table>

            <h2 id="alcance">Alcance de esta política</h2>
            <p>Esta política aplica a todos los canales y servicios operados por Avantage Group:</p>
            <ul>
              <li>Nuestros sitios web y las páginas de aterrizaje asociadas.</li>
              <li>
                Formularios de contacto, solicitudes de asesoría y suscripciones a contenidos.
              </li>
              <li>Canales de atención por WhatsApp, correo electrónico y redes sociales.</li>
              <li>
                Las aplicaciones y herramientas que desarrollamos y operamos, incluidas las
                integraciones con plataformas de Meta (Facebook, Instagram y WhatsApp Business).
              </li>
              <li>
                Los servicios de asesoría de tesis, investigación académica, publicación de
                artículos científicos, análisis estadístico y consultoría en investigación que
                prestamos.
              </li>
            </ul>
            <p>
              No aplica a sitios o servicios de terceros a los que puedas acceder desde nuestros
              enlaces; cada uno se rige por sus propias políticas.
            </p>

            <h2 id="datos">Datos personales que tratamos</h2>
            <p>
              Recopilamos únicamente los datos necesarios para la finalidad informada. Según cómo
              interactúes con nosotros, podemos tratar las siguientes categorías:
            </p>
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Categoría</th>
                  <th>Ejemplos</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Identificación</td>
                  <td>
                    Nombres y apellidos; documento de identidad cuando es necesario para
                    facturación.
                  </td>
                </tr>
                <tr>
                  <td>Contacto</td>
                  <td>Correo electrónico, teléfono o WhatsApp, ciudad y país.</td>
                </tr>
                <tr>
                  <td>Académicos o profesionales</td>
                  <td>
                    Universidad o institución, carrera, ciclo, tema de investigación, cargo,
                    empresa o sector.
                  </td>
                </tr>
                <tr>
                  <td>Datos del proyecto</td>
                  <td>
                    Documentos, avances, instrumentos, bases de datos y materiales que compartes
                    para la prestación del servicio.
                  </td>
                </tr>
                <tr>
                  <td>Facturación</td>
                  <td>
                    Razón social, RUC, dirección fiscal y comprobantes. No almacenamos números
                    completos de tarjetas.
                  </td>
                </tr>
                <tr>
                  <td>Navegación</td>
                  <td>
                    Dirección IP, tipo de dispositivo y navegador, páginas visitadas, origen del
                    tráfico y métricas agregadas de uso.
                  </td>
                </tr>
                <tr>
                  <td>Comunicaciones</td>
                  <td>
                    Mensajes, consultas y el historial necesario para dar seguimiento a tu
                    solicitud.
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="legal-callout">
              <p>
                <strong>Datos sensibles.</strong> No solicitamos ni requerimos datos sensibles
                (salud, origen étnico, convicciones religiosas, afiliación política o sindical,
                vida sexual o datos biométricos). Si tu proyecto de investigación involucra este
                tipo de información, la tratamos exclusivamente como encargados, por instrucción
                tuya, bajo acuerdo específico y con las salvaguardas correspondientes.
              </p>
            </div>

            <h2 id="origen">Cómo obtenemos tus datos</h2>
            <ul>
              <li>
                <strong>Directamente de ti:</strong> cuando completas un formulario, nos escribes
                por WhatsApp o correo, agendas una reunión o contratas un servicio.
              </li>
              <li>
                <strong>De forma automática:</strong> mediante cookies y tecnologías de medición
                cuando navegas por nuestros sitios web.
              </li>
              <li>
                <strong>A través de plataformas de terceros:</strong> cuando interactúas con
                nuestros anuncios, formularios o mensajes en Facebook, Instagram, WhatsApp o
                buscadores, dichas plataformas nos comparten los datos que tú les proporcionaste,
                según sus propias políticas.
              </li>
              <li>
                <strong>De nuestros clientes:</strong> cuando una organización nos contrata y nos
                encarga tratar datos de sus usuarios o colaboradores. En esos casos actuamos como
                encargados del tratamiento y seguimos sus instrucciones documentadas.
              </li>
            </ul>

            <h2 id="finalidades">Finalidades y base legal</h2>
            <p>
              Tratamos tus datos únicamente para finalidades determinadas, explícitas y lícitas:
            </p>
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Finalidad</th>
                  <th>Base legal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Responder consultas y elaborar propuestas de servicio.</td>
                  <td>Consentimiento y medidas precontractuales.</td>
                </tr>
                <tr>
                  <td>Prestar los servicios contratados y dar seguimiento a tu proyecto.</td>
                  <td>Ejecución del contrato.</td>
                </tr>
                <tr>
                  <td>Emitir comprobantes y cumplir obligaciones contables y tributarias.</td>
                  <td>Cumplimiento de obligación legal.</td>
                </tr>
                <tr>
                  <td>Enviar comunicaciones informativas o comerciales sobre servicios.</td>
                  <td>Consentimiento, revocable en cualquier momento.</td>
                </tr>
                <tr>
                  <td>Medir el rendimiento de nuestros sitios, campañas y contenidos.</td>
                  <td>Consentimiento e interés legítimo en mejorar el servicio.</td>
                </tr>
                <tr>
                  <td>Prevenir fraude y uso indebido, y garantizar la seguridad.</td>
                  <td>Interés legítimo y cumplimiento legal.</td>
                </tr>
              </tbody>
            </table>
            <p>
              No usamos tus datos para finalidades distintas a las informadas ni tomamos
              decisiones automatizadas que produzcan efectos jurídicos sobre ti.
            </p>

            <h2 id="plataformas">Integraciones con terceros</h2>
            <p>
              Para atenderte y operar nuestros canales digitales utilizamos servicios de terceros
              que actúan como proveedores o encargados del tratamiento:
            </p>
            <ul>
              <li>
                <strong>Meta Platforms (Facebook, Instagram, WhatsApp Business):</strong> gestión
                de mensajes, formularios de contacto, publicación de contenidos y medición de
                campañas. Solo accedemos a la información que tú compartes con nosotros por esos
                canales y a las métricas agregadas que la plataforma entrega. Nunca vendemos ni
                cedemos esa información a terceros con fines publicitarios.
              </li>
              <li>
                <strong>Google (Analytics, Workspace, Ads):</strong> analítica web, correo
                corporativo, almacenamiento documental y medición de campañas.
              </li>
              <li>
                <strong>Vercel Analytics:</strong> métricas de rendimiento y audiencia del sitio,
                en formato agregado y sin identificarte individualmente.
              </li>
              <li>
                <strong>Proveedores de pago y facturación:</strong> procesan las transacciones en
                sus propios entornos seguros; nosotros solo recibimos la confirmación del pago.
              </li>
            </ul>
            <p>
              El uso que estas plataformas hacen de la información se rige adicionalmente por sus
              propias políticas de privacidad, que te recomendamos revisar.
            </p>

            <h2 id="comparte">Con quién compartimos tu información</h2>
            <p>
              <strong>No vendemos, alquilamos ni comercializamos tus datos personales.</strong>{' '}
              Solo compartimos información en los siguientes supuestos:
            </p>
            <ul>
              <li>
                Con proveedores tecnológicos de hosting, comunicación, analítica o facturación,
                bajo obligaciones contractuales de confidencialidad y seguridad.
              </li>
              <li>
                Con los profesionales y especialistas que integran el equipo asignado a tu
                proyecto, sujetos a acuerdos de confidencialidad.
              </li>
              <li>
                Con autoridades competentes cuando exista un requerimiento legal, judicial o
                administrativo válido.
              </li>
              <li>
                Con terceros que tú nos autorices expresamente, por ejemplo tu asesor o tu
                institución académica.
              </li>
            </ul>

            <h2 id="transferencias">Transferencias internacionales</h2>
            <p>
              Algunos de nuestros proveedores tienen servidores fuera del Perú, principalmente en
              Estados Unidos y la Unión Europea. En estos casos realizamos un flujo transfronterizo
              de datos personales conforme a la Ley N.° 29733, exigiendo a cada proveedor niveles
              de protección adecuados mediante cláusulas contractuales y estándares de seguridad
              equivalentes a los previstos en la normativa peruana.
            </p>

            <h2 id="conservacion">Plazo de conservación</h2>
            <p>
              Conservamos tus datos solo durante el tiempo necesario para cumplir la finalidad que
              motivó su recopilación:
            </p>
            <ul>
              <li>
                <strong>Consultas sin contratación:</strong> hasta 12 meses desde el último
                contacto.
              </li>
              <li>
                <strong>Relación contractual vigente:</strong> mientras dure el servicio y hasta su
                cierre formal.
              </li>
              <li>
                <strong>Documentación contable y tributaria:</strong> el plazo exigido por la
                normativa peruana, actualmente cinco años.
              </li>
              <li>
                <strong>Comunicaciones comerciales:</strong> hasta que revoques tu consentimiento o
                solicites la baja.
              </li>
            </ul>
            <p>Cumplidos los plazos, eliminamos o anonimizamos la información de forma segura.</p>

            <h2 id="seguridad">Medidas de seguridad</h2>
            <p>
              Aplicamos medidas técnicas, organizativas y legales para proteger tus datos frente a
              accesos no autorizados, pérdida, alteración o divulgación indebida:
            </p>
            <ul>
              <li>Cifrado en tránsito mediante HTTPS/TLS en todos nuestros sitios y formularios.</li>
              <li>Control de accesos por rol y autenticación reforzada en nuestras herramientas.</li>
              <li>Acuerdos de confidencialidad con todo el equipo y con nuestros proveedores.</li>
              <li>Copias de respaldo periódicas y planes de recuperación.</li>
              <li>Revisión regular de permisos y de la vigencia de los datos almacenados.</li>
            </ul>
            <p>
              Ningún sistema es infalible. Si ocurriera un incidente de seguridad que afecte
              significativamente tus datos, te lo comunicaremos y lo notificaremos a la autoridad
              competente conforme a la normativa vigente.
            </p>

            <h2 id="derechos">Tus derechos como titular</h2>
            <p>
              Como titular de los datos puedes ejercer en cualquier momento y de forma gratuita los
              derechos <strong>ARCO</strong> y demás derechos reconocidos por la Ley N.° 29733:
            </p>
            <ul>
              <li>
                <strong>Acceso:</strong> conocer qué datos tuyos tratamos y con qué finalidad.
              </li>
              <li>
                <strong>Rectificación:</strong> corregir datos inexactos, incompletos o
                desactualizados.
              </li>
              <li>
                <strong>Cancelación o supresión:</strong> solicitar la eliminación de tus datos
                cuando ya no sean necesarios o retires tu consentimiento.
              </li>
              <li>
                <strong>Oposición:</strong> oponerte a un tratamiento específico por motivos
                legítimos.
              </li>
              <li>
                <strong>Información y revocación:</strong> retirar el consentimiento otorgado, sin
                efectos retroactivos.
              </li>
              <li>
                <strong>Portabilidad:</strong> recibir copia de los datos que nos proporcionaste,
                en un formato estructurado y de uso común.
              </li>
            </ul>
            <div className="legal-callout">
              <p>
                <strong>Cómo ejercerlos:</strong> escríbenos a{' '}
                <a href="mailto:hola@avantage.group">hola@avantage.group</a> indicando tu nombre
                completo, el derecho que deseas ejercer y un medio de contacto. Responderemos en un
                plazo máximo de <strong>20 días hábiles</strong> para solicitudes de acceso y{' '}
                <strong>10 días hábiles</strong> para rectificación, cancelación u oposición.
              </p>
              <p>
                Si consideras que no atendimos adecuadamente tu solicitud, puedes presentar un
                reclamo ante la Autoridad Nacional de Protección de Datos Personales del Ministerio
                de Justicia y Derechos Humanos del Perú.
              </p>
            </div>

            <h2 id="eliminacion">Eliminación de datos</h2>
            <p>
              Puedes solicitar la eliminación de toda la información personal asociada a ti,
              incluida la obtenida a través de nuestras aplicaciones e integraciones con
              plataformas de Meta u otros servicios de terceros.
            </p>
            <h3>Procedimiento de solicitud</h3>
            <ul>
              <li>
                Envía un correo a <a href="mailto:hola@avantage.group">hola@avantage.group</a> con
                el asunto <strong>&laquo;Eliminación de datos&raquo;</strong>.
              </li>
              <li>
                Indica tu nombre completo y el canal por el que nos contactaste (formulario web,
                WhatsApp, Facebook, Instagram o correo), para poder localizar tu registro.
              </li>
              <li>
                Confirmaremos la recepción y procesaremos la eliminación en un plazo máximo de{' '}
                <strong>30 días calendario</strong>, notificándote cuando se complete.
              </li>
            </ul>
            <p>
              Ten en cuenta que podemos conservar información mínima cuando exista una obligación
              legal (por ejemplo, comprobantes de pago) o para la defensa de reclamos. En ese caso
              te indicaremos qué datos se conservan, por qué motivo y durante cuánto tiempo.
            </p>

            <h2 id="cookies">Cookies y tecnologías similares</h2>
            <p>
              Nuestros sitios utilizan cookies y tecnologías equivalentes para funcionar
              correctamente y para entender cómo se usan nuestros contenidos:
            </p>
            <ul>
              <li>
                <strong>Cookies necesarias:</strong> permiten la navegación, la seguridad y el
                funcionamiento básico del sitio. No pueden desactivarse.
              </li>
              <li>
                <strong>Cookies de rendimiento y analítica:</strong> nos ayudan a medir visitas,
                secciones más consultadas y errores, siempre de forma agregada.
              </li>
              <li>
                <strong>Cookies de marketing:</strong> permiten medir la efectividad de nuestras
                campañas y mostrar contenido relevante.
              </li>
            </ul>
            <p>
              Puedes configurar tu navegador para bloquear o eliminar cookies en cualquier momento.
              Si desactivas las cookies necesarias, algunas funciones del sitio podrían no operar
              correctamente.
            </p>

            <h2 id="menores">Menores de edad</h2>
            <p>
              Nuestros servicios están dirigidos a personas mayores de 18 años. No recopilamos
              intencionalmente datos de menores de edad. Cuando un adolescente entre 14 y 17 años
              requiera nuestros servicios, solicitamos la autorización previa de su padre, madre o
              tutor legal, conforme a la normativa peruana. Si detectamos datos de un menor
              recogidos sin autorización, los eliminamos de inmediato.
            </p>

            <h2 id="cambios">Cambios en esta política</h2>
            <p>
              Podemos actualizar esta Política de Privacidad para reflejar cambios normativos,
              tecnológicos o en nuestros servicios. Publicaremos la versión vigente en esta misma
              página, indicando la fecha de última actualización. Si el cambio es sustancial y
              afecta el tratamiento de tus datos, te lo comunicaremos por los canales de contacto
              que nos hayas proporcionado.
            </p>

            <h2 id="contacto">Contacto</h2>
            <p>
              Si tienes dudas sobre esta política, sobre cómo tratamos tus datos o deseas ejercer
              tus derechos, escríbenos:
            </p>
            <ul>
              <li>
                Correo: <a href="mailto:hola@avantage.group">hola@avantage.group</a>
              </li>
              <li>
                Sede principal: Calle Neptuno 185 - San Carlos, Huancayo &middot; Sucursal: Jirón
                Washington 1420, Lima &middot; Atención online global
              </li>
            </ul>
            <p>
              Consulta también nuestras <a href="/terminos">Condiciones del Servicio</a>.
            </p>
          </div>
        </div>
      </section>
      <CTA title="¿Tienes dudas sobre tus datos? Conversemos." />
    </InnerPage>
  )
}
