// calculo.js — fuente única de la fórmula de calificación. Tanto mi-progreso.js
// (vista del alumno) como admin.js (panel docente) importan de aquí, para que
// nunca muestren números distintos. Lo que cambia entre materias vive en
// materia.js (turno, parciales, fechas de corte).
//
// Ponderaciones institucionales de ITES (cuatrimestre 27-2):
//   Parciales (escolarizado) y Parcial y Final (ejecutivo):
//     Examen o proyecto 40% + Tareas y/o libreta 25% + Participación 25%
//     + Asistencia 5% + Uniforme 5%
//   La participación se reparte (decisión del docente):
//     15 pts de actividades de aprendizaje + 10 pts de participación en clase.
//   Examen Final del turno escolarizado:
//     Examen o proyecto 80% + Tareas y/o participación 15% + Asistencia 5%.
//     El 80% se reparte en Examen 40 + Proyecto 40 (TOPES_PROYECTO).
//
// Calificación del cuatrimestre (cálculo de referencia; la escuela hace el oficial):
//   Ejecutivo:    (Parcial 1 + Final) / 2
//   Escolarizado: ((Parcial 1 + Parcial 2) / 2 + Final) / 2
//
// TAREAS: se promedian sobre TODAS las tareas del catálogo del parcial.
// Una tarea no entregada cuenta como CERO; una marcada «exento» no cuenta.
//
// Estructura por alumno (grupos/{grupoId}/alumnos/{alumnoId}/...):
//   tareas, participaciones, asistencias (colecciones con parcial/fecha)
//   uniformes/{p}, examenes/{p}: { faltas } / { calificacion }
//   proyecto/{entrega}: { calificacion }   actividades/tema-N: { completado }
// Y por grupo: tareas_catalogo { parcial, nombre, fecha }

import { MATERIA, parcialDeFecha } from './materia.js';

export const PARCIALES = MATERIA.parciales;               // ['p1','final'] o ['p1','p2','final']
export const ES_EJECUTIVO = MATERIA.turno === 'ejecutivo';

const ORDINARIO = { examen: 40, tareas: 25, participacion: 25, asistencia: 5, uniformes: 5 };
// Ejecutivo: si la materia reparte el «examen o proyecto» del Final (MATERIA.finalEjecutivo), el examen y el protocolo comparten el 40 %.
const FE = ES_EJECUTIVO ? MATERIA.finalEjecutivo : null;
export const TOPES = Object.fromEntries(PARCIALES.map(p => [p,
  p === 'final' && !ES_EJECUTIVO ? { examen: 40, proyecto: 40, tareasParticipacion: 15, asistencia: 5 }
    : p === 'final' && FE ? { ...ORDINARIO, examen: FE.examen, proyecto: FE.proyecto } : { ...ORDINARIO }]));

// Proyecto del Examen Final (solo escolarizado). Entregas y puntos: se ajustan al definir el proyecto.
export const TOPES_PROYECTO = ES_EJECUTIVO ? ((FE && FE.entregas) || {}) : { entrega1: 15, entrega2: 15, entregaFinal: 10 };
export const NOMBRES_ENTREGA_PROYECTO = {
  entrega1: 'Protocolo · Entrega 1',
  entrega2: 'Protocolo · Entrega 2',
  entregaFinal: ES_EJECUTIVO ? 'Protocolo de investigación' : 'Protocolo · Entrega final',
};

// Participación: 10 pts en clase (meta de participaciones) + 15 pts de actividades de aprendizaje.
export const PARTICIPACION_MIXTA = { clase: 10, actividades: 15 };
export const META_PARTICIPACION = Object.fromEntries(PARCIALES.map(p => [p, MATERIA.metaParticipacion[p] || 4]));
// Temas cuyas actividades cuentan en cada parcial (se llenan cuando haya temario).
// Mientras un parcial no tenga temas asignados, los 15 puntos no descuentan.
export const ACTIVIDADES_PARCIAL = MATERIA.actividadesParcial || {};
export const CIERRE_ACTIVIDADES = MATERIA.cierreActividades || {};
export const textoCierre = (p) => CIERRE_ACTIVIDADES[p] ? new Date(CIERRE_ACTIVIDADES[p]).toLocaleString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' }) : '';
export function actividadesAbiertas(p, ahora = Date.now()) {
  return !CIERRE_ACTIVIDADES[p] || ahora <= Date.parse(CIERRE_ACTIVIDADES[p]);
}
function msDeFecha(f) {
  if (!f) return null;
  if (typeof f.toMillis === 'function') return f.toMillis();
  if (typeof f.seconds === 'number') return f.seconds * 1000;
  const n = Date.parse(f); return Number.isNaN(n) ? null : n;
}

