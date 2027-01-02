// tareas-datos.js — Tareas digitales y juegos de Métodos de la investigación (8.º Programación).
// Todo sale del libro de texto de la materia (compendio del Aula Virtual).

// tipo: cuadro (en equipo o individual, en vivo, con clave) · practica (juego sin calificación) · pronto
// Las tareas digitales de cada clase se agregan aquí cuando haya temario.
export const TEMAS_TAREAS = [
  { tema: '1.1', titulo: 'Encuadre, diagnóstico y las tres rutas de la investigación', fecha: '2027-01-06', fechaTexto: 'Mié 6 de enero', acts: [
    { id: 'autogestiva-1', tipo: 'ruta', icono: '🏠', nombre: 'Clase autogestiva 1: las diez etapas y la idea', modo: 'Autogestiva · del 6 al 12 de enero', cierre: '2027-01-12T23:59', desc: 'Tu clase de la semana, en casa y por estaciones: lectura del compendio, lecciones, video, red conceptual, juego, actividad escrita y avance de tu protocolo. Cuenta para Tareas.' },
    { id: 'es-investigar', tipo: 'practica', icono: '🔎', nombre: '¿Es investigar o todavía no?', modo: 'Juego de 5 minutos', desc: 'Situaciones del desarrollo de software: ¿ya es una investigación o todavía no? Calentamiento de la clase.' },
    { id: 'que-enfoque', tipo: 'practica', icono: '⚖️', nombre: '¿Números o significados?', modo: 'Juego de práctica', desc: 'Estudios y rasgos de investigación en tecnología: ¿enfoque cuantitativo o cualitativo?' },
    { id: 'tres-rutas', tipo: 'cuadro', icono: '🗺️', nombre: 'Cuadro de las tres rutas', modo: 'En equipo · en vivo', desc: 'Cuantitativo, cualitativo y mixto: para qué sirve, cómo son sus datos, su proceso, cómo analiza y un ejemplo de software.' },
    { id: 'en-que-ruta', tipo: 'practica', icono: '🧭', nombre: '¿En qué ruta estoy?', modo: 'Juego de cierre', desc: 'Una acción de investigación: ¿pertenece a la ruta cuantitativa, a la cualitativa o a la mixta?' },
  ] },
  { tema: '1.3', titulo: 'Las diez etapas, la idea y el planteamiento del problema', fecha: '2027-01-13', fechaTexto: 'Mié 13 de enero', acts: [
    { id: 'autogestiva-2', tipo: 'ruta', icono: '🏠', nombre: 'Clase autogestiva 2: la literatura, el alcance y repaso', modo: 'Autogestiva · del 13 al 19 de enero', cierre: '2027-01-19T23:59', desc: 'Tu clase de la semana, en casa: lectura del compendio, lecciones, red conceptual, juego de alcances, tu primera búsqueda con fichas, tu planteamiento y un repaso para el Parcial 1. Cuenta para Tareas.' },
    { id: 'amplio-delimitado', tipo: 'practica', icono: '🔭', nombre: '¿Amplio o delimitado?', modo: 'Juego de 5 minutos', desc: 'Temas de investigación de tecnología: ¿todavía son amplios o ya están delimitados? Calentamiento de la clase.' },
    { id: 'planteamiento', tipo: 'cuadro', icono: '🎯', nombre: 'Del tema al planteamiento', modo: 'En equipo · en vivo', desc: 'Tres temas delimitados y su planteamiento: objetivo general, objetivos específicos, preguntas, justificación y viabilidad.' },
    { id: 'que-falta', tipo: 'practica', icono: '🧩', nombre: '¿Qué le falta a este tema?', modo: 'Juego de cierre', desc: 'Temas casi delimitados: ¿les falta el qué, el con quiénes, el dónde, el cuándo, o ya están completos?' },
  ] },
  { tema: '1.3.2', titulo: 'Parcial 1 · La literatura, el formato APA y el alcance', fecha: '2027-01-20', fechaTexto: 'Mié 20 de enero', acts: [
    { id: 'autogestiva-3', tipo: 'ruta', icono: '🏠', nombre: 'Clase autogestiva 3: para qué sirven los números y tus hipótesis', modo: 'Autogestiva · del 20 al 26 de enero', cierre: '2027-01-26T23:59', desc: 'Tu clase de la semana, en casa: lectura del compendio, lecciones, red conceptual, el juego de las variables, el borrador de tu hipótesis y tu marco teórico. Cuenta para Tareas.' },
    { id: 'fuente-confiable', tipo: 'practica', icono: '🔍', nombre: '¿Fuente confiable?', modo: 'Juego de 5 minutos', desc: 'Artículos, blogs, foros y videos: ¿es una fuente académica, solo una pista o no sirve? Calentamiento de la clase.' },
    { id: 'fuentes-apa', tipo: 'cuadro', individual: true, icono: '📚', nombre: 'Mis fuentes en APA', modo: 'Individual · en vivo', desc: 'Tres fuentes académicas de tu tema: la búsqueda, la referencia en APA, la cita dentro del texto, el hallazgo y para qué te sirve.' },
    { id: 'que-alcance', tipo: 'practica', icono: '🎯', nombre: '¿Qué alcance es?', modo: 'Juego de cierre', desc: 'Objetivos de software: ¿exploratorio, descriptivo, correlacional o explicativo?' },
  ] },
  { tema: '2.3', titulo: 'Hipótesis, variables y diseño de la investigación', fecha: '2027-01-27', fechaTexto: 'Mié 27 de enero', acts: [
    { id: 'autogestiva-4', tipo: 'ruta', icono: '🏠', nombre: 'Clase autogestiva 4: la muestra y las medidas básicas', modo: 'Autogestiva · del 27 de enero al 2 de febrero', cierre: '2027-02-02T23:59', desc: 'Tu clase de la semana, en casa: lectura del compendio, lecciones, red conceptual, el juego de las muestras, el cálculo de tu muestra y tus hipótesis en el protocolo. Cuenta para Tareas.' },
    { id: 'que-variable', tipo: 'practica', icono: '🎚️', nombre: '¿Qué variable es?', modo: 'Juego de 5 minutos', desc: 'Hipótesis de software: ¿la parte marcada es la variable independiente, la dependiente o no es una variable? Calentamiento de la clase.' },
    { id: 'tabla-variables', tipo: 'cuadro', icono: '🧮', nombre: 'Tabla de variables', modo: 'En equipo · en vivo', desc: 'Tres preguntas de investigación con su hipótesis, su nula, sus variables, sus definiciones y su diseño.' },
    { id: 'que-diseno', tipo: 'practica', icono: '🧪', nombre: '¿Qué diseño es?', modo: 'Juego de cierre', desc: 'Estudios de software: ¿experimento puro, cuasiexperimento, preexperimento, transversal o longitudinal?' },
  ] },
  { tema: '2.5', titulo: 'La muestra y el instrumento de medición', fecha: '2027-02-03', fechaTexto: 'Mié 3 de febrero', acts: [
    { id: 'autogestiva-5', tipo: 'ruta', icono: '🏠', nombre: 'Clase autogestiva 5: la propuesta completa', modo: 'Autogestiva · del 3 al 9 de febrero', cierre: '2027-02-09T23:59', desc: 'Tu clase de la semana, en casa: lectura del compendio, lecciones, red conceptual, el juego de las partes de la propuesta, tu cronograma y tu presupuesto, y la muestra y el instrumento en tu protocolo. Cuenta para Tareas.' },
    { id: 'que-muestra', tipo: 'practica', icono: '🎲', nombre: '¿Qué muestra es?', modo: 'Juego de 5 minutos', desc: '¿Cómo se eligió a los participantes? ¿Muestra probabilística o no probabilística? Calentamiento de la clase.' },
    { id: 'cuestionario', tipo: 'cuadro', icono: '📋', nombre: 'De la variable al cuestionario', modo: 'En equipo · en vivo', desc: 'Tres variables con sus dimensiones, indicadores, afirmaciones tipo Likert, una pregunta cerrada, una abierta y cómo lo aplicarían.' },
    { id: 'buena-pregunta', tipo: 'practica', icono: '🔎', nombre: '¿Buena pregunta?', modo: 'Juego de cierre', desc: 'Preguntas de cuestionario: ¿está bien, pregunta dos cosas, induce la respuesta, sus opciones se enciman o es vaga?' },
  ] },
  { tema: '3.1', titulo: 'La propuesta completa, la prueba piloto y el plan de análisis', fecha: '2027-02-10', fechaTexto: 'Mié 10 de febrero', acts: [
    { id: 'autogestiva-6', tipo: 'ruta', icono: '🏠', nombre: 'Clase autogestiva 6: codificar, analizar y repasar', modo: 'Autogestiva · del 10 al 16 de febrero', cierre: '2027-02-16T23:59', desc: 'Tu clase de la semana, en casa: lectura del compendio, lecciones, red conceptual, el juego de las correlaciones, la práctica con la matriz de datos, tu plan de análisis y un repaso para el examen final. Cuenta para Tareas.' },
    { id: 'en-que-parte', tipo: 'practica', icono: '🧩', nombre: '¿En qué parte va?', modo: 'Juego de 5 minutos', desc: 'Fragmentos de una propuesta de investigación: ¿planteamiento, marco teórico, método o cronograma y presupuesto? Calentamiento de la clase.' },
    { id: 'prueba-piloto', tipo: 'cuadro', icono: '🧪', nombre: 'Nuestra prueba piloto', modo: 'En equipo · en vivo', desc: 'Tres instrumentos probados con compañeros: cómo se aplicaron, lo que falló, lo que se corrige, el libro de códigos y la tabla de frecuencias.' },
    { id: 'que-grafica', tipo: 'practica', icono: '📊', nombre: '¿Qué gráfica uso?', modo: 'Juego de cierre', desc: 'Lo que quieres mostrar: ¿barras, pastel, histograma, líneas, dispersión o barras agrupadas?' },
  ] },
];

export const TAREAS_DIG = Object.fromEntries(TEMAS_TAREAS.flatMap(t => t.acts.map(a => [a.id, { ...a, tema: t.tema, titulo: t.titulo, fecha: t.fecha, fechaTexto: t.fechaTexto, ...(t.cierre && a.tipo === 'cuadro' ? { cierre: t.cierre } : {}) }])));
export const califica = a => a && (a.tipo === 'cuadro' || a.tipo === 'ruta');
export const catalogoId = id => 'dig-' + id;
export const nombreCatalogo = a => `${a.tema} · ${a.nombre}`;
const r1 = n => Math.round(n * 10) / 10;
const palabras = t => (String(t || '').trim().match(/\S+/g) || []).length;

