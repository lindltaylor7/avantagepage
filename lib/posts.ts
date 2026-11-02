/**
 * Biblioteca de Investigación Avantage.
 *
 * Fuente única de los artículos. Cada entrada genera su propia ruta estática en
 * `app/blog/[slug]/page.tsx`, entra en el sitemap y publica su propio
 * `Article` + `FAQPage` en JSON-LD.
 *
 * Reglas de la casa, para que no se degrade con el tiempo:
 *
 * - `publicado` y `actualizado` son fechas reales. No se toca `actualizado` si
 *   no se ha revisado el contenido: una fecha movida sin cambios es ruido.
 * - `fuentes` apunta solo a documentación verificable. Nada de citas de adorno.
 * - `autor` describe a quien firma. Hoy firma la organización; cuando haya
 *   nombres y credenciales reales, se sustituye por una persona (ver AUTORES).
 * - `respuestaCorta` es la respuesta directa a la pregunta del título, en dos o
 *   tres frases. Es lo que lee un motor de respuesta y lo primero que ve el
 *   usuario; no es un resumen de lo que viene después.
 */

export type Bloque =
  | { t: 'p'; x: string }
  | { t: 'h3'; x: string }
  | { t: 'ul'; x: string[] }
  | { t: 'ol'; x: string[] }
  | { t: 'nota'; x: string }
  | { t: 'tabla'; cabecera: string[]; filas: string[][] }

export type Seccion = { id: string; h2: string; bloques: Bloque[] }

export type Autor = {
  nombre: string
  tipo: 'Organization' | 'Person'
  /** Solo para personas: cargo o línea de especialidad verificable. */
  rol?: string
  url?: string
}

export type Post = {
  slug: string
  titulo: string
  /** H1 de la página, si debe diferir del título de la ficha y del `<title>`. */
  h1?: string
  descripcion: string
  categoria: Categoria
  publicado: string
  actualizado?: string
  lectura: number
  autor: Autor
  respuestaCorta: string
  secciones: Seccion[]
  faq?: { q: string; a: string }[]
  fuentes?: { texto: string; url?: string }[]
  /** Enlaces internos al final del artículo. */
  relacionados?: { texto: string; href: string }[]
}

export const CATEGORIAS = {
  metodologia: 'Metodología de investigación',
  estadistica: 'Estadística y análisis de datos',
  tesis: 'Tesis y trabajos de investigación',
  publicacion: 'Publicación en revistas académicas',
  articulos: 'Artículos científicos',
  citacion: 'Normas de citación y referencias',
} as const

export type Categoria = keyof typeof CATEGORIAS

/**
 * PENDIENTE: sustituir por personas reales con nombre, formación y
 * especialidad. Mientras no haya datos verificables, firma la organización:
 * es preferible a inventar un autor.
 */
const EQUIPO: Autor = { nombre: 'Avantage Group', tipo: 'Organization' }

/* ====================================================================== */