// A qué parcial pertenece una fecha (clases hasta el corte inclusive).
export { parcialDeFecha };
export const parcialAsistencia = a => a && a.fecha ? parcialDeFecha(a.fecha) : (a && a.parcial);
export const PESO_CUATRIMESTRE = ES_EJECUTIVO ? { p1: 0.5, final: 0.5 } : { p1: 0.25, p2: 0.25, final: 0.5 };

export const NOMBRES_PARCIAL = Object.fromEntries(PARCIALES.map(p => [p, { p1: 'Parcial 1', p2: 'Parcial 2', final: 'Examen Final' }[p]]));

// Tres retardos equivalen a una falta; la falta justificada no descuenta.
const PESO_ASISTENCIA = { presente: 1, justificado: 1, retardo: 2 / 3, falta: 0 };

function promedioCalificaciones(lista) {
  if (!lista || lista.length === 0) return null;
  return lista.reduce((s, x) => s + (Number(x.calificacion) || 0), 0) / lista.length;
}

function calcularAsistencia(registros, tope) {
  if (!registros || registros.length === 0) return { pts: tope, tope, presentes: 0, total: 0, lista: [] };
  const total = registros.length;
  const suma = registros.reduce((s, r) => s + (PESO_ASISTENCIA[r.estado] ?? 0), 0);
  const lista = [...registros].sort((a, b) => (a.fecha || '').localeCompare(b.fecha || ''));
  return { pts: (suma / total) * tope, tope, presentes: suma, total, lista };
}

function calcularUniformes(datoUniforme, tope) {
  const faltas = datoUniforme ? Number(datoUniforme.faltas) || 0 : 0;
  if (faltas >= 2) return { pts: 0, tope, faltas };
  if (faltas === 1) return { pts: tope / 2, tope, faltas };
  return { pts: tope, tope, faltas };
}

function calcularRubroPromedio(lista, tope) {
  const prom = promedioCalificaciones(lista);
  return { pts: prom === null ? 0 : (prom / 10) * tope, tope, lista: lista || [], promedio: prom };
}

function calcularTareasSobreCatalogo(entregadas, catalogoDelParcial, tope) {
  const lista = entregadas || [];
  const esperadas = catalogoDelParcial || [];
  if (esperadas.length === 0) {
    // Sin tareas en el catálogo todavía: no hay nada que descontar.
    if (lista.length === 0) return { pts: tope, tope, lista, promedio: null, esperadas: 0, entregadas: 0, faltantes: [], sinCatalogo: true };
    const base = calcularRubroPromedio(lista, tope);
    return { ...base, esperadas: lista.length, entregadas: lista.length, faltantes: [] };
  }
  const porId = new Map();
  lista.forEach(t => { if (t && t.id) porId.set(t.id, t); });
  let suma = 0;
  const faltantes = [];
  esperadas.forEach(tarea => {
    const e = porId.get(tarea.id);
    if (e && e.calificacion !== undefined && e.calificacion !== null) suma += Number(e.calificacion) || 0;
    else faltantes.push(tarea);
  });
  const promedio = suma / esperadas.length;
  return { pts: (promedio / 10) * tope, tope, lista, promedio, esperadas: esperadas.length, entregadas: esperadas.length - faltantes.length, faltantes };
}

function calcularParticipacionConteo(lista, meta, tope) {
  const cantidad = (lista || []).length;
  const pts = meta > 0 ? (Math.min(cantidad, meta) / meta) * tope : 0;
  return { pts, tope, cantidad, meta, lista: lista || [] };
}

// Actividades de aprendizaje: proporción de temas terminados sin errores.
export function calcularActividades(actividades, temas, tope, cierre) {
  const limite = cierre ? Date.parse(cierre) : null;
  const aTiempo = a => { if (!limite) return true; const ms = msDeFecha(a.fecha); return ms === null || ms <= limite; };
  const lista = temas || [];
  if (!lista.length) return { pts: tope, tope, completados: [], temas: [], sinTemas: true };
  const completados = lista.filter(n => (actividades || []).some(a => Number(a.tema) === n && a.completado && aTiempo(a)));
  return { pts: (completados.length / lista.length) * tope, tope, completados, temas: lista };
}

function calcularParticipacionMixta(lista, meta, actividades, temas, cierre) {
  const clase = calcularParticipacionConteo(lista, meta, PARTICIPACION_MIXTA.clase);
  const act = calcularActividades(actividades, temas, PARTICIPACION_MIXTA.actividades, cierre);
  return {
    pts: clase.pts + act.pts,
    tope: PARTICIPACION_MIXTA.clase + PARTICIPACION_MIXTA.actividades,
    cantidad: clase.cantidad, meta: clase.meta, lista: clase.lista,
    clase, actividades: act,
    texto: `${clase.cantidad} de ${clase.meta} en clase · ${act.sinTemas ? 'actividades de aprendizaje aún sin asignar' : `${act.completados.length} de ${act.temas.length} actividades de aprendizaje`}`,
  };
}

