// protocolo-datos.js — contenido del constructor del protocolo (ruta de Sampieri).
// Tres rutas: cuantitativa, cualitativa y mixta. Cada paso tiene puntos de dos tipos:
//   · ubica   → el alumno lee, ve un ejemplo y contesta una pregunta de comprobación.
//   · escribe → el alumno construye una parte de su protocolo (campos con ejemplo guía).
// Otros tipos: elige (opción + justificación), objetivo (armador por piezas),
// pregunta (con revisión al instante), referencias, variables, items, enfoque.
// Los ejemplos guía están por carrera (programacion / gastronomia) y usan OTRO caso
// distinto del que trabaja el alumno, para que no se copien.
// Basado en Hernández Sampieri, Fernández y Baptista, Metodología de la investigación.

const E = (programacion, gastronomia) => ({ programacion, gastronomia });

// ---------------------------------------------------------------- verbos
export const ALCANCES = {
  exploratorio: { nombre: 'Exploratorio', corto: 'Explorar algo poco estudiado', desc: 'Se usa cuando el tema casi no se ha investigado o se ve desde un ángulo nuevo. Prepara el terreno para estudios más profundos.', verbos: ['explorar', 'identificar', 'indagar', 'detectar', 'reconocer'] },
  descriptivo: { nombre: 'Descriptivo', corto: 'Describir cómo es o cómo se presenta', desc: 'Busca especificar características, perfiles o tendencias de un grupo o fenómeno: cuánto, cuántos, cómo es.', verbos: ['describir', 'caracterizar', 'determinar', 'cuantificar', 'medir', 'comparar'] },
  correlacional: { nombre: 'Correlacional', corto: 'Ver si dos o más cosas se relacionan', desc: 'Conoce la relación o el grado de asociación entre dos o más variables, sin decir todavía cuál causa a cuál.', verbos: ['relacionar', 'asociar', 'correlacionar', 'analizar la relación entre', 'establecer la relación entre'] },
  explicativo: { nombre: 'Explicativo', corto: 'Explicar por qué ocurre (causas)', desc: 'Va más allá: busca las causas de los fenómenos y por qué se relacionan las variables. Suele necesitar un experimento.', verbos: ['explicar', 'determinar el efecto de', 'evaluar el efecto de', 'demostrar', 'comprobar'] },
};
export const VERBOS_CUALI = ['comprender', 'interpretar', 'explorar', 'describir', 'analizar', 'reconstruir', 'develar'];
export const VERBOS_DEBILES = {
  conocer: 'es débil: no dice qué vas a hacer ni cómo se comprueba. Cámbialo por uno que se pueda verificar, como describir o identificar.',
  saber: 'es débil: no se puede comprobar al final. Prueba con determinar o identificar.',
  entender: 'es débil en la ruta cuantitativa. Si tu estudio es cualitativo, usa comprender o interpretar; si es cuantitativo, describir o analizar la relación.',
  aprender: 'describe lo que te pasa a ti, no lo que hace la investigación. Elige un verbo de tu alcance.',
  ver: 'es demasiado vago. Elige un verbo de tu alcance, como identificar o describir.',
  estudiar: 'es vago: toda investigación estudia algo. Di qué harás: describir, relacionar, explicar…',
  investigar: 'es vago: ya estás investigando. Di qué harás exactamente con tu tema.',
};
export const VERBOS_INTERVENCION = {
  mejorar: 'es de intervención: mejorar algo es lo que harías DESPUÉS de investigar. Tu objetivo de investigación es conocer el problema; por ejemplo, describir o identificar sus causas.',
  fomentar: 'es de intervención (un programa o una campaña), no de investigación. Pregúntate qué necesitas averiguar primero.',
  promover: 'es de intervención. La investigación averigua; la promoción es otro proyecto.',
  concientizar: 'es de intervención. Mejor investiga, por ejemplo, el nivel de conocimiento o las actitudes del grupo.',
  lograr: 'promete un resultado que no depende de la investigación. Di qué vas a medir u observar.',
  implementar: 'es de intervención. Si quieres saber si algo funciona, el objetivo sería evaluar su efecto.',
  desarrollar: 'suena a proyecto técnico (hacer un sistema, una receta, un producto), no a investigación. Puedes investigar la necesidad antes de hacerlo, o evaluar el producto después.',
  crear: 'suena a proyecto técnico, no a investigación. Puedes investigar la necesidad o evaluar el resultado.',
  diseñar: 'suena a proyecto técnico. En investigación diseñas el estudio, no el producto: di qué vas a averiguar.',
  elaborar: 'suena a producto, no a investigación. Di qué vas a averiguar.',
};

// ---------------------------------------------------------------- enfoque
export const PREGUNTAS_ENFOQUE = [
  { q: '¿Qué te interesa más de tu tema?', ops: [['cuanti', 'Saber cuánto, cuántos o qué tan frecuente es'], ['cuali', 'Entender cómo lo viven y qué significa para las personas'], ['mixta', 'Las dos cosas: medirlo y entenderlo']] },
  { q: '¿Cómo te imaginas obteniendo la información?', ops: [['cuanti', 'Con encuestas o mediciones a muchas personas o casos'], ['cuali', 'Platicando a fondo u observando a pocas personas'], ['mixta', 'Primero una cosa y luego la otra']] },
  { q: '¿Cómo te gustaría presentar tus resultados?', ops: [['cuanti', 'Con números, porcentajes y gráficas'], ['cuali', 'Con relatos, citas y categorías'], ['mixta', 'Con números y también con testimonios']] },
  { q: '¿Tienes una idea previa que quieras poner a prueba?', ops: [['cuanti', 'Sí, sospecho algo y quiero comprobarlo'], ['cuali', 'No, quiero descubrir qué pasa sin ideas previas'], ['mixta', 'Algo sospecho, pero quiero escuchar a las personas']] },
  { q: '¿Cuánto tiempo y acceso tienes?', ops: [['cuanti', 'Puedo llegar a muchas personas con un formulario'], ['cuali', 'Tengo acceso cercano a pocas personas o a un lugar'], ['mixta', 'Tengo tiempo y acceso para hacer las dos cosas']] },
];
export const ENFOQUES = {
  cuanti: { nombre: 'Cuantitativo', color: '#2F6FD1', desc: 'Mide y cuenta. Usa datos numéricos y estadística para describir, relacionar o explicar, y pone a prueba hipótesis. Su proceso es secuencial: un paso tras otro.' },
  cuali: { nombre: 'Cualitativo', color: '#2E7D4F', desc: 'Comprende e interpreta. Recoge experiencias, significados y puntos de vista con entrevistas, observación o documentos. Su proceso es flexible y va y vuelve entre la recolección y el análisis.' },
  mixta: { nombre: 'Mixto', color: '#8E44AD', desc: 'Combina los dos: mide y también comprende, e integra ambos resultados para tener una visión más completa. Pide más tiempo y trabajo.' },
};

// ---------------------------------------------------------------- piezas comunes
const IDEA = {
  id: 'idea', titulo: 'La idea', num: 1,
  intro: 'Toda investigación empieza con una idea. Las ideas salen de la experiencia, de lo que lees, de un problema que ves en tu trabajo o en tu comunidad. Al principio casi siempre son vagas; en este paso las vas a volver precisas.',
  puntos: [
    { id: 'idea-fuentes', tipo: 'ubica', titulo: 'De dónde salen las ideas',
      explica: 'Una idea de investigación puede salir de **experiencias propias**, de **materiales escritos** (artículos, libros, noticias), de **conversaciones**, de **la observación** de lo que pasa a tu alrededor o de **otras investigaciones**. Lo importante no es de dónde salga, sino que sea **novedosa** (no repita exactamente lo que ya se sabe) y que se pueda **investigar** con tus recursos.',
      check: { q: '¿Qué hace que una idea sirva para investigar?', ops: ['Que sea muy amplia, para que haya mucho de qué hablar', 'Que aporte algo nuevo y se pueda investigar con los recursos que tengo', 'Que nadie la haya mencionado nunca en ningún lado'], ok: 1, porque: 'Una buena idea aporta algo y es viable. Que sea amplia la vuelve difícil de investigar, y no es necesario que nadie la haya mencionado: basta con que la veas desde un ángulo útil.' } },
    { id: 'idea-tema', tipo: 'escribe', titulo: 'Tu idea inicial',
      explica: 'Escribe tu idea como te salga, sin miedo. Luego la vas a **acotar**: un tema bien acotado dice **qué**, **en quiénes** y **dónde**. Entre más concreto, más fácil será todo lo que sigue.',
      campos: [
        { id: 'ideaInicial', etq: '¿Qué te gustaría investigar? Escríbelo con tus palabras', min: 8, ej: E('Me interesa la seguridad informática en los negocios pequeños, porque veo que casi nadie cuida sus contraseñas.', 'Me llama la atención cuánta comida se tira en las cocinas de los restaurantes.') },
        { id: 'origen', etq: '¿De dónde salió tu idea?', min: 6, ej: E('De mi trabajo de medio tiempo en una tienda: la contraseña de la computadora está pegada en el monitor.', 'De mis prácticas en un restaurante: al cierre se tiraban charolas completas de guarniciones.') },
        { id: 'temaAcotado', etq: 'Tu tema acotado: qué, en quiénes y dónde', min: 8, ej: E('Hábitos de uso de contraseñas en empleados de pequeñas empresas de la ciudad de Campeche.', 'El desperdicio de alimentos en las cocinas de restaurantes del centro histórico de Campeche.') },
      ] },
    { id: 'idea-antecedentes', tipo: 'escribe', titulo: '¿Ya se ha investigado?',
      explica: 'Antes de seguir, busca si alguien ya investigó algo parecido. Revisa **dos estudios o artículos** sobre tu tema en fuentes confiables (Google Académico, Redalyc, Scielo, repositorios de universidades). No buscas copiar, sino saber **qué ya se sabe** y **qué falta**.',
      campos: [
        { id: 'antecedente1', etq: 'Antecedente uno: quién lo hizo, qué encontró', min: 12, ej: E('Un estudio en universidades de Colombia encontró que la mayoría de los estudiantes reutiliza la misma contraseña en varias cuentas.', 'Un estudio en hoteles de Quintana Roo encontró que el bufé genera la mayor parte del desperdicio de comida.') },
        { id: 'antecedente2', etq: 'Antecedente dos: quién lo hizo, qué encontró', min: 12, ej: E('Un informe de una empresa de seguridad reporta que las pequeñas empresas son el blanco más frecuente de robo de contraseñas.', 'Un artículo de la FAO estima cuánta comida se pierde en el mundo en la etapa de servicio de alimentos.') },
        { id: 'queFalta', etq: '¿Qué no se ha estudiado todavía, o no en tu lugar?', min: 8, ej: E('No encontré estudios en empresas pequeñas de Campeche.', 'No encontré datos de restaurantes de Campeche ni de qué platillos se desperdician más.') },
      ] },
  ],
};

