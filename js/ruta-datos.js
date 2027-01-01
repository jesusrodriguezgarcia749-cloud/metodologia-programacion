// ruta-datos.js — «Clase autogestiva» de Programación: una clase que el alumno recorre solo, en casa, por estaciones
// que se desbloquean en orden. Se guarda en grupos/{g}/alumnos/{a}/atlas/{RUTA.ind}:
//   hechas.{estación} = ms · checks.{clave} = { ok, intentos } · juego = { bien, total } · lectura.{a1_2_ms, a1_2_fin}
//   escrita.{campo} · red.{t0, d0…} · salida.{p1,p2,p3} · entregado = { t }
// Cuenta para Tareas. Tipos de estación: lectura, leccion, video, red, juego, escrita, protocolo, cuadro, salida.

const palabras = t => (String(t || '').trim().match(/\S+/g) || []).length;
const r1 = n => Math.round(n * 10) / 10;

export const MIN_SALIDA = 15;     // palabras por respuesta de salida
export const MIN_BITACORA = 8;    // (sin uso en Programación)

export const RUTAS = {
  'autogestiva-1': {
    id: 'autogestiva-1', ind: 'tarea-autogestiva-1',
    titulo: 'Clase autogestiva 1 · Las diez etapas y la idea de investigación',
    intro: 'Esta es tu clase de la semana, en casa. Recorre las estaciones en orden: cada una se abre al terminar la anterior. Son unas <b>seis horas</b>: repártelas en varios días. Todo se guarda solo y puedes <b>continuar donde te quedaste</b>. El miércoles 13 la clase parte de lo que estudies aquí.',
    estaciones: [
      { id: 'lectura', tipo: 'lectura', ico: '📖', titulo: 'Lectura guiada del compendio', min: 60,
        desc: 'Lee completos dos apartados del compendio aquí mismo. Cada uno pide un tiempo mínimo de lectura y que llegues hasta el final. Después contestas tres preguntas. Lee despacio: los ejemplos resueltos y los casos son lo más importante.',
        apartados: [
          { id: '1.2', titulo: 'Las diez etapas', min: 8 },
          { id: '1.3', titulo: 'La idea y el tema delimitado', min: 8 },
        ],
        preguntas: [
          { q: 'En el caso de Karla, la hipótesis decía que el abandono sería en las primeras semanas, pero ocurrió en la semana seis. ¿Qué debe hacer?',
            ops: ['Reportar que no se confirmó y explicar lo que encontró', 'Cambiar la hipótesis para que coincida con lo que salió en los datos', 'Repetir el estudio con otros alumnos hasta que salga lo que esperaba'], c: 0,
            x: 'Una investigación sirve para averiguar qué pasa en realidad. Un resultado inesperado también es un hallazgo.', lee: { id: '1.2', buscar: 'Karla' } },
          { q: '¿Cuáles son las cuatro preguntas del embudo para delimitar un tema?',
            ops: ['Qué exactamente, con quiénes, dónde y cuándo', 'Qué, por qué, para qué y con qué presupuesto', 'Quién lo hace, cuánto cuesta, cuál usar y cómo'], c: 0,
            x: 'Qué aspecto concreto, con quiénes, en qué lugar y en qué periodo. Con las cuatro respuestas, el tema cabe en una frase.', lee: { id: '1.3', buscar: 'embudo' } },
          { q: 'Mateo quería comparar el uso de aplicaciones antes y después de la pandemia, pero no había registros de antes. ¿Qué hizo?',
            ops: ['Ajustó su tema para estudiar el uso actual, en marzo', 'Pidió a los dueños que recordaran cómo cobraban antes de la pandemia', 'Cambió por completo de tema y empezó otro desde la idea'], c: 0,
            x: 'La delimitación se ajusta varias veces, y a veces la realidad, como la falta de datos, obliga a cambiar el plan.', lee: { id: '1.3', buscar: 'Mateo' } },
        ] },

      { id: 'leccion', tipo: 'leccion', ico: '🧠', titulo: 'Lecciones: el camino y la idea', min: 60,
        desc: 'Ocho tarjetas. Lee cada una con calma, con su ejemplo y su error común, y contesta la pregunta. Si fallas, vuelve a leer la tarjeta o abre el apartado del compendio con el enlace.',
        tarjetas: [
          { k: '1.2 · El proceso', t: 'Investigar es recorrer un camino',
            texto: ['La ruta cuantitativa tiene **diez etapas** y cada una usa lo que dejó la anterior, igual que en un programa cada función recibe lo que devuelve la anterior. No puedes elegir la muestra si todavía no sabes qué vas a medir, ni analizar datos que no has recogido.',
              'Por eso se dice que el proceso es **secuencial**. Eso no significa que sea rígido: si en la etapa siete descubres que no puedes llegar a las personas que pensabas, puedes **regresar** y ajustar el planteamiento. Lo que no se vale es brincarse etapas.'],
            ej: 'Un estudiante quiere empezar por programar el formulario de su encuesta «para ir adelantando». Todavía no sabe qué variables va a medir: lo más probable es que tenga que rehacerlo.',
            error: 'Empezar por el cuestionario. El instrumento es la etapa ocho: sale de las variables, que salen del planteamiento y del marco teórico.',
            q: '¿Por qué no conviene hacer el cuestionario al principio?',
            ops: ['Porque mide variables que todavía no están definidas', 'Porque los cuestionarios solo se usan en la ruta cualitativa del proceso', 'Porque antes de hacerlo hay que tener los datos ya analizados'], c: 0,
            x: 'Las preguntas del cuestionario miden las variables, y las variables salen del planteamiento y del marco teórico.', lee: { id: '1.2', buscar: 'camino' } },
          { k: '1.2 · Tres momentos', t: 'Pensar, planear y hacer',
            texto: ['Las diez etapas se agrupan en tres momentos. Del **uno al cuatro piensas**: la idea, el planteamiento, la literatura y el alcance. Del **cinco al siete planeas**: las hipótesis y variables, el diseño y la muestra. Del **ocho al diez haces**: recoges los datos, los analizas y escribes el reporte.',
              'Es parecido a un proyecto de software: **análisis, diseño e implementación**. Nadie serio programa sin haber entendido qué necesita el cliente. En este curso tu protocolo cubre con detalle los dos primeros momentos y practicas el tercero con tu prueba piloto.'],
            ej: 'Sofía decide a cuántos usuarios va a encuestar: está en el momento de **planear**, etapa siete, la muestra.',
            q: 'Diego está leyendo cinco artículos sobre la adopción de la nube en pequeñas empresas. ¿En qué etapa está?',
            ops: ['Etapa tres, revisión de la literatura', 'Etapa uno, la idea de investigación', 'Etapa ocho, la recolección de los datos'], c: 0,
            x: 'Leer lo que ya se investigó es la revisión de la literatura, que sirve para construir el marco teórico.', lee: { id: '1.2', buscar: 'tres momentos' } },
          { k: '1.2 · Un estudio completo', t: 'Las diez etapas en un solo caso',
            texto: ['Sigamos el caso de Karla. **Uno:** nota que los alumnos abandonan los cursos en línea. **Dos:** su objetivo es determinar en qué punto abandonan. **Tres:** lee estudios sobre abandono en cursos en línea. **Cuatro:** su alcance es descriptivo. **Cinco:** sus variables son la semana del último acceso y las actividades completadas.',
              '**Seis:** su diseño es no experimental, porque analiza registros sin cambiar nada. **Siete:** estudia a los doscientos cuarenta alumnos inscritos. **Ocho:** exporta los registros sin nombres. **Nueve:** calcula el porcentaje de abandono por semana. **Diez:** reporta que el abandono se concentra en la semana seis, la de exámenes presenciales.'],
            ej: 'Fíjate en la etapa ocho: Karla exporta los registros **sin nombres**, solo con un número por alumno. Cuidar los datos personales también es parte de investigar con rigor.',
            q: 'En el estudio de Karla, ¿qué etapa corresponde a «calcular el porcentaje de abandono por semana»?',
            ops: ['Etapa nueve, análisis de los datos', 'Etapa siete, la selección de la muestra', 'Etapa cuatro, el alcance del estudio'], c: 0,
            x: 'Procesar los datos, calcular porcentajes y hacer gráficas es el análisis, la etapa nueve.', lee: { id: '1.2', buscar: 'Karla' } },
          { k: '1.3 · Fuentes de ideas', t: '¿De dónde salen las ideas?',
            texto: ['Toda investigación empieza con una **idea**, y casi siempre llega de manera vaga. Las ideas salen de tu **experiencia** en prácticas o en el trabajo, de **materiales escritos** como artículos y tesis, de **conversaciones** con usuarios, clientes o compañeros, de **observaciones** de lo que pasa a tu alrededor, de **teorías** y estudios previos, y también de **intuiciones**, siempre que después se pongan a prueba.',
              'Que la idea sea vaga **no es un error**: es el principio normal. El trabajo de la etapa uno es volverla precisa.'],
            ej: 'En tus prácticas notas que muchos usuarios abandonan el formulario de contacto a la mitad. Esa **observación** ya es una idea: ¿por qué no lo terminan?',
            q: 'Un estudiante lee un artículo sobre el uso de contraseñas débiles y se pregunta si pasa lo mismo en su escuela. ¿De qué fuente salió su idea?',
            ops: ['De un material escrito', 'De una conversación', 'De su experiencia propia'], c: 0,
            x: 'Los artículos, libros, tesis y notas periodísticas son materiales escritos, una de las fuentes más comunes de ideas.', lee: { id: '1.3', buscar: 'fuentes de ideas' } },
          { k: '1.3 · Lo que ya se sabe', t: 'Antes de emocionarte, averigua',
            texto: ['Antes de decidir tu tema, averigua qué se ha investigado. Conocer los **antecedentes** te evita repetir algo que ya se hizo, te da ideas de cómo estudiarlo y te ayuda a encontrar lo que **todavía no se sabe**.',
              'Tampoco hace falta descubrir algo que nadie ha visto. Una idea puede ser valiosa aunque el tema ya esté estudiado, si lo abordas de manera **novedosa**: en otro lugar, con otra población, con otra tecnología o en otro momento.'],
            ej: 'Hay muchos estudios sobre comercio electrónico en grandes tiendas de la Ciudad de México, pero casi ninguno sobre **comercios pequeños de Campeche**. Ahí hay una idea novedosa.',
            error: 'Descartar un tema porque «ya lo estudió alguien». Casi todo se ha estudiado en algún lado; lo novedoso puede ser tu contexto.',
            q: '¿Qué hace novedosa una idea sobre un tema que ya se ha estudiado?',
            ops: ['Llevarlo a otro lugar, otra población o otro enfoque', 'Copiar el estudio anterior y cambiarle solo el título', 'Elegir un tema tan difícil que casi nadie lo entienda'], c: 0,
            x: 'Llevar un tema conocido a otro contexto, población, tecnología o momento lo vuelve novedoso.', lee: { id: '1.3', buscar: 'novedosa' } },
          { k: '1.3 · Criterios', t: '¿Cómo saber si una idea vale la pena?',
            texto: ['Una buena idea de investigación cumple varios criterios: **te intriga y te motiva**, porque vas a trabajar con ella todo el curso; es **novedosa**, aunque no sea completamente nueva; **sirve para algo**, para entender mejor un fenómeno o resolver un problema; y **abre nuevas preguntas**.',
              'A esos criterios agrega uno muy práctico: que sea **posible de estudiar** con tu tiempo, tus recursos y las personas o los datos a los que tienes acceso. En siete semanas, esto es decisivo.'],
            ej: '«Los hábitos de contraseñas de los estudiantes del ITES» cumple todo: te toca de cerca, casi no hay datos locales, sirve para una campaña de seguridad y puedes encuestar a tus compañeros.',
            q: 'Una idea es muy interesante, pero necesitas datos de una empresa que nunca te los va a dar. ¿Qué criterio no cumple?',
            ops: ['Que sea posible de estudiar', 'Que sea novedosa para el campo', 'Que te intrigue y te motive'], c: 0,
            x: 'Sin acceso a los datos o a las personas, el estudio no es viable, por más interesante que sea.', lee: { id: '1.3', buscar: 'criterios' } },
          { k: '1.3 · El embudo', t: 'Del tema amplio al tema delimitado',
            texto: ['El error más frecuente al empezar es quedarse con un tema **demasiado amplio**. «La ciberseguridad» o «la inteligencia artificial» son temas enormes: no cabrían ni en diez tesis. Delimitar es hacerle cuatro preguntas a tu idea: **¿qué exactamente?, ¿con quiénes?, ¿dónde? y ¿cuándo?**',
              'Al final, el tema delimitado cabe en **una frase** que ya te dice mucho: qué vas a medir, a dónde tendrás que ir y cuánto tiempo te llevará. Esa es la señal de que está bien delimitado.'],
            ej: '«La ciberseguridad» → los hábitos de contraseñas → de los estudiantes de licenciatura → del ITES René Descartes → durante febrero de dos mil veintisiete.',
            error: 'Delimitar de más: «las contraseñas de mi amigo Pedro el martes» es tan pequeño que no aporta nada a nadie.',
            q: '¿Cuál de estos temas está bien delimitado?',
            ops: ['El uso de asistentes de inteligencia artificial para programar en estudiantes de octavo del ITES durante febrero', 'El uso de la inteligencia artificial en las empresas, las escuelas y los gobiernos de Campeche', 'Cómo me fue con el asistente de inteligencia artificial que usé ayer para terminar mi práctica'], c: 0,
            x: 'Responde qué, con quiénes, dónde y cuándo. El segundo es demasiado amplio y el tercero, demasiado pequeño.', lee: { id: '1.3', buscar: 'embudo' } },
          { k: '1.3 · La prueba final', t: '¿Ya delimitaste lo suficiente?',
            texto: ['Hay una prueba sencilla: imagina que mañana empiezas a recoger datos. Si sabes **a dónde ir**, **con quién hablar** y **qué registrar**, el tema está listo. Si todavía te preguntas «¿pero en qué empresa?» o «¿y qué le pregunto?», falta cerrar el embudo.',
              'La delimitación casi nunca sale a la primera: se ajusta varias veces. Y si tu estudio va a ser cualitativo, la idea también se delimita, pero queda más **abierta**: decides qué fenómeno quieres comprender y en qué lugar, y dejas que el campo afine la pregunta.'],
            ej: '«La satisfacción de los usuarios con las aplicaciones bancarias» todavía no pasa la prueba: ¿qué usuarios?, ¿qué banco?, ¿cuándo? Cerrada queda así: «La satisfacción de los estudiantes del ITES con la aplicación de su banco durante febrero».',
            q: 'Aplicas la prueba a tu tema y te preguntas «¿y a qué tiendas voy?». ¿Qué significa?',
            ops: ['Que todavía falta precisar con quiénes o dónde', 'Que el tema ya está listo para empezar a recoger datos', 'Que tu estudio tendría que seguir la ruta cualitativa'], c: 0,
            x: 'Si no sabes a dónde ir o con quién hablar, el embudo todavía no está cerrado.', lee: { id: '1.3', buscar: 'delimitaste' } },
        ] },

      { id: 'video', tipo: 'video', ico: '🎬', titulo: 'Video: del tema al planteamiento', min: 30,
        desc: 'Un video que adelanta lo que veremos el miércoles: cómo se pasa de la idea al planteamiento del problema. Míralo completo y después contesta tres preguntas. Si algo no queda claro en el video, las respuestas también están en el compendio.',
        video: { id: 'G5tJ-078Mjo', pie: '«Cómo redactar el planteamiento del problema en una investigación», canal Investigación e Innovación.' },
        preguntas: [
          { q: 'Según Hernández Sampieri, ¿qué es plantear el problema?',
            ops: ['Afinar y estructurar formalmente la idea', 'Escribir las conclusiones antes de empezar a investigar', 'Elegir el programa estadístico con el que se analizará todo'], c: 0,
            x: 'Plantear el problema es volver precisa la idea: de algo vago a un problema que se puede investigar.', lee: { id: '1.3.1' } },
          { q: '¿Qué elementos forman el planteamiento del problema?',
            ops: ['Objetivos, preguntas, justificación, viabilidad y deficiencias', 'La muestra, el instrumento, el análisis estadístico y el reporte final', 'El título, el índice, la portada, la bibliografía y los anexos del trabajo'], c: 0,
            x: 'Son los cinco elementos del planteamiento; los verás el miércoles y en el apartado uno punto tres punto uno.', lee: { id: '1.3.1' } },
          { q: '¿Qué relación hay entre el tema delimitado y el planteamiento?',
            ops: ['El planteamiento parte del tema delimitado y lo vuelve un problema', 'No tienen relación: cada uno se escribe por separado y al final se juntan', 'El planteamiento se escribe primero y el tema se decide al terminar el estudio'], c: 0,
            x: 'Sin un tema delimitado no hay planteamiento: los objetivos y las preguntas repiten los datos del tema.', lee: { id: '1.3.1' } },
        ] },

      { id: 'red', tipo: 'red', ico: '🕸️', titulo: 'Tu red conceptual', min: 45,
        desc: 'El programa del ITES pide elaborar redes conceptuales de lo que estudias. Construye la tuya con lo que leíste: el centro ya está puesto; tú escribes las ramas y sus detalles. Mientras escribes, se dibuja abajo.',
        centro: 'Las diez etapas y la idea', minRamas: 5, maxRamas: 6, minPal: 4,
        ejemplo: { centro: 'Cómo se arma una aplicación', ramas: [
          ['Entender al cliente', 'requerimientos; entrevistas; qué problema resuelve'],
          ['Diseñar', 'pantallas; base de datos; flujo de uso'],
          ['Programar', 'código por partes; control de versiones; revisiones'],
          ['Probar', 'pruebas con usuarios; corregir errores; medir tiempos'],
          ['Entregar', 'publicar; capacitar; recoger comentarios'],
        ] } },

      { id: 'juego', tipo: 'juego', juego: 'que-etapa', ico: '🎮', titulo: 'Juego: ¿En qué etapa estoy?', min: 15,
        desc: 'Juega una ronda, la que quieras. Te da situaciones de software y tú decides a qué etapa pertenecen. Al terminar la ronda se abre la siguiente estación.' },

      { id: 'escrita', tipo: 'escrita', ico: '✍️', titulo: 'Actividad: de tres ideas a un tema delimitado', min: 60,
        desc: 'Ahora aplícalo a ti. Escribe tus ideas, elige una y pásala por el embudo. Debajo de cada espacio hay un ejemplo guía con otro tema, para que veas cómo se hace; tú escribe sobre el tuyo.',
        campos: [
          ['ideas', 'Tres ideas de investigación relacionadas con la tecnología', 'Escribe las tres, separadas por punto y coma, y de qué fuente salió cada una.', 'El abandono de los cursos en línea, lo vi en mi servicio social (experiencia); las contraseñas repetidas, lo leí en una nota (material escrito); por qué los comercios de mi colonia no cobran con tarjeta, lo platiqué con mi tío (conversación).', 20],
          ['elegida', '¿Cuál eliges y por qué?', 'Usa los criterios: te motiva, es novedosa, sirve para algo y es posible de estudiar.', 'Elijo los comercios que no cobran con tarjeta: me interesa porque mi familia tiene una tienda, casi no hay estudios en Campeche, serviría para proponer soluciones y puedo visitar las tiendas de mi colonia.', 25],
          ['que', 'El embudo: ¿qué exactamente?', 'De todo el tema, ¿qué aspecto concreto vas a estudiar?', 'Las razones por las que no usan aplicaciones o terminales para cobrar con tarjeta.', 8],
          ['quienes', 'El embudo: ¿con quiénes?', 'Personas, negocios, usuarios o sistemas que vas a estudiar.', 'Los dueños de tiendas de abarrotes.', 5],
          ['donde', 'El embudo: ¿dónde?', 'Un lugar o una plataforma a la que tengas acceso.', 'La colonia Santa Ana, en Campeche.', 4],
          ['cuando', 'El embudo: ¿cuándo?', 'El periodo en que recogerías los datos.', 'Durante marzo de dos mil veintisiete.', 3],
          ['tema', 'Tu tema delimitado, en una sola frase', 'Junta las cuatro respuestas del embudo.', 'Las razones por las que los dueños de tiendas de abarrotes de la colonia Santa Ana, en Campeche, no usan aplicaciones para cobrar con tarjeta, durante marzo de dos mil veintisiete.', 15],
          ['prueba', 'Haz la prueba final', 'Si mañana empezaras a recoger datos, ¿a dónde irías, con quién hablarías y qué registrarías?', 'Iría a las doce tiendas de la colonia, hablaría con los dueños y registraría cómo cobran hoy y qué razones dan para no usar aplicaciones.', 20],
        ] },

      { id: 'protocolo', tipo: 'protocolo', ico: '🧩', titulo: 'Avance de tu protocolo', min: 90,
        desc: 'Lleva lo que hiciste a tu protocolo. En «Mi protocolo» completa el paso <b>La idea</b> y el paso <b>Elige tu enfoque</b>: cuantitativo, cualitativo o mixto. Regresa aquí y toca «Ya lo hice: revisar».',
        pasos: ['idea', 'enfoque'], pasosTxt: 'Pasos: La idea · Elige tu enfoque' },

      { id: 'salida', tipo: 'salida', ico: '🚪', titulo: 'Boleto de salida', min: 15,
        desc: `Tres preguntas para cerrar tu semana. Contesta con tus palabras, al menos ${MIN_SALIDA} palabras cada una. Al terminar, envía tu clase.`,
        preguntas: [
          ['p1', 'Con tus palabras, ¿por qué se dice que el proceso cuantitativo es secuencial? Da un ejemplo de lo que pasa si te brincas una etapa.'],
          ['p2', 'Escribe tu tema delimitado y explica por qué ya pasa la prueba final del embudo.'],
          ['p3', '¿Qué fue lo que más te costó de esta semana y qué duda te gustaría aclarar el miércoles en clase?'],
        ] },
    ],
  },
};