function calcularExamen(dato, tope) {
  const calificacion = dato && dato.calificacion !== undefined && dato.calificacion !== null && dato.calificacion !== '' ? Number(dato.calificacion) : null;
  return { pts: calificacion === null ? 0 : (calificacion / 10) * tope, tope, calificacion };
}

function calcularProyecto(datosProyecto) {
  const detalle = {};
  let pts = 0, tope = 0;
  Object.entries(TOPES_PROYECTO).forEach(([entrega, t]) => {
    const r = calcularExamen((datosProyecto || {})[entrega], t);
    detalle[entrega] = r; pts += r.pts; tope += t;
  });
  return { pts, tope, detalle };
}

// ---------------------------------------------------------------------------
// REDONDEO (regla de la escuela)
//   Menos de 6: siempre baja · .50 o menos: baja · .60 o más: sube
//   .51 a .59: lo decide el DOCENTE, alumno por alumno (redondeos.{clave}).
// ---------------------------------------------------------------------------
export const CLAVES_REDONDEO = [...PARCIALES, 'cuatrimestre'];
export const NOMBRES_REDONDEO = { ...NOMBRES_PARCIAL, cuatrimestre: 'Cuatrimestre' };

export function redondearCalificacion(calif, decision) {
  const centesimas = Math.round(Math.max(0, Math.min(10, Number(calif) || 0)) * 100);
  const entero = Math.floor(centesimas / 100);
  const fraccion = centesimas % 100;
  const base = { cruda: centesimas / 100, centesimas, abajo: entero, arriba: Math.min(10, entero + 1), pendiente: false, decidido: false };
  if (centesimas >= 1000) return { ...base, oficial: 10, regla: 'tope' };
  if (entero < 6) return { ...base, oficial: entero, regla: 'reprobatoria' };
  if (fraccion <= 50) return { ...base, oficial: entero, regla: 'baja' };
  if (fraccion >= 60) return { ...base, oficial: entero + 1, regla: 'sube' };
  const vale = decision && Number(decision.centesimas) === centesimas
    && (Number(decision.valor) === entero || Number(decision.valor) === entero + 1);
  if (vale) return { ...base, oficial: Number(decision.valor), regla: 'docente', decidido: true };
  return { ...base, oficial: null, regla: 'docente', pendiente: true };
}

export function valorParaPromediar(calif) { return calif.oficial !== null ? calif.oficial : calif.cruda; }
export function textoCalificacion(calif) { return calif.pendiente ? `${calif.cruda.toFixed(2)} (por decidir)` : String(calif.oficial); }

export function calcularParcial(parcial, datos) {
  const r = calcularParcialBase(parcial, datos);
  r.calif = redondearCalificacion(r.total / 10, (datos.redondeos || {})[parcial]);
  return r;
}

// Tarea «exento» (falta justificada): no cuenta en el promedio ni como no entregada.
function quitarExentos(datos) {
  const ex = new Set((datos.tareas || []).filter(t => t && t.exento).map(t => t.id));
  if (!ex.size) return datos;
  return { ...datos, tareas: (datos.tareas || []).filter(t => !ex.has(t.id)), catalogoTareas: (datos.catalogoTareas || []).filter(t => !ex.has(t.id)), exentas: ex };
}