const ENFOQUE = {
  id: 'enfoque', titulo: 'Elige tu enfoque', num: null, tipoPaso: 'enfoque',
  intro: 'Con tu idea ya acotada, toca decidir el camino. Contesta el cuestionario: la plataforma te propone un enfoque, pero tú decides. Según lo que elijas, cambia tu ruta de pasos.',
  puntos: [
    { id: 'enfoque-que', tipo: 'ubica', titulo: 'Los tres enfoques',
      explica: 'El enfoque **cuantitativo** mide y usa estadística; sigue un proceso secuencial y prueba hipótesis. El enfoque **cualitativo** busca comprender experiencias y significados; es flexible y va y vuelve entre recoger y analizar. El enfoque **mixto** combina los dos y los integra. Ninguno es mejor que otro: depende de tu pregunta.',
      check: { q: 'Si quieres saber qué porcentaje de personas hace algo, ¿qué enfoque encaja mejor?', ops: ['Cuantitativo', 'Cualitativo', 'Ninguno de los dos'], ok: 0, porque: 'Porcentajes y frecuencias son números: eso es medir, y medir es propio del enfoque cuantitativo.' } },
    { id: 'enfoque-decide', tipo: 'enfoque', titulo: 'Tu decisión',
      explica: 'Contesta las cinco preguntas pensando en **tu** tema. Al final verás la sugerencia y elegirás tu enfoque. Escribe por qué lo elegiste: esa razón te va a servir para justificar tu método.',
      campo: { id: 'porqueEnfoque', etq: '¿Por qué elegiste este enfoque para tu tema?', min: 10, ej: E('Elegí el enfoque cuantitativo porque quiero saber qué porcentaje de empleados reutiliza contraseñas y si eso depende de la capacitación que recibieron.', 'Elegí el enfoque cualitativo porque quiero entender cómo deciden los cocineros qué hacer con los sobrantes, y eso se entiende platicando con ellos.') } },
  ],
};

const REF_PUNTO = (id, titulo, explica) => ({ id, tipo: 'referencias', titulo, explica, min: 3 });
const JUSTIFICACION = (id) => ({ id, tipo: 'escribe', titulo: 'Justificación',
  explica: 'Justificar es explicar **por qué vale la pena** tu estudio. Sampieri propone cinco criterios: **conveniencia** (para qué sirve), **relevancia social** (a quién beneficia), **implicaciones prácticas** (qué problema ayuda a resolver), **valor teórico** (qué se aprende o qué vacío llena) y **utilidad metodológica** (si aporta un instrumento o una forma nueva de estudiar el tema). No necesitas los cinco; usa al menos dos.',
  check: { q: '«Mi estudio ayudará a que los negocios decidan qué capacitación dar». ¿Qué criterio es?', ops: ['Valor teórico', 'Implicaciones prácticas', 'Utilidad metodológica'], ok: 1, porque: 'Ayudar a resolver un problema real o a tomar decisiones es una implicación práctica.' },
  campos: [
    { id: 'justificacion', etq: 'Tu justificación: por qué y para quién es importante', min: 40, largo: true, ej: E('Este estudio es conveniente porque las pequeñas empresas manejan datos de clientes y pagos, y una contraseña débil las expone a fraudes. Tiene relevancia social porque beneficia a dueños y clientes. Sus implicaciones prácticas son claras: los resultados servirán para diseñar capacitaciones a la medida. Además, no hay datos de este tipo en Campeche.', 'El desperdicio de alimentos afecta las ganancias del restaurante y el ambiente. Conocer cuánto y qué se desperdicia ayudará a los chefs a planear mejor sus compras y porciones, lo que tiene implicaciones prácticas inmediatas. También aporta datos locales que hoy no existen.') },
  ] });
const VIABILIDAD = (id) => ({ id, tipo: 'escribe', titulo: 'Viabilidad',
  explica: 'Una investigación es **viable** si la puedes hacer con el **tiempo**, el **dinero**, el **acceso** a las personas o lugares y los **conocimientos** que tienes. También piensa en lo **ético**: nadie debe salir perjudicado por participar.',
  campos: [
    { id: 'viabilidad', etq: '¿Con qué cuentas para hacerlo? Tiempo, acceso, recursos y cuidado ético', min: 25, largo: true, ej: E('Cuento con cuatro semanas. Tengo acceso a doce negocios por medio de mi trabajo y de conocidos. El cuestionario será en línea y gratuito. Pediré permiso a cada dueño y las respuestas serán anónimas.', 'Tengo tres semanas. El chef del restaurante donde hice prácticas me dio permiso de registrar los sobrantes al cierre. Solo necesito una báscula y una hoja de registro. No publicaré el nombre del restaurante.') },
  ] });