// ---------- Cuadros comparativos (en equipo: grupos/{g}/equipos/{e}/atlas/{id}; individual: alumnos/{a}/atlas/{ind})
// filas: [clave, título, ayuda, investiga?] · las filas con investiga piden su fuente ({fila}_fuente)
export const MIN_PALABRAS_CELDA = 5;
export const CUADROS = {
  paradigmas: {
    id: 'act-paradigmas', ind: 'tarea-paradigmas', clave: 'paradigmas',
    titulo: 'Cuadro de los tres paradigmas de la investigación educativa', kicker: 'Tema 3.1 · Bases epistemológicas de las ciencias sociales', archivo: 'Cuadro_paradigmas',
    ayuda: 'Escriban con sus palabras lo que aprendieron en clase y en el compendio (subtema 3.1). La fila marcada <b>🔎 Investiga</b> no viene en el compendio: busquen en Redalyc, SciELO, Dialnet o un repositorio de tesis un trabajo real de cada paradigma y anoten su fuente.',
    columnas: [['positivista', 'Positivista', '#2E6FA8'], ['interpretativo', 'Interpretativo', '#3F7A4F'], ['sociocritico', 'Sociocrítico', '#A63D2F']],
    filas: [
      ['finalidad', 'Finalidad', '¿Para qué investiga?'],
      ['realidad', 'Cómo entiende la realidad', '¿Objetiva, construida, atravesada por el poder?'],
      ['relacion', 'Relación investigador-objeto', '¿Distancia, interacción o compromiso?'],
      ['metodos', 'Métodos y técnicas típicos', 'Experimentos, entrevistas, talleres…'],
      ['autores', 'Autores de referencia', '¿Quiénes fundaron o sostienen esta tradición?'],
      ['ejemplo', 'Ejemplo en educación', 'Un ejemplo de investigación educativa de este paradigma.'],
      ['tesis', 'Una tesis o artículo real', 'Busquen un trabajo real de pedagogía de cada paradigma: título, autor y año.', true],
    ],
    respuestas: {
      finalidad: ['Explicar, predecir y controlar los fenómenos.', 'Comprender e interpretar el sentido que las personas dan a sus acciones.', 'Transformar la realidad y emancipar a las personas.'],
      realidad: ['Objetiva, externa y medible.', 'Construida socialmente y múltiple.', 'Histórica y atravesada por el poder.'],
      relacion: ['Distancia y neutralidad.', 'Interacción e implicación.', 'Compromiso y participación.'],
      metodos: ['Experimentos, encuestas y estadística.', 'Entrevistas, observación y etnografía.', 'Investigación-acción y talleres participativos.'],
      autores: ['Comte (estadio positivo) y Durkheim (tratar los hechos sociales como cosas).', 'Dilthey (comprender), Weber (sociología comprensiva) y Gadamer (hermenéutica).', 'Marx, la Escuela de Fráncfort, Habermas (interés emancipatorio), Freire, y Carr y Kemmis.'],
      ejemplo: ['Medir el efecto de un programa de lectura.', 'Entender cómo viven los docentes la reforma.', 'Que la comunidad escolar diagnostique y resuelva su problema de deserción.'],
      tesis: ['Respuesta abierta: un estudio que mida variables o compare grupos (por ejemplo, un cuasiexperimento o una encuesta con estadística).', 'Respuesta abierta: un estudio de caso, una etnografía o historias de vida.', 'Respuesta abierta: una investigación-acción o una intervención participativa.'],
    },
  },
};
CUADROS['ficha-autor'] = {
  id: 'act-ficha-autor', ind: 'tarea-ficha-autor', clave: 'fichaAutor', sinClave: true,
  titulo: 'Ficha del autor', kicker: 'Tema 4 · Concepción contemporánea de la ciencia · Rompecabezas', archivo: 'Ficha_autor',
  ayuda: 'Su equipo es experto en <b>un autor</b> del Tema 4 (4.1 Positivismo lógico, 4.2 Popper, 4.3 Kuhn o 4.4 Lakatos). Llenen la ficha con el compendio y el Laboratorio (Constelación); con ella van a exponer en 6 o 7 minutos. La última fila es una cita textual con su fuente.',
  columnas: [['ficha', 'Lo que escribe el equipo', '#3E5BA8']],
  filas: [
    ['autor', 'Su autor', '¿Cuál les tocó? Positivismo lógico, Popper, Kuhn o Lakatos.'],
    ['quien', 'Quién fue', 'Época, país, formación y su obra principal (con año).'],
    ['idea', 'Idea central', 'En dos o tres oraciones: ¿qué propone?'],
    ['conceptos', 'Conceptos clave', 'Al menos tres conceptos con su definición breve.'],
    ['avanza', 'Cómo avanza la ciencia', '¿Acumulando verdades, refutando, por revoluciones, por programas de investigación?'],
    ['demarcacion', 'Qué hace científico a un conocimiento', 'Su criterio para distinguir la ciencia de lo que no lo es.'],
    ['ejemplo', 'Un ejemplo', 'El del compendio (los cisnes, el eclipse de 1919, el pato-conejo, el constructivismo…) u otro suyo.'],
    ['critica', 'Sus límites', '¿Qué le criticaron o dónde se queda corto? ¿Quién le respondió?'],
    ['pedagogia', 'Qué le dice a la pedagogía', '¿Cómo cambia la manera de investigar o de enseñar? Un ejemplo de aula.'],
    ['cita', 'Una cita del compendio', 'Cita textual entre comillas, con (Autor, año).', true],
  ],
};
CUADROS.teoricos = {
  id: 'act-teoricos', ind: 'tarea-teoricos', clave: 'teoricos',
  titulo: 'Cuadro comparativo de los teóricos de la ciencia del siglo XX', kicker: 'Tema 4 · Concepción contemporánea de la ciencia', archivo: 'Cuadro_teoricos',
  ayuda: 'Llénenlo con las exposiciones de los equipos, la clase sobre Feyerabend y Morin, y el compendio (4.1 a 4.6). La fila <b>🔎 Investiga</b> pide la referencia en APA 7 de la obra principal de cada autor (búsquenla y anoten de dónde la sacaron).',
  columnas: [['viena', 'Positivismo lógico', '#6B5B4B'], ['popper', 'Popper', '#A63D2F'], ['kuhn', 'Kuhn', '#2E6FA8'], ['lakatos', 'Lakatos', '#3F7A4F'], ['feyerabend', 'Feyerabend', '#E07B39'], ['morin', 'Morin', '#8E5BA8']],
  filas: [
    ['avanza', 'Cómo avanza la ciencia', '¿Acumulando, refutando, por revoluciones, por programas, sin método fijo, tejiendo?'],
    ['distingue', 'Qué distingue a la ciencia', 'Su criterio para separar la ciencia de lo que no lo es (o su crítica a ese criterio).'],
    ['comunidad', 'Papel de la comunidad científica', '¿Qué peso tiene la comunidad en lo que se acepta como ciencia?'],
    ['concepto', 'Concepto clave', 'El concepto que no puede faltar, con su definición.'],
    ['educacion', 'Qué le dice a la investigación educativa', 'Un ejemplo de cómo cambia la manera de investigar o de enseñar.'],
    ['obra', 'Obra principal en APA 7', 'Autor, A. (año). Título en cursivas. Editorial.', true],
  ],
  respuestas: {
    avanza: ['Por inducción: se observan casos, se generaliza una ley y se verifica; el conocimiento crece por acumulación.', 'Por conjeturas y refutaciones: hipótesis audaces que se intentan refutar; las que resisten quedan corroboradas provisionalmente.', 'Por ciclos: preciencia, ciencia normal, anomalías, crisis y revolución científica, y luego una nueva ciencia normal.', 'Por programas de investigación que compiten: los progresivos predicen hechos nuevos y desplazan a los degenerativos.', 'No hay un método único: toda regla ha sido violada con éxito alguna vez; avanza con pluralismo y proliferación de teorías («todo vale»).', 'Superando el paradigma de simplificación (disyunción, reducción, abstracción) con un pensamiento que une lo que está tejido junto.'],
    distingue: ['El principio de verificación: solo tiene sentido lo verificable con la experiencia o lo lógicamente verdadero.', 'La falsabilidad (criterio de demarcación): debe poder imaginarse una observación que la refute.', 'Una comunidad que comparte un paradigma y resuelve rompecabezas dentro de él (ciencia normal).', 'Ser un programa progresivo: sus ajustes anticipan hechos nuevos que luego se confirman.', 'Niega que exista un criterio fijo; critica que la ciencia ocupe un lugar de autoridad indiscutible.', 'Critica la ciencia fragmentada; pide un conocimiento pertinente que relacione y contextualice.'],
    comunidad: ['Verifica las afirmaciones con observaciones públicas; su peso no es central en la teoría.', 'Ejerce la crítica: el buen científico expone su teoría a ella (ética del conocimiento, sociedad abierta).', 'Decisivo: el paradigma se aprende en la formación y la comunidad decide, no sin resistencia, cambiar de paradigma.', 'Los investigadores deciden no tocar el núcleo duro y ajustan el cinturón protector.', 'En una sociedad libre, los ciudadanos podrían decidir democráticamente qué tradiciones enseñar.', 'Necesita diálogo entre disciplinas para comprender lo complejo.'],
    concepto: ['Principio de verificación (y el problema de la inducción).', 'Falsabilidad: la asimetría entre verificar y refutar.', 'Paradigma; también inconmensurabilidad.', 'Núcleo duro y cinturón protector.', 'Anarquismo epistemológico: «todo vale».', 'Complejidad (complexus, «lo que está tejido junto»): principios dialógico, de recursividad y hologramático.'],
    educacion: ['Su espíritu sigue en las pruebas estandarizadas y los indicadores: obliga a rendir cuentas, con el riesgo de reducir la educación a lo medible.', 'Formular hipótesis falsables: decir qué resultado desmentiría que un programa de lectura funciona.', 'La pedagogía también tiene paradigmas que cambian, por ejemplo del conductismo al constructivismo.', 'El constructivismo como programa: núcleo duro (el conocimiento se construye) y cinturón (conflicto cognitivo, aprendizaje entre pares, zona de desarrollo próximo).', 'No hay recetas: la ciencia es creativa y otros saberes merecen respeto, sin caer en el relativismo.', 'Inspiró los campos formativos y los ejes articuladores de la Nueva Escuela Mexicana; los siete saberes para la educación del futuro.'],
    obra: ['Hahn, Neurath y Carnap: La concepción científica del mundo (manifiesto del Círculo de Viena, 1929).', 'Popper, K. R. (2008). La lógica de la investigación científica. Tecnos. (Obra original publicada en 1934). En el texto: (Popper, 1934/2008).', 'Kuhn, T. S. (2013). La estructura de las revoluciones científicas (4.ª ed.). Fondo de Cultura Económica. (Obra original publicada en 1962).', 'Lakatos, I. (1989). La metodología de los programas de investigación científica. Alianza. (Obra original publicada en 1978).', 'Feyerabend, P. (1986). Tratado contra el método. Tecnos. (Obra original publicada en 1975).', 'Morin, E. (1994). Introducción al pensamiento complejo. Gedisa. (Obra original publicada en 1990).'],
  },
};
// ⚖️ Pon a prueba una idea: una sola columna, pero cada equipo recibe por sorteo una afirmación distinta
// (variantes), con su propia clave de respuestas de referencia.
CUADROS['pon-a-prueba'] = {
  id: 'act-pon-a-prueba', ind: 'tarea-pon-a-prueba', clave: 'ponAPrueba',
  titulo: 'Pon a prueba una idea', kicker: 'Tema 4 · Concepción contemporánea de la ciencia', archivo: 'Pon_a_prueba',
  ayuda: 'A su equipo le tocó por sorteo la afirmación de arriba. Analícenla con los autores que acabamos de leer (4.1 a 4.6). No se trata de memorizar: piensen qué diría cada uno. La fila <b>🔎 Investiga</b> pide buscar en el celular un dato o un estudio real que la apoye o la contradiga, con su fuente.',
  columnas: [['equipo', 'Lo que escribe el equipo', '#3E5BA8']],
  filas: [
    ['viena', 'Círculo de Viena', '¿Se puede verificar con la experiencia? ¿Cómo lo comprobarían?'],
    ['popper', 'Popper', '¿Qué resultado la desmentiría? ¿Es falsable?'],
    ['kuhn', 'Kuhn', '¿Desde qué paradigma se dice? ¿Ven alguna anomalía, algo que no cuadra?'],
    ['lakatos', 'Lakatos', '¿Cuál sería su núcleo duro y qué ajustarían (cinturón protector) si falla?'],
    ['feyerabend', 'Feyerabend', '¿Qué otro saber o método podría aportar algo que el método científico deja fuera?'],
    ['morin', 'Morin', '¿Qué se pierde si se mira solo por partes? ¿Qué está «tejido junto»?'],
    ['evidencia', 'La evidencia', 'Un dato o un estudio real que la apoye o la contradiga: qué dice, quién lo hizo y cuándo.', true],
    ['veredicto', 'Veredicto del equipo', '¿Es ciencia, un neuromito, una creencia, una propuesta política? ¿Qué tipo de conocimiento es? Justifíquenlo.'],
  ],
  variantes: [
    { id: 'vak', ico: '👁️', afirmacion: '«Cada alumno aprende mejor según su estilo: visual, auditivo o kinestésico.»', respuestas: {
      viena: ['Sí se puede poner a prueba: se identifica el estilo de cada alumno y se compara si aprende más cuando la clase coincide con su estilo que cuando no coincide.'],
      popper: ['La desmiente que los alumnos enseñados «en su estilo» no aprendan más que los enseñados en otro. Eso es justo lo que han encontrado las revisiones de la evidencia.'],
      kuhn: ['Viene del paradigma de las diferencias individuales y de la psicología popular. La anomalía: aunque es muy popular entre docentes, los experimentos no encuentran el efecto prometido.'],
      lakatos: ['Núcleo duro: «las personas tienen estilos fijos que determinan cómo aprenden». Cuando falla, se ajusta el cinturón (más estilos, otros cuestionarios) sin predecir hechos nuevos: un programa degenerativo.'],
      feyerabend: ['Lo que el docente observa en su grupo (a quién le sirve un esquema, a quién la práctica) tiene valor, pero como diversidad de preferencias y estrategias, no como estilos fijos.'],
      morin: ['Reduce al alumno a un solo canal. Aprender integra todos los sentidos, la emoción, el contexto y el contenido: hay temas que piden imagen y otros que piden hacer, para todos.'],
      evidencia: ['Por ejemplo, la revisión de Pashler, McDaniel, Rohrer y Bjork (2008) en Psychological Science in the Public Interest no encontró evidencia sólida de que adaptar la enseñanza al estilo mejore el aprendizaje.'],
      veredicto: ['Es un neuromito: se presenta como científico y se puede poner a prueba, pero cuando se prueba, no se sostiene. Lo valioso es variar las estrategias según el contenido, no etiquetar al alumno.'] } },
    { id: 'voz-alta', ico: '📖', afirmacion: '«Leer en voz alta todos los días mejora la comprensión lectora.»', respuestas: {
      viena: ['Sí: se mide la comprensión antes y después en un grupo que lee en voz alta a diario y en otro que no, con la misma prueba.'],
      popper: ['La desmentiría que, después de un tiempo razonable, el grupo que lee en voz alta no comprenda mejor que el otro. Hay que decirlo antes de aplicar el programa.'],
      kuhn: ['Paradigma de la lectura como habilidad que se entrena (enfoque cognitivo). Anomalía posible: alumnos que leen en voz alta con fluidez pero no comprenden lo que leen.'],
      lakatos: ['Núcleo: «la fluidez libera atención para comprender». Cinturón: cuánto tiempo, qué textos, quién lee (docente o alumno). Es progresivo si predice mejoras que luego se confirman.'],
      feyerabend: ['La tradición oral de las comunidades (contar historias, leyendas, la lectura en familia) también forma lectores y no siempre cabe en una prueba estandarizada.'],
      morin: ['La comprensión depende también del vocabulario, el gusto por leer, el contexto familiar y la emoción. Medir solo la fluidez deja fuera lo que está tejido junto.'],
      evidencia: ['Por ejemplo, Westbrook, Sutherland, Oakhill y Sullivan (2019) encontraron que leer novelas completas en voz alta en clase mejoró la comprensión de alumnos de 12 y 13 años, sobre todo la de los lectores con más dificultades.'],
      veredicto: ['Es una hipótesis científica razonable y con evidencia a favor, si se mide bien. Conocimiento fáctico, de las ciencias de la educación; su alcance depende de cómo, cuánto y con qué textos se lee.'] } },
    { id: 'nem', ico: '🏫', afirmacion: '«La Nueva Escuela Mexicana es un cambio de paradigma.»', respuestas: {
      viena: ['Así dicha es difícil de verificar: «paradigma» no se observa directamente. Habría que traducirla a cambios medibles (en qué se enseña, cómo se evalúa, qué pasa en las aulas).'],
      popper: ['La desmentiría encontrar que las prácticas de aula siguen siendo las mismas (mismos contenidos, misma evaluación) aunque cambien los documentos. Así se vuelve falsable.'],
      kuhn: ['Kuhn habla de comunidades científicas, no de reformas. Si se usa su idea: ¿qué anomalías tenía el modelo anterior (por competencias), hubo crisis y cambió la manera de ver la educación de toda la comunidad docente?'],
      lakatos: ['Núcleo duro de la NEM: la comunidad como centro, el pensamiento crítico y la educación integral. Cinturón: programas analíticos, libros, proyectos. ¿Predice mejoras que luego se confirman?'],
      feyerabend: ['La propia NEM invita al diálogo de saberes: incluir los saberes comunitarios junto a los científicos. Feyerabend estaría de acuerdo en no imponer un solo método.'],
      morin: ['Los campos formativos y los ejes articuladores buscan unir lo que estaba separado en asignaturas: es justo la crítica de Morin a la fragmentación.'],
      evidencia: ['Por ejemplo, el Plan de Estudio 2022 de la SEP (documento oficial) o estudios y artículos recientes que analicen cómo la viven los docentes. Distingan lo que dice el documento de lo que muestran los datos.'],
      veredicto: ['Es una propuesta política y pedagógica, no una teoría científica. Puede estudiarse científicamente (con datos sobre su aplicación), pero llamarla «cambio de paradigma» es una interpretación discutible que hay que argumentar.'] } },
    { id: 'videojuegos', ico: '🎮', afirmacion: '«Los videojuegos bajan el rendimiento escolar.»', respuestas: {
      viena: ['Sí: se compara el tiempo de juego con las calificaciones, o se hace un estudio donde unos alumnos reciben una consola y otros no.'],
      popper: ['La desmentiría que los alumnos que juegan no tengan peor rendimiento que los que no juegan, cuando se comparan en igualdad de condiciones.'],
      kuhn: ['Viene de un paradigma que ve la pantalla como amenaza. Anomalía: estudios que encuentran que algunos juegos mejoran la atención o habilidades espaciales.'],
      lakatos: ['Núcleo: «el tiempo de juego le quita tiempo al estudio». Cinturón: qué tipo de juego, cuántas horas, a qué edad. Si solo se ajusta después de cada estudio que no cuadra, se vuelve degenerativo.'],
      feyerabend: ['Lo que saben los propios jugadores y sus familias (qué aprenden jugando, con quién juegan) también es un saber que vale escuchar.'],
      morin: ['No es solo el juego: influyen el sueño, la supervisión familiar, el tipo de juego y la motivación. Una relación no es necesariamente una causa.'],
      evidencia: ['Por ejemplo, Weis y Cerankosky (2010) encontraron que niños a quienes se les dio una consola bajaron en lectura y escritura; otros estudios (Bavelier y colaboradores) reportan mejoras en atención visual. La evidencia es mixta.'],
      veredicto: ['Es una hipótesis científica que se puede probar, pero así de general es demasiado simple: depende de cuánto, qué y cómo se juega. Conocimiento fáctico en construcción, no una verdad cerrada.'] } },
    { id: 'mozart', ico: '🎻', afirmacion: '«Escuchar música clásica mejora la concentración y la inteligencia.»', respuestas: {
      viena: ['Sí: se mide la concentración o una prueba de razonamiento después de escuchar música clásica, comparada con silencio u otra música.'],
      popper: ['La desmiente que quienes escuchan música clásica no rindan mejor que quienes están en silencio. Al repetir los experimentos, el efecto no aparece o es mínimo y pasajero.'],
      kuhn: ['Nació de un experimento de 1993 que se volvió fama popular («efecto Mozart»). Anomalía: los estudios posteriores no lograron repetirlo.'],
      lakatos: ['Núcleo: «la música clásica activa el cerebro». Cinturón: «solo Mozart», «solo en bebés», «solo para tareas espaciales»: ajustes para salvarla sin predecir nada nuevo.'],
      feyerabend: ['La música sí tiene valor en la escuela (emociones, gusto, cultura), y lo que sienten alumnos y maestros al escucharla importa, aunque no «aumente la inteligencia».'],
      morin: ['Concentrarse depende del ambiente, la tarea, el descanso y la emoción. Atribuirlo todo a un tipo de música reduce un fenómeno complejo a una sola causa.'],
      evidencia: ['Por ejemplo, Rauscher, Shaw y Ky (1993) reportaron un efecto breve en tareas espaciales; el metaanálisis de Pietschnig, Voracek y Formann (2010) concluyó que no hay un efecto Mozart confiable.'],
      veredicto: ['Es un neuromito: la idea popular exagera un resultado pequeño que no se replicó. La música puede ambientar y motivar, pero no «sube la inteligencia».'] } },
    { id: 'comunidad', ico: '🌽', afirmacion: '«El saber de la comunidad también debe enseñarse en la escuela.»', respuestas: {
      viena: ['Tal como está, es una afirmación de valor («debe»), no verificable. Lo que sí se puede verificar es si incluir esos saberes mejora la participación o el aprendizaje.'],
      popper: ['La parte del «debe» no es falsable. La parte empírica sí: la desmentiría que los alumnos no aprendan más ni participen más cuando la escuela incorpora saberes de su comunidad.'],
      kuhn: ['Viene del paradigma sociocrítico y del diálogo de saberes. Anomalía del modelo anterior: escuelas que enseñaban contenidos ajenos a la vida de sus alumnos.'],
      lakatos: ['Núcleo: «el aprendizaje es más significativo cuando parte de la realidad del alumno». Cinturón: qué saberes, cómo se integran, con quién. Progresivo si predice mejoras que se comprueban.'],
      feyerabend: ['Es su idea central: la ciencia es una tradición entre otras y no debe excluir otros saberes de antemano. La milpa, la apicultura o la medicina tradicional también son conocimiento.'],
      morin: ['Unir el saber escolar con el de la comunidad es «tejer junto». El riesgo es idealizar: también hay que ponerlo a dialogar con la ciencia.'],
      evidencia: ['Por ejemplo, el enfoque de los «fondos de conocimiento» de Moll, Amanti, Neff y González (1992), o la «ecología de saberes» de Sousa Santos, que está en la Constelación.'],
      veredicto: ['Es una postura ética y política (un «debe»), con una parte que sí se puede investigar científicamente. Conocimiento de tipo sociocrítico; coincide con la propuesta de la NEM.'] } },
  ],
};
// Sorteo de la afirmación: la misma formación de equipos baraja las variantes con su propio orden,
// y cada equipo toma la de su número (equipo 1 → primera del sorteo, equipo 2 → segunda…).
const semilla = s => [...String(s)].reduce((h, c) => (Math.imul(h ^ c.charCodeAt(0), 16777619)) >>> 0, 2166136261);
export function varianteDe(A, eq, alumnoId) {
  if (!A || !A.variantes) return null;
  const n = A.variantes.length, idx = [...Array(n).keys()];
  let r = semilla((eq ? eq.formacion || 'actual' : 'individual') + '|' + A.clave);
  for (let i = n - 1; i > 0; i--) { r = (Math.imul(r, 1103515245) + 12345) >>> 0; const j = r % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  const num = eq ? (Number(eq.numero) || (semilla(eq.id) % n) + 1) : (semilla(alumnoId || '') % n) + 1;
  return A.variantes[idx[(num - 1) % n]];
}
export const respuestasDe = (A, V) => (V && V.respuestas) || A.respuestas || {};

// Coevaluación: criterios de 1 a 4
export const COEV = [
  ['dominio', 'Dominio del autor', 'Explican sus ideas con seguridad y sin leer todo.'],
  ['claridad', 'Claridad', 'Se entiende; usan ejemplos y sus propias palabras.'],
  ['pedagogia', 'Relación con la pedagogía', 'Muestran qué le dice el autor a la educación.'],
  ['tiempo', 'Tiempo y ficha', 'Respetan el tiempo y su ficha está completa.'],
];
export const COEV_NIV = [[1, 'En inicio'], [2, 'En desarrollo'], [3, 'Bien'], [4, 'Excelente']];

export function sugerirCuadro(A, celdas) {
  celdas = celdas || {};
  const total = A.filas.length * A.columnas.length;
  const textos = A.filas.flatMap(([f]) => A.columnas.map(([c]) => celdas[`${f}_${c}`]));
  const llenas = textos.filter(v => palabras(v) >= MIN_PALABRAS_CELDA).length, cortas = textos.filter(v => palabras(v) > 0 && palabras(v) < MIN_PALABRAS_CELDA).length;
  const inv = A.filas.filter(x => x[3]), fu = inv.filter(([f]) => (celdas[`${f}_fuente`] || '').trim()).length;
  const nota = inv.length ? 8 * llenas / total + 2 * fu / inv.length : 10 * llenas / total;
  return { nota: r1(nota), detalle: `${llenas}/${total} celdas llenas${cortas ? ` (+${cortas} con menos de ${MIN_PALABRAS_CELDA} palabras, no cuentan)` : ''}${inv.length ? ` · ${fu}/${inv.length} fuente${inv.length === 1 ? '' : 's'} de investigación` : ''}` };
}

// ---------- 🧭 ¿Qué paradigma es? · g: 'par' (P, I, S) o 'lin' (L lineal, S sistémica)
export const PARADIGMAS_OP = { par: [['P', 'Positivista', '#2E6FA8'], ['I', 'Interpretativo', '#3F7A4F'], ['S', 'Sociocrítico', '#A63D2F']], lin: [['L', 'Lineal', '#6B5B4B'], ['S', 'Sistémica', '#2BA3A0']] };
export const QUE_PARADIGMA = [
  { g: 'par', niv: 1, e: '📈', q: 'Efecto de un programa de lectura en voz alta sobre la comprensión lectora en alumnos de 4.º de primaria: estudio cuasiexperimental', c: 'P', x: 'Mide el efecto de una intervención comparando grupos: busca explicar y controlar. Es el ejemplo del compendio: «medir el efecto de un programa de lectura».' },
  { g: 'par', niv: 1, e: '📊', q: 'Relación entre el nivel socioeconómico y el rendimiento en matemáticas en telesecundarias de Campeche', c: 'P', x: 'Relaciona variables medibles para encontrar regularidades, como la tradición de Durkheim.' },
  { g: 'par', niv: 1, e: '🎙️', q: 'Ser maestra en una escuela multigrado: historias de vida de docentes rurales', c: 'I', x: 'Las historias de vida buscan comprender cómo viven las personas su experiencia: investigación cualitativa de la tradición comprensiva.' },
  { g: 'par', niv: 1, e: '🏫', q: 'Cómo viven los docentes de secundaria la llegada de la Nueva Escuela Mexicana: estudio fenomenológico', c: 'I', x: 'Busca el sentido que los docentes dan a la reforma: «entender cómo viven los docentes la reforma».' },
  { g: 'par', niv: 1, e: '🤝', q: 'Investigación-acción participativa con madres y padres para reducir la deserción en una secundaria técnica', c: 'S', x: 'La comunidad diagnostica y resuelve su propio problema: conocer para transformar.' },
  { g: 'par', niv: 1, e: '✊', q: 'Alfabetización crítica con jóvenes de una colonia popular desde la pedagogía de Paulo Freire', c: 'S', x: 'Freire y la educación popular son herederos de la tradición crítica: buscan la emancipación.' },
  { g: 'par', niv: 2, e: '🧪', q: 'Correlación entre las horas de sueño y el promedio escolar en estudiantes de bachillerato', c: 'P', x: 'Una correlación entre variables medidas: explicar y predecir.' },
  { g: 'par', niv: 2, e: '📝', q: 'Diseño y validación de un cuestionario para medir la ansiedad ante los exámenes', c: 'P', x: 'Construir un instrumento de medición confiable y válido es propio de la investigación cuantitativa.' },
  { g: 'par', niv: 2, e: '🌍', q: 'Comparación de los resultados de PISA entre escuelas públicas y privadas', c: 'P', x: 'Los grandes estudios internacionales como PISA son el ejemplo del compendio de la tradición positivista en educación.' },
  { g: 'par', niv: 2, e: '🔍', q: 'Los significados que los alumnos atendidos por USAER atribuyen a la inclusión: estudio de caso', c: 'I', x: 'El estudio de caso que busca significados es investigación interpretativa.' },
  { g: 'par', niv: 2, e: '🧸', q: 'Etnografía de un salón de preescolar: rutinas, juego y normas no escritas', c: 'I', x: 'La etnografía escolar es uno de los métodos típicos del paradigma interpretativo.' },
  { g: 'par', niv: 2, e: '♿', q: 'Talleres con la comunidad escolar para diagnosticar y transformar las prácticas de exclusión hacia alumnos con discapacidad', c: 'S', x: 'Talleres participativos con la intención de transformar: paradigma sociocrítico.' },
  { g: 'par', niv: 2, e: '🔁', q: 'Los docentes investigan su propia práctica para transformar la evaluación en su escuela', c: 'S', x: 'Es investigación-acción: los participantes investigan para cambiar su propia realidad.' },
  { g: 'par', niv: 2, e: '📋', q: '«La investigadora aplicó una encuesta a 400 docentes, mantuvo distancia y neutralidad y analizó los datos con estadística inferencial.»', c: 'P', x: 'Distancia, neutralidad, encuesta y estadística: los rasgos del paradigma positivista.' },
  { g: 'par', niv: 2, e: '📓', q: '«La investigadora convivió seis meses con la comunidad escolar, llevó un diario de campo y buscó comprender el sentido que las familias dan a la escuela.»', c: 'I', x: 'Interacción, implicación, observación y búsqueda de significados: paradigma interpretativo.' },
  { g: 'par', niv: 2, e: '⚖️', q: '«El conocimiento nunca es neutral: siempre está ligado a intereses, y esta investigación busca liberar a los participantes de la dominación.»', c: 'S', x: 'Es la tesis central de la tradición crítica, de Marx a la Escuela de Fráncfort.' },
  { g: 'par', niv: 3, e: '🧱', q: 'Durkheim: «hay que tratar los hechos sociales como cosas»', c: 'P', x: 'Las normas y las instituciones existen fuera de los individuos y pueden estudiarse objetivamente, desde fuera.' },
  { g: 'par', niv: 3, e: '🪜', q: 'Comte: la humanidad pasa por los estadios teológico, metafísico y positivo', c: 'P', x: 'En el estadio positivo solo se buscan, mediante la observación, las leyes que relacionan los hechos.' },
  { g: 'par', niv: 3, e: '💭', q: 'Weber: el científico social debe interpretar el sentido que los actores dan a sus acciones', c: 'I', x: 'Es la sociología comprensiva de Max Weber.' },
  { g: 'par', niv: 3, e: '🗨️', q: 'Gadamer: comprender es un diálogo entre el horizonte del intérprete y el de lo interpretado', c: 'I', x: 'La hermenéutica de Gadamer es el método general de las ciencias humanas.' },
  { g: 'par', niv: 3, e: '🛠️', q: 'Habermas: el interés técnico, que busca controlar la naturaleza', c: 'P', x: 'Es el interés de las ciencias empírico-analíticas.' },
  { g: 'par', niv: 3, e: '🤲', q: 'Habermas: el interés práctico, que busca el entendimiento entre las personas', c: 'I', x: 'Es el interés de las ciencias hermenéuticas.' },
  { g: 'par', niv: 3, e: '🕊️', q: 'Habermas: el interés emancipatorio, que busca liberar a las personas de la dominación', c: 'S', x: 'Es el interés de las ciencias críticas.' },
  { g: 'par', niv: 3, e: '🌐', q: 'La realidad es construida socialmente y hay múltiples realidades', c: 'I', x: 'Así entiende la realidad el paradigma interpretativo.' },
  { g: 'par', niv: 3, e: '🏛️', q: 'La realidad es histórica y está atravesada por relaciones de poder', c: 'S', x: 'Así entiende la realidad el paradigma sociocrítico.' },
  // pensamiento lineal o sistémico (3.2 y 3.3)
  { g: 'lin', niv: 1, e: '⏰', q: 'Kevin llega tarde, se le hace un reporte; si sigue llegando tarde, más reportes', c: 'L', x: 'Es la primera reacción lineal de la escuela en el caso de Kevin: causa → efecto. Los reportes se acumularon y nada cambió.' },
  { g: 'lin', niv: 1, e: '🏠', q: 'La trabajadora social descubre que Kevin cuida a sus hermanos porque su mamá entró al turno temprano; la escuela se coordina con una vecina', c: 'S', x: 'La escuela, la familia, el empleo de la madre y el transporte forman un sistema: la solución apareció al mirar el sistema completo.' },
  { g: 'lin', niv: 1, e: '🔄', q: 'El alumno no estudia porque no le gusta la materia, no le gusta porque reprueba y reprueba porque no estudia', c: 'S', x: 'Es una relación circular, con retroalimentación: no se entiende con una sola cadena de causas.' },
  { g: 'lin', niv: 2, e: '🧩', q: 'Para enseñar fracciones primero hay que dominar la división', c: 'L', x: 'Identificar prerrequisitos es un uso útil del pensamiento lineal en educación.' },
  { g: 'lin', niv: 2, e: '🌡️', q: 'El clima de una escuela surge de las relaciones entre todos, no de cada salón por separado', c: 'S', x: 'Es una propiedad emergente: el todo es más que la suma de las partes.' },
  { g: 'lin', niv: 2, e: '✂️', q: 'Descartes: dividir cada dificultad en tantas partes como sea posible para resolverla mejor', c: 'L', x: 'Es el precepto que la ciencia clásica combinó con el razonamiento lineal.' },
  { g: 'lin', niv: 2, e: '💧', q: 'El agua moja, pero ni el hidrógeno ni el oxígeno mojan por separado', c: 'S', x: 'Ejemplo de propiedad emergente de la Teoría General de los Sistemas de Bertalanffy.' },
  { g: 'lin', niv: 2, e: '🧮', q: 'Diseñar un experimento controlado: se cambia una sola variable y se mide su efecto', c: 'L', x: 'El experimento controlado aísla una causa y su efecto: pensamiento lineal.' },
  { g: 'lin', niv: 3, e: '🛤️', q: 'Equifinalidad: se puede llegar al mismo resultado por caminos distintos', c: 'S', x: 'Es una de las características de los sistemas.' },
  { g: 'lin', niv: 3, e: '🎯', q: 'Si A causa B y B causa C, conociendo A podemos predecir C, como fichas de dominó', c: 'L', x: 'Es la definición del razonamiento lineal de la ciencia clásica.' },
];

// ---------- ⚡ Arena en vivo: conjuntos de preguntas (o[0] es la correcta; se barajan)
export const ARENA = {
 "sem1": {
  "titulo": "Semana 1 · Qué es investigar y las tres rutas",
  "preguntas": [
   {
    "q": "¿Qué tres características tiene la investigación, según Hernández Sampieri?",
    "o": [
     "Sistemática, crítica y empírica",
     "Rápida, barata y sencilla",
     "Opinión, intuición y gusto",
     "Teórica, abstracta y filosófica"
    ],
    "x": "Sistemática porque sigue un orden, crítica porque se evalúa constantemente y empírica porque usa datos de la realidad."
   },
   {
    "q": "Preguntar a cincuenta clientes qué salsa prefieren y anotar sus respuestas, ¿es investigar?",
    "o": [
     "Sí: hay pregunta, orden y datos de la realidad",
     "No: solo es platicar con clientes",
     "No: investigar solo se hace en laboratorios",
     "Sí, pero solo si se publica"
    ],
    "x": "Tiene una pregunta clara, un procedimiento y datos propios."
   },
   {
    "q": "¿Qué enfoque trabaja con números para medir y probar hipótesis?",
    "o": [
     "Cuantitativo",
     "Cualitativo",
     "Narrativo",
     "Ninguno"
    ],
    "x": "El enfoque cuantitativo mide con números y es secuencial."
   },
   {
    "q": "¿Qué enfoque busca comprender significados a profundidad con pocos casos?",
    "o": [
     "Cualitativo",
     "Cuantitativo",
     "Experimental",
     "Estadístico"
    ],
    "x": "El cualitativo escucha y observa a fondo, sin buscar generalizar."
   },
   {
    "q": "«¿Qué porcentaje de los clientes prefiere el picante?» ¿Qué enfoque es?",
    "o": [
     "Cuantitativo",
     "Cualitativo",
     "Mixto",
     "Ninguno"
    ],
    "x": "Se responde con un número: es cuantitativo."
   },
   {
    "q": "«¿Qué significa para un taquero su oficio?» ¿Qué enfoque es?",
    "o": [
     "Cualitativo",
     "Cuantitativo",
     "Experimental",
     "Correlacional"
    ],
    "x": "Busca comprender un significado: es cualitativo."
   },
   {
    "q": "¿Qué lógica sigue el enfoque cuantitativo?",
    "o": [
     "Deductiva: de lo general a lo particular",
     "Inductiva: de lo particular a lo general",
     "Circular y sin orden",
     "Ninguna"
    ],
    "x": "Parte de teorías e hipótesis y las pone a prueba con datos."
   },
   {
    "q": "¿Qué es lo propio del enfoque mixto?",
    "o": [
     "Integrar datos cuantitativos y cualitativos en conclusiones conjuntas",
     "Aplicar dos cuestionarios distintos",
     "Hacer la mitad del estudio en equipo",
     "Usar solo entrevistas abiertas"
    ],
    "x": "No basta con tener dos instrumentos: hay que integrar los resultados."
   },
   {
    "q": "Primero una encuesta a doscientos clientes y después entrevistas a diez para explicar los resultados. ¿Qué diseño mixto es?",
    "o": [
     "Explicativo secuencial",
     "Exploratorio secuencial",
     "Triangulación concurrente",
     "Cualitativo puro"
    ],
    "x": "Primero números y luego palabras para explicarlos."
   },
   {
    "q": "¿Cuál enfoque es mejor?",
    "o": [
     "El que responde tu pregunta",
     "Siempre el cuantitativo",
     "Siempre el cualitativo",
     "Siempre el mixto"
    ],
    "x": "Hernández Sampieri señala que los enfoques son igualmente valiosos."
   },
   {
    "q": "¿Cuántas etapas tiene la ruta cualitativa?",
    "o": [
     "Nueve",
     "Diez",
     "Cinco",
     "Tres"
    ],
    "x": "La cuantitativa tiene diez; la cualitativa, nueve."
   },
   {
    "q": "¿Cuál de estos NO es investigar?",
    "o": [
     "Copiar de una página web la definición de gastronomía",
     "Probar tres tiempos de horneado y medir cuál da el mejor pan",
     "Encuestar a clientes sobre el servicio",
     "Registrar cada día cuánto arroz se tira"
    ],
    "x": "Copiar una definición no tiene pregunta, método ni datos propios."
   }
  ]
 },
 "sem2": {
  "titulo": "Semana 2 · Las diez etapas, la idea y el tema delimitado",
  "preguntas": [
   {
    "q": "¿Cuál es la primera etapa del proceso cuantitativo?",
    "o": [
     "La idea",
     "El planteamiento del problema",
     "La muestra",
     "El reporte"
    ],
    "x": "Todo empieza con una idea, casi siempre vaga."
   },
   {
    "q": "¿En qué etapa se decide a quiénes y a cuántos estudiar?",
    "o": [
     "Siete: la muestra",
     "Dos: el planteamiento",
     "Cinco: la hipótesis",
     "Diez: el reporte"
    ],
    "x": "La muestra se decide en la etapa siete."
   },
   {
    "q": "«Con más clientes se desperdicia menos arroz.» ¿En qué etapa se escribe algo así?",
    "o": [
     "Cinco: la hipótesis",
     "Uno: la idea",
     "Tres: la literatura",
     "Ocho: los datos"
    ],
    "x": "Es una afirmación que se pondrá a prueba: una hipótesis."
   },
   {
    "q": "¿Qué etapas se ven en el primer parcial?",
    "o": [
     "De la uno a la cuatro",
     "De la cinco a la ocho",
     "La nueve y la diez",
     "Todas"
    ],
    "x": "Idea, planteamiento, literatura y alcance."
   },
   {
    "q": "Un cliente te comenta que ya no encuentra pan de cazón como el de antes. ¿De qué fuente salió la idea?",
    "o": [
     "Conversación",
     "Materiales escritos",
     "Teorías",
     "Intuición"
    ],
    "x": "Salió de una plática: conversación."
   },
   {
    "q": "¿Qué hace novedosa a una idea que ya se investigó?",
    "o": [
     "Llevarla a otro lugar, negocio, época o población",
     "Cambiarle el título",
     "Hacerla más larga",
     "Copiar el mismo estudio"
    ],
    "x": "Medir el desperdicio en Cancún no es lo mismo que en cocinas económicas de Campeche."
   },
   {
    "q": "«La gastronomía mexicana» como tema de protocolo es…",
    "o": [
     "Demasiado amplio",
     "Ya delimitado",
     "Perfecto para un cuatrimestre",
     "No es un tema"
    ],
    "x": "Hay que pasarlo por el embudo."
   },
   {
    "q": "¿Cuáles son las cuatro preguntas del embudo para delimitar?",
    "o": [
     "Qué, con quiénes, dónde y cuándo",
     "Quién, cómo, cuánto y por qué",
     "Idea, tema, título y autor",
     "Cuándo, cuánto, cuál y cómo"
    ],
    "x": "Con ellas el tema amplio queda delimitado."
   },
   {
    "q": "«El desperdicio de arroz en cinco cocinas económicas del centro de Campeche.» ¿Qué le falta?",
    "o": [
     "El cuándo",
     "El qué",
     "El dónde",
     "Con quiénes"
    ],
    "x": "No dice en qué periodo se hará."
   },
   {
    "q": "¿Qué se escribe primero?",
    "o": [
     "El tema delimitado",
     "El título llamativo",
     "Las conclusiones",
     "El índice"
    ],
    "x": "El título se afina al final."
   },
   {
    "q": "Una idea muy interesante, pero sin permiso para entrar a las cocinas, falla en…",
    "o": [
     "La viabilidad",
     "La novedad",
     "La intriga",
     "El título"
    ],
    "x": "Sin acceso, el estudio no se puede hacer."
   },
   {
    "q": "«Demostrar que la cochinita campechana es la más rica del mundo» es…",
    "o": [
     "Todavía no investigable: es un juicio de gusto",
     "Una buena idea",
     "Un tema delimitado",
     "Una hipótesis probada"
    ],
    "x": "Se podría volver investigable, por ejemplo, con una cata a ciegas."
   }
  ]
 },
 "sem3": {
  "titulo": "Semana 3 · Planteamiento: objetivos, preguntas y justificación",
  "preguntas": [
   {
    "q": "¿Qué es plantear el problema?",
    "o": [
     "Afinar y estructurar formalmente la idea de investigación",
     "Escribir el título del trabajo",
     "Buscar artículos en internet",
     "Aplicar el cuestionario"
    ],
    "x": "Hernández Sampieri, capítulo tres."
   },
   {
    "q": "¿Qué elementos lleva el planteamiento cuantitativo?",
    "o": [
     "Objetivos, preguntas, justificación, viabilidad y deficiencias",
     "Título, índice y portada",
     "Muestra, datos y análisis",
     "Hipótesis y conclusiones"
    ],
    "x": "Son los cinco elementos del planteamiento."
   },
   {
    "q": "¿Con qué se escribe un objetivo?",
    "o": [
     "Con un verbo en infinitivo",
     "Con una pregunta",
     "Con un adjetivo",
     "Con un número"
    ],
    "x": "Determinar, describir, comparar, identificar."
   },
   {
    "q": "¿Cuál objetivo está mejor escrito?",
    "o": [
     "Determinar el gasto promedio de los clientes de tres cafeterías del centro en enero de 2027",
     "Conocer la comida",
     "Hacer una encuesta bonita",
     "Ver qué pasa en las cafeterías"
    ],
    "x": "Tiene verbo, qué, con quiénes, dónde y cuándo."
   },
   {
    "q": "«Es conveniente porque ayudará a los dueños a reducir costos.» ¿Qué criterio de justificación es?",
    "o": [
     "Implicaciones prácticas",
     "Valor teórico",
     "Utilidad metodológica",
     "Viabilidad"
    ],
    "x": "Ayuda a resolver un problema real."
   },
   {
    "q": "«Dejará un formato sencillo para registrar la merma.» ¿Qué criterio es?",
    "o": [
     "Utilidad metodológica",
     "Relevancia social",
     "Valor teórico",
     "Conveniencia"
    ],
    "x": "Deja una herramienta que otros pueden usar."
   },
   {
    "q": "¿Qué pregunta la viabilidad?",
    "o": [
     "Si hay tiempo, dinero y acceso para hacer el estudio",
     "Si el tema es bonito",
     "Si ya existe el título",
     "Si el maestro lo aprueba"
    ],
    "x": "Recursos financieros, humanos y materiales, tiempo y acceso."
   },
   {
    "q": "¿Cuál pregunta de investigación se puede responder con datos?",
    "o": [
     "¿Qué calificación del uno al diez dan los clientes al sabor del menú del día?",
     "¿La comida es arte?",
     "¿Qué opino yo del servicio?",
     "¿Por qué existe la cocina?"
    ],
    "x": "Tiene algo concreto que se puede medir."
   }
  ]
 }
};

// ---------- ⚖️ Tribunal de la ciencia (en vivo): los casos y los veredictos vienen de data/laboratorio.json (casos, lentes).
// Cada alumno es juez con la «toga» de un autor; la toga cambia en cada caso para que todos pasen por varios autores.
export const TR_LENTES = ['viena', 'popper', 'kuhn', 'lakatos', 'feyerabend'];
export const TR_VER = [['si', '✅', 'Es ciencia', '#3F7A4F'], ['no', '❌', 'No es ciencia', '#C0503F'], ['dep', '🤔', 'Depende', '#C8952E']];
export const TR_MIN_ARG = 8;
const hashTxt = s => [...String(s)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7);
export const trLente = (alumnoId, idx) => TR_LENTES[(hashTxt(alumnoId) + idx) % TR_LENTES.length];
const nPal = t => (String(t || '').trim().match(/\S+/g) || []).length;
// 100 si coincide con lo que diría su autor; +50 si argumentó con al menos TR_MIN_ARG palabras.
export const trPuntos = (r, caso) => !r || !caso ? 0 : (r.v === (caso.v[r.l] || [])[0] ? 100 : 0) + (nPal(r.arg) >= TR_MIN_ARG ? 50 : 0);
export const TR_CASOS_SUGERIDOS = ['astro', 'psico', 'vak', 'homeo', 'milpa', 'ia'];

// ---------- 🧪 Modo prueba del docente: un «alumno» que no existe en la lista del grupo (no hay documento
// grupos/{g}/alumnos/prueba-docente), así no aparece en listas, calificaciones, reportes ni Coordinación.
// Escribe con la sesión del docente (las reglas ya le permiten todo). En los rankings va «fuera de concurso».
export const PRUEBA_ID = 'prueba-docente';
export const PRUEBA_NOMBRE = 'Docente (prueba)';

// ======================================================= ACTIVIDADES DESDE EL 9 DE NOVIEMBRE (sencillas, como en Orígenes)
// Cada clase: un juego de 5 minutos para calentar, una actividad corta (en equipo o individual), puesta en común y clave.

// ---------- 🧩 Mi autor en cuatro cuadros (Lun 9 nov · cierre del Tema 4). Una columna; a cada equipo le toca por
// sorteo un autor o subtema (variantes). La clave sale del compendio (4.4 a 4.7).
CUADROS['mi-autor'] = {
  id: 'act-mi-autor', ind: 'tarea-mi-autor', clave: 'miAutor',
  titulo: 'Mi autor en cuatro cuadros', kicker: 'Tema 4 · Concepción contemporánea de la ciencia (4.4 a 4.7)', archivo: 'Mi_autor',
  sorteo: 'El autor que le tocó a su equipo por sorteo', sorteoInd: 'Tu autor', nombreVariante: 'El autor',
  ayuda: 'Lean en el compendio el subtema de su autor y llenen los cuatro cuadros <b>con sus palabras</b>. Al final lo explican al grupo en un minuto.',
  columnas: [['equipo', 'Lo que escribe el equipo', '#3E5BA8']],
  filas: [
    ['idea', 'Su idea en una frase', '¿Qué propone? Díganlo como se lo dirían a un compañero.'],
    ['aula', 'Un ejemplo en el aula', 'Una situación de una escuela que se explica con esta idea.'],
    ['critica', 'Una crítica o un riesgo', '¿Dónde se queda corto o qué peligro tiene si se lee mal?'],
    ['investigo', 'Qué le dice a mi investigación', '¿Qué cambiaría en una investigación (la suya o una de pedagogía) si se toma en serio esta idea?'],
  ],
  variantes: [
    { id: 'lakatos', ico: '🧱', afirmacion: '4.4 · Imre Lakatos: los programas de investigación', respuestas: {
      idea: ['La ciencia no avanza con teorías sueltas, sino con programas de investigación: un núcleo duro que no se toca y un cinturón protector de hipótesis que se ajusta cuando llegan datos contrarios. Un programa es progresivo si predice hechos nuevos y degenerativo si solo se justifica.'],
      aula: ['El constructivismo como programa: el núcleo es «el conocimiento se construye activamente»; si una estrategia falla, se ajusta el cinturón (faltó andamiaje, los conocimientos previos no eran los supuestos) en lugar de abandonar el núcleo.'],
      critica: ['Saber si un programa es progresivo o degenerativo solo se ve con el tiempo; mientras tanto, cualquier ajuste puede usarse para justificar fracasos.'],
      investigo: ['Distinguir mi supuesto central de mis hipótesis auxiliares, y preguntarme si mis ajustes predicen algo nuevo o solo explican lo que ya pasó.'] } },
    { id: 'feyerabend', ico: '🎭', afirmacion: '4.5 · Paul Feyerabend: contra el método', respuestas: {
      idea: ['Ninguna regla metodológica fija garantiza el progreso: en la historia de la ciencia todas se han violado alguna vez con éxito (Galileo). De ahí su «todo vale» y el anarquismo epistemológico: defender la proliferación de teorías y que la ciencia sea una tradición entre otras.'],
      aula: ['Una maestra exige que todos los proyectos sigan exactamente los mismos pasos del «método científico». Feyerabend diría que imponer un método único empobrece: cada pregunta puede pedir su propio camino.'],
      critica: ['Leído sin cuidado alimenta el relativismo extremo: «da igual la vacuna que el remedio milagroso». Esa lectura no le hace justicia, pero es un riesgo en tiempos de desinformación.'],
      investigo: ['No elegir el método «porque siempre se usa»; considerar otros saberes y teorías alternativas que muestren los puntos débiles de mi enfoque.'] } },
    { id: 'morin', ico: '🕸️', afirmacion: '4.6 · Edgar Morin: el pensamiento complejo', respuestas: {
      idea: ['La ciencia clásica simplificó con disyunción, reducción y abstracción, y fragmentó el conocimiento. Complexus es «lo que está tejido junto»: hay que pensar con los principios dialógico, de recursividad y hologramático.'],
      aula: ['Un salón demasiado ordenado no aprende y uno en caos tampoco (dialógico); cada alumno lleva en sí la cultura de su comunidad (hologramático). En la NEM: campos formativos y ejes articuladores.'],
      critica: ['«Todo está relacionado» puede volverse una frase vacía si no se concreta en métodos; la complejidad también hay que investigarla con rigor.'],
      investigo: ['No reducir mi fenómeno a una sola dimensión: mirar lo biológico, lo psicológico, lo social y lo cultural, y el contexto en que ocurre.'] } },
    { id: 'sociales', ico: '🏫', afirmacion: '4.7 · La cientificidad de las ciencias sociales', respuestas: {
      idea: ['Las ciencias sociales no fracasan por no parecerse a la física: su objeto, el ser humano que da sentido a sus acciones, pide métodos propios. Hay doble hermenéutica (Giddens) y criterios propios de rigor: credibilidad, transferibilidad, consistencia y confirmabilidad.'],
      aula: ['Cuando la palabra «bullying» entró a las escuelas cambió la manera en que alumnos y maestros viven ciertos conflictos: los conceptos regresan a la sociedad y la transforman. A las piedras no les pasa.'],
      critica: ['Si no se cuidan los criterios de rigor, «tener otro método» puede servir de excusa para la falta de rigor.'],
      investigo: ['Dar rigor a mi investigación con los criterios de calidad de la investigación cualitativa (o cuantitativa, según el caso), sin imitar un método idealizado.'] } },
  ],
};

// ---------- 🪞 Mi inercia mental (Mar 10 nov · Tema 5). Individual y sin clave: es personal.
CUADROS['mi-inercia'] = {
  id: 'act-mi-inercia', ind: 'tarea-mi-inercia', clave: 'miInercia', sinClave: true,
  titulo: 'Mi inercia mental', kicker: 'Tema 5.1 · Inercia mental y obstáculos epistemológicos', archivo: 'Mi_inercia',
  ayuda: 'Piensa en algo que das por hecho sobre la educación sin haberlo examinado nunca (por ejemplo, sobre los exámenes, las tareas, la disciplina o «los alumnos de hoy»). Escríbelo con honestidad: no hay respuestas malas.',
  columnas: [['yo', 'Lo que escribo', '#8E5BA8']],
  ejemplo: { caso: 'Una creencia de ejemplo (la tuya debe ser otra)', celdas: {
    creencia_yo: 'Creo que los alumnos que se sientan hasta atrás son los que no quieren estudiar.',
    origen_yo: 'Lo escuché de varios maestros en la secundaria y en la prepa, y lo veía en compañeros de atrás que platicaban mucho.',
    obstaculo_yo: 'Generalización apresurada: saqué una regla para todos los de atrás a partir de unos cuantos compañeros que conocí.',
    duda_yo: 'Hay alumnos que se sientan atrás por timidez, porque llegaron tarde o porque ven bien de lejos. Y con Hanson: quizá solo veo lo que ya espero ver.',
    cambio_yo: 'Me haría cambiar comparar las calificaciones por lugar en el salón. En mi investigación podría sesgarme a observar solo a los de atrás.',
  } },
  filas: [
    ['creencia', 'Mi creencia', '¿Qué doy por hecho sobre la educación?'],
    ['origen', '¿De dónde viene?', '¿La aprendí en mi casa, en mi escuela, de un maestro, de las redes?'],
    ['obstaculo', '¿Qué obstáculo de Bachelard es?', 'Experiencia primera, generalización apresurada, obstáculo verbal, conocimiento unitario o sustancialista. ¿Por qué?'],
    ['duda', '¿Qué la pone en duda?', 'Un dato, una experiencia o una lectura del compendio que la cuestione.'],
    ['cambio', '¿Qué me haría cambiar de opinión?', '¿Y cómo podría sesgar mi propia investigación? (pregunta 7 del proyecto)'],
  ],
};

// ---------- 🌽 Saberes de la vida (Mar 10 nov · 6.1 y 6.2). Es el cuadro comparativo del programa (actividad con
// docente). A cada equipo le toca por sorteo un saber local; la clave es la misma para todos (lo que dice el compendio).
CUADROS.saberes = {
  id: 'act-saberes', ind: 'tarea-saberes', clave: 'saberes',
  titulo: 'Saberes de la vida: conocimiento ordinario y conocimiento científico', kicker: 'Tema 6 · Conocimiento científico y conocimiento ordinario (6.1 y 6.2)', archivo: 'Saberes_de_la_vida',
  sorteo: 'El saber que le tocó a su equipo por sorteo', sorteoInd: 'Tu saber', nombreVariante: 'El saber',
  ayuda: 'Comparen su saber visto como <b>conocimiento ordinario o local</b> (como lo sabe la comunidad) y como <b>conocimiento científico</b> (como lo estudia la ciencia). Usen ejemplos de su comunidad o de la escuela. La fila <b>🔎 Investiga</b> pide una fuente de lo que dice la ciencia sobre su saber.',
  columnas: [['ordinario', 'Como saber de la comunidad', '#C98A2C'], ['cientifico', 'Como conocimiento científico', '#2E6FA8']],
  // Ejemplo resuelto con OTRO saber (que no le toca a ningún equipo), para que vean cómo se contesta sin copiarlo.
  ejemplo: { caso: '🐝 La miel de la abeja melipona (xunán kab) en la península', celdas: {
    origen_ordinario: 'Los mayas la cultivan desde hace siglos en jobones (troncos huecos). Lo produjeron generaciones de familias que observaron a las abejas en el monte.',
    origen_cientifico: 'Lo producen biólogos y químicos de universidades y centros de investigación que estudian a las abejas sin aguijón y analizan su miel en el laboratorio.',
    transmision_ordinario: 'En la familia: el abuelo le enseña al nieto a abrir el jobón sin dañar la cría y cuándo cosechar. Casi todo es oral y se aprende haciendo.',
    transmision_cientifico: 'Por escrito: artículos, tesis, congresos y cursos para productores. Cualquiera puede leerlo y revisarlo.',
    validacion_ordinario: 'Se cree porque «siempre ha funcionado»: las abuelas han visto por generaciones que la miel ayuda con los ojos y las heridas.',
    validacion_cientifico: 'Se pone a prueba: se analizan muestras en laboratorio para ver si de verdad combaten bacterias, y otros investigadores pueden repetirlo.',
    alcance_ordinario: 'Funciona en la península, con estas abejas, estas flores y este clima; en otra región quizá no aplica igual.',
    alcance_cientifico: 'Busca explicar por qué funciona en cualquier lugar (qué sustancias de la miel actúan), aunque sus resultados son provisionales.',
    fortalezas_ordinario: 'Cuida a la abeja y al monte, se basa en siglos de observación y es parte de la identidad de la comunidad.',
    fortalezas_cientifico: 'Puede comprobar qué usos sí funcionan, explicar por qué y ayudar a proteger a una abeja que está en peligro.',
    limites_ordinario: 'Algunas creencias no se han comprobado (por ejemplo, que cura cualquier enfermedad) y el saber se pierde si los jóvenes ya no lo aprenden.',
    limites_cientifico: 'Puede despreciar el saber de los meliponicultores o quedarse en artículos que la comunidad nunca lee.',
    dicen_ordinario: 'La comunidad la usa para los ojos y las heridas. La ciencia le dio la razón en parte: el saber local había notado algo real mucho antes.',
    dicen_cientifico: 'Hay estudios de laboratorio que encontraron que esta miel frena el crecimiento de algunas bacterias; no hay pruebas de que cure «de todo». (Abajo, en Fuente: autor, título, año y enlace).',
  } },
  filas: [
    ['origen', 'Origen', '¿De dónde sale? ¿Quién lo produce?'],
    ['transmision', 'Cómo se transmite', '¿En la familia y la comunidad, o en la escuela, las revistas y los congresos?'],
    ['validacion', 'Cómo se valida', '¿Porque funciona y se ha hecho siempre, o porque se pone a prueba y se somete a crítica?'],
    ['alcance', 'Alcance', '¿Local (funciona en su contexto) o universal?'],
    ['fortalezas', 'Fortalezas', '¿En qué es bueno este saber?'],
    ['limites', 'Limitaciones', '¿Dónde puede fallar?'],
    ['dicen', 'Lo que dice la ciencia de este saber', 'Busquen qué ha estudiado la ciencia sobre su saber: qué confirmó, qué explicó o qué no ha comprobado.', true],
  ],
  respuestas: {
    origen: ['La experiencia de generaciones en relación con su territorio: lo produce la comunidad.', 'La investigación sistemática de comunidades científicas, con teorías y métodos explícitos.'],
    transmision: ['De forma oral y práctica, en la familia y la comunidad: se aprende haciendo junto a quien sabe.', 'Por escrito y de forma pública: libros, revistas, congresos, la escuela y la universidad.'],
    validacion: ['Porque funciona en la práctica y ha resistido el tiempo; rara vez se pone a prueba deliberadamente (es poco crítico).', 'Se somete a prueba y a crítica pública (cánones de cientificidad): verificable, provisional, comunicable.'],
    alcance: ['Contextual: funciona muy bien en su territorio, pero puede fallar fuera de él.', 'Busca generalizar, aunque también tiene límites y sus verdades son provisionales.'],
    fortalezas: ['Práctico, pertinente y probado por generaciones; a veces la ciencia lo explica siglos después (milpa, nixtamalización).', 'Sistemático, crítico y comunicable; puede explicar por qué algo funciona y corregir errores.'],
    limites: ['Poco sistemático y poco crítico: también puede equivocarse gravemente (el Sol que «gira» alrededor de la Tierra).', 'Puede despreciar otros saberes (cientificismo, epistemicidio) o quedar lejos de la vida de las personas.'],
    dicen: ['Respuesta abierta: según su saber. Ojo con los dos riesgos del compendio: el cientificismo (solo vale la ciencia) y el relativismo ingenuo (todo vale igual para todo).', 'Respuesta abierta: por ejemplo, la ciencia de la nutrición explicó los beneficios de la nixtamalización; muchos medicamentos salieron de plantas medicinales, aunque no todo remedio resistió la comprobación.'],
  },
  variantes: [
    { id: 'milpa', ico: '🌽', afirmacion: 'La milpa: maíz, frijol y calabaza sembrados juntos' },
    { id: 'nixtamal', ico: '🫓', afirmacion: 'La nixtamalización: cocer el maíz con cal' },
    { id: 'herbolaria', ico: '🌿', afirmacion: 'La medicina tradicional y la herbolaria (remedios de plantas)' },
    { id: 'pesca', ico: '🎣', afirmacion: 'El conocimiento del mar de los pescadores del Golfo (temporadas, mareas, señales)' },
    { id: 'partera', ico: '🤱', afirmacion: 'El saber de las parteras tradicionales de la península' },
    { id: 'maestro', ico: '🍎', afirmacion: 'El saber tácito de un buen maestro: saber cuándo un grupo está a punto de desbordarse' },
  ],
};

// ---------- 🧠 Analiza un producto «neuro» (Mar 17 nov · Tema 7). Es la tarea del programa (análisis de un producto «neuro»).
CUADROS['producto-neuro'] = {
  id: 'act-producto-neuro', ind: 'tarea-producto-neuro', clave: 'productoNeuro',
  titulo: 'Analiza un producto «neuro»', kicker: 'Tema 7 · El proceso de enseñanza-aprendizaje a la luz de la neurociencia', archivo: 'Producto_neuro',
  sorteo: 'El producto que le tocó a su equipo por sorteo', sorteoInd: 'Tu producto', nombreVariante: 'El producto',
  ayuda: 'Imaginen que se lo quieren vender a su escuela. Júzguenlo con lo que dice el Tema 7 y con los cánones de cientificidad del Tema 2. La fila <b>🔎 Investiga</b> pide buscar en el celular un estudio o una revisión real, con su fuente.',
  columnas: [['equipo', 'Lo que escribe el equipo', '#3E5BA8']],
  ejemplo: { caso: '🍬 Un producto inventado: gomitas «NeuroMax», «30 % más memoria en una semana»', celdas: {
    promete_equipo: 'Que comer dos gomitas al día aumenta 30 % la memoria y mejora las calificaciones en una semana.',
    mito_equipo: 'Que el cerebro se «potencia» con una sustancia mágica, sin estudiar ni practicar (una solución rápida para algo complejo).',
    evidencia_equipo: 'Buscamos en Google Académico y no hay ningún estudio publicado sobre el producto; su página solo tiene testimonios. (Abajo, en Fuente: lo que consultaron, con enlace).',
    canones_equipo: 'No es verificable: no dice quién midió el 30 % ni cómo. Promete demasiado y vende algo.',
    mejor_equipo: 'Práctica de recuperación y práctica espaciada, y dormir bien: sí tienen evidencia y son gratis.',
    veredicto_equipo: 'No lo compraríamos: es publicidad con palabras científicas, no ciencia.',
  } },
  filas: [
    ['promete', 'Qué promete', '¿Qué dice que logra en los alumnos?'],
    ['mito', 'La idea que hay detrás', '¿Qué neuromito o qué idea sobre el cerebro lo sostiene?'],
    ['evidencia', 'Qué dice la evidencia', 'Un estudio o una revisión real: qué encontró, quién lo hizo y cuándo.', true],
    ['canones', 'Los cánones de cientificidad', '¿Cita investigaciones? ¿Son verificables? ¿Promete demasiado? ¿Vende algo?'],
    ['mejor', 'Qué usaríamos en su lugar', 'Un principio con evidencia del Tema 7 (pilares de Dehaene, práctica de recuperación, espaciada, sueño…).'],
    ['veredicto', 'Veredicto del equipo', '¿Lo comprarían para su escuela? ¿Por qué?'],
  ],
  variantes: [
    { id: 'brain-gym', ico: '🤸', afirmacion: '«Gimnasia cerebral»: ejercicios que conectan los dos hemisferios y mejoran el aprendizaje', respuestas: {
      promete: ['Que ciertos movimientos (cruzar brazos y piernas, botones del cerebro) conectan los hemisferios y mejoran la atención, la lectura y el aprendizaje.'],
      mito: ['Que los hemisferios trabajan separados y hay que «conectarlos» con ejercicios específicos.'],
      evidencia: ['El compendio (tabla de neuromitos): no hay evidencia de esos efectos específicos; la actividad física en general sí favorece la salud y el bienestar.'],
      canones: ['Cita poca investigación verificable, promete mucho y se vende en cursos y certificaciones.'],
      mejor: ['Pausas activas por bienestar, sin prometer efectos cerebrales, y atención y compromiso activo (Dehaene).'],
      veredicto: ['No: es un neuromito. Moverse está bien, pero por otras razones.'] } },
    { id: 'apps', ico: '📱', afirmacion: 'Una app de «entrenamiento cerebral»: 10 minutos diarios de juegos para ser más inteligente', respuestas: {
      promete: ['Que jugar sus juegos todos los días aumenta la inteligencia, la memoria y el rendimiento escolar.'],
      mito: ['Que entrenar una tarea mejora el cerebro «en general» (transferencia lejana).'],
      evidencia: ['Las revisiones muestran que se mejora en los juegos que se practican, pero casi no se transfiere a otras tareas ni a la escuela (por ejemplo, Simons et al., 2016).'],
      canones: ['Usa palabras científicas para vender una suscripción; promete demasiado.'],
      mejor: ['Práctica de recuperación y práctica espaciada sobre lo que sí se quiere aprender (Dunlosky et al., 2013).'],
      veredicto: ['No para mejorar el aprendizaje escolar; como juego, sin promesas, está bien.'] } },
    { id: 'vak', ico: '👁️', afirmacion: 'Un test para clasificar a cada alumno como visual, auditivo o kinestésico y enseñarle en su estilo', respuestas: {
      promete: ['Que cada alumno aprende mejor si se le enseña en su estilo, y que el test lo identifica.'],
      mito: ['Los estilos de aprendizaje como rasgos fijos que determinan cómo aprende cada quien.'],
      evidencia: ['Pashler et al. (2008): no hay evidencia de que adaptar la enseñanza al estilo preferido mejore el aprendizaje. Sí ayuda presentar la información en varios formatos a todos.'],
      canones: ['Muy popular, pero cuando se pone a prueba no se sostiene; se vende en cursos para docentes.'],
      mejor: ['Usar varios formatos para todos, según el contenido, y retroalimentación del error.'],
      veredicto: ['No: es un neuromito y además etiqueta a los alumnos.'] } },
    { id: 'hemisferios', ico: '🎨', afirmacion: 'Un curso para «activar el hemisferio derecho» de los alumnos creativos', respuestas: {
      promete: ['Que hay alumnos de hemisferio izquierdo (lógicos) y derecho (creativos), y que el curso activa el derecho.'],
      mito: ['El mito de los hemisferios, que salió de los estudios de Sperry mal interpretados.'],
      evidencia: ['En un cerebro sano los dos hemisferios trabajan juntos por el cuerpo calloso; no hay evidencia de un hemisferio dominante como rasgo de aprendizaje.'],
      canones: ['Se apoya en una investigación real (Sperry, Nobel 1981) pero la exagera; promete demasiado.'],
      mejor: ['La neurociencia habla de redes integradas: actividades que integran pensar, sentir y hacer para todos.'],
      veredicto: ['No: es un neuromito.'] } },
    { id: 'mozart', ico: '🎻', afirmacion: 'Discos de Mozart para que los bebés y los niños sean más inteligentes', respuestas: {
      promete: ['Que escuchar música clásica, sobre todo Mozart, hace más inteligentes a los niños.'],
      mito: ['El «efecto Mozart».'],
      evidencia: ['Fue un efecto pequeño y pasajero en adultos que no se ha confirmado de manera consistente (compendio, tabla de neuromitos).'],
      canones: ['Tomó un estudio pequeño y lo convirtió en un producto; no es verificable lo que promete.'],
      mejor: ['La música vale por sí misma; para aprender: atención, compromiso activo y sueño.'],
      veredicto: ['No para hacerlos más inteligentes; la música sí, por gusto y cultura.'] } },
    { id: 'tres-anos', ico: '👶', afirmacion: 'Un programa de estimulación temprana: «todo se juega antes de los tres años»', respuestas: {
      promete: ['Que si el niño no recibe cierta estimulación antes de los tres años, la oportunidad se pierde para siempre.'],
      mito: ['Que las «ventanas» del cerebro se cierran para siempre.'],
      evidencia: ['Hay periodos sensibles (como los sonidos de una lengua), pero la plasticidad dura toda la vida: nadie está condenado por su cerebro.'],
      canones: ['Usa el miedo de los padres para vender; exagera un hallazgo real.'],
      mejor: ['Ambientes ricos y afectivos a toda edad; en secundaria, aprovechar la plasticidad y cuidar el sueño.'],
      veredicto: ['No como lo vende: lo temprano importa, pero no «todo se juega» ahí.'] } },
  ],
};

// ---------- 🎮 Juegos de 5 minutos (práctica, sin calificación)
// ¿Quién avanza así la ciencia? (Lun 9 nov)
export const AUTORES_T4 = [['viena', 'Círculo de Viena', '#6B5B4B'], ['popper', 'Popper', '#A63D2F'], ['kuhn', 'Kuhn', '#2E6FA8'], ['lakatos', 'Lakatos', '#3F7A4F'], ['feyerabend', 'Feyerabend', '#E07B39'], ['morin', 'Morin', '#8E5BA8']];
export const QUIEN_AVANZA = [
  { e: '✅', q: 'La ciencia avanza verificando: solo tiene sentido lo que se puede comprobar con la experiencia.', c: 'viena', niv: 1, x: 'Es el principio de verificación del Círculo de Viena (positivismo lógico).' },
  { e: '🦢', q: 'Mil cisnes blancos no prueban que todos lo sean; un solo cisne negro lo refuta.', c: 'popper', niv: 1, x: 'La asimetría entre verificar y refutar: por eso Popper propone la falsabilidad.' },
  { e: '🎯', q: 'Una teoría es científica si se puede imaginar una observación que la desmienta.', c: 'popper', niv: 1, x: 'Es la falsabilidad, el criterio de demarcación de Popper.' },
  { e: '🔄', q: 'La ciencia pasa por ciencia normal, anomalías, crisis y revoluciones.', c: 'kuhn', niv: 1, x: 'Es el ciclo de La estructura de las revoluciones científicas (1962).' },
  { e: '🦆', q: 'Después de una revolución, los científicos ven el mundo de otra manera, como el dibujo del pato-conejo.', c: 'kuhn', niv: 1, x: 'Cambiar de paradigma es como un cambio de percepción.' },
  { e: '🧱', q: 'Hay un núcleo duro que no se toca y un cinturón protector que se ajusta cuando llegan datos contrarios.', c: 'lakatos', niv: 1, x: 'Es la estructura de un programa de investigación.' },
  { e: '📈', q: 'Un programa es progresivo si predice hechos nuevos; degenerativo si solo se justifica después.', c: 'lakatos', niv: 1, x: 'Es el criterio de Lakatos para elegir entre programas.' },
  { e: '🎭', q: '«Todo vale»: ninguna regla metodológica fija garantiza el progreso.', c: 'feyerabend', niv: 1, x: 'Es el anarquismo epistemológico del Tratado contra el método (1975).' },
  { e: '🔭', q: 'Galileo defendió a Copérnico con retórica y propaganda cuando la evidencia no lo favorecía: si hubiera seguido «el método», la ciencia moderna no habría nacido.', c: 'feyerabend', niv: 2, x: 'Es el ejemplo histórico de Feyerabend contra el método único.' },
  { e: '🕸️', q: 'Complexus: lo que está tejido junto.', c: 'morin', niv: 1, x: 'Es la raíz de «complejidad» en el pensamiento complejo.' },
  { e: '✂️', q: 'La ciencia clásica simplificó con disyunción, reducción y abstracción.', c: 'morin', niv: 1, x: 'Son las tres operaciones del paradigma de simplificación.' },
  { e: '📚', q: 'Los siete saberes necesarios para la educación del futuro, por encargo de la UNESCO.', c: 'morin', niv: 1, x: 'Morin (1999).' },
  { e: '🏫', q: 'Los campos formativos y los ejes articuladores de la NEM buscan superar la fragmentación del conocimiento.', c: 'morin', niv: 2, x: 'Es la influencia de Morin en la Nueva Escuela Mexicana.' },
  { e: '🌐', q: 'La sociedad produce a los individuos y los individuos producen la sociedad.', c: 'morin', niv: 2, x: 'Es el principio de recursividad organizacional.' },
  { e: '🧩', q: 'Cada alumno lleva en sí la cultura de su comunidad: el todo está en la parte.', c: 'morin', niv: 2, x: 'Es el principio hologramático.' },
  { e: '⚖️', q: 'Un salón demasiado ordenado no aprende y uno en caos tampoco: orden y desorden se necesitan.', c: 'morin', niv: 2, x: 'Es el principio dialógico.' },
  { e: '🌱', q: 'Es bueno que proliferen teorías alternativas, aunque contradigan lo establecido.', c: 'feyerabend', niv: 2, x: 'La proliferación de teorías permite ver los puntos débiles de la dominante.' },
  { e: '🗳️', q: 'En una sociedad libre, los ciudadanos deberían decidir qué tradiciones enseñar; la ciencia es una más.', c: 'feyerabend', niv: 2, x: 'Feyerabend criticó que la ciencia ocupara el lugar de autoridad que tuvo la religión.' },
  { e: '🚫', q: 'Heurística negativa: lo que no se debe tocar; heurística positiva: qué problemas investigar.', c: 'lakatos', niv: 2, x: 'Cada programa de investigación tiene las dos.' },
  { e: '🤝', q: 'Quería un camino intermedio: aceptar que no se abandona una teoría a la primera refutación, pero que elegir entre teorías sea racional.', c: 'lakatos', niv: 2, x: 'Lakatos, entre Popper y Kuhn.' },
  { e: '🍎', q: 'El constructivismo: su núcleo es que el conocimiento se construye; si una estrategia falla, se ajusta el andamiaje.', c: 'lakatos', niv: 2, x: 'Es el ejemplo del compendio para el aula mexicana.' },
  { e: '👥', q: 'La comunidad científica decide, no sin resistencia, cambiar de paradigma.', c: 'kuhn', niv: 2, x: 'Para Kuhn, la comunidad es decisiva.' },
  { e: '📏', q: 'Dos paradigmas no se pueden comparar con una medida común.', c: 'kuhn', niv: 2, x: 'Es la inconmensurabilidad.' },
  { e: '🌘', q: 'El eclipse de 1919 pudo desmentir a Einstein y no lo hizo: su teoría quedó corroborada.', c: 'popper', niv: 2, x: 'Popper admiraba que Einstein se arriesgara a una predicción que podía fallar.' },
  { e: '🔮', q: 'La astrología y el psicoanálisis lo explican todo… y por eso no son ciencia.', c: 'popper', niv: 2, x: 'Una teoría que nada puede refutar no es científica.' },
  { e: '🧪', q: 'De muchos casos observados se generaliza una ley (inducción).', c: 'viena', niv: 2, x: 'Así entendía el avance de la ciencia el positivismo lógico, hasta chocar con el problema de la inducción.' },
  { e: '📜', q: 'La concepción científica del mundo (1929): solo son significativas las afirmaciones verificables o lógicamente verdaderas.', c: 'viena', niv: 2, x: 'Es el manifiesto del Círculo de Viena.' },
];
// ¿Qué obstáculo es? (Mar 10 nov) · los obstáculos epistemológicos de Bachelard (5.1)
export const OBSTACULOS = [['experiencia', 'Experiencia primera', '#C0503F'], ['generalizacion', 'Generalización apresurada', '#E07B39'], ['verbal', 'Obstáculo verbal', '#2E6FA8'], ['unitario', 'Conocimiento unitario y pragmático', '#3F7A4F'], ['sustancialista', 'Sustancialista', '#8E5BA8']];
export const QUE_OBSTACULO = [
  { e: '👀', q: '«Se ve que el Sol gira alrededor de la Tierra: sale por un lado y se mete por el otro.»', c: 'experiencia', niv: 1, x: 'Confiar sin crítica en la primera impresión de los sentidos.' },
  { e: '🌡️', q: '«El metal está más frío que la madera: tócalo.» (Están a la misma temperatura.)', c: 'experiencia', niv: 1, x: 'La sensación engaña: el metal conduce mejor el calor. Es una idea previa típica de los alumnos.' },
  { e: '🙋', q: '«Este alumno se ve distraído, seguro no le interesa la clase.»', c: 'experiencia', niv: 2, x: 'Juzgar por la primera impresión, sin indagar.' },
  { e: '🧒', q: '«Dos alumnos de esa colonia reprobaron: los de esa colonia no estudian.»', c: 'generalizacion', niv: 1, x: 'Sacar una conclusión general de pocos casos.' },
  { e: '📱', q: '«Mi sobrino usa mucho el celular y saca malas calificaciones: el celular baja el rendimiento de todos.»', c: 'generalizacion', niv: 1, x: 'Un caso no basta para una ley general.' },
  { e: '🏫', q: '«Probé los proyectos con un grupo y no funcionó: los proyectos no sirven.»', c: 'generalizacion', niv: 2, x: 'Generalizar a partir de una sola experiencia.' },
  { e: '🏷️', q: '«No aprende porque tiene TDAH.» (Y con eso se da por explicado todo.)', c: 'verbal', niv: 1, x: 'Creer que se explica algo solo por ponerle nombre; la etiqueta no explica qué le pasa ni qué hacer.' },
  { e: '🧲', q: '«El imán atrae porque tiene fuerza magnética.»', c: 'verbal', niv: 1, x: 'El nombre se vuelve explicación: no dice nada nuevo.' },
  { e: '💬', q: '«Ese alumno es así por su personalidad.»', c: 'verbal', niv: 2, x: 'La palabra «personalidad» parece explicar, pero solo nombra.' },
  { e: '🔑', q: '«Todo se explica por la motivación: si el alumno quiere, aprende.»', c: 'unitario', niv: 1, x: 'Querer explicarlo todo con un solo principio.' },
  { e: '🛠️', q: '«Si una técnica funciona, no importa por qué funciona.»', c: 'unitario', niv: 2, x: 'Valorar el conocimiento solo por su utilidad inmediata.' },
  { e: '🧬', q: '«Todo es genética: el que nace inteligente, aprende.»', c: 'unitario', niv: 2, x: 'Un solo principio para explicarlo todo (y además, la plasticidad lo desmiente).' },
  { e: '✨', q: '«Hay niños que tienen “el don” para las matemáticas.»', c: 'sustancialista', niv: 1, x: 'Atribuir una cualidad oculta que estaría «dentro» de la persona.' },
  { e: '🪨', q: '«La piedra cae porque tiene “pesadez”.»', c: 'sustancialista', niv: 1, x: 'Una cualidad oculta en la cosa, como en la física antigua.' },
  { e: '💎', q: '«Esa escuela tiene algo especial: ahí los alumnos salen buenos.»', c: 'sustancialista', niv: 2, x: 'Una esencia misteriosa en lugar de buscar qué prácticas lo explican.' },
  { e: '🔥', q: '«La madera se quema porque tiene fuego dentro.»', c: 'sustancialista', niv: 2, x: 'Es como el viejo «flogisto»: una sustancia oculta.' },
];
// ¿Neuromito o evidencia? (Mar 17 nov) · Tema 7
export const NEURO_OP = [['M', 'Neuromito', '#C0503F'], ['E', 'Con evidencia', '#3F7A4F']];
export const NEUROMITOS = [
  { e: '💯', q: 'Solo usamos el 10 % del cerebro.', c: 'M', niv: 1, x: 'Usamos prácticamente todo el cerebro; distintas zonas se activan según la tarea.' },
  { e: '🎨', q: 'Hay personas de hemisferio izquierdo y personas de hemisferio derecho.', c: 'M', niv: 1, x: 'Los hemisferios trabajan juntos; el mito salió de los estudios de Sperry mal interpretados.' },
  { e: '👁️', q: 'Se aprende mejor si se enseña según el estilo: visual, auditivo o kinestésico.', c: 'M', niv: 1, x: 'No hay evidencia (Pashler et al., 2008). Sí ayuda presentar la información en varios formatos a todos.' },
  { e: '🤸', q: 'La «gimnasia cerebral» conecta los dos hemisferios.', c: 'M', niv: 1, x: 'No hay evidencia de esos efectos; la actividad física en general sí favorece la salud.' },
  { e: '🎻', q: 'Escuchar a Mozart hace más inteligentes a los niños.', c: 'M', niv: 1, x: 'Fue un efecto pequeño y pasajero que no se ha confirmado de manera consistente.' },
  { e: '👶', q: 'Todo se juega antes de los tres años.', c: 'M', niv: 1, x: 'Hay periodos sensibles, pero la plasticidad dura toda la vida.' },
  { e: '🍬', q: 'El azúcar provoca hiperactividad.', c: 'M', niv: 2, x: 'Los estudios controlados no han encontrado ese efecto.' },
  { e: '🦎', q: 'Tenemos un cerebro reptiliano, uno límbico y uno racional superpuestos.', c: 'M', niv: 2, x: 'El cerebro triuno de MacLean es una simplificación que la neurociencia actual no sostiene.' },
  { e: '🔁', q: 'El cerebro cambia sus conexiones con la experiencia toda la vida.', c: 'E', niv: 1, x: 'Es la plasticidad cerebral: nadie está condenado por su cerebro.' },
  { e: '😴', q: 'Dormir es necesario para consolidar lo aprendido.', c: 'E', niv: 1, x: 'Durante el sueño el cerebro reactiva y reorganiza lo aprendido.' },
  { e: '📝', q: 'Intentar recordar con preguntas fortalece la memoria más que releer.', c: 'E', niv: 1, x: 'Es la práctica de recuperación o efecto de prueba (Roediger y Karpicke, 2006).' },
  { e: '📅', q: 'Estudiar en varias sesiones es mejor que todo la noche antes del examen.', c: 'E', niv: 1, x: 'Es la práctica espaciada, de utilidad alta en la revisión de Dunlosky et al. (2013).' },
  { e: '❤️', q: 'La emoción forma parte del aprendizaje: aprendemos lo que nos importa.', c: 'E', niv: 1, x: 'Immordino-Yang y Damasio: pensar y sentir no se separan.' },
  { e: '🔗', q: 'Las neuronas que se activan juntas tienden a conectarse.', c: 'E', niv: 2, x: 'Es la propuesta de Donald Hebb (1949), base de la plasticidad.' },
  { e: '❓', q: 'La curiosidad prepara al cerebro para aprender mejor.', c: 'E', niv: 2, x: 'Por eso funciona abrir una clase con una pregunta (las murallas de Campeche).' },
  { e: '😰', q: 'El estrés intenso y prolongado afecta la memoria y el aprendizaje.', c: 'E', niv: 2, x: 'Un poco de tensión moviliza, pero el estrés crónico perjudica.' },
  { e: '🧑‍🎓', q: 'La corteza prefrontal termina de madurar después de la adolescencia.', c: 'E', niv: 2, x: 'El cerebro adolescente está en plena reorganización.' },
  { e: '🖍️', q: 'Releer y subrayar son las técnicas de estudio más eficaces.', c: 'M', niv: 2, x: 'Son las más usadas, pero resultaron de baja utilidad en la revisión de Dunlosky et al. (2013).' },
  { e: '❌', q: 'El error es información: el cerebro aprende de la diferencia entre lo que esperaba y lo que pasó.', c: 'E', niv: 2, x: 'Es la retroalimentación del error, uno de los cuatro pilares de Dehaene.' },
  { e: '🔀', q: 'Alternar tipos de problemas ayuda a distinguir cuándo usar cada estrategia.', c: 'E', niv: 2, x: 'Es la práctica intercalada.' },
];

// =====================================================================================
// SESIONES 8 Y 9 · Temas 8, 9 y 10 (para el Examen Final)
// =====================================================================================

// ---------- 🔭 Un caso, tres miradas (Mar 24 nov · Temas 8 y 9). En equipo, con sorteo de caso.
CUADROS['tres-miradas'] = {
  id: 'act-tres-miradas', ind: 'tarea-tres-miradas', clave: 'tresMiradas',
  titulo: 'Un caso, tres miradas', kicker: 'Temas 8 y 9 · Orientación, psicopedagogía y bioética', archivo: 'Un_caso_tres_miradas',
  sorteo: 'El caso que le tocó a su equipo por sorteo', sorteoInd: 'Tu caso', nombreVariante: 'El caso',
  ayuda: 'Imaginen que son el equipo de orientación de la escuela. Miren el caso con los <b>tres paradigmas</b> (tabla de 8.3), detecten el <b>dilema ético</b> (9.1) y decidan qué harían. La fila <b>🔎 Investiga</b> pide una ley, un documento oficial o un estudio real sobre el tema del caso, con su fuente.',
  columnas: [['equipo', 'Lo que escribe el equipo', '#2E5E8C']],
  ejemplo: { caso: '👓 El caso de Andrea (8.3): alumna de segundo con baja visión a la que su escuela anterior consideraba «una alumna con problemas»', celdas: {
    positivista_equipo: 'Se mediría su agudeza visual y su rendimiento con pruebas, y se le clasificaría: el problema estaría en Andrea («le falta vista, hay que darle tareas más fáciles»).',
    interpretativa_equipo: 'Habría que escucharla: cómo vive que la traten como «problema», qué le gusta, qué quiere lograr en la escuela y qué siente al no poder leer el pizarrón.',
    sociocritica_equipo: 'Barreras de la escuela: fotocopias con letra pequeña, pizarrón con poco contraste y un lugar alejado. Hay que cambiar eso, no a Andrea (Booth y Ainscow, 2000).',
    etica_equipo: 'Justicia y no maleficencia: darle tareas más fáciles la dañaba y le quitaba oportunidades. También confidencialidad: su condición no tiene por qué comentarse frente al grupo.',
    modelo_equipo: 'Modelo de consulta: la maestra de apoyo asesora a los docentes para ajustar materiales, sentarla al frente y usar la tableta con zoom. Es preventivo y dentro del aula.',
    evidencia_equipo: 'La Ley General de Educación (2019) establece la educación inclusiva y habla de barreras para el aprendizaje y la participación. (Abajo, en Fuente: el artículo y la liga del DOF).',
    veredicto_equipo: 'Empezaríamos por la sociocrítica (barreras), sin dejar de escucharla a ella. Lo que se le escapa: sin datos de su avance no sabríamos si los ajustes funcionan.',
  } },
  filas: [
    ['positivista', 'Mirada positivista', '¿Qué se mediría o diagnosticaría? ¿Dónde se ubica el problema?'],
    ['interpretativa', 'Mirada interpretativa', '¿Qué habría que comprender de la historia y de lo que significa la situación para la persona?'],
    ['sociocritica', 'Mirada sociocrítica', '¿Qué barreras o desigualdades del entorno hay? ¿Qué habría que transformar?'],
    ['etica', 'El dilema ético', '¿Qué principio está en juego: autonomía, beneficencia, no maleficencia, justicia, consentimiento, confidencialidad?'],
    ['modelo', '¿Qué harían como orientadores?', 'Una acción concreta. ¿Modelo clínico, de servicios, de programas o de consulta (Bisquerra)? ¿Es preventiva?'],
    ['evidencia', 'Una ley, un documento o un estudio', 'Algo real que respalde su propuesta: qué dice, quién lo publicó y cuándo.', true],
    ['veredicto', '¿Con qué mirada empezarían y qué se le escapa?', 'Ningún paradigma basta solo (8.3): ¿cuál eligen y qué les esconde?'],
  ],
  variantes: [
    { id: 'vocacional', ico: '🧪', afirmacion: 'Mateo, de tercero, hizo un test vocacional que dice que «no tiene aptitudes para la universidad». Su papá ya decidió que entre a un bachillerato técnico.', respuestas: {
      positivista: ['El test mide rasgos (aptitudes, intereses) y recomienda la opción que mejor se ajusta: modelo de rasgos y factores (Parsons, 1909). El problema estaría en las aptitudes de Mateo.'],
      interpretativa: ['Escuchar a Mateo: qué quiere él, qué le gusta, qué historia quiere construir con su vida (Super; enfoques constructivistas).'],
      sociocritica: ['El peso de la economía familiar y de las oportunidades de la región: ¿hay bachilleratos cerca?, ¿la familia puede sostener estudios largos?'],
      etica: ['Autonomía: la decisión debe ser de Mateo, informado; el test captura un momento, no un destino.'],
      modelo: ['Modelo de programas: una unidad de tutoría sobre la oferta de bachillerato y el proyecto de vida, y una sesión con las familias para acompañar sin imponer.'],
      evidencia: ['Respuesta abierta: por ejemplo, la oferta oficial de bachilleratos del estado o un estudio sobre elección vocacional en jóvenes mexicanos.'],
      veredicto: ['Empezar por la interpretativa (su proyecto de vida) sin ignorar el contexto económico; el test puede ser un dato más, no la última palabra.'] } },
    { id: 'flojo', ico: '🧮', afirmacion: 'Diego, de segundo, reprueba matemáticas. En la sala de maestros dicen que «es flojo» y que «seguro tiene déficit de atención», aunque nadie lo ha evaluado.', respuestas: {
      positivista: ['Se aplicarían pruebas para diagnosticar qué le falta: modelo del déficit. El problema se ubica en Diego.'],
      interpretativa: ['Entrevistarlo: cómo vive las matemáticas, desde cuándo se le dificultan, qué pasa en su casa y en clase.'],
      sociocritica: ['Barreras: la forma de enseñar y evaluar, el ritmo, la etiqueta de «flojo» que ya le pusieron (Booth y Ainscow, 2000).'],
      etica: ['No maleficencia y confidencialidad: etiquetar a un alumno sin evaluación lo daña, y hablar de él en la sala de maestros expone su intimidad.'],
      modelo: ['Modelo de consulta: el orientador asesora al maestro de matemáticas para ajustar la enseñanza y dar retroalimentación del error (Dehaene).'],
      evidencia: ['Respuesta abierta: por ejemplo, la Ley General de Educación (2019) sobre educación inclusiva, o un estudio sobre el efecto de las etiquetas en el rendimiento.'],
      veredicto: ['Empezar por las barreras y por escucharlo; si persiste, pedir una evaluación profesional, no un diagnóstico de pasillo.'] } },
    { id: 'silenciosa', ico: '🤫', afirmacion: 'Itzel, de primero, habla maya en casa y casi no participa en clase. Algunos maestros dicen que «no entiende» y proponen que repita el grado.', respuestas: {
      positivista: ['Medir su comprensión con pruebas estandarizadas en español y compararla con la norma; el problema estaría en Itzel.'],
      interpretativa: ['Comprender cómo vive la escuela en una lengua que no es la de su casa, qué entiende y qué le da pena decir.'],
      sociocritica: ['Barrera lingüística y cultural: la escuela solo reconoce el español. Interculturalidad crítica y diálogo de saberes (Sousa Santos; NEM).'],
      etica: ['Justicia: que repita por una barrera de la escuela sería injusto; autonomía y respeto a su identidad.'],
      modelo: ['Modelo de consulta y de programas: asesorar a los docentes para valorar su lengua, dar apoyos y evaluar lo que sabe, no solo cómo lo dice en español.'],
      evidencia: ['Respuesta abierta: por ejemplo, la Ley General de Derechos Lingüísticos de los Pueblos Indígenas (2003) o el Plan de Estudio 2022 (interculturalidad crítica).'],
      veredicto: ['Empezar por la sociocrítica y la interpretativa: la lengua de Itzel es un saber, no un déficit.'] } },
    { id: 'foto', ico: '📸', afirmacion: 'Una practicante de Pedagogía publica en sus redes fotos de los niños trabajando, con el nombre de la escuela, para presumir su proyecto.', respuestas: {
      positivista: ['Desde la medición casi no se ve el problema: las fotos serían «evidencias» del proyecto. Ahí está su límite.'],
      interpretativa: ['Comprender qué quería la practicante (mostrar su trabajo) y qué sienten las familias al ver a sus hijos expuestos.'],
      sociocritica: ['Algunos niños pueden estar en situaciones de riesgo en las que su ubicación no debe hacerse pública; la exposición recae en los más vulnerables.'],
      etica: ['Consentimiento informado de las familias, asentimiento de los niños, confidencialidad y no daño (9.1). Nadie pidió permiso.'],
      modelo: ['Retirar las fotos de inmediato y hacer un programa breve para practicantes sobre ética de la investigación: formatos de consentimiento y uso de seudónimos.'],
      evidencia: ['Respuesta abierta: por ejemplo, la Ley General de los Derechos de Niñas, Niños y Adolescentes (2014) sobre su intimidad, o un código de ética de investigación.'],
      veredicto: ['La mirada ética manda aquí; la bioética no es un tema lejano de laboratorios: empieza en lo cotidiano.'] } },
    { id: 'ia', ico: '🤖', afirmacion: 'Un alumno de bachillerato que suele escribir con muchos errores entrega un ensayo impecable. No puede explicarlo y una de sus fuentes no existe.', respuestas: {
      positivista: ['Se mediría con un detector de texto generado por IA o con la calificación del ensayo: se ve el producto, no el proceso.'],
      interpretativa: ['Preguntarle cómo lo hizo, por qué recurrió a la IA y qué entiende del tema: qué significa para él la tarea.'],
      sociocritica: ['Desigualdades: quién tiene acceso a estas herramientas y quién sabe usarlas; tareas que premian el producto y no el pensamiento.'],
      etica: ['Honestidad académica y autoría: ¿de quién son las ideas? Hay que declarar el uso de IA y verificar cada fuente (APA; UNESCO, 2023).'],
      modelo: ['Como el maestro del libro: pedirle que explique oralmente, rediseñar las tareas por etapas con bitácora y defensa oral, y enseñar a usar la IA para generar preguntas, no para sustituir el pensamiento.'],
      evidencia: ['Respuesta abierta: por ejemplo, la guía de la UNESCO (2023) sobre IA generativa en la educación y la investigación.'],
      veredicto: ['Empezar por la interpretativa (que lo explique) sin acusar; la pregunta de fondo es qué es saber: si no puede explicarlo, no lo sabe.'] } },
    { id: 'abandono', ico: '🎒', afirmacion: 'Tres alumnas de tercero dejaron de venir: dos trabajan en un negocio familiar y una cuida a sus hermanos menores.', respuestas: {
      positivista: ['Se medirían faltas, calificaciones y factores de riesgo para predecir quién abandona.'],
      interpretativa: ['Visitarlas y escucharlas: qué significa la escuela para ellas y para sus familias, qué las haría volver.'],
      sociocritica: ['Desigualdad económica y de género: se espera que las chicas cuiden o trabajen. Intervención social sobre el contexto, no solo sobre ellas.'],
      etica: ['Justicia: el derecho a la educación (artículo 3.º) está en juego; beneficencia al buscar que regresen sin culparlas.'],
      modelo: ['Modelo de programas y de consulta: trabajo con familias y la comunidad, horarios flexibles o becas; prevenir con seguimiento de asistencia.'],
      evidencia: ['Respuesta abierta: por ejemplo, datos de abandono escolar en secundaria de la SEP o del INEGI, o un estudio sobre abandono escolar y género en México.'],
      veredicto: ['Empezar por la sociocrítica (las condiciones que las sacan de la escuela) y escuchar su historia; la estadística sola no las regresa.'] } },
  ],
};

// ---------- 📑 Ficha APA: economía y educación (Mar 24 nov · 9.3). Individual. Es la tarea del programa.
CUADROS['ficha-economia'] = {
  id: 'act-ficha-economia', ind: 'tarea-ficha-economia', clave: 'fichaEconomia', sinClave: true,
  titulo: 'Ficha APA: economía y educación', kicker: 'Tema 9.3 · Economía y educación', archivo: 'Ficha_economia_educacion',
  ayuda: 'Elige una de las cuatro perspectivas (capital humano, reproducción, capacidades o derecho humano) y busca en <b>Redalyc, SciELO, Dialnet o Google Académico</b> un artículo académico <b>de 2016 o más reciente</b> que la aplique a <b>México o América Latina</b>. Léelo tú: nunca cites un artículo que no hayas abierto. Esta ficha es el modelo para el estado del arte de tu protocolo.',
  columnas: [['yo', 'Lo que escribo', '#3F7A4F']],
  ejemplo: { caso: '📜 Un artículo clásico de ejemplo (el tuyo debe ser de 2016 en adelante y de México o América Latina)', celdas: {
    perspectiva_yo: 'Capital humano: me interesa porque es la idea que más se repite en las políticas educativas y en PISA.',
    referencia_yo: 'Schultz, T. W. (1961). Investment in human capital. The American Economic Review, 51(1), 1-17. (Abajo, en Fuente: dónde lo encontré, por ejemplo JSTOR).',
    pregunta_yo: '¿Por qué crece la economía de los países más de lo que explican la tierra, el trabajo y el capital físico? ¿Qué papel juega lo que las personas aprenden?',
    metodo_yo: 'Cuantitativo: compara estimaciones económicas del crecimiento y del gasto en educación, salud y capacitación de Estados Unidos.',
    hallazgos_yo: 'Schultz (1961) sostiene que los conocimientos y habilidades de las personas son una forma de capital que se produce invirtiendo, y que esa inversión explica buena parte del crecimiento económico.',
    cita_yo: '«Although it is obvious that people acquire useful skills and knowledge, it is not obvious that these skills and knowledge are a form of capital» (Schultz, 1961, p. 1).',
    lectura_yo: 'Cuenta como evidencia el ingreso y la productividad; usa estadística; mira desde el paradigma positivista. Deja fuera la libertad, la desigualdad de origen y lo que la educación significa para las personas.',
  } },
  filas: [
    ['perspectiva', 'La perspectiva que elegí', 'Capital humano, reproducción, capacidades o derecho humano. ¿Por qué esa?'],
    ['referencia', 'Referencia en APA 7', 'Artículo de 2016 o más reciente, sobre México o América Latina, con su DOI o enlace.', true],
    ['pregunta', 'Pregunta de investigación del artículo', '¿Qué quisieron averiguar los autores? Con tus palabras.'],
    ['metodo', 'Enfoque metodológico', '¿Cuantitativo, cualitativo o mixto? ¿Qué hicieron: encuestas, entrevistas, estadística, análisis de documentos?'],
    ['hallazgos', 'Hallazgos principales', 'Parafraseados con tus palabras, con (Apellido, año).'],
    ['cita', 'Una cita textual breve', 'Entre comillas y con número de página: (Apellido, año, p. 12).'],
    ['lectura', 'Lectura epistemológica', '¿Qué cuenta como evidencia en el artículo? ¿Qué mide y qué deja fuera? ¿Desde qué paradigma mira? (tabla de 9.3)'],
  ],
};

// ---------- 🏫 La NEM con evidencia (Lun 30 nov · 10.1 a 10.3). En equipo, con sorteo de elemento.
CUADROS['nem-evidencia'] = {
  id: 'act-nem-evidencia', ind: 'tarea-nem-evidencia', clave: 'nemEvidencia',
  titulo: 'La NEM con evidencia', kicker: 'Tema 10 · La pedagogía como ciencia en la Nueva Escuela Mexicana', archivo: 'NEM_con_evidencia',
  sorteo: 'El elemento de la NEM que le tocó a su equipo por sorteo', sorteoInd: 'Tu elemento', nombreVariante: 'El elemento',
  ayuda: 'No se trata de defender ni de atacar la NEM, sino de <b>entenderla</b> (10.1). Distingan el <b>fundamento</b> de la <b>implementación</b> y pidan <b>evidencia</b> (10.3). La fila <b>🔎 Investiga</b> pide un dato, un documento o un estudio real, con su fuente.',
  columnas: [['equipo', 'Lo que escribe el equipo', '#A63D2F']],
  ejemplo: { caso: '♿ Un elemento de ejemplo (no está en el sorteo): el eje articulador «Inclusión»', celdas: {
    dice_equipo: 'Que todos los alumnos aprendan y participen en la escuela regular, con los ajustes necesarios, en todos los campos formativos.',
    fundamento_equipo: 'Las barreras para el aprendizaje y la participación de Booth y Ainscow (Tema 8): el problema no está solo en el alumno sino en la escuela.',
    favor_equipo: 'Corrige una larga historia de mandar a otros espacios a los que «no encajan» y obliga a revisar materiales, espacios y formas de evaluar.',
    contra_equipo: 'Sin maestros de apoyo, materiales y formación, la inclusión puede quedarse en el discurso y recaer solo en el docente de grupo.',
    evidencia_equipo: 'La Ley General de Educación (2019) la establece como principio. Faltaría un estudio sobre cuántas escuelas tienen apoyo real. (Abajo, en Fuente: la liga).',
    veredicto_equipo: 'Fundamento sólido; la duda está en la implementación. Necesitaríamos datos de las escuelas para juzgarla.',
  } },
  filas: [
    ['dice', 'Qué dice el plan', '¿En qué consiste este elemento según el Plan de Estudio 2022? Con sus palabras.'],
    ['fundamento', 'Su fundamento epistemológico', '¿Qué idea del curso hay detrás? Morin, Freire, Sousa Santos, Stenhouse, Booth y Ainscow… (tabla de 10.2)'],
    ['favor', 'Un argumento a favor', 'Pertinencia, reconocimiento, integración, profesionalización… (10.3)'],
    ['contra', 'Un argumento crítico', 'Relativismo, ambigüedad, carga docente, brechas de implementación, evaluación… (10.3)'],
    ['evidencia', 'Qué evidencia hay', 'Un dato, un documento oficial o un estudio real, con su fuente. Si no hay, digan qué evidencia haría falta.', true],
    ['veredicto', 'Veredicto del equipo', '¿El problema está en el fundamento, en la implementación o en ninguno? ¿Qué los haría cambiar de opinión?'],
  ],
  variantes: [
    { id: 'campos', ico: '🧩', afirmacion: 'Los cuatro campos formativos y los siete ejes articuladores en lugar de asignaturas aisladas', respuestas: {
      dice: ['El currículo se organiza en Lenguajes; Saberes y pensamiento científico; Ética, naturaleza y sociedades; y De lo humano y lo comunitario, atravesados por siete ejes.'],
      fundamento: ['El pensamiento complejo de Morin y su crítica a la fragmentación: un problema real no llega dividido en materias.'],
      favor: ['Integración: organizar el aprendizaje en torno a problemas reales favorece la comprensión y el pensamiento complejo.'],
      contra: ['Ambigüedad: no siempre queda claro cómo traducir los campos al aula, y se puede perder profundidad disciplinar.'],
      evidencia: ['Respuesta abierta: el Plan de Estudio 2022 (SEP) como fuente del fundamento; para los efectos haría falta un estudio sobre aprendizajes.'],
      veredicto: ['Fundamento sólido (Morin); la duda está en la implementación y en cómo se evalúa.'] } },
    { id: 'saberes', ico: '🌽', afirmacion: 'Los saberes comunitarios y la interculturalidad crítica dentro de la escuela', respuestas: {
      dice: ['La escuela reconoce los saberes de la comunidad, de los pueblos originarios y afromexicanos, y promueve el diálogo entre culturas reconociendo desigualdades de poder.'],
      fundamento: ['Dimensión dialógica (Tema 5), Freire y la ecología de saberes de Boaventura de Sousa Santos (Tema 6).'],
      favor: ['Reconocimiento: corrige una larga historia de desprecio hacia los pueblos originarios y sus conocimientos; pertinencia en contextos rurales e indígenas.'],
      contra: ['Riesgo de relativismo: poner en el mismo plano saberes con distinto respaldo, por ejemplo en temas de salud (ecología de saberes no es relativismo ingenuo).'],
      evidencia: ['Respuesta abierta: por ejemplo, los «fondos de conocimiento» (Moll et al., 1992) o estudios de escuelas interculturales en México.'],
      veredicto: ['Fundamento valioso si se maneja con rigor: diálogo, no sustitución de la ciencia.'] } },
    { id: 'analitico', ico: '📝', afirmacion: 'El programa analítico y el codiseño hechos por el colectivo docente', respuestas: {
      dice: ['A partir del programa sintético nacional, cada colectivo elabora un programa analítico que contextualiza los contenidos según su escuela y su comunidad.'],
      fundamento: ['El docente investigador (Stenhouse), la investigación-acción (Elliott; Carr y Kemmis) y el profesional reflexivo (Schön): el programa analítico es un acto epistemológico.'],
      favor: ['Profesionalización: trata al magisterio como profesional que decide, no como técnico que ejecuta instrucciones.'],
      contra: ['Carga y condiciones: el codiseño exige tiempo, formación y trabajo colegiado; sin eso se vuelve trámite.'],
      evidencia: ['Respuesta abierta: por ejemplo, un estudio sobre cómo los colectivos elaboraron su programa analítico, o la experiencia de su propia escuela documentada.'],
      veredicto: ['Fundamento sólido; depende de que haya tiempo y formación para hacerlo como investigación y no como formato.'] } },
    { id: 'libros', ico: '📚', afirmacion: 'Los libros de texto gratuitos distribuidos a partir de 2023', respuestas: {
      dice: ['Materiales nacionales alineados con los campos formativos y con proyectos comunitarios, de aula y escolares.'],
      fundamento: ['Aprendizaje basado en proyectos y en problemas de la comunidad; pensamiento complejo.'],
      favor: ['Llevan el enfoque de proyectos y la comunidad a todas las aulas del país.'],
      contra: ['Brechas de implementación: se discutió públicamente la calidad de algunos materiales, con críticas por errores y por su enfoque.'],
      evidencia: ['Respuesta abierta: revisiones publicadas de los libros o notas de fuentes confiables; distingan opinión de análisis con datos.'],
      veredicto: ['Una idea puede ser valiosa y estar mal implementada: aquí el debate es sobre todo de implementación.'] } },
    { id: 'autonomia', ico: '🧑‍🏫', afirmacion: 'La autonomía profesional del magisterio', respuestas: {
      dice: ['El plan reconoce a los docentes como profesionales capaces de tomar decisiones curriculares y didácticas.'],
      fundamento: ['Stenhouse («no hay desarrollo del currículo sin desarrollo del profesor») y Schön (el profesional reflexivo).'],
      favor: ['Profesionalización docente y pertinencia: quien conoce el contexto decide.'],
      contra: ['Sin condiciones, la autonomía puede convertirse en una carga adicional o en simple trámite.'],
      evidencia: ['Respuesta abierta: por ejemplo, estudios sobre formación continua docente en México o encuestas a maestros sobre la reforma.'],
      veredicto: ['Fundamento sólido; la pregunta es si hay tiempo, formación y acompañamiento.'] } },
    { id: 'evaluacion', ico: '📊', afirmacion: 'Cómo saber si la NEM mejora los aprendizajes', respuestas: {
      dice: ['El plan pone el acento en la evaluación formativa, ligada al proceso y a la comunidad.'],
      fundamento: ['Pedir evidencia y someter las afirmaciones a crítica: Popper, Bunge y los cánones de cientificidad (Temas 2 y 4).'],
      favor: ['La evaluación formativa acompaña el aprendizaje y no solo lo mide al final.'],
      contra: ['Evaluación de resultados: es difícil saber si la reforma mejora los aprendizajes si se reducen o cambian los instrumentos de medición.'],
      evidencia: ['Respuesta abierta: resultados de evaluaciones nacionales o internacionales recientes, distinguiendo qué miden y qué no.'],
      veredicto: ['Sin evidencia sistemática no se puede afirmar ni negar que funcione: hay que pedir datos, no solo opiniones.'] } },
  ],
};

// ---------- 🧭 Mi respuesta a la pregunta guía (Lun 30 nov · 10.4). Individual. Alimenta la pregunta 18 y el ensayo.
CUADROS['pregunta-guia'] = {
  id: 'act-pregunta-guia', ind: 'tarea-pregunta-guia', clave: 'preguntaGuia', sinClave: true,
  titulo: 'Mi respuesta a la pregunta guía', kicker: 'Tema 10.4 · Regreso a la pregunta guía', archivo: 'Mi_respuesta_pregunta_guia',
  ayuda: '¿Puede la pedagogía ser ciencia, y qué tipo de ciencia? Recupera la postura que elegiste en la primera clase (arte, ciencia aplicada, ciencia propia o ciencia crítica) y compárala con lo que piensas hoy. Es el esqueleto de tu ensayo final y de tu defensa oral.',
  columnas: [['yo', 'Lo que escribo', '#16213A']],
  ejemplo: { caso: '🧑‍🎓 Una alumna de ejemplo (tu respuesta debe ser tuya)', celdas: {
    antes_yo: 'En la primera clase elegí «la pedagogía como arte»: pensaba que enseñar bien depende del talento y la vocación, no de la ciencia.',
    ahora_yo: 'Hoy pienso que es una ciencia social y práctica, con métodos plurales, que también reconoce el saber de la práctica docente.',
    influyo_yo: 'Schön y Stenhouse: me hicieron ver que lo que yo llamaba «arte» es un saber que se puede investigar y sistematizar.',
    argumento_yo: 'La pedagogía estudia el hecho educativo con rigor aunque no siga un método único: Feyerabend (1975) mostró que ni la física lo sigue, y Martínez Miguélez (2004) defiende un rigor propio para lo cualitativo.',
    contra_yo: 'Alguien diría que si no predice como la física no es ciencia. Respondo con Bunge: la cientificidad está en ser sistemática, contrastable y abierta a la crítica, no en imitar a la física.',
    aplicacion_yo: 'En mi investigación sobre lectura en voz alta combino una prueba de comprensión con entrevistas: explico y comprendo a la vez.',
  } },
  filas: [
    ['antes', 'Mi postura en la primera clase', '¿Arte, ciencia aplicada, ciencia propia o ciencia crítica? ¿Por qué la elegiste entonces?'],
    ['ahora', 'Mi postura hoy', '¿Sigues pensando lo mismo, la matizas o la cambiaste?'],
    ['influyo', 'Qué tema o autor influyó más', 'Nombra al autor o el tema y di qué te hizo ver.'],
    ['argumento', 'Mi mejor argumento', 'Tu tesis apoyada en al menos dos autores del curso, con (Apellido, año).'],
    ['contra', 'Un contraargumento y mi respuesta', '¿Qué te diría alguien que piensa distinto? ¿Qué le respondes?'],
    ['aplicacion', 'Cómo se ve en mi investigación', '¿Qué tipo de ciencia es tu propia investigación? (pregunta 18 del proyecto)'],
  ],
};

// ---------- 🎮 ¿Desde qué paradigma se orienta? (Mar 24 nov · Tema 8 y 9.3). Usa PARADIGMAS_OP.par.
export const QUE_ORIENTA = [
  { e: '🧪', q: 'Un test vocacional mide tus aptitudes e intereses y te recomienda la carrera que «mejor se ajusta» a tus rasgos.', c: 'P', niv: 1, x: 'Es el modelo de rasgos y factores de Parsons (1909): rasgos medibles, instrumentos estandarizados y una respuesta correcta.' },
  { e: '📖', q: 'La orientadora le pide al alumno que cuente su historia y qué quiere construir con su vida.', c: 'I', niv: 1, x: 'Comprender los significados que la persona da a su historia: relato de vida y acompañamiento del proyecto de vida.' },
  { e: '🚧', q: 'La maestra de apoyo revisa qué hay en la escuela que impide aprender a una alumna con baja visión.', c: 'S', niv: 1, x: 'Barreras para el aprendizaje y la participación (Booth y Ainscow, 2000): el problema deja de ubicarse solo en la alumna.' },
  { e: '📊', q: 'Se ordena a los alumnos por su puntaje en una prueba para decidir quién «sirve» para el bachillerato general.', c: 'P', niv: 1, x: 'Medir rasgos estables para predecir. El riesgo de esta mirada: confundir un momento con un destino.' },
  { e: '🏘️', q: 'El departamento de orientación trabaja con la comunidad para que las chicas de la colonia no dejen la secundaria por cuidar a sus hermanos.', c: 'S', niv: 1, x: 'Intervención social: analizar las desigualdades del entorno (aquí, de género) y transformarlas.' },
  { e: '🎙️', q: 'Entrevistas a profundidad para entender por qué un alumno dice que «la escuela no es para él».', c: 'I', niv: 1, x: 'Busca el sentido que el alumno da a su experiencia: tradición comprensiva.' },
  { e: '💰', q: 'Calcular cuánto aumenta el salario por cada año más de escolaridad.', c: 'P', niv: 1, x: 'Capital humano (Schultz, 1961; Becker, 1964): la evidencia son los ingresos y el método, la estadística. Paradigma positivista (9.3).' },
  { e: '🎓', q: 'Mostrar que la escuela premia el capital cultural de las clases privilegiadas y lo hace pasar por mérito personal.', c: 'S', niv: 1, x: 'Teoría de la reproducción de Bourdieu y Passeron (1970): mirada sociocrítica (9.3).' },
  { e: '🩺', q: 'Cuando un alumno no aprende, se busca qué le falta, se le clasifica y se le atiende fuera del aula regular.', c: 'P', niv: 2, x: 'Es el modelo del déficit: diagnosticar y clasificar ubica el problema solo en el individuo.' },
  { e: '🧭', q: 'Acompañar a una alumna a imaginar varias trayectorias posibles y a darles sentido como una historia que ella va escribiendo.', c: 'I', niv: 2, x: 'Super y los enfoques constructivistas: la carrera como una historia que la persona escribe e interpreta.' },
  { e: '📋', q: 'El orientador aplica una batería de cuestionarios estandarizados de personalidad e intereses y entrega un reporte con su recomendación.', c: 'P', niv: 2, x: 'El orientador como experto que diagnostica y recomienda: base positivista.' },
  { e: '✊', q: 'Un taller de tutoría ayuda al grupo a reconocer y cuestionar los estereotipos de género al elegir carrera.', c: 'S', niv: 2, x: 'Conocer para transformar una desigualdad: tradición sociocrítica.' },
  { e: '🪞', q: 'Un alumno escribe su autobiografía escolar y el tutor la comenta con él para comprender su trayectoria.', c: 'I', niv: 2, x: 'Relato de vida: comprensión de significados.' },
  { e: '♿', q: 'Ajustar los materiales, el pizarrón y el lugar en el salón en vez de etiquetar al alumno.', c: 'S', niv: 2, x: 'Identificar barreras y diseñar ajustes: base de la educación inclusiva (Ley General de Educación, 2019).' },
  { e: '📈', q: 'Predecir quién terminará la universidad a partir del puntaje del examen de admisión.', c: 'P', niv: 2, x: 'Explicar y predecir con variables medibles: tradición positivista.' },
  { e: '🔍', q: 'Estudiar cómo influyen la familia, la economía y el género en las decisiones de jóvenes rurales, para proponer cambios en las políticas.', c: 'S', niv: 2, x: 'Las decisiones vocacionales como fenómeno sistémico y desigual, con intención de transformar.' },
];

// ---------- 🎮 ¿De dónde viene esta idea de la NEM? (Lun 30 nov · 10.2)
export const FUENTES_NEM = [['complejo', 'Pensamiento complejo (Morin)', '#8E5BA8'], ['saberes', 'Diálogo de saberes (Freire, Sousa Santos)', '#3F7A4F'], ['critico', 'Paradigma sociocrítico (Freire, Habermas)', '#A63D2F'], ['investigador', 'Docente investigador (Stenhouse, Schön)', '#2E5E8C'], ['inclusion', 'Barreras e inclusión (Booth y Ainscow)', '#C98A2C']];
export const DE_DONDE_NEM = [
  { e: '🧩', q: 'Organizar el currículo en cuatro campos formativos en lugar de asignaturas aisladas.', c: 'complejo', niv: 1, x: 'Responde a la crítica de Morin a la fragmentación del conocimiento (tabla de 10.2).' },
  { e: '🌐', q: 'Siete ejes articuladores que atraviesan todos los campos.', c: 'complejo', niv: 1, x: 'Unir lo que estaba separado: «tejer junto» (complexus).' },
  { e: '💧', q: 'Estudiar la contaminación del agua de la colonia con lenguaje, ciencia, ética, historia y acción comunitaria a la vez.', c: 'complejo', niv: 2, x: 'Un problema real no se presenta dividido en materias: es el ejemplo del compendio (10.2).' },
  { e: '🌽', q: 'Reconocer en la escuela los saberes de los pueblos originarios y afromexicanos.', c: 'saberes', niv: 1, x: 'Ecología de saberes de Boaventura de Sousa Santos (Tema 6).' },
  { e: '🗣️', q: 'La interculturalidad crítica: diálogo entre culturas que reconoce las desigualdades de poder entre ellas.', c: 'saberes', niv: 1, x: 'Dimensión dialógica (Tema 5) y epistemologías del Sur.' },
  { e: '👵', q: 'Invitar a una partera de la comunidad a dialogar con el grupo junto con lo que dice la ciencia sobre el embarazo.', c: 'saberes', niv: 2, x: 'Diálogo de saberes con rigor: ni desprecio ni relativismo ingenuo (Tema 6).' },
  { e: '🏘️', q: 'La comunidad como núcleo integrador de la escuela.', c: 'critico', niv: 1, x: 'Paradigma sociocrítico y pensamiento sistémico: Habermas y Bertalanffy (tabla de 10.2).' },
  { e: '✊', q: 'La idea de que la educación debe transformar la realidad y no solo adaptarse a ella.', c: 'critico', niv: 1, x: 'Tradición sociocrítica y pedagogía de Paulo Freire.' },
  { e: '🏦', q: 'La educación no como depósito de contenidos, sino como proceso dialógico ligado a la vida de la comunidad.', c: 'critico', niv: 2, x: 'Es la crítica de Freire a la educación bancaria.' },
  { e: '📝', q: 'El colectivo docente elabora su programa analítico a partir de un diagnóstico de su escuela.', c: 'investigador', niv: 1, x: 'Codiseño: el programa analítico es un acto epistemológico (Stenhouse, Elliott, Carr y Kemmis).' },
  { e: '🧑‍🏫', q: 'Reconocer al magisterio como profesional que toma decisiones, no como técnico que aplica programas.', c: 'investigador', niv: 1, x: 'Autonomía profesional: Stenhouse y Schön (Tema 6).' },
  { e: '🔄', q: 'Diagnosticar, planificar, actuar, observar y reflexionar durante el ciclo escolar para ajustar los proyectos.', c: 'investigador', niv: 2, x: 'Es un ciclo de investigación-acción, como en el caso de la secundaria técnica del compendio (10.2).' },
  { e: '♿', q: 'El eje articulador «Inclusión».', c: 'inclusion', niv: 1, x: 'Barreras para el aprendizaje y la participación (Booth y Ainscow, Tema 8).' },
  { e: '🚪', q: 'Que la escuela regular haga ajustes para que todos aprendan, en vez de enviar a otros espacios a los que no encajan.', c: 'inclusion', niv: 2, x: 'Educación inclusiva de la Ley General de Educación (2019).' },
];

// ---------- ⚡ Arena de repaso del Examen Final: sale del banco del Examen Final (bloque 2 y Temas 8 a 10; la primera opción es la correcta).


// ============================================ Métodos de la investigación aplicado a la gastronomía · semana 1
export const ES_INV_OP = [['S', 'Ya es investigar', '#3F7A4F'], ['N', 'Todavía no', '#C0503F']];
export const ES_INVESTIGAR = [
  { e: '📋', q: 'Una estudiante aplica el mismo cuestionario a 120 usuarios de la plataforma escolar para saber qué función usan más y por qué.', c: 'S', niv: 1, x: 'Tiene una pregunta, un procedimiento ordenado y datos recogidos de la realidad: es investigar.' },
  { e: '📱', q: 'Un estudiante ve tres videos de YouTube sobre cuál es el mejor lenguaje de programación y escribe cuál le convenció.', c: 'N', niv: 1, x: 'Es una opinión con fuentes poco confiables y sin un procedimiento: todavía no es investigar.' },
  { e: '🐞', q: 'Un programador corre su código, ve un error y lo corrige.', c: 'N', niv: 1, x: 'Es experiencia y trabajo profesional, muy valiosos, pero no un proceso sistemático para generar conocimiento nuevo.' },
  { e: '🗣️', q: 'Un estudiante entrevista a ocho programadores novatos con una guía de preguntas y analiza qué tienen en común sus experiencias en su primer empleo.', c: 'S', niv: 1, x: 'Pregunta clara, técnica definida y análisis ordenado de lo que dijeron: es investigar (enfoque cualitativo).' },
  { e: '📖', q: 'Una alumna copia la definición de «inteligencia artificial» de una página de internet para su tarea.', c: 'N', niv: 1, x: 'Buscar y copiar información no es investigar: no hay problema, ni método, ni datos propios.' },
  { e: '⚖️', q: 'Una tienda en línea registra durante un mes en qué paso abandonan la compra los clientes, para saber si el problema está en el registro.', c: 'S', niv: 1, x: 'Se parte de un problema, se recogen datos de forma sistemática y se analizan para responder: es investigar.' },
  { e: '💭', q: 'Dos amigos discuten si Android es mejor que iPhone.', c: 'N', niv: 2, x: 'Es un debate de gustos. Se volvería investigación si se planteara una pregunta y se recogieran datos con un método.' },
  { e: '🧪', q: 'Se muestran dos versiones de una pantalla de registro a dos grupos de usuarios elegidos al azar y se cuenta cuál logra más registros.', c: 'S', niv: 2, x: 'Es un pequeño experimento, una prueba A y B: se controla lo que cambia, se mide y se compara.' },
  { e: '📸', q: 'Un estudiante publica en redes sociales capturas de pantalla de aplicaciones que le parecen bien diseñadas.', c: 'N', niv: 2, x: 'Documentar no basta: falta una pregunta de investigación y un análisis.' },
  { e: '📊', q: 'Una estudiante revisa los registros de dos años de la plataforma escolar para ver si los alumnos entran más en semana de exámenes.', c: 'S', niv: 2, x: 'Usa datos que ya existen con una pregunta precisa y los analiza: es investigar.' },
  { e: '🤔', q: 'Un líder de proyecto tiene la corazonada de que a los usuarios mayores no les gusta el modo oscuro.', c: 'N', niv: 2, x: 'Es una idea o una hipótesis posible. Para que sea investigación, hay que ponerla a prueba con datos.' },
  { e: '📚', q: 'Un estudiante lee cinco artículos científicos sobre el uso de asistentes de inteligencia artificial para programar y compara lo que encontraron.', c: 'S', niv: 2, x: 'Una revisión sistemática de la literatura también es investigación: es la base del marco teórico.' },
];
export const ENFOQUE_OP = [['Q', 'Cuantitativo', '#2E6FA8'], ['L', 'Cualitativo', '#3F7A4F']];
export const QUE_ENFOQUE = [
  { e: '🔢', q: 'Mide con números y analiza con estadística.', c: 'Q', niv: 1, x: 'Medir y usar estadística es el sello del enfoque cuantitativo.' },
  { e: '💬', q: 'Busca comprender el significado que las personas dan a lo que viven.', c: 'L', niv: 1, x: 'Comprender significados desde la mirada de los participantes es propio del enfoque cualitativo.' },
  { e: '🧾', q: 'Encuesta a 300 estudiantes para saber qué porcentaje usa un asistente de inteligencia artificial para programar.', c: 'Q', niv: 1, x: 'Muchos casos, una pregunta cerrada y un porcentaje: cuantitativo.' },
  { e: '👵', q: 'Conversa a fondo con cinco adultos mayores sobre qué sienten al usar la banca en línea por primera vez.', c: 'L', niv: 1, x: 'Pocos casos, a profundidad, para entender experiencias: cualitativo.' },
  { e: '🎯', q: 'Plantea una hipótesis antes de recoger los datos y luego la pone a prueba.', c: 'Q', niv: 1, x: 'En el enfoque cuantitativo las hipótesis van antes y se prueban.' },
  { e: '🔄', q: 'Puede ajustar sus preguntas mientras recoge los datos.', c: 'L', niv: 1, x: 'El proceso cualitativo es flexible: va y viene entre los datos y las preguntas.' },
  { e: '📏', q: 'Busca que sus resultados se puedan generalizar a toda la población.', c: 'Q', niv: 2, x: 'Generalizar a partir de una muestra representativa es una meta cuantitativa.' },
  { e: '👀', q: 'Observa durante semanas el trabajo diario de un equipo de desarrollo y escribe notas de campo.', c: 'L', niv: 2, x: 'La observación prolongada con notas de campo es una técnica cualitativa.' },
  { e: '📈', q: 'Compara el tiempo promedio de respuesta de dos versiones de un sistema.', c: 'Q', niv: 2, x: 'Comparar promedios es análisis cuantitativo.' },
  { e: '🧩', q: 'Su análisis organiza lo que dijeron los entrevistados en categorías y temas.', c: 'L', niv: 2, x: 'Codificar en categorías y temas es el análisis cualitativo.' },
  { e: '🪜', q: 'Sigue un proceso secuencial: no se brinca etapas.', c: 'Q', niv: 2, x: 'Sampieri describe el proceso cuantitativo como secuencial y probatorio.' },
  { e: '🌱', q: 'Va de lo particular a lo general: primero explora y luego propone ideas.', c: 'L', niv: 2, x: 'La lógica inductiva es propia del enfoque cualitativo.' },
];
export const RUTA_OP = [['Q', 'Cuantitativa', '#2E6FA8'], ['L', 'Cualitativa', '#3F7A4F'], ['M', 'Mixta', '#E07B39']];
export const EN_QUE_RUTA = [
  { e: '📋', q: 'Aplico un cuestionario con escala del uno al cinco a 150 usuarios y saco promedios.', c: 'Q', niv: 1, x: 'Datos numéricos de muchos casos, analizados con estadística: ruta cuantitativa.' },
  { e: '🎙️', q: 'Entrevisté a cinco dueños de tiendas de abarrotes sobre por qué no usan aplicaciones para cobrar y fui ajustando mis preguntas.', c: 'L', niv: 1, x: 'Pocos casos, a profundidad y con preguntas flexibles: ruta cualitativa.' },
  { e: '🔀', q: 'Primero reviso los registros de uso de 2000 usuarios y después entrevisto a diez para entender por qué abandonan.', c: 'M', niv: 1, x: 'Combina números y significados en un mismo estudio: ruta mixta (diseño explicativo secuencial).' },
  { e: '🧪', q: 'Comparo dos versiones de un formulario con usuarios asignados al azar y cuento cuántos lo terminan.', c: 'Q', niv: 1, x: 'Controla lo que cambia y cuenta resultados: ruta cuantitativa.' },
  { e: '📓', q: 'Llevo una bitácora de campo de lo que observo en las reuniones de un equipo de desarrollo durante un mes.', c: 'L', niv: 1, x: 'Observación prolongada con notas de campo: ruta cualitativa.' },
  { e: '🤝', q: 'Integro los porcentajes de la encuesta con las citas de las entrevistas para sacar conclusiones conjuntas.', c: 'M', niv: 1, x: 'Integrar los dos tipos de resultados es el paso propio de la ruta mixta.' },
  { e: '🎯', q: 'Pongo a prueba la hipótesis de que las páginas que tardan más en cargar tienen más abandono.', c: 'Q', niv: 2, x: 'Probar una hipótesis con datos medibles: ruta cuantitativa.' },
  { e: '🌀', q: 'La inmersión inicial en la empresa me hizo cambiar mi planteamiento.', c: 'L', niv: 2, x: 'La inmersión en el campo y el planteamiento que se ajusta son propios de la ruta cualitativa.' },
  { e: '⚖️', q: 'Al mismo tiempo recojo los reportes de errores del mes y grabo conversaciones con el equipo de soporte, y al final comparo ambos resultados.', c: 'M', niv: 2, x: 'Recolección simultánea de datos numéricos y de texto: ruta mixta (diseño concurrente).' },
  { e: '🎲', q: 'Elijo a los participantes al azar de la lista de usuarios para que representen a todos.', c: 'Q', niv: 2, x: 'La muestra probabilística busca representar: ruta cuantitativa.' },
  { e: '🔑', q: 'Escojo a los programadores con más experiencia porque son los que más me pueden contar del tema.', c: 'L', niv: 2, x: 'La muestra se elige por lo que cada caso aporta: ruta cualitativa.' },
  { e: '🏗️', q: 'Con lo que dijeron los pescadores en las entrevistas, construyo un cuestionario y lo aplico a setenta socios de la cooperativa.', c: 'M', niv: 2, x: 'Primero cualitativo para explorar y luego cuantitativo para medir: ruta mixta (diseño exploratorio secuencial).' },
];
CUADROS['tres-rutas'] = {
  id: 'act-tres-rutas', ind: 'tarea-tres-rutas', clave: 'tresRutas',
  titulo: 'Cuadro comparativo de las tres rutas de la investigación', kicker: 'Programa ITES 1.1 · Complemento del docente: enfoque mixto', archivo: 'Cuadro_tres_rutas',
  ayuda: 'Escriban con sus palabras lo que vimos en clase y en el compendio (Hernández Sampieri et al., 2014, capítulo 1 y capítulo 17). La fila marcada <b>🔎 Investiga</b> pide un estudio real de tecnología o de software de cada ruta: búsquenlo en Redalyc, SciELO o Dialnet y anoten su referencia.',
  columnas: [['cuanti', 'Cuantitativa', '#2E6FA8'], ['cuali', 'Cualitativa', '#3F7A4F'], ['mixta', 'Mixta', '#E07B39']],
  filas: [
    ['para', 'Para qué sirve', '¿Qué busca: medir, comprender o las dos cosas?'],
    ['datos', 'Cómo son sus datos', '¿Números, palabras, imágenes, o ambos?'],
    ['proceso', 'Cómo es su proceso', '¿Secuencial, flexible, o combina?'],
    ['hipotesis', 'Las hipótesis', '¿Se plantean antes y se prueban, surgen durante el estudio…?'],
    ['muestra', 'La muestra', '¿Muchos casos representativos, pocos casos elegidos por lo que aportan…?'],
    ['analisis', 'Cómo analiza', '¿Estadística, categorías y temas, integración…?'],
    ['ejemplo', 'Un ejemplo de software', 'Inventen un estudio que harían en esta ruta.'],
    ['real', 'Un estudio real', 'Título, autor y año de un estudio real de tecnología de cada ruta.', true],
  ],
  respuestas: {
    para: ['Medir y probar hipótesis para explicar y generalizar.', 'Comprender a profundidad los significados y experiencias de las personas.', 'Obtener una visión más completa combinando medición y comprensión.'],
    datos: ['Numéricos, medibles.', 'Palabras, imágenes, observaciones.', 'Numéricos y de texto, en el mismo estudio.'],
    proceso: ['Secuencial y probatorio: no se brinca etapas.', 'Flexible y circular: va y viene entre datos y preguntas.', 'Combina ambas, al mismo tiempo o una después de la otra.'],
    hipotesis: ['Se plantean antes y se ponen a prueba.', 'No se prueban; pueden surgir durante el estudio.', 'Puede haberlas en su parte cuantitativa.'],
    muestra: ['Representativa, muchos casos, de preferencia al azar.', 'Pocos casos, elegidos por la información que aportan.', 'Combina los dos tipos de muestra.'],
    analisis: ['Estadístico: frecuencias, porcentajes, promedios.', 'Por categorías y temas a partir de lo que dijeron u observaron.', 'Analiza cada parte y luego integra los resultados.'],
    ejemplo: ['Medir el tiempo de carga y el abandono de 1000 visitas a una tienda en línea.', 'Entrevistar a programadores novatos sobre su primer empleo.', 'Revisar los registros de uso y después entrevistar a algunos usuarios para entender los números.'],
    real: ['Respuesta abierta: una encuesta, un experimento o un análisis de registros.', 'Respuesta abierta: entrevistas, observación o etnografía.', 'Respuesta abierta: un estudio que combine datos numéricos y entrevistas.'],
  },
  ejemplo: { caso: '🎮 Los videojuegos (ustedes escriban sobre otro tema de software o tecnología)', celdas: {
    'para_cuanti': 'Saber qué porcentaje de estudiantes juega más de diez horas a la semana.',
    'para_cuali': 'Entender qué significa para un grupo de amigos jugar en línea todas las noches.',
    'para_mixta': 'Medir cuántas horas juegan y entender por qué eligen ciertos juegos.',
    'datos_cuanti': 'Horas de juego registradas por la consola de cada participante.',
    'datos_cuali': 'Lo que cuenta un jugador sobre cómo conoció a su equipo.',
    'datos_mixta': 'Horas de juego y relatos de los jugadores.',
    'proceso_cuanti': 'Primero la hipótesis, luego la encuesta y al final el análisis, en ese orden.',
    'proceso_cuali': 'Empecé con una pregunta y la fui ajustando según lo que me contaban.',
    'proceso_mixta': 'Primero la encuesta y después las entrevistas para explicar los resultados.',
    'hipotesis_cuanti': '«Los estudiantes que juegan más de diez horas duermen menos de seis horas».',
    'hipotesis_cuali': 'No puse hipótesis: quería ver qué surgía de las entrevistas.',
    'hipotesis_mixta': 'Una hipótesis para la parte de la encuesta; ninguna para las entrevistas.',
    'muestra_cuanti': 'Doscientos estudiantes elegidos al azar de la lista de la escuela.',
    'muestra_cuali': 'Cuatro jugadores de un equipo de deportes electrónicos.',
    'muestra_mixta': 'Doscientos estudiantes al azar y cinco de ellos para entrevistar.',
    'analisis_cuanti': 'Saqué el promedio de horas y el porcentaje de cada tipo de juego.',
    'analisis_cuali': 'Agrupé lo que dijeron en temas: la amistad, la competencia, el descanso.',
    'analisis_mixta': 'Comparé los promedios con los temas de las entrevistas.',
    'ejemplo_cuanti': '¿Qué tipo de videojuego prefieren los estudiantes del ITES?',
    'ejemplo_cuali': '¿Cómo viven los jugadores la presión de un torneo en línea?',
    'ejemplo_mixta': '¿Cuánto juegan y qué los motiva a seguir jugando?',
    'real_cuanti': '(Su referencia real va aquí, con autor, año y título.)',
    'real_cuali': '(Su referencia real va aquí, con autor, año y título.)',
    'real_mixta': '(Su referencia real va aquí, con autor, año y título.)',
  } },
};


// ============================================ Semana 2 · Metodología aplicada a la gastronomía
export const ETAPA_OP = [['1', '1 · Idea', '#8E5BA8'], ['2', '2 · Planteamiento', '#2E6FA8'], ['3', '3 · Literatura', '#2BA3A0'], ['4', '4 · Alcance', '#3F7A4F'], ['5', '5 · Hipótesis', '#C98A2C'], ['6', '6 · Diseño', '#E07B39'], ['7', '7 · Muestra', '#C0503F'], ['8', '8 · Datos', '#A63D2F'], ['9', '9 · Análisis', '#5B6B86'], ['10', '10 · Reporte', '#16213A']];
export const QUE_ETAPA = [
  { e: '💡', q: 'En tus prácticas notas que muchos usuarios abandonan el formulario de registro a la mitad y te preguntas por qué.', c: '1', niv: 1, x: 'Surge una idea, todavía vaga: etapa uno, la idea.' },
  { e: '🎯', q: 'Escribes tu objetivo general: «Determinar en qué paso del registro abandonan los usuarios de la plataforma escolar».', c: '2', niv: 1, x: 'Los objetivos son parte del planteamiento del problema: etapa dos.' },
  { e: '📚', q: 'Buscas en Redalyc y SciELO estudios sobre abandono de formularios en línea.', c: '3', niv: 1, x: 'Revisar lo que ya se sabe es la etapa tres: revisión de la literatura y marco teórico.' },
  { e: '🔮', q: 'Escribes: «A mayor número de campos en el formulario, mayor porcentaje de abandono».', c: '5', niv: 1, x: 'Es una afirmación que pondrás a prueba: etapa cinco, la hipótesis.' },
  { e: '👥', q: 'Decides encuestar a 150 estudiantes elegidos al azar de la lista de matrículas.', c: '7', niv: 1, x: 'Definir a quiénes y a cuántos estudiarás es la etapa siete: la muestra.' },
  { e: '📋', q: 'Envías tu formulario en línea a los estudiantes y exportas los registros de la plataforma.', c: '8', niv: 1, x: 'Aplicar el instrumento y reunir los datos es la etapa ocho: recolección de los datos.' },
  { e: '📊', q: 'Pasas las respuestas a una hoja de cálculo y sacas porcentajes y promedios.', c: '9', niv: 1, x: 'Procesar los números es la etapa nueve: análisis de los datos.' },
  { e: '📝', q: 'Redactas tus conclusiones y las presentas al área de sistemas de la escuela.', c: '10', niv: 1, x: 'Comunicar los resultados es la etapa diez: el reporte.' },
  { e: '🔭', q: 'Decides que tu estudio solo va a describir en qué paso abandonan, sin buscar causas.', c: '4', niv: 2, x: 'Decidir hasta dónde llega el estudio es la etapa cuatro: el alcance.' },
  { e: '🧭', q: 'Decides que vas a medir una sola vez, sin cambiar nada de la plataforma, durante un mes normal.', c: '6', niv: 2, x: 'Elegir cómo vas a estudiar el problema es la etapa seis: el diseño.' },
  { e: '⚖️', q: 'Explicas por qué conviene estudiar el abandono y a quién beneficia saberlo.', c: '2', niv: 2, x: 'La justificación es parte del planteamiento del problema: etapa dos.' },
  { e: '🗂️', q: 'Organizas en un índice lo que dicen los autores sobre la usabilidad de los formularios.', c: '3', niv: 2, x: 'Construir el marco teórico es parte de la etapa tres.' },
  { e: '🎲', q: 'Calculas cuántos usuarios necesitas para que tus resultados representen a todos.', c: '7', niv: 2, x: 'El tamaño de la muestra se decide en la etapa siete.' },
  { e: '🔗', q: 'Revisas si el número de campos del formulario se relaciona con el abandono.', c: '9', niv: 2, x: 'Probar relaciones con tus datos es parte del análisis: etapa nueve.' },
];

export const FUENTE_IDEA_OP = [['exp', 'Experiencia propia', '#C0503F'], ['esc', 'Materiales escritos', '#2E6FA8'], ['con', 'Conversación', '#3F7A4F'], ['obs', 'Observación', '#E07B39'], ['teo', 'Teorías o estudios', '#8E5BA8'], ['int', 'Intuición o creencia', '#C98A2C']];
export const DE_DONDE_IDEA = [
  { e: '👨‍🍳', q: 'Trabajaste un verano en un hotel y te quedó la duda de por qué el bufé de desayuno tenía tanta merma.', c: 'exp', niv: 1, x: 'Nace de algo que viviste tú mismo: experiencia propia.' },
  { e: '📰', q: 'Leíste una nota del periódico sobre el cierre de fondas en el centro y quisiste saber las causas.', c: 'esc', niv: 1, x: 'Un periódico es un material escrito, igual que libros, revistas o artículos.' },
  { e: '💬', q: 'Un cliente te comentó que ya no encuentra pan de cazón «como el de antes».', c: 'con', niv: 1, x: 'Surgió de una plática: conversación.' },
  { e: '👀', q: 'Cada tarde ves que en la cafetería de la esquina hay fila solo entre las cinco y las seis.', c: 'obs', niv: 1, x: 'Surgió de mirar con atención lo que pasa a tu alrededor: observación.' },
  { e: '🔬', q: 'Un artículo de Redalyc encontró que el color del plato cambia cómo se percibe el sabor, y quieres probarlo en Campeche.', c: 'teo', niv: 1, x: 'Parte de un descubrimiento de otra investigación: teorías o estudios.' },
  { e: '🤔', q: 'Tienes la corazonada de que los turistas prefieren los platillos menos picantes.', c: 'int', niv: 1, x: 'Es una intuición: vale como punto de partida, siempre que la pongas a prueba con datos.' },
  { e: '📖', q: 'En una tesis de la biblioteca leíste sobre la cocina de los mercados de Mérida y te preguntaste si en Campeche pasa lo mismo.', c: 'esc', niv: 2, x: 'Una tesis es un material escrito; además, llevar un estudio a otro lugar lo vuelve novedoso.' },
  { e: '🧑‍🏫', q: 'Tu maestra de costos mencionó en clase que pocas cocinas económicas llevan registro de su merma.', c: 'con', niv: 2, x: 'La idea llegó de lo que alguien te dijo: conversación.' },
  { e: '🏪', q: 'En tus prácticas en una panadería familiar notaste que los sábados se acaba el pan dulce antes del mediodía.', c: 'exp', niv: 2, x: 'Lo viviste en tu práctica profesional: experiencia propia.' },
  { e: '📐', q: 'La teoría de la calidad en el servicio dice que la puntualidad influye en la satisfacción, y quieres comprobarlo en marisquerías.', c: 'teo', niv: 2, x: 'Parte de una teoría ya propuesta: teorías o estudios.' },
  { e: '🙏', q: 'Crees que la comida hecha en casa siempre sabe mejor que la de restaurante.', c: 'int', niv: 2, x: 'Es una creencia. Se vuelve idea de investigación si la conviertes en algo que se pueda probar.' },
  { e: '🛒', q: 'Recorriendo el mercado viste que cada vez hay más puestos de comida vegana.', c: 'obs', niv: 2, x: 'Lo notaste al observar tu entorno: observación.' },
];

export const BUENA_IDEA_OP = [['B', 'Buena idea', '#3F7A4F'], ['A', 'Demasiado amplia', '#E07B39'], ['V', 'No es viable', '#C0503F'], ['I', 'Todavía no es investigable', '#8E5BA8']];
export const BUENA_IDEA = [
  { e: '🌎', q: 'La gastronomía mexicana.', c: 'A', niv: 1, x: 'Es un tema enorme: no cabe ni en diez tesis. Hay que pasarlo por el embudo.' },
  { e: '🍚', q: 'Cuánto arroz cocido se desperdicia en cinco cocinas económicas del centro de Campeche durante febrero.', c: 'B', niv: 1, x: 'Precisa qué, dónde y cuándo, y se puede medir en un cuatrimestre.' },
  { e: '✈️', q: 'Comparar la cocina de todos los restaurantes de Europa y América.', c: 'V', niv: 1, x: 'Con el tiempo y el dinero de un estudiante, no se puede hacer: no es viable.' },
  { e: '😋', q: 'Demostrar que la cochinita campechana es la más rica del mundo.', c: 'I', niv: 1, x: 'Es un juicio de gusto, no una pregunta que se responda con datos. Se podría investigar, por ejemplo, qué cochinita prefieren los comensales en una cata.' },
  { e: '⏱️', q: 'Si el tiempo de espera se relaciona con la calificación del servicio en tres marisquerías del malecón.', c: 'B', niv: 1, x: 'Tiene variables medibles, un lugar concreto y se puede hacer con permiso de los dueños.' },
  { e: '🍽️', q: 'Los restaurantes.', c: 'A', niv: 1, x: 'No dice qué de los restaurantes, ni cuáles, ni dónde: demasiado amplio.' },
  { e: '🔐', q: 'Analizar las recetas secretas de una cadena internacional de comida rápida.', c: 'V', niv: 2, x: 'No tendrías acceso a esa información: sin acceso, el estudio no es viable.' },
  { e: '🌮', q: 'Los hábitos alimenticios de los mexicanos en el siglo veintiuno.', c: 'A', niv: 2, x: 'Demasiadas personas y demasiado tiempo: hay que precisar con quiénes, dónde y cuándo.' },
  { e: '👻', q: 'Si la comida sabe mejor cuando se cocina con buena energía.', c: 'I', niv: 2, x: 'Así planteado no se puede observar ni medir. Habría que convertirlo en algo que se pueda probar con datos.' },
  { e: '🥖', q: 'Qué pan dulce prefieren los clientes de una panadería de San Román, según una encuesta de dos semanas.', c: 'B', niv: 2, x: 'Delimitada, medible y posible con los recursos de un estudiante.' },
  { e: '🧬', q: 'Analizar en un laboratorio genético el ADN del chile habanero de toda la península.', c: 'V', niv: 2, x: 'Requiere equipo, dinero y conocimientos que no están a tu alcance este cuatrimestre.' },
  { e: '💭', q: 'Qué opino yo de la comida rápida.', c: 'I', niv: 2, x: 'Tu opinión no necesita investigación. Investigable sería, por ejemplo, cuántas veces a la semana comen comida rápida los estudiantes del ITES.' },
];

export const DELIM_OP = [['A', 'Todavía amplio', '#E07B39'], ['D', 'Ya delimitado', '#3F7A4F']];
export const AMPLIO_DELIMITADO = [
  { e: '🤖', q: 'La inteligencia artificial.', c: 'A', niv: 1, x: 'No dice qué de la inteligencia artificial, ni con quiénes, ni dónde, ni cuándo.' },
  { e: '🛒', q: 'El abandono del carrito de compra en la tienda en línea de una papelería de Campeche durante marzo de 2027.', c: 'D', niv: 1, x: 'Dice qué, con quiénes, dónde y cuándo.' },
  { e: '🔐', q: 'La ciberseguridad.', c: 'A', niv: 1, x: 'Un campo enorme: hay que cerrarlo.' },
  { e: '🔑', q: 'Los hábitos de manejo de contraseñas de los estudiantes de licenciatura del ITES durante febrero de 2027.', c: 'D', niv: 1, x: 'Qué, con quiénes, dónde y cuándo están claros.' },
  { e: '📱', q: 'Las aplicaciones móviles.', c: 'A', niv: 1, x: 'No precisa qué aspecto, qué aplicaciones, con quiénes ni cuándo.' },
  { e: '⏱️', q: 'El tiempo de carga de la plataforma de control escolar del ITES en la semana de inscripciones de enero de 2027.', c: 'D', niv: 1, x: 'Está delimitado: se puede planear cómo estudiarlo.' },
  { e: '🎮', q: 'El uso de videojuegos en los jóvenes de Campeche.', c: 'A', niv: 2, x: 'Suena concreto, pero sigue siendo amplio: ¿qué uso?, ¿qué jóvenes?, ¿cuándo?' },
  { e: '🧾', q: 'Las herramientas para cobrar que usan las tiendas de abarrotes de la colonia Santa Ana durante marzo de 2027.', c: 'D', niv: 2, x: 'Qué, con quiénes, dónde y cuándo están claros.' },
  { e: '👩‍💻', q: 'La experiencia de los programadores novatos.', c: 'A', niv: 2, x: 'Faltan el dónde y el cuándo, y precisar a cuáles programadores.' },
  { e: '🏦', q: 'La satisfacción de los usuarios con la banca en línea.', c: 'A', niv: 2, x: 'No dice qué usuarios, qué banco, dónde ni cuándo.' },
  { e: '🐞', q: 'Los errores más reportados en la aplicación de una cooperativa de pescadores de Champotón entre enero y marzo de 2027.', c: 'D', niv: 2, x: 'Delimitado en qué, con quiénes, dónde y cuándo.' },
  { e: '🌐', q: 'Las redes sociales y la salud mental.', c: 'A', niv: 2, x: 'Dos temas enormes juntos: todavía muy amplio.' },
];

export const FALTA_OP = [['que', 'El qué', '#2E6FA8'], ['quien', 'Con quiénes', '#3F7A4F'], ['donde', 'El dónde', '#E07B39'], ['cuando', 'El cuándo', '#8E5BA8'], ['nada', 'Nada: ya está', '#16213A']];
export const QUE_FALTA = [
  { e: '🛒', q: 'El abandono del carrito de compra de los clientes de la tienda en línea de una papelería de Campeche.', c: 'cuando', niv: 1, x: 'Dice qué, con quiénes y dónde, pero no en qué periodo.' },
  { e: '🔑', q: 'El uso de contraseñas repetidas durante febrero de 2027 en el ITES René Descartes.', c: 'quien', niv: 1, x: 'Falta precisar a quiénes: ¿estudiantes, maestros, personal administrativo?' },
  { e: '👥', q: 'Los usuarios de la plataforma escolar del ITES durante marzo de 2027.', c: 'que', niv: 1, x: 'No dice qué se va a estudiar de esos usuarios: ¿su satisfacción, sus errores, su tiempo de uso?' },
  { e: '🧾', q: 'Las herramientas para cobrar que usan los dueños de tiendas de abarrotes en marzo de 2027.', c: 'donde', niv: 1, x: 'Falta el lugar: ¿en qué colonia o ciudad?' },
  { e: '⏱️', q: 'El tiempo de carga que perciben los estudiantes de la plataforma de control escolar del ITES en enero de 2027.', c: 'nada', niv: 1, x: 'Tiene qué, con quiénes, dónde y cuándo: ya está delimitado.' },
  { e: '🎓', q: 'Los estudiantes de octavo de Programación del ITES en el cuatrimestre 27-2.', c: 'que', niv: 2, x: 'Tiene quiénes, dónde y cuándo, pero no dice qué se estudiará de ellos.' },
  { e: '🤖', q: 'El uso de asistentes de inteligencia artificial de los programadores junior durante febrero de 2027.', c: 'donde', niv: 2, x: 'Falta el lugar: ¿qué empresas, qué ciudad?' },
  { e: '📲', q: 'El uso de la aplicación de citas de una clínica dental de Campeche en el primer semestre de 2027.', c: 'quien', niv: 2, x: 'Falta de quiénes: ¿los pacientes, las recepcionistas, los doctores?' },
  { e: '💬', q: 'Cómo aprenden las reglas del equipo los programadores novatos de una empresa de desarrollo de Campeche.', c: 'cuando', niv: 2, x: 'En un estudio también hay que decir cuándo se hará, aunque sea cualitativo.' },
  { e: '🐞', q: 'Los errores que reportan los socios de una cooperativa de Champotón en su aplicación, entre enero y marzo de 2027.', c: 'nada', niv: 2, x: 'Qué, con quiénes, dónde y cuándo: completo.' },
];

CUADROS['lluvia-ideas'] = {
  id: 'act-lluvia-ideas', ind: 'tarea-lluvia-ideas', clave: 'lluviaIdeas',
  titulo: 'Lluvia de ideas con criterio', kicker: 'Programa ITES 1.3 · Etapa uno: la idea', archivo: 'Lluvia_de_ideas',
  ayuda: 'Cada columna es una idea de investigación del equipo. Pásenla por los criterios que vimos en clase y en el compendio (subtema 1.3; Hernández Sampieri et al., 2014, capítulo 2). La fila marcada <b>🔎 Investiga</b> pide un estudio real que ya haya tratado algo parecido: búsquenlo en Redalyc, SciELO o Dialnet.',
  columnas: [['uno', 'Idea uno', '#8E5BA8'], ['dos', 'Idea dos', '#2E6FA8'], ['tres', 'Idea tres', '#3F7A4F']],
  filas: [
    ['idea', 'La idea', '¿Qué les inquieta? Escríbanlo como una duda.'],
    ['fuente', 'De dónde salió', 'Experiencia, lectura, conversación, observación, un estudio o una intuición.'],
    ['mirada', 'Desde qué mirada', 'Costos, servicio, cultura, sostenibilidad, salud, mercado…'],
    ['intriga', '¿Les intriga?', '¿Por qué les interesa de verdad?'],
    ['novedosa', '¿Qué tiene de novedoso?', 'Otro lugar, otro tipo de negocio, otra población…'],
    ['sirve', '¿Para qué serviría?', '¿A quién ayudaría saber la respuesta?'],
    ['viable', '¿Se puede hacer?', '¿En un cuatrimestre, con su dinero y su acceso?'],
    ['real', 'Un estudio que ya la investigó', 'Título, autor y año de un estudio parecido.', true],
  ],
  respuestas: {
    idea: ['Respuesta abierta: una duda concreta de la industria gastronómica.', 'Respuesta abierta.', 'Respuesta abierta.'],
    fuente: ['Una de las fuentes de ideas del capítulo dos.', 'Una de las fuentes de ideas del capítulo dos.', 'Una de las fuentes de ideas del capítulo dos.'],
    mirada: ['Una perspectiva desde la cual se estudiará.', 'Una perspectiva desde la cual se estudiará.', 'Una perspectiva desde la cual se estudiará.'],
    intriga: ['Razón personal y profesional.', 'Razón personal y profesional.', 'Razón personal y profesional.'],
    novedosa: ['Qué la distingue de lo ya estudiado.', 'Qué la distingue de lo ya estudiado.', 'Qué la distingue de lo ya estudiado.'],
    sirve: ['A quién beneficia.', 'A quién beneficia.', 'A quién beneficia.'],
    viable: ['Tiempo, dinero y acceso.', 'Tiempo, dinero y acceso.', 'Tiempo, dinero y acceso.'],
    real: ['Respuesta abierta: una referencia real.', 'Respuesta abierta: una referencia real.', 'Respuesta abierta: una referencia real.'],
  },
  ejemplo: { caso: '🥖 La panadería (ustedes escriban sobre otros temas)', celdas: {
    idea_uno: '¿Por qué se queda tanto pan sin vender al cierre?', idea_dos: '¿Qué pan dulce prefieren los niños?', idea_tres: '¿Cómo aprendieron el oficio los panaderos de barrio?',
    fuente_uno: 'Experiencia propia: lo vi en mis prácticas.', fuente_dos: 'Conversación con la dueña de una panadería.', fuente_tres: 'Observación: cada vez hay menos panaderías de barrio.',
    mirada_uno: 'Costos y desperdicio.', mirada_dos: 'Mercado y preferencias del cliente.', mirada_tres: 'Cultura y tradición del oficio.',
    intriga_uno: 'Me duele ver que se tire comida y quiero saber si se puede evitar.', intriga_dos: 'Quiero abrir una panadería familiar algún día.', intriga_tres: 'Mi abuelo era panadero y quiero entender su oficio.',
    novedosa_uno: 'Hay estudios de merma en hoteles, pero casi no en panaderías de Campeche.', novedosa_dos: 'No encontré nada sobre niños de Campeche.', novedosa_tres: 'Nadie ha recogido la historia de los panaderos de mi colonia.',
    sirve_uno: 'A los dueños, para producir la cantidad justa.', sirve_dos: 'A quien quiera diseñar un menú infantil.', sirve_tres: 'A conservar la memoria del oficio.',
    viable_uno: 'Sí: tengo permiso en la panadería donde hice prácticas.', viable_dos: 'Difícil: necesito permiso para encuestar a niños.', viable_tres: 'Sí, si los panaderos aceptan la entrevista.',
    real_uno: '(Su referencia real va aquí, con autor, año y título.)', real_dos: '(Su referencia real va aquí, con autor, año y título.)', real_tres: '(Su referencia real va aquí, con autor, año y título.)',
  } },
};

CUADROS['embudo'] = {
  id: 'act-embudo', ind: 'tarea-embudo', clave: 'embudo',
  titulo: 'El embudo: del tema amplio al tema delimitado', kicker: 'Programa ITES 1.3 · Etapa uno: la idea', archivo: 'Embudo_tema',
  ayuda: 'Cada integrante lleva un tema amplio por el embudo: precisen qué, con quiénes, dónde y cuándo, hasta que quede un tema que se pueda investigar en un cuatrimestre (compendio, subtema 1.3). La fila marcada <b>🔎 Investiga</b> pide un antecedente real de ese tema en Redalyc, SciELO o Dialnet.',
  columnas: [['uno', 'Tema uno', '#8E5BA8'], ['dos', 'Tema dos', '#2E6FA8'], ['tres', 'Tema tres', '#3F7A4F']],
  filas: [
    ['amplio', 'Tema amplio', 'El tema tal como se les ocurrió.'],
    ['que', 'Qué exactamente', '¿Qué aspecto del tema van a estudiar?'],
    ['quienes', 'Con quiénes', '¿Clientes, cocineros, dueños, turistas, estudiantes…?'],
    ['donde', 'Dónde', '¿En qué negocios, colonia o ciudad?'],
    ['cuando', 'Cuándo', '¿En qué periodo?'],
    ['delimitado', 'Tema delimitado', 'Júntenlo todo en una sola oración.'],
    ['real', 'Un antecedente real', 'Título, autor y año de un estudio sobre un tema parecido.', true],
  ],
  respuestas: {
    amplio: ['Un tema general de gastronomía.', 'Un tema general de gastronomía.', 'Un tema general de gastronomía.'],
    que: ['El aspecto concreto que se estudiará.', 'El aspecto concreto que se estudiará.', 'El aspecto concreto que se estudiará.'],
    quienes: ['Las personas o casos del estudio.', 'Las personas o casos del estudio.', 'Las personas o casos del estudio.'],
    donde: ['El lugar preciso.', 'El lugar preciso.', 'El lugar preciso.'],
    cuando: ['El periodo del estudio.', 'El periodo del estudio.', 'El periodo del estudio.'],
    delimitado: ['Una oración con qué, con quiénes, dónde y cuándo.', 'Una oración con qué, con quiénes, dónde y cuándo.', 'Una oración con qué, con quiénes, dónde y cuándo.'],
    real: ['Respuesta abierta: una referencia real.', 'Respuesta abierta: una referencia real.', 'Respuesta abierta: una referencia real.'],
  },
  ejemplo: { caso: '🦐 Los mariscos (ustedes escriban sobre otros temas)', celdas: {
    amplio_uno: 'Los mariscos en Campeche.', amplio_dos: 'El servicio en las marisquerías.', amplio_tres: 'La pesca y la cocina.',
    que_uno: 'El precio de los cócteles de camarón.', que_dos: 'El tiempo de espera de los platillos.', que_tres: 'Cómo preparan el pescado a la campechana.',
    quienes_uno: 'Los dueños de las marisquerías.', quienes_dos: 'Los comensales.', quienes_tres: 'Las cocineras de las marisquerías familiares.',
    donde_uno: 'Cinco marisquerías del malecón de Campeche.', donde_dos: 'Tres marisquerías de la avenida Resurgimiento.', donde_tres: 'Dos marisquerías familiares de Lerma.',
    cuando_uno: 'Durante la Cuaresma de 2027.', cuando_dos: 'Los sábados de febrero de 2027.', cuando_tres: 'Entre enero y marzo de 2027.',
    delimitado_uno: 'El precio de los cócteles de camarón en cinco marisquerías del malecón de Campeche durante la Cuaresma de 2027.', delimitado_dos: 'El tiempo de espera de los comensales en tres marisquerías de la avenida Resurgimiento los sábados de febrero de 2027.', delimitado_tres: 'La preparación del pescado a la campechana por las cocineras de dos marisquerías familiares de Lerma, de enero a marzo de 2027.',
    real_uno: '(Su referencia real va aquí, con autor, año y título.)', real_dos: '(Su referencia real va aquí, con autor, año y título.)', real_tres: '(Su referencia real va aquí, con autor, año y título.)',
  } },
};

// ---- Sesión 2 de Programación: del tema delimitado al planteamiento del problema (en equipo)
CUADROS['planteamiento'] = {
  id: 'act-planteamiento', ind: 'tarea-planteamiento', clave: 'planteamiento',
  titulo: 'Del tema delimitado al planteamiento del problema', kicker: 'Programa ITES 1.3 · Etapa dos: el planteamiento', archivo: 'Planteamiento',
  ayuda: 'Elijan en equipo tres temas delimitados: los de tres integrantes, tal como quedaron en su autogestiva. Para cada uno escriban los elementos del planteamiento (compendio, apartado 1.3.1). Los objetivos empiezan con un verbo en infinitivo que se pueda comprobar; las preguntas no se contestan con sí o no. La fila marcada <b>🔎 Investiga</b> pide un estudio real que muestre lo que todavía no se sabe de su tema.',
  columnas: [['uno', 'Tema uno', '#8E5BA8'], ['dos', 'Tema dos', '#2E6FA8'], ['tres', 'Tema tres', '#3F7A4F']],
  filas: [
    ['tema', 'Tema delimitado', 'Qué, con quiénes, dónde y cuándo, en una frase.'],
    ['general', 'Objetivo general', 'Un verbo que se pueda comprobar y los datos del tema.'],
    ['especificos', 'Dos objetivos específicos', 'Los pasos para llegar al general, cada uno con su verbo.'],
    ['preguntas', 'Dos preguntas de investigación', 'Una por objetivo específico; que no se respondan con sí o no.'],
    ['justifica', 'Justificación', '¿Para qué sirve? Usen al menos dos criterios: conveniencia, relevancia social, implicaciones prácticas, valor teórico o utilidad metodológica.'],
    ['viable', 'Viabilidad', '¿Tienen el tiempo, el acceso a las personas o a los datos y los permisos?'],
    ['real', 'Lo que todavía no se sabe', 'Un estudio real sobre un tema parecido y qué le falta: otro lugar, otra población, otra tecnología.', true],
  ],
  respuestas: {
    tema: ['Una frase con qué, con quiénes, dónde y cuándo.', 'Una frase con qué, con quiénes, dónde y cuándo.', 'Una frase con qué, con quiénes, dónde y cuándo.'],
    general: ['Verbo en infinitivo comprobable más los datos del tema.', 'Verbo en infinitivo comprobable más los datos del tema.', 'Verbo en infinitivo comprobable más los datos del tema.'],
    especificos: ['Dos pasos, cada uno con su verbo comprobable.', 'Dos pasos, cada uno con su verbo comprobable.', 'Dos pasos, cada uno con su verbo comprobable.'],
    preguntas: ['Dos preguntas abiertas, una por objetivo específico.', 'Dos preguntas abiertas, una por objetivo específico.', 'Dos preguntas abiertas, una por objetivo específico.'],
    justifica: ['Al menos dos criterios de justificación con razones concretas.', 'Al menos dos criterios de justificación con razones concretas.', 'Al menos dos criterios de justificación con razones concretas.'],
    viable: ['Tiempo, acceso y permisos.', 'Tiempo, acceso y permisos.', 'Tiempo, acceso y permisos.'],
    real: ['Respuesta abierta: una referencia real y lo que le falta.', 'Respuesta abierta: una referencia real y lo que le falta.', 'Respuesta abierta: una referencia real y lo que le falta.'],
  },
  ejemplo: { caso: '📶 La conexión a internet en las escuelas (ustedes escriban sobre sus propios temas)', celdas: {
    tema_uno: 'La velocidad de la red inalámbrica en los salones de una secundaria de Campeche durante febrero de 2027.',
    tema_dos: 'El uso de datos móviles para hacer tareas de los alumnos de una preparatoria de Champotón en marzo de 2027.',
    tema_tres: 'Cómo viven los maestros de una telesecundaria de Hopelchén la falta de internet en sus clases, de enero a marzo de 2027.',
    general_uno: 'Determinar la velocidad de la red inalámbrica en los salones de la secundaria durante febrero.',
    general_dos: 'Describir cuántos datos móviles usan los alumnos para sus tareas y para qué.',
    general_tres: 'Comprender cómo enfrentan los maestros la falta de internet en sus clases.',
    especificos_uno: 'Medir la velocidad en cada salón a tres horas del día. Comparar la velocidad entre la planta baja y la planta alta.',
    especificos_dos: 'Cuantificar los megas que usan por semana. Identificar las aplicaciones en las que más los gastan.',
    especificos_tres: 'Identificar qué estrategias usan cuando no hay conexión. Describir qué sienten al planear sin internet.',
    preguntas_uno: '¿Qué velocidad tiene la red en cada salón? ¿Hay diferencia entre la planta baja y la alta?',
    preguntas_dos: '¿Cuántos megas usan por semana para sus tareas? ¿En qué aplicaciones los gastan más?',
    preguntas_tres: '¿Qué hacen los maestros cuando no hay conexión? ¿Cómo viven la planeación sin internet?',
    justifica_uno: 'Implicaciones prácticas: la escuela sabrá dónde poner antenas. Conveniencia: hay quejas constantes de los maestros.',
    justifica_dos: 'Relevancia social: muchas familias pagan los datos. Valor teórico: casi no hay datos de la zona.',
    justifica_tres: 'Relevancia social: la brecha digital afecta a comunidades rurales. Valor teórico: se conoce poco la voz de los maestros.',
    viable_uno: 'Tengo permiso del director, un celular con aplicación de medición y cuatro semanas.',
    viable_dos: 'Conozco al orientador y puedo aplicar un cuestionario en línea a tres grupos.',
    viable_tres: 'Mi tía es maestra ahí y puede presentarme; las entrevistas serían en fines de semana.',
    real_uno: '(Su referencia real va aquí, con autor, año y título, y qué le falta.)', real_dos: '(Su referencia real va aquí, con autor, año y título, y qué le falta.)', real_tres: '(Su referencia real va aquí, con autor, año y título, y qué le falta.)',
  } },
};

// ---- «¿Qué alcance es?» (Programación, compendio 1.3.3)
export const ALCANCE_OP = [['E', 'Exploratorio', '#8E5BA8'], ['D', 'Descriptivo', '#2E6FA8'], ['C', 'Correlacional', '#3F7A4F'], ['X', 'Explicativo', '#C0503F']];
export const QUE_ALCANCE = [
  { e: '🔎', q: 'Indagar cómo perciben los adultos mayores las aplicaciones de banca, tema casi sin estudiar en la región.', c: 'E', niv: 1, x: 'El verbo indagar y la frase «casi sin estudiar» indican que se abre un camino nuevo: exploratorio.' },
  { e: '📋', q: 'Describir las características de las páginas web de los restaurantes del centro de Campeche.', c: 'D', niv: 1, x: 'Dice cómo son, sin buscar causas ni relaciones: descriptivo.' },
  { e: '🔗', q: 'Relacionar el tiempo de carga de la página con el porcentaje de usuarios que la abandonan.', c: 'C', niv: 1, x: 'Mide dos variables y busca si van juntas: correlacional.' },
  { e: '🧪', q: 'Evaluar el efecto del nuevo formulario de registro en el número de cuentas creadas.', c: 'X', niv: 1, x: 'Busca si el cambio causa un efecto: explicativo.' },
  { e: '📊', q: 'Determinar qué porcentaje de los estudiantes usa un asistente de inteligencia artificial para programar.', c: 'D', niv: 1, x: 'Cuantifica cómo es algo, sin relacionar variables: descriptivo.' },
  { e: '🌱', q: 'Identificar qué herramientas digitales usan los comercios de una colonia donde nadie ha estudiado el tema.', c: 'E', niv: 1, x: 'Tema poco estudiado y verbo identificar para abrir camino: exploratorio.' },
  { e: '⚖️', q: '¿Se asocia la edad del usuario con el número de errores al usar la aplicación?', c: 'C', niv: 2, x: 'Pregunta si dos variables van juntas, sin decir que una cause la otra: correlacional.' },
  { e: '🎯', q: '¿Un taller sobre cómo revisar el código sugerido reduce los errores en las prácticas de programación?', c: 'X', niv: 2, x: 'Busca si el taller causa un cambio, comparando grupos: explicativo.' },
  { e: '🧾', q: 'Cuantificar cuántos minutos tardan los maestros en capturar las calificaciones de un grupo.', c: 'D', niv: 2, x: 'Mide y reporta una cantidad: descriptivo.' },
  { e: '📈', q: 'Comparar si los usuarios de celular y de computadora califican distinto la facilidad de uso.', c: 'C', niv: 2, x: 'Compara dos grupos para ver si la calificación se asocia con el dispositivo, sin intervenir: correlacional.' },
  { e: '🕳️', q: 'Explorar qué ideas tienen los estudiantes sobre programar con inteligencia artificial, porque no hay datos en el ITES.', c: 'E', niv: 2, x: 'Sin datos previos, el primer paso es explorar: exploratorio.' },
  { e: '🔬', q: 'Determinar el efecto de mostrar el precio del envío desde el inicio en las compras terminadas.', c: 'X', niv: 2, x: '«Determinar el efecto» busca una causa: explicativo.' },
];

// ---- «¿Fuente confiable?» (Programación, compendio 1.3.2)
export const FUENTE_OP = [['A', 'Fuente académica', '#3F7A4F'], ['P', 'Solo una pista', '#E07B39'], ['N', 'No sirve', '#C0503F']];
export const FUENTE_CONFIABLE = [
  { e: '📰', q: 'Un artículo de la Revista Iberoamericana de Educación, encontrado en Redalyc, con método y referencias.', c: 'A', niv: 1, x: 'Revista académica con revisión de expertos: sirve para el marco teórico.' },
  { e: '💬', q: 'Un comentario en un foro de programadores que dice «nadie usa ya ese lenguaje».', c: 'N', niv: 1, x: 'Es una opinión sin datos ni autor identificable: no sirve como fuente.' },
  { e: '🎓', q: 'Una tesis de maestría de una universidad pública, publicada en su repositorio.', c: 'A', niv: 1, x: 'Las tesis pasan por un comité y citan sus fuentes: es una fuente académica.' },
  { e: '📱', q: 'Un video corto de redes sociales que explica «la estadística de los programadores».', c: 'N', niv: 1, x: 'No dice de dónde salen los datos ni quién los midió.' },
  { e: '📝', q: 'Una entrada de blog de una empresa de software que menciona un estudio, pero no lo enlaza.', c: 'P', niv: 1, x: 'Te da una pista: busca el estudio original y cita ese, no el blog.' },
  { e: '📚', q: 'Un libro de metodología de la investigación de una editorial universitaria.', c: 'A', niv: 1, x: 'Los libros especializados de editoriales académicas son fuentes confiables.' },
  { e: '🌐', q: 'Un artículo de una enciclopedia en línea que cualquiera puede editar.', c: 'P', niv: 1, x: 'Sirve para ubicarte y para encontrar las referencias que cita al final, pero no se cita.' },
  { e: '📊', q: 'El informe de una encuesta nacional del INEGI sobre el uso de tecnologías en los hogares.', c: 'A', niv: 2, x: 'Los datos oficiales de un organismo público, con su método publicado, son confiables.' },
  { e: '🗞️', q: 'Una nota de un periódico que resume un estudio sobre inteligencia artificial en las escuelas.', c: 'P', niv: 2, x: 'La nota te dice que el estudio existe; búscalo y cita el estudio original.' },
  { e: '🤖', q: 'Un párrafo que te escribió un asistente de inteligencia artificial, con un autor y un año que no encuentras.', c: 'N', niv: 2, x: 'Los asistentes pueden inventar referencias. Si no la encuentras, no existe para tu protocolo.' },
  { e: '🔬', q: 'Un artículo de SciELO sobre el abandono escolar, de 1998, para un tema de aplicaciones actuales.', c: 'P', niv: 2, x: 'Es académico, pero muy antiguo para un tema de tecnología: úsalo solo si no hay nada reciente.' },
  { e: '🛒', q: 'La página de ventas de un programa que asegura que «aumenta la productividad en un ochenta por ciento».', c: 'N', niv: 2, x: 'Es publicidad: quiere venderte algo y no muestra cómo midió.' },
  { e: '📄', q: 'Un artículo de Dialnet con autores, resumen, método y resultados sobre el comercio electrónico en México.', c: 'A', niv: 2, x: 'Cumple con todo lo de un artículo académico.' },
  { e: '🧑‍💻', q: 'La documentación oficial de un lenguaje de programación, para explicar cómo funciona una función.', c: 'P', niv: 2, x: 'Es confiable para lo técnico, pero no es un estudio: úsala para explicar la herramienta, no como antecedente.' },
];

CUADROS['fuentes-apa'] = {
  id: 'act-fuentes-apa', ind: 'tarea-fuentes-apa', clave: 'fuentesApa',
  titulo: 'Mis fuentes para el marco teórico', kicker: 'Programa ITES 1.3 · Etapa tres: la literatura', archivo: 'Fuentes-APA',
  ayuda: 'Individual. Busca en Redalyc, SciELO o Dialnet tres fuentes académicas sobre tu tema delimitado. De cada una escribe la búsqueda que usaste, la referencia en formato APA, cómo la citarías dentro del texto, su hallazgo principal y para qué te sirve. Después pasa las tres, y dos más, a «Mi protocolo» (compendio, apartado 1.3.2, y el Curso APA de la plataforma).',
  columnas: [['uno', 'Fuente uno', '#2E6FA8'], ['dos', 'Fuente dos', '#3F7A4F'], ['tres', 'Fuente tres', '#8E5BA8']],
  filas: [
    ['busqueda', 'Dónde y cómo la encontraste', 'La base (Redalyc, SciELO o Dialnet) y la búsqueda que escribiste, con comillas y AND.'],
    ['referencia', 'Referencia en formato APA', 'Autor, año, título, revista en cursiva, volumen, número, páginas y DOI o enlace.'],
    ['cita', 'Cita dentro del texto', 'Cómo la citarías en un párrafo: entre paréntesis o con el autor en la oración.'],
    ['hallazgo', 'Hallazgo principal', 'Lo más importante que encontró el estudio, con tus palabras.'],
    ['sirve', 'Para qué me sirve', '¿Justifica tu problema, te da una definición, un método o un hueco que tu estudio llena?'],
  ],
  respuestas: {
    busqueda: ['Base académica y búsqueda con palabras clave.', 'Base académica y búsqueda con palabras clave.', 'Base académica y búsqueda con palabras clave.'],
    referencia: ['Referencia completa en APA séptima edición.', 'Referencia completa en APA séptima edición.', 'Referencia completa en APA séptima edición.'],
    cita: ['Apellido y año, entre paréntesis o en la oración.', 'Apellido y año, entre paréntesis o en la oración.', 'Apellido y año, entre paréntesis o en la oración.'],
    hallazgo: ['El resultado central del estudio, parafraseado.', 'El resultado central del estudio, parafraseado.', 'El resultado central del estudio, parafraseado.'],
    sirve: ['Cómo se conecta con tu planteamiento.', 'Cómo se conecta con tu planteamiento.', 'Cómo se conecta con tu planteamiento.'],
  },
  ejemplo: { caso: '📶 La conexión a internet en las escuelas (tú escribe sobre tu propio tema; estas referencias son de ejemplo)', celdas: {
    busqueda_uno: 'Redalyc: "conectividad escolar" AND internet, filtrado de 2019 a 2026.',
    busqueda_dos: 'SciELO: "brecha digital" AND secundaria AND México.',
    busqueda_tres: 'Dialnet: "uso de datos móviles" AND estudiantes.',
    referencia_uno: 'Pérez, L. (2022). Conectividad en escuelas públicas del sureste. Revista de Educación y Tecnología, 14(2), 30-45. https://doi.org/…',
    referencia_dos: 'Gómez, R. y Cruz, A. (2021). Brecha digital y tareas escolares. Perfiles Educativos, 43(171), 12-28.',
    referencia_tres: 'Méndez, S., Ruiz, T. y Vega, P. (2023). Datos móviles y aprendizaje en casa. Apertura, 15(1), 60-77.',
    cita_uno: '(Pérez, 2022) o «Pérez (2022) encontró que…»',
    cita_dos: '(Gómez y Cruz, 2021)',
    cita_tres: '(Méndez et al., 2023)',
    hallazgo_uno: 'La mitad de las escuelas de la muestra no tiene una conexión estable durante la jornada.',
    hallazgo_dos: 'Los alumnos sin internet en casa entregan menos tareas digitales.',
    hallazgo_tres: 'Los estudiantes gastan la mayor parte de sus datos en videos, no en tareas.',
    sirve_uno: 'Justifica que el problema existe en la región.',
    sirve_dos: 'Me da una definición de brecha digital para mi marco teórico.',
    sirve_tres: 'Me muestra un hueco: no estudiaron secundarias urbanas de Campeche.',
  } },
};

// ---- «¿Qué variable es?» (Programación, compendio 2.3.1). La parte marcada va entre « ».
export const VARIABLE_OP = [['I', 'Independiente', '#2E6FA8'], ['D', 'Dependiente', '#3F7A4F'], ['N', 'No es una variable', '#8E5BA8']];
export const QUE_VARIABLE = [
  { e: '📝', q: 'El nuevo formulario aumenta los registros. ¿Qué es «el tipo de formulario»?', c: 'I', niv: 1, x: 'Es lo que se cambia y se supone que causa el efecto: independiente.' },
  { e: '📈', q: 'El nuevo formulario aumenta los registros. ¿Qué es «el número de registros»?', c: 'D', niv: 1, x: 'Es lo que se mide para ver si cambió: dependiente.' },
  { e: '🔔', q: 'Activar las notificaciones aumenta las veces que se abre la aplicación. ¿Qué es «activar las notificaciones»?', c: 'I', niv: 1, x: 'Es lo que se supone que influye: independiente.' },
  { e: '📱', q: 'Activar las notificaciones aumenta las veces que se abre la aplicación. ¿Qué es «las veces que se abre la aplicación»?', c: 'D', niv: 1, x: 'Recibe el efecto: dependiente.' },
  { e: '⏱️', q: 'A mayor tiempo de carga, mayor abandono de la página. ¿Qué es «el porcentaje de abandono»?', c: 'D', niv: 1, x: 'Se supone que cambia según el tiempo de carga: dependiente.' },
  { e: '🐢', q: 'A mayor tiempo de carga, mayor abandono de la página. ¿Qué es «el tiempo de carga»?', c: 'I', niv: 1, x: 'Es la que se supone que influye en el abandono: independiente.' },
  { e: '🏫', q: 'En un estudio sobre contraseñas, ¿qué es «el ITES René Descartes», donde se hace el estudio?', c: 'N', niv: 1, x: 'Es el lugar del estudio; no cambia entre los participantes, así que no es una variable.' },
  { e: '🧑‍🏫', q: 'Un taller de revisión de código reduce los errores en las prácticas. ¿Qué es «haber tomado el taller»?', c: 'I', niv: 2, x: 'Se compara a quienes lo tomaron y a quienes no: independiente.' },
  { e: '🐞', q: 'Un taller de revisión de código reduce los errores en las prácticas. ¿Qué es «el número de errores»?', c: 'D', niv: 2, x: 'Se mide para ver si el taller tuvo efecto: dependiente.' },
  { e: '🗓️', q: 'En un estudio de febrero de 2027 sobre el uso de la plataforma, ¿qué es «febrero de 2027»?', c: 'N', niv: 2, x: 'Es el periodo del estudio, igual para todos: no es una variable.' },
  { e: '💬', q: 'Los mensajes de error claros reducen el tiempo para llenar el formulario. ¿Qué es «el tiempo para llenar el formulario»?', c: 'D', niv: 2, x: 'Es lo que se espera que cambie: dependiente.' },
  { e: '🖥️', q: 'Los usuarios de celular abandonan más el carrito que los de computadora. ¿Qué es «el tipo de dispositivo»?', c: 'I', niv: 2, x: 'Define los grupos que se comparan: independiente.' },
  { e: '🛒', q: 'Los usuarios de celular abandonan más el carrito que los de computadora. ¿Qué es «el abandono del carrito»?', c: 'D', niv: 2, x: 'Es lo que se mide en cada grupo: dependiente.' },
  { e: '📋', q: 'En una encuesta a estudiantes de octavo de Programación, ¿qué es «ser estudiante de octavo de Programación», si todos lo son?', c: 'N', niv: 2, x: 'Todos los participantes lo comparten; no cambia, así que no es una variable del estudio.' },
];

// ---- «¿Qué diseño es?» (Programación, compendio 2.3.2)
export const DISENO_OP = [['P', 'Experimento puro', '#C0503F'], ['C', 'Cuasiexperimento', '#E07B39'], ['R', 'Preexperimento', '#8E5BA8'], ['T', 'No experimental transversal', '#2E6FA8'], ['L', 'No experimental longitudinal', '#3F7A4F']];
export const QUE_DISENO = [
  { e: '🅰️', q: 'A la mitad de los visitantes, elegida al azar, se le muestra el botón naranja y a la otra mitad el gris; se compara cuántos compran.', c: 'P', niv: 1, x: 'Se manipula el botón y los grupos se forman al azar: experimento puro, como una prueba A y B.' },
  { e: '📋', q: 'En febrero se aplica una encuesta a los estudiantes sobre su satisfacción con la plataforma escolar.', c: 'T', niv: 1, x: 'No se cambia nada y se mide una sola vez: no experimental transversal.' },
  { e: '📅', q: 'Se registran los usuarios activos de la aplicación cada mes durante un año.', c: 'L', niv: 1, x: 'No se manipula nada y se mide varias veces: longitudinal.' },
  { e: '🏫', q: 'El grupo del turno matutino usa el nuevo editor de código y el del vespertino el anterior; se comparan los errores.', c: 'C', niv: 1, x: 'Hay manipulación, pero los grupos ya estaban formados: cuasiexperimento.' },
  { e: '🔁', q: 'Se mide la satisfacción de los usuarios antes y después de lanzar la nueva versión, sin grupo de comparación.', c: 'R', niv: 1, x: 'Un solo grupo y poco control: preexperimento.' },
  { e: '📊', q: 'Se revisan los registros de marzo para ver si el tiempo de carga se relaciona con el abandono.', c: 'T', niv: 1, x: 'Se observa lo que ya pasó, en un momento dado: transversal, con alcance correlacional.' },
  { e: '🧪', q: 'Se sortea a veinte compañeros: diez prueban el prototipo con modo oscuro y diez sin él; se mide cuánto leen.', c: 'P', niv: 2, x: 'Manipulación y asignación al azar: experimento puro.' },
  { e: '🧑‍🏫', q: 'Dos grupos escolares que ya existen: uno recibe un taller de revisión de código y otro no; se comparan sus errores.', c: 'C', niv: 2, x: 'Se manipula el taller, pero no se eligió al azar quién va en cada grupo: cuasiexperimento.' },
  { e: '👥', q: 'Se entrevista a los mismos diez usuarios en enero, en abril y en julio para ver cómo cambia su uso.', c: 'L', niv: 2, x: 'Se mide varias veces a las mismas personas: longitudinal de panel.' },
  { e: '📱', q: 'Se pregunta una vez a los usuarios si usan más el celular o la computadora y cuánto tiempo.', c: 'T', niv: 2, x: 'Una sola medición sin manipular: transversal, aunque se comparen grupos.' },
  { e: '🛠️', q: 'Se aplica un curso de seguridad a un grupo y se mide cuántos usan contraseñas fuertes, solo después del curso.', c: 'R', niv: 2, x: 'Un solo grupo, sin medición previa ni comparación: preexperimento.' },
  { e: '📈', q: 'Se comparan las descargas de la aplicación de cada trimestre de 2024 a 2026.', c: 'L', niv: 2, x: 'Se observa la tendencia a lo largo del tiempo, sin manipular: longitudinal.' },
];

// ---- «¿Qué muestra es?» (Programación, compendio 2.4)
export const MUESTRA_OP = [['A', 'Probabilística', '#2E6FA8'], ['D', 'No probabilística', '#E07B39']];
export const QUE_MUESTRA = [
  { e: '🎲', q: 'Se sortean ciento cincuenta estudiantes de la lista completa de control escolar.', c: 'A', niv: 1, x: 'Todos tenían la misma posibilidad de salir: probabilística, aleatoria simple.' },
  { e: '👫', q: 'Se aplica el cuestionario a los amigos del investigador y a sus compañeros de grupo.', c: 'D', niv: 1, x: 'Se eligió a quienes estaban a la mano: no probabilística por conveniencia.' },
  { e: '📣', q: 'Se publica el cuestionario en un grupo de redes sociales y contesta quien quiere.', c: 'D', niv: 1, x: 'Se eligieron solos; no todos tenían la misma posibilidad: no probabilística.' },
  { e: '🧮', q: 'Se divide a la población por licenciatura y se sortea el mismo porcentaje en cada una.', c: 'A', niv: 1, x: 'Hay sorteo dentro de cada grupo: probabilística estratificada.' },
  { e: '🧑‍💻', q: 'Se elige a cinco programadores con más de diez años de experiencia para entrevistarlos.', c: 'D', niv: 1, x: 'Se eligieron por sus características, a propósito: no probabilística de expertos.' },
  { e: '🏫', q: 'Se sortean tres grupos escolares completos de entre todos los del ITES y se encuesta a todos sus alumnos.', c: 'A', niv: 2, x: 'El sorteo es de grupos completos: probabilística por racimos.' },
  { e: '🔗', q: 'Cada entrevistado recomienda a otro usuario de la aplicación que también pueda participar.', c: 'D', niv: 2, x: 'Un participante lleva a otro: no probabilística en cadena.' },
  { e: '🔢', q: 'De la lista de usuarios registrados, el sistema elige al azar doscientos dieciocho números de registro.', c: 'A', niv: 2, x: 'Elección al azar desde la lista completa: probabilística.' },
  { e: '⏰', q: 'Se encuesta a los primeros cien usuarios que entran a la plataforma el lunes por la mañana.', c: 'D', niv: 2, x: 'Quien entra el lunes temprano no representa a todos: no probabilística.' },
  { e: '🗂️', q: 'Se eligen a propósito usuarios muy distintos: uno nuevo, uno frecuente y uno que dejó de usar la aplicación.', c: 'D', niv: 2, x: 'Casos elegidos por su diversidad, a propósito: no probabilística de casos diversos.' },
];

CUADROS['tabla-variables'] = {
  id: 'act-tabla-variables', ind: 'tarea-tabla-variables', clave: 'tablaVariables',
  titulo: 'De la pregunta a la tabla de variables', kicker: 'Programa ITES 2.1 · Etapas cinco y seis: hipótesis, variables y diseño', archivo: 'Tabla-variables',
  ayuda: 'En equipo. Elijan las preguntas de investigación de tres integrantes, tal como están en su protocolo. Para cada una escriban la hipótesis, la nula, las variables con sus definiciones y el diseño (compendio, apartados 2.3.1 y 2.3.2). Si un estudio es exploratorio o cualitativo, expliquen en la fila de la hipótesis por qué no lleva.',
  columnas: [['uno', 'Pregunta uno', '#2E6FA8'], ['dos', 'Pregunta dos', '#3F7A4F'], ['tres', 'Pregunta tres', '#8E5BA8']],
  filas: [
    ['pregunta', 'La pregunta de investigación', 'Cópienla del planteamiento del integrante.'],
    ['hipotesis', 'Hipótesis de investigación', 'Una afirmación que se pueda medir, o por qué este estudio no lleva hipótesis.'],
    ['nula', 'Hipótesis nula', 'La misma idea, negando la relación o la diferencia.'],
    ['variables', 'Variables independiente y dependiente', 'Cuál influye y cuál recibe el efecto. Si solo describe, la variable que se mide.'],
    ['conceptual', 'Definición conceptual de la dependiente', 'Qué es, según la literatura. Citen con apellido y año.'],
    ['operacional', 'Definición operacional de la dependiente', 'Cómo la van a medir: con qué instrumento, en qué unidades o con qué escala.'],
    ['diseno', 'Diseño y por qué', '¿Experimental o no experimental? ¿Transversal o longitudinal? Justifíquenlo con su hipótesis.'],
  ],
  respuestas: {
    pregunta: ['La pregunta tal como está en el protocolo.', 'La pregunta tal como está en el protocolo.', 'La pregunta tal como está en el protocolo.'],
    hipotesis: ['Afirmación medible que responde la pregunta.', 'Afirmación medible que responde la pregunta.', 'Afirmación medible que responde la pregunta.'],
    nula: ['Niega la relación o la diferencia.', 'Niega la relación o la diferencia.', 'Niega la relación o la diferencia.'],
    variables: ['Independiente y dependiente bien identificadas.', 'Independiente y dependiente bien identificadas.', 'Independiente y dependiente bien identificadas.'],
    conceptual: ['Definición de la literatura, con cita.', 'Definición de la literatura, con cita.', 'Definición de la literatura, con cita.'],
    operacional: ['Instrumento, unidad o escala concretos.', 'Instrumento, unidad o escala concretos.', 'Instrumento, unidad o escala concretos.'],
    diseno: ['Diseño coherente con la hipótesis y el alcance.', 'Diseño coherente con la hipótesis y el alcance.', 'Diseño coherente con la hipótesis y el alcance.'],
  },
  ejemplo: { caso: '📶 La conexión a internet en las escuelas (ustedes escriban sobre sus propias preguntas)', celdas: {
    pregunta_uno: '¿La velocidad de la red cambia según la planta del edificio?',
    pregunta_dos: '¿Cuántos megas por semana usan los alumnos para sus tareas?',
    pregunta_tres: '¿Un tutorial en video mejora la conexión de los alumnos a la red escolar?',
    hipotesis_uno: 'La velocidad de la red es menor en la planta alta que en la planta baja.',
    hipotesis_dos: 'Más de la mitad de los alumnos usa menos de un giga por semana para sus tareas.',
    hipotesis_tres: 'Los alumnos que ven el tutorial se conectan en menos intentos que los que no lo ven.',
    nula_uno: 'No hay diferencia de velocidad entre las dos plantas.',
    nula_dos: 'La mitad o menos de los alumnos usa menos de un giga por semana.',
    nula_tres: 'No hay diferencia en los intentos entre quienes ven el tutorial y quienes no.',
    variables_uno: 'Independiente: la planta. Dependiente: la velocidad de descarga.',
    variables_dos: 'Se mide una sola variable: los megas usados por semana para tareas.',
    variables_tres: 'Independiente: ver o no el tutorial. Dependiente: el número de intentos para conectarse.',
    conceptual_uno: 'Cantidad de datos que la red transfiere por segundo (Pérez, 2022).',
    conceptual_dos: 'Volumen de datos móviles consumido por un usuario (Méndez et al., 2023).',
    conceptual_tres: 'Facilidad con que un usuario logra acceder a una red (Gómez y Cruz, 2021).',
    operacional_uno: 'Megabits por segundo con una aplicación de medición, tres veces al día por salón.',
    operacional_dos: 'Megas que marca el celular en la semana, reportados en un cuestionario.',
    operacional_tres: 'Número de intentos hasta conectarse, registrado por un observador.',
    diseno_uno: 'No experimental transversal: se mide lo que ya pasa, durante dos semanas.',
    diseno_dos: 'No experimental transversal, descriptivo: una sola medición.',
    diseno_tres: 'Experimental: se sortea quién ve el tutorial y quién no.',
  } },
};

// ---- «¿Buena pregunta?» (Programación, compendio 2.5)
export const PREGUNTA_OP = [['B', 'Está bien', '#3F7A4F'], ['D', 'Pregunta dos cosas', '#2E6FA8'], ['I', 'Induce la respuesta', '#C0503F'], ['E', 'Opciones que se enciman', '#E07B39'], ['V', 'Vaga o difícil de entender', '#8E5BA8']];
export const BUENA_PREGUNTA = [
  { e: '⚡', q: '«La aplicación responde rápido a lo que hago.» Totalmente de acuerdo… totalmente en desacuerdo.', c: 'B', niv: 1, x: 'Una sola idea, clara, sin empujar la respuesta: está bien.' },
  { e: '🎨', q: '«¿Le gustaron el diseño y la velocidad de la aplicación?»', c: 'D', niv: 1, x: 'Pregunta por el diseño y por la velocidad a la vez: hay que separarla.' },
  { e: '🙄', q: '«¿No cree que la aplicación es muy fácil de usar?»', c: 'I', niv: 1, x: 'Empuja a contestar que sí.' },
  { e: '⏰', q: '¿Cuántas horas al día usas el celular? De una a dos · De dos a tres · De tres a cuatro', c: 'E', niv: 1, x: 'Quien usa dos horas exactas cabe en dos opciones.' },
  { e: '🌫️', q: '«¿Qué tal la aplicación?»', c: 'V', niv: 1, x: 'No dice qué se quiere saber: cada quien entiende otra cosa.' },
  { e: '📱', q: '¿Qué sistema operativo tiene tu celular? Android · iOS · Otro · No sé', c: 'B', niv: 1, x: 'Opciones claras, que no se enciman y cubren todos los casos.' },
  { e: '🏆', q: '«¿Está de acuerdo en que nuestra increíble aplicación es la mejor del mercado?»', c: 'I', niv: 2, x: '«Increíble» empuja la respuesta, y el usuario no puede comparar todo el mercado.' },
  { e: '🔐', q: '«La aplicación es segura y fácil de configurar.»', c: 'D', niv: 2, x: 'Seguridad y facilidad son dos cosas: alguien puede estar de acuerdo con una y no con la otra.' },
  { e: '🤓', q: '«¿Qué tan satisfecho está con la latencia del backend?», para usuarios sin conocimientos técnicos.', c: 'V', niv: 2, x: 'No usa el lenguaje de quien contesta. Mejor: «La aplicación responde rápido».' },
  { e: '💰', q: '¿Cuánto gastas al mes en aplicaciones? Nada · Hasta cien pesos · De cien a doscientos · Más de doscientos', c: 'E', niv: 2, x: 'Cien pesos cabe en dos opciones. Mejor: «De ciento uno a doscientos».' },
  { e: '🗓️', q: '¿Con qué frecuencia usas un asistente de inteligencia artificial para programar? Nunca · Una vez por semana · Dos o tres veces · Más de tres', c: 'B', niv: 2, x: 'Una sola cosa, opciones claras y sin encimarse.' },
  { e: '✍️', q: '«¿Qué mejorarías de esta aplicación?» (pregunta abierta)', c: 'B', niv: 2, x: 'Una pregunta abierta bien escrita: clara y sin inducir.' },
];

// ---- «¿En qué parte va?» (Programación, compendio 2.3)
export const PARTE_OP = [['P', 'Planteamiento', '#2E6FA8'], ['T', 'Marco teórico', '#3F7A4F'], ['M', 'Método', '#8E5BA8'], ['C', 'Cronograma y presupuesto', '#E07B39']];
export const EN_QUE_PARTE = [
  { e: '🎯', q: '«Determinar en qué paso del proceso de compra abandonan los clientes.»', c: 'P', niv: 1, x: 'Es el objetivo general: va en el planteamiento.' },
  { e: '📚', q: '«Varios estudios coinciden en que el registro obligatorio es una causa del abandono (García, 2021; López, 2022).»', c: 'T', niv: 1, x: 'Antecedentes con citas: marco teórico.' },
  { e: '🧪', q: '«Se aplicará un cuestionario en línea de dieciséis afirmaciones tipo Likert a ciento sesenta y nueve estudiantes.»', c: 'M', niv: 1, x: 'Instrumento y muestra: método.' },
  { e: '📅', q: '«Semana dos: exportar los registros de la tienda.»', c: 'C', niv: 1, x: 'Actividades ordenadas en el tiempo: cronograma.' },
  { e: '💵', q: '«Transporte a las reuniones con el dueño: cuatro viajes, ciento veinte pesos.»', c: 'C', niv: 1, x: 'Lo que cuesta el estudio: presupuesto.' },
  { e: '🤝', q: '«El dueño de la tienda dio permiso y la analítica ya está instalada.»', c: 'P', niv: 1, x: 'Es la viabilidad, parte del planteamiento.' },
  { e: '🧭', q: '«Se eligió un diseño no experimental transversal, con alcance descriptivo.»', c: 'M', niv: 2, x: 'El diseño se describe en el método.' },
  { e: '📖', q: '«Se entiende por satisfacción el grado en que un sistema cumple lo que el usuario esperaba (Pérez, 2022).»', c: 'T', niv: 2, x: 'Una definición con cita, de la literatura: marco teórico.' },
  { e: '❓', q: '«¿Qué porcentaje de los clientes abandona el carrito en cada paso?»', c: 'P', niv: 2, x: 'Es una pregunta de investigación: planteamiento.' },
  { e: '🧹', q: '«Los datos se capturarán en una hoja de cálculo y se describirán con porcentajes y medias.»', c: 'M', niv: 2, x: 'El plan de análisis es parte del método.' },
];

CUADROS['cuestionario'] = {
  id: 'act-cuestionario', ind: 'tarea-cuestionario', clave: 'cuestionario',
  titulo: 'De la variable al cuestionario', kicker: 'Programa ITES 2.5 · Etapa ocho: la recolección de los datos', archivo: 'Cuestionario',
  ayuda: 'En equipo. Elijan la variable dependiente de tres integrantes, tal como está en su tabla de variables. Para cada una escriban sus dimensiones, sus indicadores, tres afirmaciones tipo Likert, una pregunta cerrada y una abierta, y cómo lo aplicarían (compendio, apartado 2.5). Cada afirmación debe medir una sola cosa y no inducir la respuesta.',
  columnas: [['uno', 'Variable uno', '#2E6FA8'], ['dos', 'Variable dos', '#3F7A4F'], ['tres', 'Variable tres', '#8E5BA8']],
  filas: [
    ['variable', 'La variable', 'Cópienla de su tabla de variables, con su definición operacional.'],
    ['dimensiones', 'Sus dimensiones', 'Las partes que la forman: dos o tres.'],
    ['indicadores', 'Sus indicadores', 'La señal concreta de cada dimensión, algo que se pueda preguntar o contar.'],
    ['likert', 'Tres afirmaciones tipo Likert', 'Una idea por afirmación, en el lenguaje de quien contesta, para responder de totalmente de acuerdo a totalmente en desacuerdo.'],
    ['cerrada', 'Una pregunta cerrada con sus opciones', 'Que las opciones no se encimen y cubran todos los casos.'],
    ['abierta', 'Una pregunta abierta', 'Para que respondan con sus palabras.'],
    ['aplicar', 'Cómo lo aplicarían', '¿En papel o en línea? ¿A quiénes y cuántos? ¿Con qué permiso?'],
  ],
  respuestas: {
    variable: ['La variable con su definición operacional.', 'La variable con su definición operacional.', 'La variable con su definición operacional.'],
    dimensiones: ['Dos o tres dimensiones de la variable.', 'Dos o tres dimensiones de la variable.', 'Dos o tres dimensiones de la variable.'],
    indicadores: ['Un indicador concreto por dimensión.', 'Un indicador concreto por dimensión.', 'Un indicador concreto por dimensión.'],
    likert: ['Tres afirmaciones simples, que no induzcan.', 'Tres afirmaciones simples, que no induzcan.', 'Tres afirmaciones simples, que no induzcan.'],
    cerrada: ['Opciones completas que no se enciman.', 'Opciones completas que no se enciman.', 'Opciones completas que no se enciman.'],
    abierta: ['Pregunta clara para responder con palabras propias.', 'Pregunta clara para responder con palabras propias.', 'Pregunta clara para responder con palabras propias.'],
    aplicar: ['Forma, participantes y permiso.', 'Forma, participantes y permiso.', 'Forma, participantes y permiso.'],
  },
  ejemplo: { caso: '📶 La conexión a internet en las escuelas (ustedes escriban sobre sus propias variables)', celdas: {
    variable_uno: 'Satisfacción de los maestros con la red escolar: promedio de afirmaciones del uno al cinco.',
    variable_dos: 'Uso de datos móviles para tareas: megas por semana que reporta el alumno.',
    variable_tres: 'Facilidad para conectarse: número de intentos y opinión del alumno.',
    dimensiones_uno: 'Rapidez, estabilidad y cobertura.',
    dimensiones_dos: 'Cantidad de datos y tipo de tarea.',
    dimensiones_tres: 'Pasos para conectarse y ayuda necesaria.',
    indicadores_uno: 'Rapidez: abrir una página sin esperar. Estabilidad: no perder la conexión en clase. Cobertura: tener señal en el salón.',
    indicadores_dos: 'Megas que marca el celular. Tareas en que se usan: videos, documentos, plataformas.',
    indicadores_tres: 'Intentos hasta conectarse. Si tuvo que pedir ayuda.',
    likert_uno: '«La red abre las páginas sin que tenga que esperar.» «La conexión no se cae durante mi clase.» «En mi salón hay señal.»',
    likert_dos: '«Los datos de mi celular me alcanzan para hacer las tareas.» «Gasto más datos en videos que en tareas.» «Prefiero hacer la tarea en la escuela para no gastar datos.»',
    likert_tres: '«Me conecto a la red de la escuela al primer intento.» «Las instrucciones para conectarme son claras.» «Puedo conectarme sin pedir ayuda.»',
    cerrada_uno: '¿En qué planta está tu salón? Planta baja · Planta alta',
    cerrada_dos: '¿Cuántos megas usas a la semana para tareas? Menos de quinientos · De quinientos a mil · Más de mil · No sé',
    cerrada_tres: '¿Cuántos intentos necesitaste para conectarte? Uno · Dos o tres · Más de tres · No pude conectarme',
    abierta_uno: '¿Qué cambiarías de la red de la escuela?',
    abierta_dos: '¿En qué tareas gastas más datos y por qué?',
    abierta_tres: '¿Qué te ayudaría a conectarte más fácil?',
    aplicar_uno: 'En línea, a los veinticuatro maestros, con permiso de la dirección.',
    aplicar_dos: 'En línea, a tres grupos sorteados, con permiso del orientador.',
    aplicar_tres: 'En papel, en la sala de cómputo, a los alumnos de primero.',
  } },
};

// ---- «¿Qué gráfica uso?» (Programación, compendio 3.2)
export const GRAFICA_OP = [['B', 'Barras', '#2E6FA8'], ['P', 'Pastel', '#E07B39'], ['H', 'Histograma', '#3F7A4F'], ['L', 'Líneas', '#8E5BA8'], ['D', 'Dispersión', '#C0503F'], ['G', 'Barras agrupadas', '#16213A']];
export const QUE_GRAFICA = [
  { e: '💡', q: 'Cuántos usuarios sugirieron cada una de cuatro mejoras.', c: 'B', niv: 1, x: 'Cuántos hay en cada categoría: barras.' },
  { e: '📱', q: 'Qué proporción de los usuarios tiene Android y qué proporción iPhone.', c: 'P', niv: 1, x: 'Partes de un todo, con pocas categorías: pastel.' },
  { e: '⏱️', q: 'Cuántas consultas tardan de cero a dos segundos, de dos a cuatro, de cuatro a seis…', c: 'H', niv: 1, x: 'Cómo se reparten valores numéricos en rangos: histograma.' },
  { e: '📅', q: 'Los usuarios activos de cada mes del año.', c: 'L', niv: 1, x: 'Cómo cambia algo con el tiempo: líneas.' },
  { e: '🔗', q: 'Los segundos de carga y la calificación de cada uno de ochenta usuarios.', c: 'D', niv: 1, x: 'Si dos variables numéricas van juntas: dispersión, un punto por usuario.' },
  { e: '👥', q: 'La utilidad y la facilidad de uso, comparando usuarios frecuentes contra nuevos.', c: 'G', niv: 1, x: 'Comparar grupos en varias variables: barras agrupadas.' },
  { e: '💻', q: 'Cuántos estudiantes prefieren cada uno de cinco lenguajes de programación.', c: 'B', niv: 2, x: 'Categorías con su cantidad: barras. Con cinco categorías, el pastel ya cuesta leerlo.' },
  { e: '🐞', q: 'El número de errores reportados cada semana desde el lanzamiento de la aplicación.', c: 'L', niv: 2, x: 'Una cantidad a lo largo del tiempo: líneas.' },
  { e: '🎂', q: 'Cómo se reparten las edades de los doscientos encuestados.', c: 'H', niv: 2, x: 'Una variable numérica repartida en rangos de edad: histograma.' },
  { e: '📈', q: 'Las horas de práctica semanales y la calificación en el examen de cada estudiante.', c: 'D', niv: 2, x: 'Dos variables numéricas por persona: dispersión.' },
  { e: '🌐', q: 'Qué parte de las visitas llega desde el buscador, desde redes sociales o escribiendo la dirección.', c: 'P', niv: 2, x: 'Tres partes de un todo: pastel.' },
  { e: '🏫', q: 'La satisfacción con la rapidez, la facilidad y la confianza, por cada licenciatura.', c: 'G', niv: 2, x: 'Varios grupos comparados en varias variables: barras agrupadas.' },
];

// ---- «¿Qué tan fuerte?» (Programación, compendio 3.2): interpretar un coeficiente de correlación
export const CORREL_OP = [['PF', 'Positiva muy fuerte', '#3F7A4F'], ['PM', 'Positiva moderada', '#7FA86A'], ['N', 'No hay relación', '#5B6B86'], ['NM', 'Negativa moderada', '#E07B39'], ['NF', 'Negativa muy fuerte', '#C0503F']];
export const QUE_CORREL = [
  { e: '📈', q: 'Horas de práctica y ejercicios resueltos: cero punto noventa y dos.', c: 'PF', niv: 1, x: 'Cerca de uno y positivo: suben juntas con mucha fuerza.' },
  { e: '🐢', q: 'Segundos de carga y calificación de la página: menos cero punto noventa y ocho.', c: 'NF', niv: 1, x: 'Cerca de menos uno: cuando el tiempo sube, la calificación baja con mucha fuerza.' },
  { e: '🎲', q: 'Número de zapato y calificación en programación: cero punto cero dos.', c: 'N', niv: 1, x: 'Cerca de cero: no hay relación lineal.' },
  { e: '🙂', q: 'Facilidad de uso y satisfacción general: cero punto cincuenta y uno.', c: 'PM', niv: 1, x: 'Alrededor de cero punto cinco y positivo: relación moderada.' },
  { e: '📉', q: 'Número de pasos del registro y porcentaje que lo termina: menos cero punto cuarenta y ocho.', c: 'NM', niv: 1, x: 'Alrededor de menos cero punto cinco: relación negativa moderada.' },
  { e: '🔋', q: 'Tiempo de uso diario y batería restante al final del día: menos cero punto ochenta y nueve.', c: 'NF', niv: 2, x: 'Cerca de menos uno: relación negativa muy fuerte.' },
  { e: '📚', q: 'Fuentes consultadas y calificación del marco teórico: cero punto cincuenta y cinco.', c: 'PM', niv: 2, x: 'Positiva moderada: tienden a subir juntas, pero con muchas excepciones.' },
  { e: '🌦️', q: 'Temperatura del día y número de errores del servidor: menos cero punto cero cinco.', c: 'N', niv: 2, x: 'Tan cerca de cero que no hay relación lineal.' },
  { e: '⭐', q: 'Funciones usadas y probabilidad de recomendar la aplicación: cero punto ochenta y siete.', c: 'PF', niv: 2, x: 'Positiva muy fuerte. Ojo: que vayan juntas no prueba que una cause la otra.' },
  { e: '📨', q: 'Notificaciones por día y tiempo hasta que el usuario desinstala: menos cero punto cincuenta y dos.', c: 'NM', niv: 2, x: 'Negativa moderada: con más notificaciones, tiende a desinstalar antes.' },
];

CUADROS['prueba-piloto'] = {
  id: 'act-prueba-piloto', ind: 'tarea-prueba-piloto', clave: 'pruebaPiloto',
  titulo: 'Nuestra prueba piloto', kicker: 'Programa ITES 2.5 y 3.1 · Etapas ocho y nueve: probar, codificar y tabular', archivo: 'Prueba-piloto',
  ayuda: 'En equipo. Cada integrante aplica su instrumento a los compañeros del grupo (al menos seis). Después, para cada instrumento, anoten lo que pasó, lo que van a corregir, el libro de códigos de dos preguntas y la tabla de frecuencias de una (compendio, apartados 2.5 y 3.1). No escriban nombres de quienes contestaron.',
  columnas: [['uno', 'Instrumento uno', '#2E6FA8'], ['dos', 'Instrumento dos', '#3F7A4F'], ['tres', 'Instrumento tres', '#8E5BA8']],
  filas: [
    ['cual', 'De quién y qué mide', 'El integrante y la variable que mide su instrumento.'],
    ['aplicacion', 'Cómo se aplicó', 'A cuántos compañeros, en línea o en papel, y cuántos minutos tardaron en promedio.'],
    ['problemas', 'Lo que no funcionó', 'Preguntas que no se entendieron, opciones que no alcanzaron o que se enciman.'],
    ['cambios', 'Lo que van a corregir', 'Cada cambio, con la pregunta como quedará.'],
    ['codigos', 'Libro de códigos de dos preguntas', 'Qué número corresponde a cada respuesta, y el código de «no contestó».'],
    ['frecuencias', 'Tabla de frecuencias de una pregunta', 'Cada respuesta con su frecuencia y su porcentaje, y el total.'],
  ],
  respuestas: {
    cual: ['Integrante y variable.', 'Integrante y variable.', 'Integrante y variable.'],
    aplicacion: ['Número de participantes, forma y tiempo.', 'Número de participantes, forma y tiempo.', 'Número de participantes, forma y tiempo.'],
    problemas: ['Problemas concretos que aparecieron.', 'Problemas concretos que aparecieron.', 'Problemas concretos que aparecieron.'],
    cambios: ['Correcciones concretas, con la nueva redacción.', 'Correcciones concretas, con la nueva redacción.', 'Correcciones concretas, con la nueva redacción.'],
    codigos: ['Códigos completos, con «no contestó».', 'Códigos completos, con «no contestó».', 'Códigos completos, con «no contestó».'],
    frecuencias: ['Frecuencias y porcentajes que suman cien.', 'Frecuencias y porcentajes que suman cien.', 'Frecuencias y porcentajes que suman cien.'],
  },
  ejemplo: { caso: '📶 La conexión a internet en las escuelas (ustedes escriban sobre sus propios instrumentos)', celdas: {
    cual_uno: 'De la integrante uno: satisfacción de los maestros con la red escolar.',
    cual_dos: 'Del integrante dos: uso de datos móviles para tareas.',
    cual_tres: 'De la integrante tres: facilidad para conectarse a la red.',
    aplicacion_uno: 'A ocho compañeros, en línea; tardaron cinco minutos en promedio.',
    aplicacion_dos: 'A siete compañeros, en papel; tardaron cuatro minutos.',
    aplicacion_tres: 'A seis compañeros, en línea; tardaron tres minutos.',
    problemas_uno: 'Dos no entendieron «estabilidad de la conexión».',
    problemas_dos: 'Las opciones «de quinientos a mil» y «de mil a dos mil» se enciman en mil.',
    problemas_tres: 'Nadie eligió «más de tres intentos»; faltó la opción «no lo recuerdo».',
    cambios_uno: '«La conexión no se cae durante mi clase», en lugar de hablar de estabilidad.',
    cambios_dos: '«De quinientos a novecientos noventa y nueve» y «de mil a dos mil».',
    cambios_tres: 'Agregar «no lo recuerdo», con su código.',
    codigos_uno: 'Planta: uno, baja; dos, alta; nueve, no contestó. Afirmaciones: cinco, totalmente de acuerdo, hasta uno, totalmente en desacuerdo; nueve, no contestó.',
    codigos_dos: 'Megas: uno, menos de quinientos; dos, de quinientos a novecientos noventa y nueve; tres, mil o más; cuatro, no sé; nueve, no contestó.',
    codigos_tres: 'Intentos: uno, uno; dos, dos o tres; tres, más de tres; cuatro, no pude; nueve, no contestó.',
    frecuencias_uno: 'Planta baja: cinco, sesenta y dos punto cinco por ciento. Planta alta: tres, treinta y siete punto cinco por ciento. Total: ocho, cien por ciento.',
    frecuencias_dos: 'Menos de quinientos: cuatro, cincuenta y siete punto uno. De quinientos a novecientos noventa y nueve: dos, veintiocho punto seis. Mil o más: uno, catorce punto tres. Total: siete.',
    frecuencias_tres: 'Un intento: tres, cincuenta por ciento. Dos o tres: dos, treinta y tres punto tres. No pude: uno, dieciséis punto siete. Total: seis.',
  } },
};