// Calificación sugerida (sobre 10): 6 puntos por las estaciones terminadas (una cada una),
// 1 por las preguntas de tarjetas, lectura y video acertadas al primer intento y 3 por el boleto de salida.
export function sugerirRuta(R, S) {
  S = S || {};
  const est = R.estaciones, hechas = est.filter(e => (S.hechas || {})[e.id]).length;
  const tarjetas = est.flatMap(e => e.tipo === 'leccion' ? e.tarjetas.map((_, i) => `${e.id}_${i}`) : (e.tipo === 'lectura' || e.tipo === 'video') ? e.preguntas.map((_, i) => `${e.id}_q${i}`) : []);
  const primera = tarjetas.filter(k => { const c = (S.checks || {})[k]; return c && c.ok && (c.intentos || 1) === 1; }).length;
  const sal = est.find(e => e.tipo === 'salida'), resp = sal ? sal.preguntas.filter(([k]) => palabras((S.salida || {})[k]) >= MIN_SALIDA).length : 0;
  const nota = 6 * hechas / est.length + (tarjetas.length ? primera / tarjetas.length : 0) + (sal ? 3 * resp / sal.preguntas.length : 0);
  return { nota: r1(nota), hechas, total: est.length, primera, tarjetas: tarjetas.length, resp, preguntas: sal ? sal.preguntas.length : 0,
    detalle: `${hechas}/${est.length} estaciones · ${primera}/${tarjetas.length} preguntas al primer intento · salida ${resp}/${sal ? sal.preguntas.length : 0}` };
}
export const bitacoraCompleta = () => false;
export const bitacoraAvance = () => 0;