// ---------------------------------------------------------------- ruta cuantitativa
const CUANTI = [
  IDEA, ENFOQUE,
  { id: 'q2', num: 2, titulo: 'Planteamiento del problema',
    intro: 'Plantear el problema es afinar tu idea hasta convertirla en algo que se pueda investigar. Tiene cinco partes: objetivos, preguntas, justificación, viabilidad y deficiencias en el conocimiento. Aquí se decide casi todo lo demás.',
    puntos: [
      { id: 'q2-que', tipo: 'ubica', titulo: 'Qué es plantear el problema',
        explica: 'En el enfoque cuantitativo, el planteamiento debe ser **claro y sin ambigüedad**, expresar una **relación entre conceptos o variables** (cuando aplica), poder **comprobarse con datos** y no tener juicios morales. Por ejemplo, «¿Es malo usar el celular en clase?» no se puede investigar así; «¿Cuántas horas al día usan el celular los estudiantes en clase?» sí.',
        check: { q: '¿Cuál planteamiento se puede investigar cuantitativamente?', ops: ['¿Es correcto que la gente tire comida?', '¿Qué cantidad de alimentos se desecha por día en las cocinas de tres restaurantes?', '¿Por qué la gente es irresponsable?'], ok: 1, porque: 'Se puede medir (cantidad por día) y no lleva juicios de valor como «correcto» o «irresponsable».' } },
      { id: 'q2-alcance', tipo: 'alcanceTentativo', titulo: 'Tu alcance tentativo',
        explica: 'Para escribir tu objetivo necesitas saber, al menos de forma tentativa, **hasta dónde quieres llegar**: ¿explorar, describir, relacionar o explicar? Contesta y la plataforma te mostrará los verbos que te sirven. En el paso cuatro lo vas a confirmar.' },
      { id: 'q2-objetivo', tipo: 'objetivo', titulo: 'Objetivo general',
        explica: 'El objetivo general dice **qué vas a lograr con la investigación**. Empieza con un **verbo en infinitivo** (terminado en ar, er, ir) que corresponda a tu alcance, y dice **qué**, **en quiénes**, **dónde** y **cuándo**. Ármalo por piezas.' },
      { id: 'q2-especificos', tipo: 'escribe', titulo: 'Objetivos específicos',
        explica: 'Los objetivos específicos son los **pasos** para lograr el general. Cada uno empieza con un verbo en infinitivo y se enfoca en **una sola cosa**. Juntos deben cubrir todo el objetivo general. Normalmente son de dos a cuatro.',
        campos: [
          { id: 'especifico1', etq: 'Objetivo específico uno', min: 6, ej: E('Identificar cuántos empleados reutilizan la misma contraseña en varias cuentas.', 'Cuantificar los kilos de alimento que se desechan al cierre en cada cocina.') },
          { id: 'especifico2', etq: 'Objetivo específico dos', min: 6, ej: E('Describir con qué frecuencia cambian sus contraseñas.', 'Identificar qué tipo de alimento se desecha más: guarniciones, proteínas o panadería.') },
          { id: 'especifico3', etq: 'Objetivo específico tres (opcional)', min: 0, ej: E('Comparar los hábitos entre empleados con y sin capacitación.', 'Comparar el desperdicio entre días de semana y fines de semana.') },
        ] },
      { id: 'q2-preguntas', tipo: 'pregunta', titulo: 'Preguntas de investigación',
        explica: 'Cada objetivo se convierte en una pregunta. La pregunta general corresponde al objetivo general. Una buena pregunta está entre signos de interrogación, es **abierta** (no se contesta con sí o no), es **clara** y se puede **contestar con datos**.' },
      JUSTIFICACION('q2-justificacion'),
      VIABILIDAD('q2-viabilidad'),
      { id: 'q2-deficiencias', tipo: 'escribe', titulo: 'Deficiencias en el conocimiento',
        explica: 'Aquí dices **qué falta** en lo que ya se sabe del tema y cómo tu estudio ayuda a llenar ese hueco. Retoma lo que encontraste en los antecedentes del paso uno.',
        campos: [
          { id: 'deficiencias', etq: '¿Qué hueco hay en lo que se sabe y cómo lo llena tu estudio?', min: 20, largo: true, ej: E('Los estudios que encontré son de universidades y de empresas grandes. No hay datos de pequeñas empresas de Campeche, donde muchas veces no hay un área de sistemas. Este estudio aporta ese dato local.', 'Los datos que existen son nacionales o de hoteles con bufé. No se sabe cuánto ni qué desperdician los restaurantes de servicio a la carta en Campeche.') },
        ] },
    ] },
  { id: 'q3', num: 3, titulo: 'Marco teórico',
    intro: 'El marco teórico es lo que ya se sabe de tu tema: teorías, conceptos e investigaciones anteriores. Sirve para no repetir errores, para orientar tu estudio y para interpretar después tus resultados.',
    puntos: [
      { id: 'q3-que', tipo: 'ubica', titulo: 'Para qué sirve',
        explica: 'El marco teórico **ayuda a prevenir errores** de otros estudios, **orienta** cómo hacer el tuyo, **amplía** tu horizonte, **inspira hipótesis** y te da un marco para **interpretar** tus resultados. Se construye en dos etapas: **revisar la literatura** (buscar, elegir y leer fuentes confiables) y **construir el marco** (organizar lo que encontraste por temas).',
        check: { q: '¿Qué NO es una función del marco teórico?', ops: ['Orientar cómo hacer el estudio', 'Ayudar a interpretar los resultados', 'Reemplazar la recolección de datos'], ok: 2, porque: 'El marco teórico acompaña al estudio, pero no lo sustituye: los datos los tienes que recoger tú.' } },
      REF_PUNTO('q3-literatura', 'Revisión de la literatura', 'Registra al menos **tres fuentes confiables**: artículos de revistas científicas, libros académicos, tesis o informes de organismos oficiales. Evita blogs y páginas sin autor. La plataforma arma la referencia en formato APA siete con los datos que escribas.'),
      { id: 'q3-construccion', tipo: 'escribe', titulo: 'Construcción del marco',
        explica: 'Organiza lo que leíste en **temas**, de lo general a lo particular, como si fuera el índice de tu marco. Luego escribe un párrafo que **defina el concepto central** de tu estudio, citando a uno de tus autores con el formato (Apellido, año).',
        campos: [
          { id: 'indiceMarco', etq: 'Índice de tu marco: tres a cinco temas, uno por renglón', min: 8, largo: true, ej: E('1. Seguridad de la información\n2. Contraseñas y autenticación\n3. Factores humanos en la seguridad\n4. Seguridad informática en pequeñas empresas', '1. Pérdida y desperdicio de alimentos\n2. Desperdicio en el servicio de alimentos\n3. Causas en la cocina: compras, porciones y almacenamiento\n4. Estrategias de reducción') },
          { id: 'conceptoCentral', etq: 'Párrafo que define tu concepto central, con una cita', min: 35, largo: true, ej: E('La autenticación es el proceso por el que un sistema verifica la identidad de un usuario, y la contraseña sigue siendo su forma más común (Stallings, 2017). Su fortaleza depende de la longitud y de la variedad de caracteres, pero también de los hábitos de quien la usa.', 'El desperdicio de alimentos es la disminución de alimentos aptos para el consumo humano que ocurre en la venta y el consumo, y se distingue de la pérdida, que ocurre en la producción (FAO, 2019). En los restaurantes se concentra en la preparación y en lo que el comensal deja en el plato.') },
        ] },
    ] },
  { id: 'q4', num: 4, titulo: 'Alcance de la investigación',
    intro: 'Ya con tu marco teórico, confirma hasta dónde llega tu estudio. El alcance depende de lo que ya se sabe del tema y de lo que quieres lograr.',
    puntos: [
      { id: 'q4-tipos', tipo: 'ubica', titulo: 'Los cuatro alcances',
        explica: 'Hay cuatro alcances: **exploratorio** (tema poco estudiado), **descriptivo** (cómo es, cuánto, cuántos), **correlacional** (si dos variables se relacionan) y **explicativo** (por qué ocurre, las causas). Un estudio puede empezar como uno y llegar a otro, pero tu objetivo general marca el principal.',
        check: { q: '«Saber si las horas de capacitación se relacionan con el uso de contraseñas seguras». ¿Qué alcance es?', ops: ['Exploratorio', 'Descriptivo', 'Correlacional', 'Explicativo'], ok: 2, porque: 'Busca la relación entre dos variables (capacitación y contraseñas seguras), sin afirmar que una causa la otra.' } },
      { id: 'q4-confirma', tipo: 'alcanceFinal', titulo: 'Confirma tu alcance',
        explica: 'Elige tu alcance definitivo y explica por qué. La plataforma revisa si el verbo de tu objetivo general coincide con el alcance que elegiste.' },
    ] },
  { id: 'q5', num: 5, titulo: 'Hipótesis y variables',
    intro: 'La hipótesis es tu respuesta tentativa a la pregunta de investigación: lo que crees que vas a encontrar. Las variables son las características que vas a medir.',
    puntos: [
      { id: 'q5-cuando', tipo: 'ubica', titulo: '¿Toda investigación lleva hipótesis?',
        explica: 'No. Los estudios **exploratorios no llevan hipótesis**. Los **descriptivos** solo la llevan si pronostican un dato o una cifra. Los **correlacionales** y **explicativos sí la llevan**. Una hipótesis se refiere a una situación real, sus variables son comprensibles y precisas, y se puede poner a prueba.',
        check: { q: 'Un estudio exploratorio sobre un tema casi no investigado, ¿lleva hipótesis?', ops: ['Sí, siempre', 'No, los exploratorios no formulan hipótesis', 'Solo si el maestro lo pide'], ok: 1, porque: 'Si casi no se sabe nada del tema, no hay bases para predecir un resultado; por eso el exploratorio no formula hipótesis.' } },
      { id: 'q5-hipotesis', tipo: 'hipotesis', titulo: 'Tu hipótesis',
        explica: 'Elige el tipo de hipótesis según tu alcance y escríbela. Junto a tu **hipótesis de investigación** escribe la **hipótesis nula**, que dice lo contrario: que no hay relación o diferencia. Si tu estudio no lleva hipótesis, márcalo y explica por qué.' },
      { id: 'q5-variables', tipo: 'variables', titulo: 'Tus variables',
        explica: 'Una variable es una propiedad que **puede cambiar** y que se puede **medir u observar**. Para cada variable escribe su **definición conceptual** (qué es, según la teoría) y su **definición operacional** (cómo la vas a medir en tu estudio).' },
    ] },
  { id: 'q6', num: 6, titulo: 'Diseño de la investigación',
    intro: 'El diseño es tu plan para obtener la información: cómo vas a recoger los datos para responder tu pregunta y poner a prueba tu hipótesis.',
    puntos: [
      { id: 'q6-tipos', tipo: 'ubica', titulo: 'Experimentales y no experimentales',
        explica: 'En un diseño **experimental** tú **manipulas** una variable (por ejemplo, das una capacitación a un grupo y a otro no) y mides su efecto: puede ser **preexperimento**, **cuasiexperimento** o **experimento puro**. En uno **no experimental** solo **observas** las cosas como ya son: puede ser **transeccional** (una sola medición, en un momento) o **longitudinal** (varias mediciones en el tiempo).',
        check: { q: 'Aplicas un cuestionario una sola vez a empleados, sin cambiar nada. ¿Qué diseño es?', ops: ['Experimento puro', 'No experimental transeccional', 'No experimental longitudinal'], ok: 1, porque: 'No manipulas ninguna variable y mides una sola vez: es no experimental transeccional.' } },
      { id: 'q6-elige', tipo: 'elige', titulo: 'Tu diseño',
        explica: 'Elige tu diseño y justifícalo con tu alcance y tu tiempo.',
        elige: { id: 'diseno', ops: [
          ['trans-desc', 'No experimental transeccional descriptivo', 'Describe cómo está una o más variables en un momento.'],
          ['trans-corr', 'No experimental transeccional correlacional', 'Relaciona variables en un momento.'],
          ['longitudinal', 'No experimental longitudinal', 'Mide varias veces a lo largo del tiempo.'],
          ['preexp', 'Preexperimento', 'Un solo grupo, medición antes y después de algo.'],
          ['cuasi', 'Cuasiexperimento', 'Grupos que ya existen (por ejemplo, dos turnos), uno recibe el tratamiento.'],
          ['exp', 'Experimento puro', 'Grupos formados al azar, con grupo de control.']] },
        campos: [{ id: 'porqueDiseno', etq: '¿Por qué este diseño?', min: 15, ej: E('Elegí un diseño no experimental transeccional correlacional porque no voy a cambiar nada en las empresas: aplicaré el cuestionario una sola vez y buscaré si la capacitación se relaciona con los hábitos.', 'Elegí un diseño no experimental longitudinal porque registraré el desperdicio cada día durante tres semanas, sin cambiar nada en la cocina.') }] },
    ] },
  { id: 'q7', num: 7, titulo: 'Selección de la muestra',
    intro: 'Casi nunca se puede estudiar a todos. Primero defines a quiénes te interesa estudiar (la población) y luego eliges a una parte (la muestra).',
    puntos: [
      { id: 'q7-tipos', tipo: 'ubica', titulo: 'Población y tipos de muestra',
        explica: 'La **población** es el conjunto de todos los casos que comparten las características que te interesan. La **muestra** es un subgrupo de esa población. En una muestra **probabilística** todos tienen la misma posibilidad de ser elegidos (al azar) y puedes generalizar los resultados. En una **no probabilística** eliges según criterios o por conveniencia: es más fácil, pero no puedes generalizar a toda la población.',
        check: { q: 'Encuestas a los empleados de los negocios que conoces porque te queda fácil. ¿Qué muestra es?', ops: ['Probabilística', 'No probabilística por conveniencia', 'Censo'], ok: 1, porque: 'No se eligió al azar, sino por facilidad de acceso: es no probabilística por conveniencia.' } },
      { id: 'q7-muestra', tipo: 'elige', titulo: 'Tu población y tu muestra',
        explica: 'Describe tu población, elige el tipo de muestra y di cuántos casos tendrás y cómo los vas a seleccionar.',
        elige: { id: 'tipoMuestra', ops: [
          ['aleatoria', 'Probabilística aleatoria simple', 'Al azar, todos con la misma probabilidad.'],
          ['estratificada', 'Probabilística estratificada', 'Al azar dentro de grupos (por ejemplo, por tamaño de empresa).'],
          ['conveniencia', 'No probabilística por conveniencia', 'Los casos a los que tienes acceso.'],
          ['cuotas', 'No probabilística por cuotas', 'Cierta cantidad de cada grupo.'],
          ['criterio', 'No probabilística por criterios', 'Casos que cumplen requisitos que tú defines.']] },
        campos: [
          { id: 'poblacion', etq: 'Tu población: quiénes, dónde, cuándo', min: 10, ej: E('Empleados de pequeñas empresas (de dos a diez trabajadores) de la ciudad de Campeche que usan computadora en su trabajo, en 2027.', 'Las cocinas de los restaurantes a la carta del centro histórico de Campeche, en febrero de 2027.') },
          { id: 'tamanoMuestra', etq: '¿Cuántos casos y cómo los vas a elegir?', min: 10, ej: E('Sesenta empleados de doce negocios a los que tengo acceso; invitaré a todos los empleados de cada negocio.', 'Tres cocinas elegidas por criterio: que acepten participar y que sirvan comida y cena.') },
        ] },
    ] },
  { id: 'q8', num: 8, titulo: 'Recolección de los datos',
    intro: 'Aquí diseñas el instrumento con el que vas a medir tus variables. Un buen instrumento es confiable (da resultados parecidos si se repite) y válido (mide lo que dice medir).',
    puntos: [
      { id: 'q8-instrumentos', tipo: 'ubica', titulo: 'Instrumentos de medición',
        explica: 'Los instrumentos más usados en el enfoque cuantitativo son el **cuestionario** (preguntas cerradas o abiertas), las **escalas de actitudes**, como la escala **Likert** (de «totalmente de acuerdo» a «totalmente en desacuerdo»), la **observación estructurada** con una hoja de registro y el **análisis de datos existentes**. Cada pregunta o ítem debe medir una variable o una dimensión de tu estudio.',
        check: { q: '«Siempre, casi siempre, a veces, casi nunca, nunca». ¿Qué tipo de respuesta es?', ops: ['Pregunta abierta', 'Escala tipo Likert', 'Observación'], ok: 1, porque: 'Son opciones ordenadas de mayor a menor intensidad: es una escala tipo Likert.' } },
      { id: 'q8-items', tipo: 'items', titulo: 'Tu instrumento',
        explica: 'Elige tu instrumento y escribe **al menos ocho preguntas o ítems**. A cada uno asígnale la variable que mide y el tipo de respuesta. Revisa que todas tus variables queden cubiertas.' },
      { id: 'q8-confiabilidad', tipo: 'escribe', titulo: 'Confiabilidad y validez',
        explica: 'La **confiabilidad** es que el instrumento dé resultados consistentes; se puede revisar con una **prueba piloto** y con el coeficiente **alfa de Cronbach**. La **validez** es que mida lo que pretende; se revisa con el **juicio de expertos** (personas que conocen el tema revisan tus preguntas) y comparando con la teoría.',
        check: { q: 'Le pides a tres profesores que revisen si tus preguntas miden lo que dices. ¿Qué estás revisando?', ops: ['La validez, por juicio de expertos', 'La confiabilidad con alfa de Cronbach', 'El tamaño de la muestra'], ok: 0, porque: 'Que expertos revisen si las preguntas miden lo que deben es validez de contenido por juicio de expertos.' },
        campos: [{ id: 'validacion', etq: '¿Cómo vas a revisar la validez y la confiabilidad de tu instrumento?', min: 20, largo: true, ej: E('Dos profesores de sistemas revisarán las preguntas (juicio de expertos). Después lo aplicaré como prueba piloto a cinco empleados de otro negocio para corregir lo que no se entienda.', 'El chef y un profesor de gastronomía revisarán la hoja de registro. La probaré dos días antes del estudio para ver si los cocineros la llenan bien.') }] },
    ] },
  { id: 'q9', num: 9, titulo: 'Análisis de los datos', soloCompleto: true,
    intro: 'Ya aplicaste tu instrumento. Ahora conviertes los datos en resultados: primero los describes y, si tienes hipótesis, la pones a prueba.',
    puntos: [
      { id: 'q9-aplicacion', tipo: 'escribe', titulo: 'La aplicación',
        explica: 'Antes de analizar, deja constancia de **cómo fue la aplicación**: cuándo, a cuántos, qué problemas hubo. Esto da transparencia a tu estudio.',
        campos: [{ id: 'aplicacion', etq: '¿Cómo, cuándo y a cuántos aplicaste tu instrumento? ¿Hubo problemas?', min: 20, largo: true, ej: E('Apliqué el cuestionario en línea del diez al veinte de marzo. Contestaron cincuenta y dos de los sesenta empleados invitados. Dos negocios tardaron en compartir el enlace.', 'Registré el desperdicio durante quince días de servicio, del primero al quince de marzo. Faltó un día porque la cocina cerró por mantenimiento.') }] },
      { id: 'q9-descriptiva', tipo: 'escribe', titulo: 'Estadística descriptiva',
        explica: 'La estadística descriptiva resume tus datos, y la puedes hacer toda en una hoja de cálculo (Excel o Google Sheets). Uno: pasa tus respuestas a la hoja, una fila por persona o por día y una columna por pregunta. Dos: saca **frecuencias y porcentajes** de cada opción con la función CONTAR.SI. Tres: si tienes números (kilos, minutos, calificaciones), saca el **promedio** con PROMEDIO, el valor más repetido (la **moda**) con MODA y el mínimo y el máximo. Cuatro: haz una **gráfica** de barras o de pastel por cada pregunta importante. Cinco: escribe qué dicen esos números en palabras sencillas.',
        check: { q: 'Si quieres saber el valor que más se repite, ¿qué medida usas?', ops: ['La media', 'La moda', 'La desviación estándar'], ok: 1, porque: 'La moda es el valor que más se repite.' },
        campos: [{ id: 'resultadosDesc', etq: 'Tus resultados principales, con números', min: 40, largo: true, ej: E('El sesenta y dos por ciento de los empleados reutiliza la misma contraseña en tres cuentas o más. En promedio la cambian cada catorce meses. Solo el veinte por ciento recibió alguna capacitación.', 'En promedio se desecharon cuatro punto tres kilos por día en cada cocina. Las guarniciones fueron el cuarenta y cinco por ciento del total. Los sábados se desechó casi el doble que los martes.') }] },
      { id: 'q9-inferencial', tipo: 'escribe', titulo: 'Estadística inferencial',
        explica: 'Este punto es **opcional**. La estadística inferencial sirve para **probar hipótesis** y saber si lo que encontraste en tu muestra puede valer para toda la población. Las pruebas más comunes son la **chi cuadrada** (relación entre categorías), la **t de Student** (diferencia entre dos grupos) y la **correlación de Pearson** (relación entre dos variables con números); las hojas de cálculo las traen como funciones. Si no la usas, basta con que compares tus resultados con tu hipótesis: ¿lo que encontraste coincide con lo que esperabas o no? Escríbelo aquí.',
        campos: [{ id: 'resultadosInf', etq: '¿Tus resultados confirman tu hipótesis? Si usaste una prueba, di cuál y qué resultó', min: 0, largo: true, ej: E('Con la prueba chi cuadrada encontré una relación significativa entre haber recibido capacitación y usar contraseñas distintas en cada cuenta. Se rechaza la hipótesis nula.', 'Con la prueba t de Student comparé el desperdicio entre semana y en fin de semana: la diferencia fue significativa. Se acepta la hipótesis de investigación.') }] },
    ] },
  { id: 'q10', num: 10, titulo: 'Reporte de resultados', soloCompleto: true,
    intro: 'El último paso es comunicar lo que encontraste: qué significa, qué no se pudo hacer y qué recomiendas.',
    puntos: [
      { id: 'q10-reporte', tipo: 'escribe', titulo: 'Discusión y conclusiones',
        explica: 'En la **discusión** comparas tus resultados con lo que dice tu marco teórico: ¿coinciden o no? En las **conclusiones** respondes tu pregunta de investigación. En las **limitaciones** reconoces lo que pudo afectar tus resultados. En las **recomendaciones** propones qué hacer y qué investigar después.',
        check: { q: '¿Dónde respondes tu pregunta de investigación?', ops: ['En la justificación', 'En las conclusiones', 'En el marco teórico'], ok: 1, porque: 'Las conclusiones responden la pregunta de investigación con base en los resultados.' },
        campos: [
          { id: 'discusion', etq: 'Discusión: ¿tus resultados coinciden con los de otros autores?', min: 30, largo: true, ej: E('Igual que el estudio de Colombia, la mayoría reutiliza contraseñas, pero aquí el porcentaje fue mayor, quizá porque en las pequeñas empresas no hay área de sistemas.', 'Como señala la FAO, la mayor parte del desperdicio ocurre en la preparación, pero en estas cocinas las guarniciones pesaron más que en los estudios de hoteles.') },
          { id: 'conclusiones', etq: 'Conclusiones: la respuesta a tu pregunta', min: 30, largo: true, ej: E('Los empleados de pequeñas empresas de Campeche tienen hábitos de contraseñas poco seguros, y la capacitación sí se relaciona con mejores hábitos.', 'Las cocinas estudiadas desechan en promedio cuatro kilos diarios, principalmente guarniciones y sobre todo en fin de semana.') },
          { id: 'limitaciones', etq: 'Limitaciones y recomendaciones', min: 20, largo: true, ej: E('La muestra fue por conveniencia, así que no se puede generalizar. Se recomienda capacitar a los empleados y repetir el estudio con una muestra al azar.', 'Solo fueron tres cocinas durante quince días. Se recomienda ajustar las porciones de guarnición los fines de semana y estudiar más restaurantes.') },
        ] },
    ] },
];

