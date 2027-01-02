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
};
// ⚖️ Pon a prueba una idea: una sola columna, pero cada equipo recibe por sorteo una afirmación distinta
// (variantes), con su propia clave de respuestas de referencia.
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
    "x": "Medir el uso de una app bancaria en Monterrey no es lo mismo que en estudiantes de Campeche."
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
    "q": "«El tiempo de carga de las páginas web de cinco tiendas del centro de Campeche.» ¿Qué le falta?",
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
    "q": "Una idea muy interesante, pero sin permiso para entrar a los servidores de la empresa, falla en…",
    "o": [
     "La viabilidad",
     "La novedad",
     "La intriga",
     "El título"
    ],
    "x": "Sin acceso, el estudio no se puede hacer."
   },
   {
    "q": "«Demostrar que Python es el mejor lenguaje de programación del mundo» es…",
    "o": [
     "Todavía no investigable: es un juicio de gusto",
     "Una buena idea",
     "Un tema delimitado",
     "Una hipótesis probada"
    ],
    "x": "Se podría volver investigable, por ejemplo, midiendo cuánto tardan varios equipos en resolver el mismo problema con cada lenguaje."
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
     "¿Qué calificación del uno al diez dan los usuarios a la facilidad de uso de la app?",
     "¿La programación es arte?",
     "¿Qué opino yo del servicio?",
     "¿Por qué existe la tecnología?"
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

// ---------- 🪞 Mi inercia mental (Mar 10 nov · Tema 5). Individual y sin clave: es personal.

// ---------- 🌽 Saberes de la vida (Mar 10 nov · 6.1 y 6.2). Es el cuadro comparativo del programa (actividad con
// docente). A cada equipo le toca por sorteo un saber local; la clave es la misma para todos (lo que dice el compendio).

// ---------- 🧠 Analiza un producto «neuro» (Mar 17 nov · Tema 7). Es la tarea del programa (análisis de un producto «neuro»).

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

// ---------- 📑 Ficha APA: economía y educación (Mar 24 nov · 9.3). Individual. Es la tarea del programa.

// ---------- 🏫 La NEM con evidencia (Lun 30 nov · 10.1 a 10.3). En equipo, con sorteo de elemento.

// ---------- 🧭 Mi respuesta a la pregunta guía (Lun 30 nov · 10.4). Individual. Alimenta la pregunta 18 y el ensayo.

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