function calcularParcialBase(parcial, datos) {
  datos = quitarExentos(datos || {});
  const tareasDelParcial = (datos.tareas || []).filter(t => t.parcial === parcial);
  const participacionDelParcial = (datos.participaciones || []).filter(p => p.parcial === parcial);
  const asistenciaDelParcial = (datos.asistencias || []).filter(a => parcialAsistencia(a) === parcial);
  const catalogoDelParcial = (datos.catalogoTareas || []).filter(t => t.parcial === parcial);
  const tope = TOPES[parcial];

  if (parcial === 'final' && !ES_EJECUTIVO) {
    // Final escolarizado: Tareas 10 + Participación 5 (clase y actividades del bloque final) = 15.
    const rTareas = calcularTareasSobreCatalogo(tareasDelParcial, catalogoDelParcial, 10);
    const part = calcularParticipacionMixta(participacionDelParcial, META_PARTICIPACION.final, datos.actividades, ACTIVIDADES_PARCIAL.final, CIERRE_ACTIVIDADES.final);
    const ptsPart = (part.pts / part.tope) * 5;
    const tareasParticipacion = {
      pts: rTareas.pts + ptsPart, tope: tope.tareasParticipacion,
      lista: [...tareasDelParcial, ...participacionDelParcial],
      tareas: rTareas, participacion: { cantidad: part.cantidad, meta: part.meta }, actividades: part.actividades,
      desglose: { tareas: { pts: rTareas.pts, tope: 10 }, participacion: { pts: ptsPart, tope: 5 } },
    };
    const examen = calcularExamen((datos.examenes || {}).final, tope.examen);
    const asistencia = calcularAsistencia(asistenciaDelParcial, tope.asistencia);
    const proyecto = calcularProyecto(datos.proyecto);
    const total = tareasParticipacion.pts + examen.pts + asistencia.pts + proyecto.pts;
    return { parcial, total, examen, tareasParticipacion, asistencia, proyecto };
  }

  const tareas = calcularTareasSobreCatalogo(tareasDelParcial, catalogoDelParcial, tope.tareas);
  const participacion = calcularParticipacionMixta(participacionDelParcial, META_PARTICIPACION[parcial], datos.actividades, ACTIVIDADES_PARCIAL[parcial], CIERRE_ACTIVIDADES[parcial]);
  const asistencia = calcularAsistencia(asistenciaDelParcial, tope.asistencia);
  const uniformes = calcularUniformes((datos.uniformes || {})[parcial], tope.uniformes);
  const examen = calcularExamen((datos.examenes || {})[parcial], tope.examen);
  const proyecto = tope.proyecto ? calcularProyecto(datos.proyecto) : null;   // Final ejecutivo con protocolo
  const total = tareas.pts + participacion.pts + asistencia.pts + uniformes.pts + examen.pts + (proyecto ? proyecto.pts : 0);
  return { parcial, examen, tareas, participacion, asistencia, uniformes, total, ...(proyecto ? { proyecto } : {}) };
}

// Promedio sin redondear, escala de 100.
export function calcularCuatrimestre(r) {
  return PARCIALES.reduce((s, p) => s + (r[p]?.total || 0) * PESO_CUATRIMESTRE[p], 0);
}

// Cuatrimestre con calificaciones ya redondeadas (escala de 10). Cálculo de referencia:
// la escuela hace el cálculo oficial con las calificaciones que se le entregan.
export function calcularCuatrimestreRedondeado(r, redondeos) {
  const v = p => valorParaPromediar(r[p].calif);
  const promedio = ES_EJECUTIVO ? (v('p1') + v('final')) / 2 : ((v('p1') + v('p2')) / 2 + v('final')) / 2;
  const bloquesPendientes = PARCIALES.filter(p => r[p].calif.pendiente);
  const calif = redondearCalificacion(promedio, (redondeos || {}).cuatrimestre);
  return { promedio, calif, bloquesPendientes };
}

export function zonaDeDecision(r, redondeos) {
  const items = [];
  PARCIALES.forEach(p => { if (r[p].total > 0 && r[p].calif.regla === 'docente') items.push({ clave: p, calif: r[p].calif }); });
  const c = calcularCuatrimestreRedondeado(r, redondeos);
  if (r.final.total > 0 && c.bloquesPendientes.length === 0 && c.calif.regla === 'docente') items.push({ clave: 'cuatrimestre', calif: c.calif });
  return items;
}

const MES_AS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
const DIA_AS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
const fAs = f => { if (!f) return '—'; const [y, m, d] = f.split('-').map(Number); return `${DIA_AS[new Date(y, m - 1, d).getDay()]} ${d} ${MES_AS[m - 1]}`; };
export const ETQ_ASIS = { presente: 'Asistió', retardo: 'Retardo', justificado: 'Falta justificada', falta: 'Falta' };
export function textoAsistencia(a) {
  const fal = (a.lista || []).filter(r => r.estado === 'falta').length, ret = (a.lista || []).filter(r => r.estado === 'retardo').length;
  return a.total ? `${(a.lista || []).length - fal} de ${a.total} clases${fal ? ` · ${fal} falta${fal === 1 ? '' : 's'}` : ''}${ret ? ` · ${ret} retardo${ret === 1 ? '' : 's'}` : ''}` : 'sin listas tomadas';
}
export function asistenciaHTML(a) {
  const L = a.lista || [];
  if (!L.length) return '<p class="empty-inline">Sin listas de asistencia tomadas en este bloque.</p>';
  const col = { presente: '#2E7D4F', retardo: '#B7791F', justificado: '#2F6FD1', falta: '#C0392B' };
  return `<ul class="lista-asis" style="list-style:none;padding:0;margin:4px 0;display:grid;gap:2px">${L.map(r => `<li style="display:flex;justify-content:space-between;gap:8px"><span>${fAs(r.fecha)}</span><b style="color:${col[r.estado] || 'inherit'}">${ETQ_ASIS[r.estado] || r.estado}</b></li>`).join('')}</ul>
    <p class="field-hint" style="margin:4px 0 0">Tres retardos equivalen a una falta. La falta justificada no descuenta.</p>`;
}