// ---------------------------------------------------------------- ruta cualitativa
const CUALI = [
  IDEA, ENFOQUE,
  { id: 'c2', num: 2, titulo: 'Planteamiento cualitativo',
    intro: 'En el enfoque cualitativo el planteamiento es más abierto y flexible: no buscas medir, sino comprender. Puede ajustarse conforme avanzas en el campo.',
    puntos: [
      { id: 'c2-que', tipo: 'ubica', titulo: 'Cómo es un planteamiento cualitativo',
        explica: 'Un planteamiento cualitativo incluye **objetivos**, **preguntas**, **justificación** y **viabilidad**, igual que el cuantitativo, pero se enfoca en **experiencias, significados y procesos**. Se escribe en un lenguaje abierto: no hay variables que medir ni hipótesis que probar al inicio; las ideas se construyen con los datos.',
        check: { q: '¿Cuál es una pregunta cualitativa?', ops: ['¿Cuántos kilos de comida se tiran al día?', '¿Cómo deciden los cocineros qué hacer con los sobrantes?', '¿Qué porcentaje de restaurantes separa su basura?'], ok: 1, porque: 'Pregunta por un proceso y por cómo lo viven las personas; no busca una cifra.' } },
      { id: 'c2-objetivo', tipo: 'objetivo', cuali: true, titulo: 'Objetivo general',
        explica: 'El objetivo cualitativo empieza con verbos como **comprender**, **interpretar**, **explorar** o **describir**, y dice **qué experiencia o proceso**, **en quiénes**, **dónde** y **cuándo**. Ármalo por piezas.' },
      { id: 'c2-especificos', tipo: 'escribe', titulo: 'Objetivos específicos',
        explica: 'Los objetivos específicos dividen tu objetivo general en partes. En el enfoque cualitativo suelen ser de dos a tres.',
        campos: [
          { id: 'especifico1', etq: 'Objetivo específico uno', min: 6, ej: E('Describir cómo crean y recuerdan sus contraseñas los empleados.', 'Describir qué hacen los cocineros con los sobrantes al cierre.') },
          { id: 'especifico2', etq: 'Objetivo específico dos', min: 6, ej: E('Interpretar qué significa para ellos la seguridad informática.', 'Interpretar qué significa para ellos tirar comida.') },
          { id: 'especifico3', etq: 'Objetivo específico tres (opcional)', min: 0, ej: E('Identificar qué obstáculos ven para usar contraseñas seguras.', 'Identificar qué obstáculos ven para aprovechar los sobrantes.') },
        ] },
      { id: 'c2-preguntas', tipo: 'pregunta', cuali: true, titulo: 'Preguntas de investigación',
        explica: 'Las preguntas cualitativas son **abiertas** y empiezan con **cómo**, **qué significa**, **de qué manera** o **por qué**. No se contestan con un número ni con sí o no.' },
      JUSTIFICACION('c2-justificacion'),
      VIABILIDAD('c2-viabilidad'),
    ] },
  { id: 'c3', num: 3, titulo: 'Inmersión inicial',
    intro: 'Antes de recolectar datos formalmente, el investigador cualitativo se acerca al lugar y a las personas: observa, platica, se familiariza. Esto le ayuda a afinar su planteamiento.',
    puntos: [
      { id: 'c3-que', tipo: 'ubica', titulo: 'Qué es la inmersión',
        explica: 'La **inmersión inicial** es entrar al ambiente: conocer el lugar, ganarte la confianza de las personas (Sampieri lo llama ganar la **aceptación**), identificar a **informantes clave** (quienes más saben o pueden abrirte puertas) y tomar **notas de campo** de lo que ves. Puede hacer que cambies tu pregunta: eso es normal en este enfoque.',
        check: { q: '¿Quién es un informante clave?', ops: ['Cualquier persona que pase por el lugar', 'Alguien que conoce bien el ambiente y te ayuda a entenderlo y a entrar', 'El maestro que revisa tu trabajo'], ok: 1, porque: 'Un informante clave conoce el ambiente desde dentro y facilita el acceso y la comprensión.' } },
      { id: 'c3-plan', tipo: 'escribe', titulo: 'Tu plan de inmersión',
        explica: 'Describe cómo vas a entrar al ambiente y qué vas a observar primero.',
        campos: [
          { id: 'ambiente', etq: '¿Cuál es tu ambiente o lugar y cómo vas a entrar?', min: 15, ej: E('Una agencia de diseño web con seis empleados; entraré por medio de un amigo que trabaja ahí y pediré permiso a la dueña.', 'La cocina de un restaurante de mariscos; el chef me permitirá estar en el cierre dos noches por semana.') },
          { id: 'informantes', etq: '¿Quiénes serían tus informantes clave?', min: 8, ej: E('La dueña, que maneja las cuentas, y el empleado con más antigüedad.', 'El chef y la persona encargada del almacén.') },
          { id: 'notasCampo', etq: 'Primeras notas de campo: ¿qué observaste o qué esperas observar?', min: 20, largo: true, ej: E('Las contraseñas del wifi y de la cuenta del banco están en un pizarrón. Los empleados comparten una cuenta de correo.', 'Al cierre, los cocineros separan lo que se puede usar al día siguiente; el pan se tira sin pensarlo.') },
        ] },
    ] },
  { id: 'c4', num: 4, titulo: 'Literatura que acompaña',
    intro: 'En el enfoque cualitativo la literatura no se usa para sacar hipótesis, sino para orientarte, darte ideas y comparar después lo que encuentres.',
    puntos: [
      { id: 'c4-que', tipo: 'ubica', titulo: 'El papel de la literatura',
        explica: 'En lo cualitativo, la revisión de la literatura **acompaña** todo el proceso: te ayuda a afinar el planteamiento, te da **conceptos sensibilizadores** (ideas que te ayudan a ver) y al final te sirve para **comparar** tus hallazgos. No debe encerrarte: los datos mandan.',
        check: { q: 'En un estudio cualitativo, la literatura sirve sobre todo para…', ops: ['Sacar hipótesis que se van a probar', 'Orientar y comparar, sin encerrar la interpretación', 'Sustituir las entrevistas'], ok: 1, porque: 'En lo cualitativo la literatura orienta y acompaña, pero los significados salen de los datos.' } },
      REF_PUNTO('c4-literatura', 'Tus fuentes', 'Registra al menos **tres fuentes confiables** sobre tu tema. La plataforma arma la referencia en formato APA siete.'),
      { id: 'c4-conceptos', tipo: 'escribe', titulo: 'Conceptos que te orientan',
        explica: 'Escribe los conceptos principales que vas a tener en mente al entrar al campo, y un párrafo con una cita de tus fuentes.',
        campos: [
          { id: 'indiceMarco', etq: 'Conceptos orientadores, uno por renglón', min: 6, largo: true, ej: E('Cultura de seguridad\nPercepción de riesgo\nHábitos digitales', 'Cultura del aprovechamiento\nSignificado de la comida\nRutinas de cocina') },
          { id: 'conceptoCentral', etq: 'Párrafo con una cita de tus fuentes', min: 30, largo: true, ej: E('La percepción de riesgo es la forma en que una persona valora la posibilidad de sufrir un daño, y depende más de la experiencia que de los datos (Slovic, 2000). Esto ayuda a entender por qué alguien sin incidentes previos no cuida sus contraseñas.', 'Para muchas cocinas tradicionales, tirar comida tiene un peso moral además de económico (Fischler, 2011). Ese significado puede orientar cómo hablan los cocineros de los sobrantes.') },
        ] },
    ] },
  { id: 'c5', num: 5, titulo: 'Diseño cualitativo',
    intro: 'El diseño cualitativo es el abordaje general que vas a usar. Hay cinco grandes diseños y cada uno responde a un tipo de pregunta.',
    puntos: [
      { id: 'c5-tipos', tipo: 'ubica', titulo: 'Los cinco diseños',
        explica: '**Teoría fundamentada**: construir una explicación o teoría a partir de los datos. **Etnográfico**: describir y entender la cultura de un grupo (sus costumbres, creencias, prácticas). **Narrativo**: reconstruir historias de vida o sucesos en orden. **Fenomenológico**: comprender la experiencia vivida de las personas ante un fenómeno. **Investigación acción**: estudiar un problema de un grupo para resolverlo junto con ellos.',
        check: { q: 'Quieres entender las costumbres y reglas no escritas de una cocina. ¿Qué diseño encaja?', ops: ['Narrativo', 'Etnográfico', 'Teoría fundamentada'], ok: 1, porque: 'Estudiar costumbres, prácticas y creencias de un grupo es propio del diseño etnográfico.' } },
      { id: 'c5-elige', tipo: 'elige', titulo: 'Tu diseño',
        explica: 'Elige el diseño que mejor responde tu pregunta y justifica tu elección.',
        elige: { id: 'diseno', ops: [
          ['fundamentada', 'Teoría fundamentada', 'Construir una explicación a partir de los datos.'],
          ['etnografico', 'Etnográfico', 'Entender la cultura de un grupo.'],
          ['narrativo', 'Narrativo', 'Reconstruir historias o sucesos.'],
          ['fenomenologico', 'Fenomenológico', 'Comprender una experiencia vivida.'],
          ['accion', 'Investigación acción', 'Resolver un problema junto con el grupo.']] },
        campos: [{ id: 'porqueDiseno', etq: '¿Por qué este diseño?', min: 15, ej: E('Elegí el diseño fenomenológico porque quiero comprender cómo viven los empleados la obligación de cambiar sus contraseñas.', 'Elegí el diseño etnográfico porque quiero entender las prácticas y creencias de la cocina sobre los sobrantes.') }] },
    ] },
  { id: 'c6', num: 6, titulo: 'Muestra cualitativa',
    intro: 'En lo cualitativo no importa que la muestra sea grande ni representativa, sino que te ayude a comprender a fondo. Se elige con intención.',
    puntos: [
      { id: 'c6-tipos', tipo: 'ubica', titulo: 'Tipos de muestra y saturación',
        explica: 'Algunas muestras cualitativas son: de **casos tipo** (personas que representan bien el fenómeno), de **expertos**, **en cadena o bola de nieve** (un participante te lleva a otro), de **participantes voluntarios** y **por oportunidad**. ¿Cuántos? Hasta llegar a la **saturación**: cuando nuevos casos ya no aportan información nueva.',
        check: { q: '¿Qué significa llegar a la saturación?', ops: ['Que ya entrevistaste a cien personas', 'Que los nuevos casos ya no aportan información nueva', 'Que se acabó el tiempo'], ok: 1, porque: 'La saturación ocurre cuando los datos se repiten y ya no surge nada nuevo.' } },
      { id: 'c6-muestra', tipo: 'elige', titulo: 'Tu muestra',
        explica: 'Elige tu tipo de muestra, describe a tus participantes y cuántos piensas tener al inicio.',
        elige: { id: 'tipoMuestra', ops: [
          ['casos-tipo', 'De casos tipo', 'Personas que viven bien el fenómeno.'],
          ['expertos', 'De expertos', 'Personas con conocimiento especial.'],
          ['bola-nieve', 'En cadena o bola de nieve', 'Un participante te recomienda a otro.'],
          ['voluntarios', 'De participantes voluntarios', 'Quienes aceptan participar.'],
          ['oportunidad', 'Por oportunidad', 'Casos que aparecen en el momento justo.']] },
        campos: [
          { id: 'poblacion', etq: '¿Quiénes son tus participantes y qué características tienen?', min: 10, ej: E('Empleados de pequeñas agencias digitales de Campeche, con al menos un año en su trabajo.', 'Cocineros con al menos dos años de experiencia en restaurantes del centro de Campeche.') },
          { id: 'tamanoMuestra', etq: '¿Con cuántos empezarás y cómo sabrás que ya son suficientes?', min: 10, ej: E('Empezaré con seis entrevistas y seguiré hasta que las respuestas ya no aporten ideas nuevas.', 'Empezaré con cinco cocineros y continuaré hasta llegar a la saturación.') },
        ] },
    ] },
  { id: 'c7', num: 7, titulo: 'Recolección cualitativa',
    intro: 'En lo cualitativo, el instrumento principal eres tú, el investigador. Te apoyas en guías de entrevista, de observación o de grupo de enfoque.',
    puntos: [
      { id: 'c7-tecnicas', tipo: 'ubica', titulo: 'Técnicas de recolección',
        explica: 'La **observación** (participante o no participante, con notas de campo), la **entrevista** (estructurada, semiestructurada o abierta), los **grupos de enfoque** (de tres a diez personas conversando sobre el tema con un moderador) y los **documentos y materiales** (fotos, mensajes, recetarios, manuales). La entrevista **semiestructurada** es la más usada: llevas una guía de preguntas, pero puedes agregar otras según lo que diga la persona.',
        check: { q: 'Llevas una guía de preguntas, pero agregas otras según lo que te cuenta la persona. ¿Qué entrevista es?', ops: ['Estructurada', 'Semiestructurada', 'Cuestionario cerrado'], ok: 1, porque: 'La semiestructurada sigue una guía, pero es flexible para preguntar más.' } },
      { id: 'c7-guia', tipo: 'items', cuali: true, titulo: 'Tu guía',
        explica: 'Elige tu técnica principal y escribe tu guía: **al menos ocho preguntas** abiertas (o aspectos a observar). Ordénalas de lo general a lo particular, empezando con preguntas sencillas para dar confianza.' },
      { id: 'c7-etica', tipo: 'escribe', titulo: 'Consentimiento y ética',
        explica: 'Antes de entrevistar u observar, las personas deben **aceptar participar** sabiendo de qué se trata, que pueden retirarse y que su identidad estará protegida. Esto se llama **consentimiento informado**.',
        campos: [{ id: 'etica', etq: '¿Cómo vas a pedir el consentimiento y proteger a tus participantes?', min: 20, largo: true, ej: E('Leeré a cada participante un consentimiento con el objetivo del estudio, pediré permiso para grabar el audio y usaré seudónimos en lugar de nombres.', 'Pediré permiso por escrito al chef y a cada cocinero, no grabaré sin permiso y no publicaré el nombre del restaurante.') }] },
    ] },
  { id: 'c8', num: 8, titulo: 'Análisis cualitativo', soloCompleto: true,
    intro: 'Analizar datos cualitativos es organizarlos y encontrarles sentido: de las palabras de las personas salen categorías y temas.',
    puntos: [
      { id: 'c8-que', tipo: 'ubica', titulo: 'Cómo se analiza',
        explica: 'Primero **transcribes** y lees varias veces tus datos. Luego **codificas**: marcas fragmentos con una etiqueta que resume su idea (**codificación abierta**). Después agrupas los códigos en **categorías** y relacionas las categorías entre sí para encontrar **temas** (**codificación axial**). Siempre acompañas tus categorías con **citas** textuales de los participantes.',
        check: { q: '«Lo tiro porque si se enferma alguien me corren». ¿Qué código le pondrías?', ops: ['Miedo a sanciones', 'Precio de los insumos', 'Recetas familiares'], ok: 0, porque: 'La persona habla de un temor a una consecuencia: «miedo a sanciones» resume esa idea.' } },
      { id: 'c8-categorias', tipo: 'escribe', titulo: 'Tus categorías',
        explica: 'Escribe las categorías que encontraste y, en cada una, una cita de tus participantes.',
        campos: [
          { id: 'categorias', etq: 'Tus categorías, con una cita en cada una', min: 40, largo: true, ej: E('Comodidad sobre seguridad: «Uso la misma porque si no se me olvida».\nConfianza en el grupo: «Aquí todos somos de confianza, por eso la compartimos».', 'Miedo a sanciones: «Lo tiro porque si se enferma alguien me corren».\nAprovechamiento como orgullo: «Con lo que sobra hago la comida del personal».') },
          { id: 'resultadosDesc', etq: 'Descripción de tus hallazgos principales', min: 40, largo: true, ej: E('Los empleados ven las contraseñas como un estorbo más que como una protección. La confianza entre compañeros hace que compartan cuentas sin ver el riesgo.', 'Los cocineros viven el desperdicio con culpa, pero el miedo a una sanción pesa más que esa culpa. Donde el chef da permiso de reutilizar, el aprovechamiento se vuelve motivo de orgullo.') },
        ] },
    ] },
  { id: 'c9', num: 9, titulo: 'Rigor de la investigación', soloCompleto: true,
    intro: 'En lo cualitativo, en lugar de confiabilidad y validez se habla de rigor: qué tan creíble y cuidadoso fue tu estudio.',
    puntos: [
      { id: 'c9-que', tipo: 'ubica', titulo: 'Los criterios de rigor',
        explica: '**Dependencia**: que otro investigador, con los mismos datos, llegue a interpretaciones parecidas. **Credibilidad**: que captes de verdad el significado de los participantes (puedes regresarles tus conclusiones para que las revisen). **Transferencia**: que otros puedan saber si tus resultados aplican en contextos parecidos. **Confirmación**: que tus resultados no dependan de tus prejuicios; por eso dejas registro de todo.',
        check: { q: 'Les muestras tus conclusiones a los participantes para ver si se sienten reflejados. ¿Qué criterio cuidas?', ops: ['Credibilidad', 'Transferencia', 'Tamaño de muestra'], ok: 0, porque: 'Verificar con los participantes que interpretaste bien lo que dijeron cuida la credibilidad.' },
        campos: [{ id: 'rigor', etq: '¿Cómo cuidaste el rigor de tu estudio?', min: 25, largo: true, ej: E('Grabé y transcribí todas las entrevistas, un compañero revisó mis códigos y regresé mis categorías a tres participantes para confirmarlas.', 'Llevé un diario de campo, describí con detalle la cocina para que otros sepan si aplica a su contexto y el chef revisó mis conclusiones.') }] },
    ] },
  { id: 'c10', num: 10, titulo: 'Reporte cualitativo', soloCompleto: true,
    intro: 'El reporte cualitativo cuenta lo que encontraste con la voz de los participantes y responde tu pregunta.',
    puntos: [
      { id: 'c10-reporte', tipo: 'escribe', titulo: 'Discusión y conclusiones',
        explica: 'En la **discusión** comparas tus categorías con lo que dice la literatura. En las **conclusiones** respondes tu pregunta. Reconoce las **limitaciones** y propone **recomendaciones**.',
        campos: [
          { id: 'discusion', etq: 'Discusión: ¿qué coincide y qué es nuevo frente a tus fuentes?', min: 30, largo: true, ej: E('Como dice Slovic, quien no ha sufrido un ataque percibe menos el riesgo. Lo nuevo es el papel de la confianza entre compañeros.', 'Coincide con Fischler en el peso moral de tirar comida; lo nuevo es que el miedo a sanciones pesa más.') },
          { id: 'conclusiones', etq: 'Conclusiones: la respuesta a tu pregunta', min: 30, largo: true, ej: E('Los empleados descuidan sus contraseñas porque las viven como un estorbo y confían en su grupo.', 'Los cocineros deciden tirar o reutilizar según el permiso del chef y el miedo a una sanción.') },
          { id: 'limitaciones', etq: 'Limitaciones y recomendaciones', min: 20, largo: true, ej: E('Solo participaron dos agencias. Se recomienda una capacitación que use ejemplos de su trabajo diario.', 'Solo fue una cocina. Se recomienda que el chef establezca reglas claras de aprovechamiento.') },
        ] },
    ] },
];

