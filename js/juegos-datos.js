// Datos de los juegos nuevos (clasificar, ordenar, memorama, armar, misión) de Métodos de la investigación aplicado a la gastronomía.
// Texto propio, basado en Hernández Sampieri, Fernández y Baptista (2014).

export const JUEGOS_NUEVOS = {

  // ---------------------------------------------------- Sesión 4 · las diez etapas
  'ordena-camino': { motor: 'ordenar', clave: 'ordena-camino',
    intro: 'Toca una pieza y luego otra para cambiarlas de lugar. Cuando creas que está bien, toca <b>Revisar el orden</b>.',
    rondas: [
      { titulo: 'Las etapas uno a cinco del proceso cuantitativo', pasos: ['La idea', 'El planteamiento del problema', 'La revisión de la literatura', 'El alcance', 'La hipótesis'], x: 'Primero la idea; el planteamiento la afina; la literatura la sostiene; el alcance dice hasta dónde llegarás y entonces ya puedes formular la hipótesis.' },
      { titulo: 'Las etapas seis a diez del proceso cuantitativo', pasos: ['El diseño', 'La muestra', 'La recolección de los datos', 'El análisis de los datos', 'El reporte'], x: 'Decides cómo estudiar, a quiénes, recoges los datos, los analizas y comunicas lo que encontraste.' },
      { titulo: 'Un estudio sobre el desperdicio de arroz, de principio a fin', pasos: ['Te preguntas por qué se tira tanto arroz', 'Escribes tus objetivos y tu pregunta', 'Lees estudios sobre merma en restaurantes', 'Decides que tu estudio describirá y relacionará', 'Afirmas que con más clientes se desperdicia menos', 'Eliges medir un mes sin cambiar nada', 'Eliges cinco cocinas y treinta días', 'Registras cada día los kilos que se tiran', 'Sacas promedios y relaciones', 'Presentas el informe a los dueños'], x: 'Son las diez etapas, aplicadas a un mismo caso.' },
    ] },

  // ---------------------------------------------------- Sesión 7 · el planteamiento y los objetivos
  'tema-problema-objetivo': { motor: 'clasificar', clave: 'tema-problema-objetivo', n: 10,
    intro: 'Toca la cubeta correcta o arrastra la tarjeta hasta ella. ¿Es un <b>tema</b>, una <b>pregunta de investigación</b> o un <b>objetivo</b>?',
    cubetas: [['tema', 'Tema', '#8E5BA8', '🏷️', 'Sobre qué se investiga'], ['preg', 'Pregunta', '#2E6FA8', '❓', 'Lo que se quiere responder'], ['obj', 'Objetivo', '#3F7A4F', '🎯', 'A dónde se quiere llegar']],
    items: [
      { e: '🍚', q: 'El desperdicio de arroz en cocinas económicas del centro de Campeche durante febrero de 2027.', c: 'tema', x: 'Dice sobre qué se investiga, pero no plantea qué se quiere saber ni a dónde llegar.' },
      { e: '🍚', q: '¿Cuántos kilos de arroz cocido se desperdician al día en cinco cocinas económicas del centro?', c: 'preg', x: 'Está escrito como pregunta y se responde con datos.' },
      { e: '🍚', q: 'Determinar la cantidad de arroz cocido que se desperdicia al día en cinco cocinas económicas del centro.', c: 'obj', x: 'Empieza con un verbo en infinitivo: determinar.' },
      { e: '☕', q: 'Describir el perfil de los clientes de tres cafeterías del centro de Campeche.', c: 'obj', x: 'El verbo describir en infinitivo indica un objetivo.' },
      { e: '☕', q: '¿Qué edad tienen y con qué frecuencia visitan los clientes de tres cafeterías del centro?', c: 'preg', x: 'Es una pregunta que se puede contestar con datos.' },
      { e: '☕', q: 'Los clientes de las cafeterías del centro de Campeche en enero de 2027.', c: 'tema', x: 'Es el tema delimitado: todavía no dice qué se quiere saber.' },
      { e: '🐟', q: '¿Se relaciona el tiempo de espera con la calificación del servicio en cuatro marisquerías del malecón?', c: 'preg', x: 'Pregunta por una relación entre dos variables.' },
      { e: '🐟', q: 'Identificar la relación entre el tiempo de espera y la satisfacción de los comensales de cuatro marisquerías.', c: 'obj', x: 'Verbo en infinitivo: identificar.' },
      { e: '🐟', q: 'El servicio en las marisquerías del malecón los sábados de febrero de 2027.', c: 'tema', x: 'Es un tema delimitado.' },
      { e: '🥖', q: 'Comparar las ventas de pan dulce entre semana y en fin de semana en una panadería de San Román.', c: 'obj', x: 'Verbo en infinitivo: comparar.' },
      { e: '🥖', q: '¿Qué pan dulce se queda sin vender al cierre en tres panaderías de San Román?', c: 'preg', x: 'Se responde con un registro de lo que sobra.' },
      { e: '🥗', q: 'La preferencia por platillos veganos entre estudiantes de gastronomía del ITES.', c: 'tema', x: 'Es un tema: falta decir qué se quiere saber de esa preferencia.' },
      { e: '🥗', q: 'Conocer la comida vegana.', c: 'obj', x: 'Tiene verbo en infinitivo, así que es un objetivo, aunque muy mal escrito: no se puede medir. Después lo mejoramos.' },
      { e: '🌶️', q: '¿Qué porcentaje de los turistas prefiere platillos poco picantes en los restaurantes del centro?', c: 'preg', x: 'Se responde con un porcentaje.' },
    ] },
  'memorama-planteamiento': { motor: 'memorama', clave: 'memorama-planteamiento', n: 6,
    intro: 'Voltea dos cartas a la vez y encuentra las parejas: cada <b>elemento del planteamiento</b> con lo que significa.',
    pares: [
      { a: 'Objetivos', b: 'A dónde quiere llegar el estudio; se escriben con verbo en infinitivo' },
      { a: 'Preguntas', b: 'Lo que se quiere responder, de forma clara y con datos' },
      { a: 'Justificación', b: 'Por qué conviene hacer el estudio y a quién beneficia' },
      { a: 'Viabilidad', b: 'Si hay tiempo, dinero y acceso para hacerlo' },
      { a: 'Deficiencias', b: 'Lo que todavía no se sabe del problema' },
      { a: 'Objetivo general', b: 'El propósito completo del estudio' },
      { a: 'Objetivos específicos', b: 'Los pasos concretos que llevan al propósito completo' },
      { a: 'Tema delimitado', b: 'Dice qué, con quiénes, dónde y cuándo' },
    ] },

  // ---------------------------------------------------- Sesión 8 · preguntas, justificación y viabilidad
  'arma-objetivo': { motor: 'armar', clave: 'arma-objetivo',
    intro: 'Elige la pieza correcta para cada hueco hasta que el objetivo quede bien escrito.',
    retos: [
      { titulo: 'El objetivo del desperdicio de arroz', partes: [{ h: 'Verbo', ops: [{ t: 'Determinar', ok: true, x: 'Un verbo en infinitivo que se puede medir.' }, { t: 'Conocer todo sobre', ok: false, x: '«Conocer todo» no se puede medir.' }, { t: 'Demostrar que es malo', ok: false, x: 'Un objetivo no adelanta juicios: los datos dirán.' }] }, ' ', { h: 'Qué', ops: [{ t: 'la cantidad de arroz cocido que se desperdicia', ok: true, x: 'Dice exactamente qué se va a medir.' }, { t: 'la comida', ok: false, x: 'Demasiado amplio.' }, { t: 'lo que opino del arroz', ok: false, x: 'Una opinión propia no es objeto de estudio.' }] }, ' en ', { h: 'Dónde y con quiénes', ops: [{ t: 'cinco cocinas económicas del centro de Campeche', ok: true, x: 'Lugar y casos concretos.' }, { t: 'todos los restaurantes de México', ok: false, x: 'No es viable.' }, { t: 'algún lugar', ok: false, x: 'No precisa el dónde.' }] }, ' ', { h: 'Cuándo', ops: [{ t: 'durante febrero de 2027', ok: true, x: 'Periodo preciso.' }, { t: 'siempre', ok: false, x: 'No se puede medir «siempre».' }, { t: 'cuando se pueda', ok: false, x: 'Hay que fijar el periodo.' }] }, '.'], x: '«Determinar la cantidad de arroz cocido que se desperdicia en cinco cocinas económicas del centro de Campeche durante febrero de 2027.»' },
      { titulo: 'Un objetivo de satisfacción', partes: [{ h: 'Verbo', ops: [{ t: 'Identificar', ok: true, x: 'Verbo en infinitivo, claro y medible.' }, { t: 'Mejorar', ok: false, x: 'Mejorar es una acción de negocio, no un objetivo de investigación: el estudio no mejora nada por sí solo.' }, { t: 'Hablar de', ok: false, x: 'Demasiado vago.' }] }, ' ', { h: 'Qué', ops: [{ t: 'la relación entre el tiempo de espera y la satisfacción de los comensales', ok: true, x: 'Dos variables que se pueden medir.' }, { t: 'el servicio en general', ok: false, x: 'Demasiado amplio.' }, { t: 'por qué los meseros son lentos', ok: false, x: 'Adelanta una conclusión.' }] }, ' de ', { h: 'Dónde y con quiénes', ops: [{ t: 'cuatro marisquerías del malecón de Campeche', ok: true, x: 'Lugar y casos concretos.' }, { t: 'la península de Yucatán', ok: false, x: 'Demasiado grande para un cuatrimestre.' }, { t: 'mi casa', ok: false, x: 'No corresponde al tema.' }] }, ' ', { h: 'Cuándo', ops: [{ t: 'los sábados de febrero de 2027', ok: true, x: 'Periodo preciso.' }, { t: 'el año que viene o el otro', ok: false, x: 'Impreciso.' }, { t: 'sin fecha', ok: false, x: 'Falta el cuándo.' }] }, '.'], x: '«Identificar la relación entre el tiempo de espera y la satisfacción de los comensales de cuatro marisquerías del malecón de Campeche los sábados de febrero de 2027.»' },
      { titulo: 'Un objetivo de preferencias', partes: [{ h: 'Verbo', ops: [{ t: 'Describir', ok: true, x: 'Describir anuncia un estudio descriptivo.' }, { t: 'Explicar para siempre', ok: false, x: 'Promete demasiado.' }, { t: 'Vender', ok: false, x: 'Vender no es investigar.' }] }, ' ', { h: 'Qué', ops: [{ t: 'las preferencias de pan dulce', ok: true, x: 'Variable concreta.' }, { t: 'la panadería mundial', ok: false, x: 'Demasiado amplio.' }, { t: 'el mejor pan del mundo', ok: false, x: 'Juicio de gusto, no medible así.' }] }, ' de ', { h: 'Con quiénes y dónde', ops: [{ t: 'los clientes de una panadería de San Román', ok: true, x: 'Casos y lugar concretos.' }, { t: 'todas las personas', ok: false, x: 'No es viable.' }, { t: 'mis amigos', ok: false, x: 'No representa a nadie más.' }] }, ' ', { h: 'Cuándo', ops: [{ t: 'durante dos semanas de febrero de 2027', ok: true, x: 'Periodo preciso.' }, { t: 'algún día', ok: false, x: 'Impreciso.' }, { t: 'hace diez años', ok: false, x: 'No podrías recoger esos datos.' }] }, '.'], x: '«Describir las preferencias de pan dulce de los clientes de una panadería de San Román durante dos semanas de febrero de 2027.»' },
    ] },
  'clasifica-justificacion': { motor: 'clasificar', clave: 'clasifica-justificacion', n: 10,
    intro: 'Cada frase justifica un estudio. ¿A qué <b>criterio de justificación</b> corresponde? Toca o arrastra.',
    cubetas: [['conv', 'Conveniencia', '#8E5BA8', '🧭'], ['soc', 'Relevancia social', '#C0503F', '👥'], ['prac', 'Implicaciones prácticas', '#3F7A4F', '🛠️'], ['teo', 'Valor teórico', '#2E6FA8', '📚'], ['met', 'Utilidad metodológica', '#E07B39', '📏']],
    items: [
      { e: '🛠️', q: 'Permitirá a los dueños ajustar cuánto arroz preparar cada día.', c: 'prac', x: 'Ayuda a resolver un problema real.' },
      { e: '📏', q: 'Dejará un formato sencillo para registrar la merma que otros negocios podrán usar.', c: 'met', x: 'Deja una herramienta de medición.' },
      { e: '📚', q: 'Casi no hay datos publicados sobre el desperdicio en cocinas económicas de la región.', c: 'teo', x: 'Aporta conocimiento donde hay un hueco.' },
      { e: '👥', q: 'Beneficia a negocios familiares pequeños y reduce la basura de la ciudad.', c: 'soc', x: 'Dice a quién beneficia en la sociedad.' },
      { e: '🧭', q: 'Sirve para saber si conviene abrir la cafetería también por la noche.', c: 'conv', x: 'Dice para qué sirve el estudio.' },
      { e: '👥', q: 'Ayudará a que las cocineras tradicionales sean reconocidas por su comunidad.', c: 'soc', x: 'Beneficio para un grupo social.' },
      { e: '📏', q: 'Propone una escala de satisfacción adaptada a marisquerías que no existía.', c: 'met', x: 'Aporta un instrumento.' },
      { e: '🛠️', q: 'Con los resultados, el restaurante podrá reorganizar los turnos de los meseros.', c: 'prac', x: 'Resuelve un problema concreto del negocio.' },
      { e: '📚', q: 'Pondrá a prueba en Campeche una teoría de la calidad del servicio estudiada en otros países.', c: 'teo', x: 'Aporta a la teoría.' },
      { e: '🧭', q: 'El estudio servirá para decidir qué platillos quitar del menú.', c: 'conv', x: 'Responde a para qué sirve.' },
      { e: '👥', q: 'Puede mejorar la alimentación de los niños de un comedor escolar.', c: 'soc', x: 'Trascendencia para la sociedad.' },
      { e: '📚', q: 'Ayudará a entender mejor cómo se transmiten las recetas entre generaciones.', c: 'teo', x: 'Amplía el conocimiento sobre un fenómeno.' },
    ] },

  // ---------------------------------------------------- Sesión 9 · taller del planteamiento
  'mision-protocolo': { motor: 'mision', clave: 'mision-protocolo', vidas: 3,
    historia: '<b>🚨 Misión: el protocolo perdido.</b><br>La chef Marisol quiere un estudio para su cocina económica, pero su protocolo llegó todo revuelto y con errores. Tienes que <b>abrir cinco candados</b> arreglando cada parte del planteamiento antes de que llegue el comité.',
    final: 'El protocolo de la chef Marisol ya está listo para el comité',
    retos: [
      { titulo: 'Candado uno · El tema', q: 'El protocolo dice: «Tema: la comida». ¿Cómo lo arreglas?', ops: ['El arroz que se desperdicia en la cocina de la chef Marisol en febrero de 2027', 'El desperdicio de comida en las cocinas económicas de todo México y del mundo', 'Lo que opinan los clientes de la chef Marisol sobre su comida', 'El arroz en la cocina mexicana desde la época prehispánica'], x: 'Delimitado en qué, dónde y cuándo.', pista: 'Recuerda el embudo: qué, con quiénes, dónde y cuándo.' },
      { titulo: 'Candado dos · El objetivo', q: '¿Cuál objetivo general sirve para ese tema?', ops: ['Determinar cuánto arroz cocido se desperdicia al día en la cocina en febrero de 2027', '¿Cuánto arroz cocido se desperdicia al día en la cocina en febrero de 2027?', 'Lograr que la cocina de la chef Marisol ya no desperdicie nada de arroz en febrero de 2027', 'Conocer todo lo relacionado con el arroz en la cocina de la chef Marisol'], x: 'Tiene verbo en infinitivo y se puede medir. «Lograr que ya no se desperdicie» es una meta del negocio, no un objetivo de investigación.', pista: 'Un objetivo empieza con un verbo en infinitivo, no es una pregunta y se puede medir.' },
      { titulo: 'Candado tres · La pregunta', q: '¿Qué pregunta de investigación corresponde a ese objetivo?', ops: ['¿Cuántos kilos de arroz cocido se tiran al día en la cocina en febrero de 2027?', '¿Es verdad que la chef Marisol cocina demasiado arroz todos los días?', '¿Qué opina la chef Marisol del arroz que prepara cada día en su cocina económica del centro?', 'Medir los kilos de arroz cocido que se tiran al día en febrero de 2027'], x: 'Es una pregunta que se responde con datos. Ojo: «Medir los kilos…» es un objetivo, no una pregunta.', pista: 'Convierte el objetivo en pregunta.' },
      { titulo: 'Candado cuatro · La justificación', q: 'El protocolo dice: «Es un tema muy importante». ¿Qué frase justifica de verdad el estudio?', ops: ['Permitirá a la chef ajustar cuánto arroz prepara y reducir sus costos', 'Es un tema muy importante y actual que todos los cocineros y estudiantes deberían conocer', 'Porque el arroz es uno de los alimentos más ricos de la cocina', 'Porque es el tema que le tocó al equipo y hay que entregarlo'], x: 'Es una implicación práctica concreta.', pista: 'Busca la que diga para qué sirve o a quién beneficia.' },
      { titulo: 'Candado cinco · La viabilidad', q: '¿Cuál plan es viable para un estudiante en un cuatrimestre?', ops: ['Pesar cada día, con permiso de la chef, el arroz que sobra durante un mes', 'Pesar cada día el arroz que sobra en todas las cocinas de México', 'Analizar en un laboratorio la calidad del arroz durante un mes', 'Pesar el arroz que sobra sin pedirle permiso a la chef, para no molestar'], x: 'Hay tiempo, dinero y acceso. Sin permiso de la chef, el estudio no sería viable ni ético.', pista: 'Piensa en tiempo, dinero y acceso.' },
    ] },
  'ordena-planteamiento': { motor: 'ordenar', clave: 'ordena-planteamiento',
    intro: 'Ordena las partes como van en el protocolo. Toca una pieza y luego otra para cambiarlas.',
    rondas: [
      { titulo: 'Del tema al planteamiento completo', pasos: ['Tema delimitado', 'Objetivo general', 'Objetivos específicos', 'Preguntas de investigación', 'Justificación', 'Viabilidad', 'Deficiencias en el conocimiento'], x: 'Primero sabes sobre qué; luego a dónde quieres llegar y qué preguntas responderás; al final por qué vale la pena, si se puede y qué hace falta saber.' },
      { titulo: 'Cómo se construye un objetivo', pasos: ['Un verbo en infinitivo', 'Qué se va a estudiar', 'Con quiénes', 'Dónde', 'Cuándo'], x: 'Ejemplo: determinar · la cantidad de arroz desperdiciado · en cocinas económicas · del centro de Campeche · durante febrero de 2027.' },
    ] },
};