export const posts: Post[] = [
  /* -------------------------------------------------------------------- */
  {
    slug: 'plan-de-tesis-paso-a-paso',
    titulo: 'Cómo elaborar un plan de tesis paso a paso',
    descripcion:
      'Las siete partes de un plan de tesis, en el orden en que conviene escribirlas, con los criterios que suele revisar un jurado y los errores que más devoluciones generan.',
    categoria: 'tesis',
    publicado: '2026-10-19',
    lectura: 11,
    autor: EQUIPO,
    respuestaCorta:
      'Un plan de tesis se construye en siete partes: problema, objetivos, justificación, antecedentes, marco teórico, metodología y aspectos administrativos. No se escriben en ese orden: conviene empezar por delimitar el problema y la metodología a la vez, porque una pregunta que no se puede responder con los datos a los que tienes acceso no es un problema investigable, por bien redactada que esté.',
    secciones: [
      {
        id: 'que-es',
        h2: 'Qué es un plan de tesis y qué no es',
        bloques: [
          {
            t: 'p',
            x: 'El plan de tesis —también llamado proyecto de investigación o protocolo, según la universidad— es el documento con el que pides autorización para investigar. No es un borrador de la tesis ni un resumen de lo que vas a encontrar: es el argumento de que tu pregunta merece respuesta y de que tienes un método capaz de responderla.',
          },
          {
            t: 'p',
            x: 'Esa distinción importa porque cambia el criterio de evaluación. A la tesis se le exige que los resultados sostengan las conclusiones. Al plan se le exige coherencia interna: que el problema, los objetivos, las hipótesis y el método encajen entre sí sin fisuras. La mayoría de las devoluciones no señalan errores de contenido, sino desajustes entre esas piezas.',
          },
          {
            t: 'nota',
            x: 'Antes de escribir una línea, consigue el reglamento de grados y títulos de tu universidad y el esquema oficial de tu facultad. La estructura que describimos aquí es la convención general, pero el número de capítulos, el estilo de citación y la extensión los fija tu institución, y es lo primero que revisa el jurado.',
          },
        ],
      },
      {
        id: 'orden',
        h2: 'El orden en que conviene escribirlo',
        bloques: [
          {
            t: 'p',
            x: 'El plan se presenta en un orden y se escribe en otro. Escribirlo en el orden de presentación es la causa más frecuente de replanteamientos completos a mitad de camino: se redacta un problema atractivo, se construye un marco teórico sobre él y, al llegar a la metodología, se descubre que no hay forma de medirlo con los recursos disponibles.',
          },
          {
            t: 'ol',
            x: [
              'Delimita el problema y tantea el método a la vez. Antes de comprometerte con un tema, responde: ¿con qué datos lo voy a responder, y tengo acceso real a ellos?',
              'Formula los objetivos. El general reformula el problema en términos de acción; los específicos son los pasos para alcanzarlo.',
              'Revisa antecedentes. Si nadie ha investigado nada parecido, suele ser señal de que la pregunta está mal planteada, no de que hayas encontrado un hueco.',
              'Construye el marco teórico con las teorías que de verdad usarás para interpretar resultados.',
              'Cierra la metodología con detalle: población, muestra, instrumentos, procedimiento y plan de análisis.',
              'Escribe la justificación al final. Para entonces ya sabes exactamente qué aporta tu estudio.',
              'Añade cronograma, presupuesto y referencias.',
            ],
          },
        ],
      },
      {
        id: 'problema',
        h2: 'El planteamiento del problema',
        bloques: [
          {
            t: 'p',
            x: 'Un planteamiento del problema tiene tres movimientos: describe una situación, muestra con evidencia que esa situación es problemática y acota qué parte concreta vas a estudiar. El tercer movimiento es el que suele faltar.',
          },
          { t: 'h3', x: 'De tema a pregunta investigable' },
          {
            t: 'p',
            x: '«La deserción universitaria» es un tema. «¿Qué relación existe entre el nivel de integración académica y la intención de deserción en estudiantes de primer año de una universidad privada de Lima durante el semestre 2026-I?» es una pregunta investigable. La diferencia está en que la segunda nombra las variables, la población, el lugar y el periodo, y por tanto se puede responder con un diseño concreto.',
          },
          { t: 'h3', x: 'Los cuatro filtros antes de comprometerte' },
          {
            t: 'ul',
            x: [
              'Literatura: existen estudios previos suficientes para construir antecedentes y discutir resultados.',
              'Acceso: puedes llegar a la población, y si necesitas permiso institucional, es realista obtenerlo en tu plazo.',
              'Medición: las variables se pueden observar o medir con instrumentos existentes o construibles.',
              'Alcance: el estudio cabe en el tiempo y el presupuesto que realmente tienes.',
            ],
          },
          {
            t: 'nota',
            x: 'Si uno de los cuatro filtros falla, el problema se replantea ahora. Replantearlo en la etapa de recolección de datos cuesta meses.',
          },
        ],
      },
      {
        id: 'objetivos',
        h2: 'Objetivos e hipótesis',
        bloques: [
          {
            t: 'p',
            x: 'El objetivo general se obtiene convirtiendo la pregunta en una acción: «determinar la relación entre…», «describir el nivel de…», «comparar…», «analizar…». El verbo no es decorativo: anuncia el alcance del estudio y debe ser coherente con el diseño. Un objetivo que empieza por «determinar el efecto de» compromete un diseño experimental o cuasiexperimental; si tu diseño es transversal y correlacional, el verbo correcto es «determinar la relación».',
          },
          {
            t: 'p',
            x: 'Los objetivos específicos descomponen el general en pasos verificables. Cada uno debe tener su correlato en la metodología y, al final, en un resultado. Si un objetivo específico no produce ningún resultado, sobra; si un resultado no responde a ningún objetivo, falta un objetivo.',
          },
          { t: 'h3', x: 'Cuándo llevar hipótesis' },
          {
            t: 'p',
            x: 'Las hipótesis corresponden a estudios que ponen a prueba relaciones o diferencias. Un estudio puramente descriptivo o exploratorio puede no llevarlas, y una investigación cualitativa normalmente no las formula: trabaja con supuestos o categorías emergentes. Incluir hipótesis en un estudio descriptivo, solo porque la plantilla tiene un apartado para ellas, es una incoherencia que el jurado detecta rápido.',
          },
        ],
      },
      {
        id: 'metodologia',
        h2: 'La metodología',
        bloques: [
          {
            t: 'p',
            x: 'La metodología se evalúa por su capacidad de ser replicada. El criterio práctico: otra persona, leyendo solo este capítulo, debería poder repetir tu estudio. Eso obliga a precisar cinco cosas.',
          },
          {
            t: 'tabla',
            cabecera: ['Elemento', 'Qué tiene que quedar claro'],
            filas: [
              ['Enfoque y diseño', 'Cuantitativo, cualitativo o mixto; y el diseño concreto, con el autor metodológico en que te apoyas.'],
              ['Población y muestra', 'Quiénes la componen, cuántos son, cómo se seleccionan y por qué ese tamaño.'],
              ['Variables o categorías', 'Definición conceptual y operacional de cada una, con sus dimensiones e indicadores.'],
              ['Instrumentos', 'Qué mides con qué; si el instrumento es ajeno, su autoría; si es propio, cómo se valida.'],
              ['Plan de análisis', 'Qué pruebas o procedimientos aplicarás a cada objetivo, decidido antes de recoger datos.'],
            ],
          },
          {
            t: 'p',
            x: 'El plan de análisis es el apartado que más se omite y el que más protege. Decidir la prueba estadística después de mirar los datos abre la puerta a elegir la que da el resultado más conveniente, y es una de las observaciones más habituales en sustentación.',
          },
        ],
      },
      {
        id: 'errores',
        h2: 'Los errores que más devoluciones generan',
        bloques: [
          {
            t: 'ul',
            x: [
              'Objetivos que prometen más de lo que el diseño puede dar: hablar de «efecto» o «impacto» con un diseño correlacional.',
              'Antecedentes que son un listado de resúmenes en vez de un argumento. Cada antecedente debe aportar algo a tu problema; si no, no va.',
              'Marco teórico que define conceptos que luego nunca se usan para interpretar nada.',
              'Muestra justificada solo por conveniencia, sin criterio de inclusión ni exclusión explícito.',
              'Instrumento tomado de otro estudio sin verificar que mide la misma variable en una población comparable.',
              'Citación inconsistente: mezclar estilos, o citar en el texto obras que no están en las referencias.',
              'Cronograma que no cuadra con los plazos reales de los permisos institucionales.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Cuántas páginas debe tener un plan de tesis?',
        a: 'Depende del esquema de tu universidad, y es el reglamento el que manda. Como referencia, los planes de pregrado suelen moverse entre 25 y 40 páginas y los de maestría algo más, pero la extensión no es un criterio de calidad: un plan coherente y breve se aprueba antes que uno extenso con piezas que no encajan.',
      },
      {
        q: '¿El plan de tesis se puede modificar después de aprobado?',
        a: 'Sí, y es normal que ocurra. Los cambios de instrumento, de tamaño de muestra o de prueba estadística son frecuentes al entrar en campo. Lo que cada universidad regula es el procedimiento: algunos cambios requieren informe al asesor y otros, autorización formal. Conviene documentar cada modificación y su motivo desde el principio.',
      },
      {
        q: '¿Necesito aprobación de un comité de ética?',
        a: 'Si tu estudio recoge datos de personas, casi siempre sí. Los requisitos varían por universidad y por tipo de estudio, y el trámite puede tomar semanas, así que debe entrar en el cronograma desde el inicio, no al final. Pregunta en tu facultad qué comité corresponde y qué documentos pide antes de empezar a recoger datos.',
      },
      {
        q: '¿Puedo usar un instrumento de otro autor?',
        a: 'Sí, citándolo correctamente y verificando dos cosas: que mide la variable tal como tú la has definido, y que fue validado en una población comparable a la tuya. Si la población difiere, lo habitual es realizar una validación para tu contexto antes de aplicarlo.',
      },
    ],
    fuentes: [
      {
        texto: 'SUNEDU — Registro Nacional de Trabajos de Investigación (RENATI), para consultar tesis sustentadas en el Perú',
        url: 'https://renati.sunedu.gob.pe/',
      },
      {
        texto: 'American Psychological Association — Estilo APA, 7.ª edición',
        url: 'https://apastyle.apa.org/',
      },
    ],
    relacionados: [
      { texto: 'Asesoría de tesis: etapas y acompañamiento', href: '/tesis' },
      { texto: 'Diferencias entre enfoque cuantitativo, cualitativo y mixto', href: '/blog/enfoque-cuantitativo-cualitativo-mixto' },
    ],
  },

  /* -------------------------------------------------------------------- */
  {
    slug: 'enfoque-cuantitativo-cualitativo-mixto',
    titulo: 'Diferencias entre enfoque cuantitativo, cualitativo y mixto',
    descripcion:
      'Qué distingue realmente a los tres enfoques de investigación, cómo se elige entre ellos a partir de la pregunta y por qué un diseño mixto no es la suma de los otros dos.',
    categoria: 'metodologia',
    publicado: '2026-10-19',
    lectura: 10,
    autor: EQUIPO,
    respuestaCorta:
      'El enfoque cuantitativo mide variables y busca generalizar; el cualitativo interpreta significados y busca comprender en profundidad; el mixto combina ambos con un propósito explícito de integración. La elección no es una preferencia de estilo: la determina la pregunta de investigación. Si tu pregunta empieza por «cuánto», «con qué frecuencia» o «qué relación», es cuantitativa; si empieza por «cómo» o «por qué», en el sentido de comprender una experiencia, es cualitativa.',
    secciones: [
      {
        id: 'de-donde-sale',
        h2: 'La diferencia no está en los números',
        bloques: [
          {
            t: 'p',
            x: 'La forma habitual de explicar la distinción —«lo cuantitativo usa números y lo cualitativo usa palabras»— es cómoda y engañosa. Un estudio cualitativo puede contar frecuencias de códigos y uno cuantitativo puede incluir preguntas abiertas. La diferencia de fondo está en qué se considera conocimiento válido y, en consecuencia, en qué tipo de afirmación puede sostener cada enfoque al final.',
          },
          {
            t: 'tabla',
            cabecera: ['', 'Cuantitativo', 'Cualitativo'],
            filas: [
              ['Objetivo', 'Medir, comparar, explicar, predecir', 'Comprender, interpretar, describir en profundidad'],
              ['Papel de la teoría', 'Se pone a prueba: va antes de los datos', 'Puede emerger de los datos'],
              ['Diseño', 'Fijado antes de la recolección', 'Flexible, se ajusta durante el trabajo de campo'],
              ['Muestra', 'Suficientemente grande para inferir; idealmente probabilística', 'Pequeña e intencional, por riqueza informativa'],
              ['Instrumentos', 'Estandarizados: cuestionarios, escalas, registros', 'Entrevistas, observación, grupos focales, documentos'],
              ['Validez', 'Validez y confiabilidad del instrumento; control de sesgos', 'Credibilidad, transferibilidad, auditabilidad'],
              ['Resultado', 'Afirmaciones generalizables a la población', 'Comprensión profunda, no generalizable sin más'],
            ],
          },
        ],
      },
      {
        id: 'cuantitativo',
        h2: 'Cuándo el enfoque cuantitativo es el correcto',
        bloques: [
          {
            t: 'p',
            x: 'Cuando la variable que te interesa ya está definida y existen formas aceptadas de medirla, y lo que quieres saber es cuánta hay, cómo se distribuye, si difiere entre grupos o si se relaciona con otra cosa. Requiere que las variables sean operacionalizables: traducibles a indicadores observables con un instrumento.',
          },
          { t: 'h3', x: 'Los niveles dentro del enfoque' },
          {
            t: 'ul',
            x: [
              'Descriptivo: caracteriza una variable en una población. Responde «cuánto hay».',
              'Correlacional: examina la relación entre dos o más variables, sin manipular ninguna. Responde «van juntas», no «una causa la otra».',
              'Explicativo o causal: busca establecer efecto, lo que exige manipular la variable independiente y controlar alternativas. Es el nivel que autoriza a hablar de «impacto».',
            ],
          },
          {
            t: 'nota',
            x: 'Esta escalera es la fuente de la observación más repetida en sustentaciones: usar el lenguaje del nivel explicativo («el efecto de», «el impacto de») con un diseño correlacional. La correlación no autoriza esa afirmación, por alta que sea.',
          },
        ],
      },
      {
        id: 'cualitativo',
        h2: 'Cuándo el enfoque cualitativo es el correcto',
        bloques: [
          {
            t: 'p',
            x: 'Cuando lo que investigas es un fenómeno poco documentado, una experiencia vivida, un proceso social o el significado que un grupo atribuye a algo. También cuando sospechas que las categorías disponibles no capturan bien la realidad que quieres estudiar: un cuestionario solo puede preguntar lo que su autor ya imaginó.',
          },
          {
            t: 'p',
            x: 'Su exigencia metodológica es distinta, no menor. Donde el enfoque cuantitativo pide validez de instrumento y potencia muestral, el cualitativo pide trazabilidad: que se pueda seguir el camino desde el dato bruto hasta la categoría interpretada. De ahí la importancia del registro de campo, la codificación documentada y la saturación como criterio para cerrar la recolección.',
          },
          { t: 'h3', x: 'Diseños frecuentes' },
          {
            t: 'ul',
            x: [
              'Fenomenológico: la esencia de una experiencia vivida.',
              'Estudio de caso: un caso delimitado, en profundidad y en su contexto.',
              'Teoría fundamentada: construir teoría a partir de los datos, con muestreo teórico.',
              'Etnográfico: prácticas y significados de un grupo, con inmersión prolongada.',
              'Análisis documental o de contenido: el corpus son textos, no personas.',
            ],
          },
        ],
      },
      {
        id: 'mixto',
        h2: 'El enfoque mixto no es hacer las dos cosas',
        bloques: [
          {
            t: 'p',
            x: 'Un diseño mixto no se define por incluir datos numéricos y textuales, sino por integrarlos: debe existir un punto del estudio en el que los dos tipos de dato se cruzan y producen una conclusión que ninguno alcanzaría solo. Si al final tu tesis presenta resultados cuantitativos en un capítulo y cualitativos en otro sin que dialoguen, no es un estudio mixto: son dos estudios en el mismo documento.',
          },
          { t: 'h3', x: 'Las tres configuraciones básicas' },
          {
            t: 'ol',
            x: [
              'Secuencial explicativo: primero mides, luego exploras cualitativamente para entender por qué salió lo que salió.',
              'Secuencial exploratorio: primero exploras para construir categorías o un instrumento, luego mides con él.',
              'Concurrente o convergente: recoges ambos tipos de dato en paralelo y los comparas para contrastar o complementar hallazgos.',
            ],
          },
          {
            t: 'p',
            x: 'En el plan de tesis, un diseño mixto obliga a declarar tres cosas que los monométodo no piden: el orden de las fases, el peso de cada una y el punto exacto de integración. Omitir el punto de integración es lo que convierte un mixto en dos estudios yuxtapuestos.',
          },
          {
            t: 'nota',
            x: 'Un diseño mixto cuesta aproximadamente lo que cuestan los dos componentes por separado, y hay que justificarlo por necesidad de la pregunta, no por querer un estudio más completo. Si la pregunta se responde con un solo enfoque, añadir el otro suma trabajo y riesgo sin sumar conocimiento.',
          },
        ],
      },
      {
        id: 'como-elegir',
        h2: 'Cómo decidir en la práctica',
        bloques: [
          {
            t: 'p',
            x: 'Escribe tu pregunta de investigación en una sola frase y examina el verbo y el sustantivo que la gobiernan.',
          },
          {
            t: 'tabla',
            cabecera: ['Si tu pregunta busca…', 'Enfoque indicado'],
            filas: [
              ['Cuánto, cuántos, con qué frecuencia', 'Cuantitativo descriptivo'],
              ['Qué relación o asociación hay entre A y B', 'Cuantitativo correlacional'],
              ['Si A produce un cambio en B', 'Cuantitativo experimental o cuasiexperimental'],
              ['Si dos o más grupos difieren', 'Cuantitativo comparativo'],
              ['Cómo viven o experimentan las personas algo', 'Cualitativo fenomenológico'],
              ['Cómo funciona un proceso en su contexto', 'Cualitativo, estudio de caso'],
              ['Qué explica un resultado cuantitativo que ya tienes', 'Mixto secuencial explicativo'],
              ['Cómo construir un instrumento donde no hay ninguno', 'Mixto secuencial exploratorio'],
            ],
          },
          {
            t: 'p',
            x: 'Si tu pregunta no encaja en ninguna fila, probablemente todavía es un tema y no una pregunta. Ese es el momento de volver a delimitarla, antes de elegir enfoque.',
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Un enfoque es más riguroso que otro?',
        a: 'No. El rigor no depende del enfoque sino de la coherencia entre pregunta, diseño y análisis, y del cumplimiento de los criterios de calidad propios de cada tradición. Un estudio cualitativo con codificación trazable y saturación justificada es más rigueroso que un cuantitativo con una muestra de conveniencia y la prueba estadística elegida después de ver los datos.',
      },
      {
        q: '¿Puedo cambiar de enfoque a mitad de la tesis?',
        a: 'Técnicamente sí, pero implica rehacer buena parte del plan: cambian los objetivos, el diseño, los instrumentos y el análisis, y normalmente requiere autorización formal. Por eso conviene tantear el método a la vez que se delimita el problema, antes de construir el marco teórico.',
      },
      {
        q: '¿Qué tamaño de muestra necesita un estudio cualitativo?',
        a: 'No se fija de antemano por cálculo estadístico, porque no busca inferir a una población. Se cierra por saturación: cuando nuevas entrevistas u observaciones dejan de aportar categorías nuevas. Lo que sí debe justificarse es el criterio de selección de los participantes y por qué son informativos para tu pregunta.',
      },
    ],
    fuentes: [
      {
        texto: 'CONCYTEC — normativa y lineamientos de investigación en el Perú',
        url: 'https://www.gob.pe/concytec',
      },
    ],
    relacionados: [
      { texto: 'Cómo elaborar un plan de tesis paso a paso', href: '/blog/plan-de-tesis-paso-a-paso' },
      { texto: 'Cómo elegir la prueba estadística de tu tesis', href: '/blog/elegir-prueba-estadistica-tesis' },
      { texto: 'Asesoría metodológica de tesis', href: '/tesis' },
    ],
  },

  /* -------------------------------------------------------------------- */
  {
    slug: 'elegir-prueba-estadistica-tesis',
    titulo: 'Cómo elegir la prueba estadística de tu tesis',
    descripcion:
      'Un árbol de decisión para elegir la prueba correcta según el objetivo, el tipo de variable, el número de grupos y los supuestos, con las equivalencias no paramétricas de cada caso.',
    categoria: 'estadistica',
    publicado: '2026-10-19',
    lectura: 12,
    autor: EQUIPO,
    respuestaCorta:
      'La prueba estadística se deduce de cuatro datos, en este orden: qué quieres saber (relacionar, comparar o predecir), el nivel de medición de tus variables, cuántos grupos comparas y si son independientes o emparejados, y si se cumplen los supuestos de la prueba paramétrica. Decidirla antes de recoger los datos es parte de la metodología, no un paso posterior.',
    secciones: [
      {
        id: 'antes',
        h2: 'Las cuatro preguntas previas',
        bloques: [
          {
            t: 'p',
            x: 'No existe una prueba «para tesis de maestría» ni una que sea «la más aceptada». La prueba se deduce del diseño. Responder estas cuatro preguntas deja normalmente una o dos candidatas.',
          },
          {
            t: 'ol',
            x: [
              '¿Qué buscas: describir una relación, comparar grupos, o predecir una variable a partir de otras?',
              '¿Cuál es el nivel de medición de cada variable: nominal, ordinal, de intervalo o de razón?',
              'Si comparas: ¿cuántos grupos, y son independientes (personas distintas) o relacionados (las mismas personas medidas dos veces)?',
              '¿Se cumplen los supuestos de la prueba paramétrica, empezando por la normalidad y la homogeneidad de varianzas?',
            ],
          },
          {
            t: 'nota',
            x: 'El nivel de medición es la pregunta que más se responde mal. Una escala de Likert de un solo ítem es ordinal. Un puntaje total que suma varios ítems de Likert se trata habitualmente como de intervalo, y es una convención aceptada, pero conviene declararla explícitamente en la metodología en lugar de darla por supuesta.',
          },
        ],
      },
      {
        id: 'relacion',
        h2: 'Si tu objetivo es relacionar dos variables',
        bloques: [
          {
            t: 'tabla',
            cabecera: ['Variables', 'Prueba', 'Qué informa'],
            filas: [
              ['Dos cuantitativas, normalidad cumplida', 'r de Pearson', 'Fuerza y dirección de una relación lineal'],
              ['Dos cuantitativas sin normalidad, u ordinales', 'rho de Spearman', 'Relación monótona por rangos'],
              ['Dos ordinales con muchos empates o muestra pequeña', 'tau-b de Kendall', 'Concordancia por pares'],
              ['Dos nominales', 'Chi-cuadrado de independencia', 'Si las variables son independientes'],
              ['Dos nominales, tabla 2×2 con frecuencias esperadas bajas', 'Prueba exacta de Fisher', 'Alternativa cuando el chi-cuadrado no es válido'],
            ],
          },
          {
            t: 'p',
            x: 'Dos precauciones habituales. Primera: el chi-cuadrado solo dice si hay asociación, no su fuerza; para eso se acompaña de V de Cramer o del coeficiente de contingencia. Segunda: una correlación significativa con una muestra grande puede ser trivialmente pequeña, así que el coeficiente debe interpretarse además del valor p.',
          },
        ],
      },
      {
        id: 'comparar',
        h2: 'Si tu objetivo es comparar grupos',
        bloques: [
          {
            t: 'tabla',
            cabecera: ['Grupos', 'Paramétrica', 'No paramétrica equivalente'],
            filas: [
              ['Un grupo contra un valor de referencia', 't de Student para una muestra', 'Prueba de los signos o Wilcoxon'],
              ['Dos grupos independientes', 't de Student para muestras independientes', 'U de Mann-Whitney'],
              ['Dos medidas del mismo grupo', 't de Student para muestras relacionadas', 'Wilcoxon de rangos con signo'],
              ['Tres o más grupos independientes', 'ANOVA de un factor', 'H de Kruskal-Wallis'],
              ['Tres o más medidas del mismo grupo', 'ANOVA de medidas repetidas', 'Prueba de Friedman'],
              ['Dos factores a la vez', 'ANOVA factorial', '—'],
              ['Proporciones en dos grupos independientes', 'Chi-cuadrado de homogeneidad', 'Fisher si las frecuencias son bajas'],
            ],
          },
          {
            t: 'p',
            x: 'Cuando una prueba de tres o más grupos resulta significativa, solo indica que al menos dos grupos difieren, no cuáles. Hay que añadir una comparación post hoc —Tukey, Bonferroni o Dunn según el caso— y reportarla. Omitir el post hoc y concluir qué grupo es mayor es una observación frecuente.',
          },
        ],
      },
      {
        id: 'predecir',
        h2: 'Si tu objetivo es predecir o explicar',
        bloques: [
          {
            t: 'ul',
            x: [
              'Variable dependiente cuantitativa, una predictora: regresión lineal simple.',
              'Variable dependiente cuantitativa, varias predictoras: regresión lineal múltiple.',
              'Variable dependiente dicotómica: regresión logística binaria.',
              'Variable dependiente con más de dos categorías sin orden: regresión logística multinomial.',
              'Variable dependiente ordinal: regresión logística ordinal.',
            ],
          },
          {
            t: 'p',
            x: 'La regresión exige más supuestos que la correlación: linealidad, independencia de los residuos, homocedasticidad, normalidad de los residuos y ausencia de multicolinealidad grave entre predictoras. Conviene reportar su verificación, no solo el R² y los coeficientes.',
          },
          {
            t: 'nota',
            x: 'Una regresión sobre datos transversales explica varianza, no establece causalidad. El verbo «predecir» en estadística es técnico y no equivale a «causar». Mantener esa distinción en la redacción de los resultados evita una observación segura en sustentación.',
          },
        ],
      },
      {
        id: 'supuestos',
        h2: 'Cómo verificar la normalidad sin equivocarse',
        bloques: [
          {
            t: 'p',
            x: 'La normalidad que importa es la de la variable dentro de cada grupo que comparas —o la de los residuos, en regresión—, no la de la muestra entera. Las pruebas habituales son Shapiro-Wilk, recomendada con muestras pequeñas y medianas, y Kolmogórov-Smirnov con corrección de Lilliefors para muestras grandes.',
          },
          {
            t: 'p',
            x: 'Hay un efecto que conviene conocer: con muestras grandes, estas pruebas detectan desviaciones mínimas y rechazan la normalidad aunque la distribución sea prácticamente simétrica. Por eso se complementan con la inspección del histograma, el gráfico Q-Q y los valores de asimetría y curtosis, en lugar de decidir solo por el valor p.',
          },
          { t: 'h3', x: 'Qué hacer si no se cumple' },
          {
            t: 'ul',
            x: [
              'Usar la prueba no paramétrica equivalente. Es la opción más limpia y la más fácil de defender.',
              'Transformar la variable (logarítmica, raíz cuadrada) declarando la transformación y volviendo a interpretar en la escala transformada.',
              'Mantener la prueba paramétrica solo si la literatura metodológica la respalda como robusta para tu caso, citando esa fuente.',
            ],
          },
        ],
      },
      {
        id: 'reportar',
        h2: 'Qué reportar de cada prueba',
        bloques: [
          {
            t: 'p',
            x: 'Un valor p solo no es un resultado. Para cada prueba conviene informar el estadístico y sus grados de libertad, el valor p exacto, el tamaño del efecto y el intervalo de confianza cuando corresponda. El tamaño del efecto es lo que permite decir si la diferencia importa, más allá de si es estadísticamente detectable.',
          },
          {
            t: 'tabla',
            cabecera: ['Prueba', 'Tamaño del efecto habitual'],
            filas: [
              ['t de Student', 'd de Cohen'],
              ['ANOVA', 'eta cuadrado parcial'],
              ['Correlación', 'el propio coeficiente r o rho'],
              ['Chi-cuadrado', 'V de Cramer o phi'],
              ['U de Mann-Whitney', 'r a partir de z, o delta de Cliff'],
              ['Regresión', 'R² y R² ajustado'],
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿SPSS elige la prueba por mí?',
        a: 'No. SPSS, R, Jamovi o Stata ejecutan la prueba que les indiques y no comprueban si corresponde a tu diseño. La elección es una decisión metodológica que tienes que poder justificar, y es exactamente lo que suele preguntar un jurado.',
      },
      {
        q: '¿Qué pasa si aplico una prueba paramétrica sin cumplir la normalidad?',
        a: 'El riesgo es que el valor p deje de ser fiable, sobre todo con muestras pequeñas o grupos desbalanceados. Puedes llegar a una conclusión que no se sostiene. Lo defendible es usar la equivalente no paramétrica, o justificar con literatura metodológica por qué la prueba es robusta en tu caso concreto.',
      },
      {
        q: '¿Puedo decidir la prueba después de ver los datos?',
        a: 'La verificación de supuestos se hace necesariamente con los datos en la mano, y eso es correcto. Lo que no es defendible es elegir el objetivo o la prueba según qué resultado sale mejor. Por eso el plan de análisis se declara en la metodología antes de recoger datos, y los ajustes posteriores se documentan con su motivo.',
      },
      {
        q: '¿Qué significa exactamente p < 0,05?',
        a: 'Que, si no existiera el efecto que estudias, la probabilidad de observar un resultado al menos tan extremo como el tuyo sería inferior al 5 %. No significa que haya un 95 % de probabilidad de que tu hipótesis sea cierta, ni que el efecto sea grande o importante. Esa es la razón por la que se reporta el tamaño del efecto junto al valor p.',
      },
    ],
    relacionados: [
      { texto: 'Diferencias entre enfoque cuantitativo, cualitativo y mixto', href: '/blog/enfoque-cuantitativo-cualitativo-mixto' },
      { texto: 'Análisis estadístico e interpretación de resultados', href: '/investigacion-academica' },
      { texto: 'Asesoría de tesis', href: '/tesis' },
    ],
  },

  /* -------------------------------------------------------------------- */
  {
    slug: 'detectar-revistas-depredadoras',
    titulo: 'Cómo detectar una revista depredadora antes de enviar tu artículo',
    descripcion:
      'Las señales concretas de una revista depredadora, dónde verificar la indización real de una publicación y qué hacer si ya enviaste el manuscrito.',
    categoria: 'publicacion',
    publicado: '2026-10-19',
    lectura: 9,
    autor: EQUIPO,
    respuestaCorta:
      'Una revista depredadora cobra por publicar sin prestar el servicio editorial que anuncia: no hay revisión por pares real, el comité editorial no es verificable y la indización que declara es falsa o irrelevante. Las tres comprobaciones que descartan a la mayoría son: buscar la revista en DOAJ y en el directorio de la base que dice indexarla, verificar a dos o tres miembros de su comité editorial, y desconfiar de cualquier promesa de publicación en días.',
    secciones: [
      {
        id: 'que-es',
        h2: 'Qué es exactamente una revista depredadora',
        bloques: [
          {
            t: 'p',
            x: 'No es lo mismo que una revista de acceso abierto. En el modelo de acceso abierto legítimo, el autor o su institución pueden pagar un cargo por procesamiento de artículo (APC) y a cambio reciben un servicio editorial real: revisión por pares, edición, maquetación y preservación. Una revista depredadora cobra ese cargo y no presta el servicio.',
          },
          {
            t: 'p',
            x: 'El daño no es solo económico. Un artículo publicado en una revista depredadora suele no contar para concursos, becas ni evaluaciones docentes; queda asociado permanentemente a tu nombre; y, al no estar correctamente indexado ni preservado, puede desaparecer de la web sin dejar rastro recuperable. Además, retirarlo para publicarlo en otro sitio es difícil: muchas de estas revistas exigen pagos por retractación o simplemente no responden.',
          },
        ],
      },
      {
        id: 'senales',
        h2: 'Las señales de alarma',
        bloques: [
          { t: 'h3', x: 'En cómo te contactan' },
          {
            t: 'ul',
            x: [
              'Correo no solicitado que te invita a publicar, a menudo con tu nombre mal escrito o con el tema equivocado.',
              'Elogios genéricos a un artículo tuyo anterior que cualquiera podría escribir sin haberlo leído.',
              'Invitación a formar parte del comité editorial sin conocer tu trayectoria.',
              'Urgencia: plazos de un número especial que cierra en días.',
            ],
          },
          { t: 'h3', x: 'En los plazos y el proceso' },
          {
            t: 'ul',
            x: [
              'Promesa de publicación en días o pocas semanas. Una revisión por pares seria rara vez baja de dos meses.',
              'Aceptación sin observaciones, o con observaciones puramente formales.',
              'Ausencia de información sobre el tipo de revisión (ciega, doble ciega) y sus etapas.',
              'No se identifica al editor responsable ni hay forma de contactarlo.',
            ],
          },
          { t: 'h3', x: 'En los cobros' },
          {
            t: 'ul',
            x: [
              'El cargo aparece después de la aceptación y no estaba declarado en el sitio.',
              'El importe se comunica por correo, no figura públicamente.',
              'Se piden pagos a cuentas personales o por canales informales.',
              'Hay cargos adicionales por conceptos opacos: «revisión urgente», «certificado de aceptación».',
            ],
          },
          { t: 'h3', x: 'En el sitio web y los metadatos' },
          {
            t: 'ul',
            x: [
              'Sello de «factor de impacto» de un proveedor que no es Clarivate ni Scopus, con nombres imitativos.',
              'Alcance temático desmesurado: una sola revista que publica medicina, ingeniería, derecho y educación.',
              'ISSN ausente, o que no se corresponde al verificarlo en el portal del ISSN.',
              'Artículos publicados con errores de formato, idioma deficiente o sin DOI.',
              'Domicilio editorial impreciso, o que no coincide con el país que declara.',
            ],
          },
        ],
      },
      {
        id: 'verificar',
        h2: 'Las tres verificaciones que hay que hacer',
        bloques: [
          {
            t: 'ol',
            x: [
              'Comprueba la indización en la fuente, no en la revista. Si dice estar en Scopus, búscala en la lista de títulos de Scopus; si dice estar en Web of Science, en el Master Journal List de Clarivate; si es de acceso abierto, en DOAJ. Que la revista muestre un logo no prueba nada: hay que encontrarla en el directorio del indexador.',
              'Verifica dos o tres miembros del comité editorial. Busca sus nombres por separado: ¿existen, trabajan donde dice la revista, mencionan esa revista en su perfil institucional? Los comités inventados son la señal más difícil de falsificar y la más fácil de comprobar.',
              'Revisa tres artículos ya publicados. ¿Tienen DOI que resuelve? ¿La revisión se nota en la calidad del texto? ¿Las referencias son reales? Un número lleno de artículos sin editar es concluyente.',
            ],
          },
          {
            t: 'nota',
            x: 'En el Perú, si el artículo se destina a una evaluación de CONCYTEC o a un requisito institucional, conviene revisar además los criterios vigentes de la convocatoria concreta: lo que cuenta como publicación válida lo define esa norma, y no siempre coincide con estar «indexado» en términos generales.',
          },
        ],
      },
      {
        id: 'elegir-bien',
        h2: 'Cómo elegir bien en positivo',
        bloques: [
          {
            t: 'p',
            x: 'La forma más eficaz de no caer en una revista depredadora es no buscar revista al final. Se selecciona antes de escribir la versión definitiva, porque el alcance y las normas de la revista condicionan la extensión, la estructura y el estilo del manuscrito.',
          },
          {
            t: 'ol',
            x: [
              'Parte de las revistas que ya citas. Si tu marco teórico se apoya en artículos de tres revistas, esas son candidatas naturales: publican tu conversación.',
              'Lee el alcance declarado y comprueba que tu estudio encaja. El rechazo por «fuera de alcance» es el más común y el más evitable.',
              'Revisa los últimos dos números. Si no hay ningún artículo con un diseño parecido al tuyo, probablemente no es la revista.',
              'Confirma idioma, extensión, estilo de citación y si exige datos abiertos o registro previo.',
              'Comprueba el APC antes de enviar, y si existe exención para autores de ciertos países o instituciones.',
            ],
          },
        ],
      },
      {
        id: 'ya-envie',
        h2: 'Si ya enviaste el manuscrito',
        bloques: [
          {
            t: 'ul',
            x: [
              'Si todavía no está publicado y no has pagado: retira el envío por escrito y guarda la comunicación. No pagues ningún cargo por retirarlo.',
              'Si ya está publicado: pide la retractación formalmente y por escrito, y documenta todo el intercambio. Puede que no respondan.',
              'Consulta a la oficina de investigación de tu universidad antes de enviarlo a otra revista. Publicar lo mismo dos veces es una falta ética grave, y la situación necesita quedar documentada.',
              'No vuelvas a enviar el mismo texto a otra revista mientras siga publicado en la primera sin haber resuelto la situación.',
            ],
          },
        ],
      },
    ],
    faq: [
      {
        q: '¿Toda revista que cobra es depredadora?',
        a: 'No. El cargo por procesamiento de artículo es un modelo legítimo y habitual en acceso abierto: sostiene la edición cuando el lector no paga. Lo que distingue a una revista depredadora no es que cobre, sino que cobre sin prestar el servicio editorial que anuncia, y que declare una indización que no tiene.',
      },
      {
        q: '¿Existe una lista oficial de revistas depredadoras?',
        a: 'No hay un listado oficial único y las listas no institucionales que circulan están desactualizadas o son discutidas. El enfoque práctico es el inverso: en lugar de buscar la revista en una lista negra, verifícala en positivo en los directorios de indización y con la comprobación del comité editorial. La iniciativa Think. Check. Submit. ofrece una lista de comprobación pensada para esto.',
      },
      {
        q: '¿Un factor de impacto alto garantiza que la revista es legítima?',
        a: 'No, porque existen proveedores que venden métricas con nombres parecidos a los reconocidos. El factor de impacto propiamente dicho lo publica Clarivate en el Journal Citation Reports, y Scopus usa otras métricas como CiteScore o SJR. Si el sello proviene de otra entidad, lo relevante es verificar la indización en la base, no la métrica.',
      },
      {
        q: '¿Qué pasa si mi universidad me pide publicar rápido?',
        a: 'La presión de plazos es precisamente el factor que explotan estas revistas. Si el requisito es un plazo corto, conviene hablarlo con la oficina de investigación y evaluar alternativas legítimas, como revistas con tiempos de revisión publicados y más breves, o un repositorio institucional como preprint. Una publicación que luego no cuenta no resuelve el requisito.',
      },
    ],
    fuentes: [
      { texto: 'Think. Check. Submit. — lista de comprobación para elegir revista', url: 'https://thinkchecksubmit.org/' },
      { texto: 'Directory of Open Access Journals (DOAJ)', url: 'https://doaj.org/' },
      { texto: 'Committee on Publication Ethics (COPE)', url: 'https://publicationethics.org/' },
      { texto: 'Portal internacional del ISSN', url: 'https://portal.issn.org/' },
      { texto: 'CONCYTEC — Perú', url: 'https://www.gob.pe/concytec' },
    ],
    relacionados: [
      { texto: 'Asesoría en artículos científicos y publicación', href: '/investigacion-academica' },
      { texto: 'Cómo elaborar un plan de tesis paso a paso', href: '/blog/plan-de-tesis-paso-a-paso' },
    ],
  },
]

/* ====================================================================== */
/* Utilidades                                                             */
/* ====================================================================== */

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug)
}

/** Ordenados del más reciente al más antiguo. */
export const postsOrdenados = [...posts].sort((a, b) =>
  (b.actualizado ?? b.publicado).localeCompare(a.actualizado ?? a.publicado),
)

export function formatoFecha(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString('es-PE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/**
 * Temas con artículo previsto pero no escrito. Se muestran como agenda, sin
 * enlace, para no generar enlaces rotos ni prometer contenido inexistente.
 */
export const agenda: { categoria: Categoria; titulo: string; texto: string }[] = [
  {
    categoria: 'tesis',
    titulo: 'Cómo responder las observaciones de un asesor o jurado',
    texto: 'Cómo leer una observación para entender qué pide realmente, responder punto por punto de forma trazable y cuándo conviene sustentar tu decisión en lugar de cambiarla.',
  },
  {
    categoria: 'metodologia',
    titulo: 'Cómo formular el problema y los objetivos de investigación',
    texto: 'El recorrido de tema a pregunta investigable, y la correspondencia que un jurado espera encontrar entre problema, objetivos, hipótesis y resultados.',
  },
  {
    categoria: 'articulos',
    titulo: 'Cómo estructurar un artículo científico: la estructura IMRyD',
    texto: 'Qué va en introducción, métodos, resultados y discusión, y el error más común: una discusión que repite los resultados en lugar de interpretarlos.',
  },
  {
    categoria: 'articulos',
    titulo: 'De la tesis al artículo: qué se recorta y qué se reescribe',
    texto: 'Una tesis se escribe para un jurado y un artículo para una comunidad científica. Cambian la extensión, la estructura y sobre todo la discusión.',
  },
  {
    categoria: 'publicacion',
    titulo: 'Cómo elegir la revista científica adecuada',
    texto: 'Criterios de alcance, indización y tiempos de revisión, y por qué la revista se elige antes de escribir la versión final del manuscrito.',
  },
  {
    categoria: 'estadistica',
    titulo: 'Validación de instrumentos: juicio de expertos y confiabilidad',
    texto: 'Qué acredita la validez de contenido, cómo se organiza un juicio de expertos y qué informa realmente un alfa de Cronbach.',
  },
  {
    categoria: 'citacion',
    titulo: 'Normas APA 7: los casos que más dudas generan',
    texto: 'Citas de fuentes sin autor, documentos institucionales, leyes, tesis y material audiovisual, que es donde se concentran los errores.',
  },
]