// ---------------------------------------------------------------- ruta mixta
const porId = (ruta, id) => ruta.flatMap(p => p.puntos).find(x => x.id === id);
const MIXTA = [
  IDEA, ENFOQUE,
  { id: 'm1', num: 2, titulo: '¿Cuándo usar el enfoque mixto?',
    intro: 'El enfoque mixto vale la pena cuando un solo enfoque no alcanza para responder tu pregunta. Pide más tiempo, así que debes tener una buena razón.',
    puntos: [
      { id: 'm1-que', tipo: 'ubica', titulo: 'Razones para mezclar',
        explica: 'Se usa un enfoque mixto para **triangular** (comparar resultados de los dos enfoques), para **complementar** (uno explica lo que el otro no), para **desarrollar** (los resultados de uno sirven para construir el otro, por ejemplo un cuestionario a partir de entrevistas) o para **ampliar** el estudio.',
        check: { q: 'Primero entrevistas a cinco personas y con lo que dicen construyes un cuestionario para cien. ¿Qué razón es?', ops: ['Triangular', 'Desarrollar', 'Ninguna'], ok: 1, porque: 'Los resultados cualitativos sirven para desarrollar el instrumento cuantitativo.' } },
      { id: 'm1-razon', tipo: 'escribe', titulo: 'Tu razón',
        explica: 'Explica por qué tu tema necesita los dos enfoques.',
        campos: [{ id: 'razonMixta', etq: '¿Por qué tu estudio necesita medir y también comprender?', min: 20, largo: true, ej: E('Quiero saber cuántos empleados usan contraseñas débiles, pero también entender por qué lo hacen, para que la capacitación funcione.', 'Quiero medir cuánto se desperdicia y también entender por qué los cocineros deciden tirar, para proponer soluciones que acepten.') }] },
    ] },
  { id: 'm2', num: 3, titulo: 'Planteamiento mixto',
    intro: 'El planteamiento mixto tiene un objetivo general que abarca los dos enfoques, una pregunta cuantitativa y una cualitativa.',
    puntos: [
      { ...porId(CUANTI, 'q2-alcance'), id: 'm2-alcance', explica: 'Para la parte cuantitativa de tu estudio necesitas saber hasta dónde quieres llegar: ¿explorar, describir, relacionar o explicar? Elige y te saldrán los verbos que te sirven.' },
      { id: 'm2-objetivo', tipo: 'objetivo', mixta: true, titulo: 'Objetivo general',
        explica: 'Tu objetivo general integra lo que vas a medir y lo que vas a comprender. Puedes usar un verbo de tu alcance cuantitativo y uno cualitativo, por ejemplo: «Determinar… y comprender…». Ármalo por piezas.' },
      { ...porId(CUANTI, 'q2-especificos'), id: 'm2-especificos', explica: 'Escribe al menos un objetivo específico cuantitativo y uno cualitativo.' },
      { id: 'm2-preguntas', tipo: 'pregunta', mixta: true, titulo: 'Preguntas de investigación',
        explica: 'Escribe tu pregunta general, una pregunta **cuantitativa** (que se contesta con datos medibles) y una **cualitativa** (que se contesta con experiencias y significados).' },
      { ...JUSTIFICACION('m2-justificacion') },
      { ...VIABILIDAD('m2-viabilidad') },
    ] },
  { id: 'm3', num: 4, titulo: 'Marco teórico',
    intro: 'Igual que en los otros enfoques, revisas lo que ya se sabe y lo organizas.',
    puntos: [porId(CUANTI, 'q3-que'), { ...porId(CUANTI, 'q3-literatura'), id: 'm3-literatura' }, { ...porId(CUANTI, 'q3-construccion'), id: 'm3-construccion' }] },
  { id: 'm4', num: 5, titulo: 'Diseño mixto',
    intro: 'El diseño mixto dice en qué orden aplicas cada enfoque y cuál tiene más peso.',
    puntos: [
      { id: 'm4-tipos', tipo: 'ubica', titulo: 'Los cuatro diseños mixtos',
        explica: '**Exploratorio secuencial**: primero cualitativo y luego cuantitativo (exploras y después mides). **Explicativo secuencial**: primero cuantitativo y luego cualitativo (mides y después explicas los resultados). **Triangulación concurrente**: los dos al mismo tiempo y comparas. **Anidado o incrustado**: un enfoque principal y el otro dentro de él, como apoyo.',
        check: { q: 'Aplicas una encuesta y luego entrevistas a algunos para entender resultados raros. ¿Qué diseño es?', ops: ['Exploratorio secuencial', 'Explicativo secuencial', 'Triangulación concurrente'], ok: 1, porque: 'Primero lo cuantitativo y después lo cualitativo para explicarlo: explicativo secuencial.' } },
      { id: 'm4-elige', tipo: 'elige', titulo: 'Tu diseño mixto',
        explica: 'Elige tu diseño, di qué enfoque va primero y justifica tu elección.',
        elige: { id: 'diseno', ops: [
          ['dexplos', 'Exploratorio secuencial', 'Primero cualitativo, luego cuantitativo.'],
          ['dexplis', 'Explicativo secuencial', 'Primero cuantitativo, luego cualitativo.'],
          ['ditriac', 'Triangulación concurrente', 'Los dos al mismo tiempo.'],
          ['diac', 'Anidado o incrustado', 'Uno principal y otro de apoyo.']] },
        campos: [{ id: 'porqueDiseno', etq: '¿Por qué este diseño y en qué orden?', min: 15, ej: E('Elegí el explicativo secuencial: primero aplicaré un cuestionario y después entrevistaré a algunos empleados para entender por qué no usan contraseñas seguras.', 'Elegí la triangulación concurrente: mientras registro los kilos de desperdicio, entrevistaré a los cocineros.') }] },
    ] },
  { id: 'm5', num: 6, titulo: 'Muestra mixta',
    intro: 'En el enfoque mixto defines dos muestras: una para la parte cuantitativa y otra para la cualitativa. Pueden ser las mismas personas o no.',
    puntos: [
      porId(CUANTI, 'q7-tipos'),
      { ...porId(CUANTI, 'q7-muestra'), id: 'm5-cuanti', titulo: 'Muestra cuantitativa' },
      porId(CUALI, 'c6-tipos'),
      { id: 'm5-cuali', tipo: 'escribe', titulo: 'Muestra cualitativa',
        explica: 'Describe a tus participantes de la parte cualitativa: quiénes, cuántos para empezar y cómo los elegirás.',
        campos: [{ id: 'muestraCuali', etq: 'Participantes de la parte cualitativa', min: 12, ej: E('Seis empleados que hayan contestado el cuestionario, elegidos entre los que usan contraseñas débiles.', 'Cinco cocineros de las mismas cocinas donde registro el desperdicio.') }] },
    ] },
  { id: 'm6', num: 7, titulo: 'Recolección mixta',
    intro: 'Diseñas los dos instrumentos: el cuantitativo para medir y la guía cualitativa para comprender.',
    puntos: [
      porId(CUANTI, 'q8-instrumentos'),
      { ...porId(CUANTI, 'q8-items'), id: 'm6-items', titulo: 'Instrumento cuantitativo' },
      { ...porId(CUALI, 'c7-guia'), id: 'm6-guia', titulo: 'Guía cualitativa' },
      { ...porId(CUANTI, 'q8-confiabilidad'), id: 'm6-validez' },
    ] },
  { id: 'm7', num: 8, titulo: 'Integración y metainferencias', soloCompleto: true,
    intro: 'Lo que distingue al enfoque mixto es que integra los dos resultados para sacar conclusiones más completas, llamadas metainferencias.',
    puntos: [
      { id: 'm7-que', tipo: 'ubica', titulo: 'Integrar los resultados',
        explica: 'Primero analizas cada parte por separado (estadística y categorías). Luego las **comparas**: ¿se confirman, se complementan o se contradicen? Las **metainferencias** son las conclusiones que solo puedes sacar al juntar las dos.',
        check: { q: '¿Qué es una metainferencia?', ops: ['Un resultado estadístico', 'Una conclusión que surge al integrar los resultados de los dos enfoques', 'Una cita de un participante'], ok: 1, porque: 'La metainferencia integra lo cuantitativo y lo cualitativo en una conclusión más completa.' } },
      { id: 'm7-escribe', tipo: 'escribe', titulo: 'Tus resultados integrados',
        explica: 'Escribe tus resultados de cada parte y lo que concluyes al juntarlos.',
        campos: [
          { id: 'resultadosDesc', etq: 'Resultados cuantitativos principales', min: 25, largo: true, ej: E('El sesenta y dos por ciento reutiliza contraseñas.', 'Se desechan cuatro kilos diarios, sobre todo guarniciones.') },
          { id: 'categorias', etq: 'Resultados cualitativos principales (categorías con cita)', min: 25, largo: true, ej: E('Comodidad sobre seguridad: «Si no, se me olvida».', 'Miedo a sanciones: «Si alguien se enferma me corren».') },
          { id: 'metainferencias', etq: 'Metainferencias: lo que concluyes al integrar', min: 25, largo: true, ej: E('Los empleados reutilizan contraseñas no por desconocimiento, sino por comodidad; una capacitación debe ofrecer herramientas prácticas, como gestores de contraseñas.', 'El desperdicio de guarniciones se explica en parte por el miedo a sanciones; reglas claras de reutilización podrían reducirlo.') },
        ] },
    ] },
  { id: 'm8', num: 9, titulo: 'Reporte mixto', soloCompleto: true,
    intro: 'El reporte mixto presenta las dos partes y su integración, y responde tus preguntas.',
    puntos: [{ ...porId(CUANTI, 'q10-reporte'), id: 'm8-reporte' }] },
];

