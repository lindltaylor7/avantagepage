import type { Metadata } from 'next'
import { InnerPage, CTA } from '@/components/site'

export const metadata: Metadata = {
  title: 'Condiciones del Servicio | Avantage Group',
  description:
    'Términos y condiciones que regulan el uso del sitio web y la contratación de los servicios de asesoría de tesis, investigación académica y publicación científica de Avantage Group.',
  alternates: { canonical: '/terminos/' },
  openGraph: {
    url: '/terminos/',
    title: 'Condiciones del Servicio | Avantage Group',
    description:
      'Reglas de uso del sitio y condiciones de contratación de los servicios de Avantage Group.',
  },
}

const sections: [string, string][] = [
  ['aceptacion', 'Aceptación de las condiciones'],
  ['definiciones', 'Definiciones'],
  ['servicios', 'Servicios que ofrecemos'],
  ['uso-sitio', 'Uso del sitio web'],
  ['contratacion', 'Contratación y alcance del servicio'],
  ['integridad', 'Integridad académica'],
  ['obligaciones', 'Obligaciones del usuario'],
  ['prohibido', 'Usos prohibidos'],
  ['pagos', 'Precios, pagos y facturación'],
  ['cancelacion', 'Cancelaciones y reembolsos'],
  ['propiedad', 'Propiedad intelectual'],
  ['contenidos', 'Contenidos que compartes'],
  ['confidencialidad', 'Confidencialidad'],
  ['terceros', 'Servicios y enlaces de terceros'],
  ['disponibilidad', 'Disponibilidad del servicio'],
  ['responsabilidad', 'Garantías y responsabilidad'],
  ['datos', 'Protección de datos personales'],
  ['terminacion', 'Vigencia y terminación'],
  ['modificaciones', 'Modificaciones'],
  ['ley', 'Ley aplicable y jurisdicción'],
  ['contacto', 'Contacto'],
]

