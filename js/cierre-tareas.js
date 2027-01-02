import { MATERIA, PARCIALES_M, NOMBRE_P, parcialDeFecha, finalEspecial } from './materia.js';
// cierre-tareas.js — Reglas de apertura de las tareas digitales que se califican.
// · Desde el 4 de enero de 2027, cada tarea cierra sola a las 23:59 del día de su clase,
//   salvo que el docente ponga otra fecha (o la deje vacía) en el panel: grupos/{g}.tareasDig.{id}.cierre.
// · El docente puede reabrirle una tarea a un alumno (falta justificada): grupos/{g}.tareasDig.{id}.extra.{alumnoId} = fecha límite.
// · Las tareas de esas clases entran solas al catálogo (las agrega el panel docente al abrirse);
//   si el docente quita una del catálogo, queda marcada con noCat y ya no se vuelve a agregar.
export const AUTO_DESDE = '2027-01-06';
export const parcialDe = fecha => parcialDeFecha(fecha);
export const esAuto = a => !!(a && a.fecha && a.fecha >= AUTO_DESDE);
// Reapertura general: si hace falta, pon aquí una fecha y hora para abrir otra vez las tareas del bloque del Examen Final
// a todo el grupo. Con la fecha del año 2000 no hay reapertura.
export const REAPERTURA = { hasta: '2000-01-01T00:00' };
export const enReapertura = (a, ahora = Date.now()) => !!(a && a.fecha && parcialDe(a.fecha) === 'final' && ahora < Date.parse(REAPERTURA.hasta));
const tiene = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
// Fecha límite general de la tarea ('' = sin fecha límite).
export function cierreDe(est, a) {
  if (enReapertura(a)) return REAPERTURA.hasta;
  if (tiene(est, 'cierre')) return est.cierre || '';
  if (a && a.cierre) return a.cierre;   // cierre fijado en tareas-datos.js (clase recorrida o tarea para casa)
  return esAuto(a) ? a.fecha + 'T23:59' : '';
}
// Prórroga de un alumno (si sigue vigente).
export function prorrogaDe(est, alumnoId, ahora = Date.now()) {
  const x = est && est.extra && alumnoId ? est.extra[alumnoId] : '';
  return x && ahora < Date.parse(x) ? x : '';
}
export function estaAbierta(est, a, alumnoId, ahora = Date.now()) {
  if (prorrogaDe(est, alumnoId, ahora)) return true;
  if (enReapertura(a)) return true;
  if (est && est.abierta === false) return false;
  const c = cierreDe(est, a);
  return !(c && ahora > Date.parse(c));
}