export const RUTAS = { cuanti: CUANTI, cuali: CUALI, mixta: MIXTA };

// Tipos de instrumento por ruta
export const INSTRUMENTOS = {
  cuanti: [['cuestionario', 'Cuestionario'], ['likert', 'Escala tipo Likert'], ['observacion', 'Hoja de observación estructurada'], ['registro', 'Hoja de registro de datos']],
  cuali: [['entrevista', 'Guía de entrevista semiestructurada'], ['observacion', 'Guía de observación'], ['grupo', 'Guía de grupo de enfoque'], ['documentos', 'Guía de análisis de documentos']],
};
export const TIPOS_RESPUESTA = ['Opción múltiple', 'Sí o no', 'Escala Likert', 'Número', 'Abierta'];
export const TIPOS_HIPOTESIS = {
  descriptiva: 'Descriptiva: pronostica un valor o una cifra',
  correlacional: 'Correlacional: dos variables se relacionan',
  diferencia: 'De diferencia de grupos: un grupo es distinto de otro',
  causal: 'Causal: una variable provoca un efecto en otra',
  ninguna: 'Mi estudio no lleva hipótesis',
};
export const EJ_HIPOTESIS = E(
  { hi: 'Los empleados que recibieron capacitación usan contraseñas distintas en cada cuenta con mayor frecuencia que los que no la recibieron.', h0: 'No hay diferencia en el uso de contraseñas distintas entre empleados con y sin capacitación.' },
  { hi: 'Los fines de semana se desecha más alimento que entre semana en las cocinas estudiadas.', h0: 'No hay diferencia en la cantidad de alimento desechado entre fines de semana y entre semana.' });