export default function Page() {
  return (
    <InnerPage
      eyebrow="Legal"
      title="Condiciones del Servicio"
      intro="Las reglas que ordenan nuestra relación contigo: qué hacemos, qué esperamos y qué garantizamos en cada proyecto que acompañamos."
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
              Las presentes Condiciones del Servicio (en adelante, las &laquo;Condiciones&raquo;)
              regulan el acceso y uso del sitio web, las aplicaciones y los servicios ofrecidos por{' '}
              <strong>Avantage Group</strong> (identificada también como Grupo Avantage), con
              operación en Huancayo y Lima, Perú. Te pedimos leerlas con atención antes de utilizar nuestros
              canales o contratar cualquiera de nuestros servicios.
            </p>

            <h2 id="aceptacion">Aceptación de las condiciones</h2>
            <p>
              Al acceder a nuestro sitio web, escribirnos por cualquiera de nuestros canales o
              contratar un servicio, declaras haber leído, entendido y aceptado estas Condiciones y
              nuestra <a href="/privacidad">Política de Privacidad</a>. Si no estás de acuerdo con
              alguno de sus términos, te pedimos abstenerte de usar el sitio y de contratar
              nuestros servicios.
            </p>
            <p>
              Declaras además ser mayor de edad y contar con capacidad legal para obligarte. Si
              actúas en representación de una organización, garantizas contar con las facultades
              suficientes para vincularla.
            </p>

            <h2 id="definiciones">Definiciones</h2>
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Término</th>
                  <th>Significado</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Avantage / nosotros</td>
                  <td>Avantage Group (Grupo Avantage), proveedor de los servicios.</td>
                </tr>
                <tr>
                  <td>Usuario / tú</td>
                  <td>
                    Toda persona natural o jurídica que accede al sitio o contrata un servicio.
                  </td>
                </tr>
                <tr>
                  <td>Sitio</td>
                  <td>Los dominios grupoavantage.com y avantage.group, y sus subdominios.</td>
                </tr>
                <tr>
                  <td>Servicios</td>
                  <td>
                    Asesoría de tesis, investigación académica, publicación de artículos
                    científicos, análisis estadístico, consultoría en investigación y cualquier otro
                    servicio que ofrezcamos.
                  </td>
                </tr>
                <tr>
                  <td>Propuesta</td>
                  <td>
                    Documento que detalla alcance, entregables, plazos e inversión de un proyecto
                    específico.
                  </td>
                </tr>
                <tr>
                  <td>Entregable</td>
                  <td>
                    Producto o resultado concreto acordado en la Propuesta (informe, documento,
                    base de datos procesada, manuscrito, etc.).
                  </td>
                </tr>
              </tbody>
            </table>

            <h2 id="servicios">Servicios que ofrecemos</h2>
            <p>Avantage Group presta servicios profesionales en cuatro líneas de trabajo:</p>
            <ul>
              <li>
                <strong>Asesoría de tesis:</strong> acompañamiento metodológico y estratégico para
                que el estudiante desarrolle su propia investigación.
              </li>
              <li>
                <strong>Investigación académica:</strong> diseño metodológico, análisis de datos y
                comunicación de resultados.
              </li>
              <li>
                <strong>Artículos científicos:</strong> preparación del manuscrito, elección de
                revista indizada y acompañamiento del proceso de revisión por pares.
              </li>
              <li>
                <strong>Consultoría en investigación:</strong> diagnóstico, levantamiento de
                evidencia y recomendaciones para instituciones y organizaciones.
              </li>
            </ul>
            <p>
              La información publicada en el Sitio tiene carácter informativo y no constituye una
              oferta vinculante. El alcance concreto de cada servicio se define siempre en una
              Propuesta aceptada por ambas partes, que prevalece sobre cualquier contenido
              publicitario del Sitio.
            </p>

            <h2 id="uso-sitio">Uso del sitio web</h2>
            <p>
              El Sitio se ofrece de forma gratuita y con fines informativos. Nos reservamos el
              derecho de modificar, suspender o retirar cualquier contenido o funcionalidad, así
              como de actualizar precios, servicios y materiales publicados, sin necesidad de aviso
              previo.
            </p>
            <p>
              Los contenidos del blog, guías y recursos son de carácter orientativo y no
              constituyen asesoría profesional individualizada, legal ni académica formal.
            </p>

            <h2 id="contratacion">Contratación y alcance del servicio</h2>
            <p>El proceso de contratación sigue estos pasos:</p>
            <ul>
              <li>
                <strong>Evaluación inicial:</strong> conversamos sobre tu necesidad, contexto y
                objetivos.
              </li>
              <li>
                <strong>Propuesta:</strong> te entregamos un documento con alcance, entregables,
                cronograma e inversión.
              </li>
              <li>
                <strong>Aceptación:</strong> la conformidad expresa de la Propuesta y el pago
                inicial dan origen a la relación contractual.
              </li>
              <li>
                <strong>Ejecución:</strong> desarrollamos el trabajo por entregables, con puntos de
                revisión y retroalimentación acordados.
              </li>
              <li>
                <strong>Cierre:</strong> se entrega el último entregable y se levanta la
                conformidad final.
              </li>
            </ul>
            <p>
              Todo requerimiento no contemplado en la Propuesta se considera un cambio de alcance y
              podrá implicar un ajuste en el plazo y en la inversión, previamente comunicado y
              aceptado por ti.
            </p>
            <p>
              Los plazos son estimados de buena fe y dependen de tu participación oportuna: la
              entrega de información, las respuestas a nuestras consultas y las aprobaciones dentro
              de los tiempos acordados.
            </p>

            <h2 id="integridad">Integridad académica</h2>
            <div className="legal-callout">
              <p>
                <strong>Nuestro servicio es de asesoría y acompañamiento metodológico.</strong> No
                sustituimos la autoría del estudiante ni garantizamos la aprobación, la calificación
                o la sustentación de ningún trabajo académico. La responsabilidad intelectual, la
                autoría y la defensa del trabajo corresponden siempre al estudiante.
              </p>
            </div>
            <p>
              En consecuencia, el Usuario se compromete a participar activamente en el desarrollo de
              su investigación, a revisar y comprender cada entregable y a cumplir el reglamento de
              su institución educativa. Nuestra labor consiste en orientar el diseño metodológico,
              revisar la coherencia argumental, apoyar el análisis de datos y mejorar la calidad
              técnica y formal del documento.
            </p>
            <p>
              No prestamos servicios que impliquen suplantación de identidad, rendición de
              evaluaciones en nombre del Usuario, falsificación de datos o resultados, ni ninguna
              práctica contraria a la integridad académica. Nos reservamos el derecho de rechazar o
              dar por terminado cualquier encargo de esa naturaleza, sin derecho a reembolso de las
              horas ya ejecutadas.
            </p>

            <h2 id="obligaciones">Obligaciones del usuario</h2>
            <ul>
              <li>Proporcionar información veraz, completa y actualizada.</li>
              <li>
                Entregar oportunamente los materiales, accesos y aprobaciones necesarios para la
                ejecución del servicio.
              </li>
              <li>
                Contar con los derechos o autorizaciones sobre los contenidos, datos y materiales
                que nos compartas.
              </li>
              <li>Cumplir con los pagos en las fechas acordadas.</li>
              <li>
                Mantener una comunicación respetuosa con el equipo asignado a través de los canales
                oficiales.
              </li>
            </ul>

            <h2 id="prohibido">Usos prohibidos</h2>
            <p>Queda expresamente prohibido:</p>
            <ul>
              <li>
                Utilizar el Sitio o los Servicios con fines ilícitos, fraudulentos o contrarios a
                la buena fe.
              </li>
              <li>
                Reproducir, copiar, distribuir o comercializar los contenidos del Sitio o los
                entregables sin autorización escrita.
              </li>
              <li>
                Intentar acceder sin autorización a nuestros sistemas, cuentas o infraestructura, o
                introducir código malicioso.
              </li>
              <li>
                Realizar ingeniería inversa, extracción masiva de datos o cualquier técnica
                automatizada de recolección sin nuestro consentimiento.
              </li>
              <li>
                Suplantar la identidad de terceros o afirmar una relación con Avantage Group que no
                exista.
              </li>
            </ul>

            <h2 id="pagos">Precios, pagos y facturación</h2>
            <ul>
              <li>
                Los precios se expresan en la moneda indicada en la Propuesta e incluyen los
                impuestos que correspondan según la normativa peruana, salvo indicación distinta.
              </li>
              <li>
                Salvo acuerdo diferente, el servicio se inicia con un pago inicial y el saldo se
                cancela según el cronograma de entregables acordado.
              </li>
              <li>
                Emitimos el comprobante de pago electrónico correspondiente por cada abono
                recibido.
              </li>
              <li>
                El retraso en un pago faculta a Avantage Group a suspender temporalmente la
                ejecución del servicio, previa comunicación, sin que ello genere responsabilidad
                por el desfase de plazos que se produzca.
              </li>
              <li>
                Las comisiones bancarias o de pasarelas de pago son asumidas por quien realiza la
                transferencia, salvo pacto en contrario.
              </li>
            </ul>

            <h2 id="cancelacion">Cancelaciones y reembolsos</h2>
            <ul>
              <li>
                Puedes solicitar la cancelación del servicio en cualquier momento mediante
                comunicación escrita a nuestro correo de contacto.
              </li>
              <li>
                Si la cancelación ocurre antes del inicio de la ejecución, se reembolsa el monto
                abonado menos los costos administrativos y de transacción incurridos.
              </li>
              <li>
                Si la cancelación ocurre con el servicio en curso, se liquidan las horas y
                entregables ya ejecutados; el saldo restante, si lo hubiera, se devuelve dentro de
                los 15 días hábiles siguientes.
              </li>
              <li>
                No procede reembolso por entregables ya aceptados, ni cuando la cancelación se deba
                al incumplimiento de las obligaciones del Usuario.
              </li>
              <li>
                Las sesiones agendadas pueden reprogramarse con al menos 24 horas de anticipación.
                La inasistencia sin aviso se considera sesión ejecutada.
              </li>
            </ul>

            <h2 id="propiedad">Propiedad intelectual</h2>
            <p>
              La marca Avantage Group, su logotipo, el diseño del Sitio, los textos, gráficos,
              metodologías, plantillas y demás elementos son de titularidad de Avantage Group o de
              sus licenciantes, y están protegidos por la normativa de propiedad intelectual. Su
              uso no autorizado está prohibido.
            </p>
            <p>
              Los entregables desarrollados específicamente para ti se transfieren a tu favor una
              vez cancelado el íntegro de la inversión acordada, salvo que la Propuesta indique lo
              contrario. Avantage Group conserva la titularidad de sus metodologías, herramientas
              internas, componentes reutilizables y conocimiento previo empleado para producirlos.
            </p>
            <p>
              Salvo que nos indiques lo contrario por escrito, podremos mencionar el proyecto de
              forma general en nuestro portafolio, sin revelar información confidencial.
            </p>

            <h2 id="contenidos">Contenidos que compartes</h2>
            <p>
              Conservas la titularidad de todo material que nos entregues. Al compartirlo, nos
              otorgas una licencia limitada, no exclusiva y revocable para usarlo únicamente con el
              fin de ejecutar el servicio contratado.
            </p>
            <p>
              Garantizas que dichos contenidos no infringen derechos de terceros y que cuentas con
              las autorizaciones necesarias, especialmente cuando incluyan datos personales de
              terceros o material sujeto a derechos de autor.
            </p>

            <h2 id="confidencialidad">Confidencialidad</h2>
            <p>
              Ambas partes se obligan a mantener en reserva la información no pública a la que
              accedan con ocasión del servicio, durante su vigencia y por dos años posteriores a su
              término. Esta obligación no alcanza a la información que sea de dominio público, que
              haya sido conocida previamente sin obligación de reserva o cuya divulgación sea
              exigida por autoridad competente.
            </p>

            <h2 id="terceros">Servicios y enlaces de terceros</h2>
            <p>
              El Sitio y los Servicios pueden integrar o enlazar plataformas de terceros, como Meta
              (Facebook, Instagram y WhatsApp), Google, proveedores de hosting o pasarelas de pago.
              Su uso se rige por los términos y políticas de cada proveedor. Avantage Group no
              controla ni responde por el contenido, las políticas ni la disponibilidad de dichos
              servicios.
            </p>

            <h2 id="disponibilidad">Disponibilidad del servicio</h2>
            <p>
              Procuramos que el Sitio esté disponible de forma continua, pero no garantizamos una
              operación libre de interrupciones o errores. Podemos realizar tareas de
              mantenimiento, actualización o mejora que afecten temporalmente el acceso.
            </p>
            <p>
              No seremos responsables por incumplimientos derivados de caso fortuito o fuerza
              mayor, incluyendo fallas de proveedores de internet, cortes de energía, incidentes de
              ciberseguridad ajenos a nuestro control, desastres naturales o disposiciones de la
              autoridad.
            </p>

            <h2 id="responsabilidad">Garantías y responsabilidad</h2>
            <p>
              Prestamos nuestros servicios con diligencia profesional y bajo obligación de medios,
              no de resultado. En particular, no garantizamos la aprobación académica, la
              publicación en revistas indexadas, posiciones en buscadores, volúmenes de ventas ni
              resultados comerciales específicos, por depender de factores externos a nuestro
              control.
            </p>
            <p>
              En la máxima medida permitida por la ley, la responsabilidad total de Avantage Group
              frente al Usuario por cualquier reclamo derivado de estas Condiciones o de un
              servicio se limita al monto efectivamente pagado por dicho servicio en los doce meses
              anteriores al hecho que originó el reclamo. No respondemos por daños indirectos,
              lucro cesante, pérdida de oportunidades o pérdida de datos.
            </p>
            <p>
              Ninguna disposición de esta sección limita los derechos que la normativa peruana de
              protección al consumidor reconoce de forma irrenunciable.
            </p>

            <h2 id="datos">Protección de datos personales</h2>
            <p>
              El tratamiento de tus datos personales se rige por nuestra{' '}
              <a href="/privacidad">Política de Privacidad</a>, que forma parte integrante de estas
              Condiciones y detalla las finalidades, los plazos de conservación y el procedimiento
              para ejercer tus derechos de acceso, rectificación, cancelación y oposición.
            </p>

            <h2 id="terminacion">Vigencia y terminación</h2>
            <p>
              Estas Condiciones permanecen vigentes mientras utilices el Sitio o mantengas una
              relación contractual con nosotros. Podemos suspender o dar por terminado el acceso a
              los Servicios, con comunicación previa, en caso de incumplimiento grave de estas
              Condiciones, uso fraudulento, falta de pago reiterada o solicitud de trabajos
              contrarios a la integridad académica o a la ley.
            </p>
            <p>
              La terminación no afecta las obligaciones de pago devengadas ni las cláusulas de
              confidencialidad, propiedad intelectual y responsabilidad, que subsisten.
            </p>

            <h2 id="modificaciones">Modificaciones</h2>
            <p>
              Podemos actualizar estas Condiciones cuando cambien nuestros servicios, la tecnología
              que empleamos o la normativa aplicable. La versión vigente será siempre la publicada
              en esta página, con su fecha de actualización. Los cambios no se aplican
              retroactivamente a proyectos con Propuesta ya aceptada, que se rigen por las
              condiciones vigentes al momento de su aceptación.
            </p>

            <h2 id="ley">Ley aplicable y jurisdicción</h2>
            <p>
              Estas Condiciones se rigen por las leyes de la República del Perú. Cualquier
              controversia se intentará resolver de buena fe mediante trato directo. De no lograrse
              un acuerdo dentro de los 30 días calendario, las partes se someten a la competencia
              de los jueces y tribunales del Distrito Judicial de Lima, Perú, renunciando a
              cualquier otro fuero.
            </p>
            <p>
              Si alguna disposición de estas Condiciones fuera declarada inválida o inaplicable,
              las demás mantendrán plena vigencia.
            </p>

            <h2 id="contacto">Contacto</h2>
            <p>Para consultas sobre estas Condiciones puedes escribirnos:</p>
            <ul>
              <li>
                Correo: <a href="mailto:hola@avantage.group">hola@avantage.group</a>
              </li>
              <li>
                Sede principal: Calle Neptuno 185 - San Carlos, Huancayo &middot; Sucursal: Jirón
                Washington 1420, Lima &middot; Atención online global
              </li>
            </ul>
          </div>
        </div>
      </section>
      <CTA title="¿Listo para empezar con reglas claras?" />
    </InnerPage>
  )
}