export const EJ_VARIABLE = E(
  { nombre: 'Capacitación en seguridad', conceptual: 'Formación que recibe una persona para proteger la información de su trabajo.', operacional: 'Respuesta a la pregunta «¿Has recibido algún curso o plática sobre seguridad informática?» (sí o no) y número de horas.' },
  { nombre: 'Desperdicio diario', conceptual: 'Alimento apto para el consumo que se desecha durante la preparación o el servicio.', operacional: 'Kilos de alimento registrados en la báscula al cierre de cada día.' });
export const EJ_ITEM = E(
  { texto: '¿Usas la misma contraseña en más de una cuenta?', variable: 'Reutilización de contraseñas', tipo: 'Sí o no' },
  { texto: 'Kilos de guarnición desechados al cierre', variable: 'Desperdicio diario', tipo: 'Número' });
export const EJ_ITEM_CUALI = E(
  { texto: 'Cuéntame cómo eliges una contraseña nueva.', variable: 'Creación de contraseñas', tipo: 'Abierta' },
  { texto: '¿Qué pasa por tu mente cuando tiras comida al cierre?', variable: 'Significado del desperdicio', tipo: 'Abierta' });
export const EJ_OBJETIVO = E(
  { verbo: 'determinar', que: 'los hábitos de uso de contraseñas', quienes: 'en empleados de pequeñas empresas', donde: 'de la ciudad de Campeche', cuando: 'durante el primer semestre de 2027', para: 'para orientar la capacitación en seguridad informática' },
  { verbo: 'cuantificar', que: 'el desperdicio de alimentos', quienes: 'en las cocinas de tres restaurantes a la carta', donde: 'del centro histórico de Campeche', cuando: 'durante febrero de 2027', para: 'para proponer ajustes en las porciones' });
export const EJ_PREGUNTA = E(
  { general: '¿Cuáles son los hábitos de uso de contraseñas de los empleados de pequeñas empresas de Campeche?', cuanti: '¿Qué porcentaje de empleados reutiliza la misma contraseña?', cuali: '¿Cómo viven los empleados la obligación de cuidar sus contraseñas?' },
  { general: '¿Cuánto alimento se desperdicia en las cocinas de restaurantes del centro de Campeche?', cuanti: '¿Cuántos kilos de alimento se desechan por día?', cuali: '¿Cómo deciden los cocineros qué hacer con los sobrantes?' });
export const EJ_REF = E(
  { autor: 'Stallings, W.', anio: '2017', titulo: 'Cryptography and network security: Principles and practice', fuente: 'Pearson', url: '' },
  { autor: 'Organización de las Naciones Unidas para la Alimentación y la Agricultura', anio: '2019', titulo: 'El estado mundial de la agricultura y la alimentación: Progresos en la lucha contra la pérdida y el desperdicio de alimentos', fuente: 'FAO', url: 'https://www.fao.org/' });

// Fuentes recomendadas para buscar (lista cerrada de buscadores confiables)
export const BUSCADORES = [
  ['Google Académico', 'https://scholar.google.com/'],
  ['Redalyc', 'https://www.redalyc.org/'],
  ['SciELO', 'https://scielo.org/es/'],
  ['Dialnet', 'https://dialnet.unirioja.es/'],
  ['Repositorio de la UNAM (TESIUNAM)', 'https://tesiunam.dgb.unam.mx/'],
];
