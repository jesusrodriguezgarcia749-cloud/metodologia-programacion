// informe-diag.js — Con los resultados del Examen Diagnóstico de un grupo arma dos archivos de Word:
//  1) El «Informe de la evaluación diagnóstica» en el formato oficial del ITES (plantilla en
//     data/informe-diagnostico.json), con la escala de los cinco ítems y las observaciones ya llenas.
//  2) Un reporte detallado para el docente: resultados por sección, preguntas más falladas y alumnos.
// Lo usa el Panel docente (Examen en línea → Examen Diagnóstico).
import { zipDocx, DocITES, COLORES_ITES as C } from './docx-ites.js?v=2026102708';
import { MATERIA } from './materia.js';

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const min = t => t.charAt(0).toLowerCase() + t.slice(1);
const xml = s => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const nivel = p => p >= 80 ? 'Fortaleza' : p >= 60 ? 'En proceso' : 'A reforzar';
// Cómo se atiende cada sección durante el curso (va en las observaciones del informe).
const ATENCION = {
  a: 'los conceptos básicos se trabajan desde la primera semana con el compendio, juegos de clasificación y actividades de aprendizaje',
  b: 'el proceso de investigación se refuerza en las etapas uno y dos del protocolo, con el embudo y la redacción guiada de objetivos y preguntas',
  c: 'las fuentes y el formato APA se refuerzan en la etapa tres, con búsquedas guiadas en bases académicas y el Curso APA de la plataforma',
  d: 'los números y datos básicos se refuerzan en las etapas siete y nueve, con ejercicios de porcentajes, promedios y tablas',
  e: 'la comprensión lectora se refuerza con la lectura del compendio y preguntas de comprensión en cada sesión',
};

// ---------------------------------------------------------------- análisis del grupo
export function analizar(filas, banco) {
  const SEC = (banco.config && banco.config.secciones) || {};
  const secDe = id => (String(id).split('-')[1] || '')[0];
  const porId = new Map(banco.reactivos.map(r => [r.id, r]));
  const ent = filas.filter(f => f.est && f.est.estado === 'entregado' && Array.isArray(f.est.detalle));
  const pend = filas.filter(f => !ent.includes(f));
  const sec = Object.fromEntries(Object.keys(SEC).map(k => [k, { ok: 0, tot: 0 }]));
  const preg = new Map();
  const alumnos = ent.map(f => {
    const mio = Object.fromEntries(Object.keys(SEC).map(k => [k, { ok: 0, tot: 0 }]));
    f.est.detalle.forEach(d => {
      const k = secDe(d.id); if (!sec[k]) return;
      sec[k].tot++; mio[k].tot++; if (d.correcto) { sec[k].ok++; mio[k].ok++; }
      const p = preg.get(d.id) || { ok: 0, tot: 0 }; p.tot++; if (d.correcto) p.ok++; preg.set(d.id, p);
    });
    const califs = Object.entries(mio).filter(([, v]) => v.tot).map(([k, v]) => [k, pct(v.ok, v.tot)]);
    const debil = califs.sort((x, y) => x[1] - y[1])[0];
    return { nombre: f.alumno.nombre, calif: Number(f.est.calificacion) || 0, debil: debil ? SEC[debil[0]] : '—', debilPct: debil ? debil[1] : 0 };
  }).sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  const secciones = Object.entries(SEC).map(([k, nombre]) => ({ k, nombre, p: pct(sec[k].ok, sec[k].tot) }));
  const cal = alumnos.map(a => a.calif).sort((a, b) => a - b);
  const prom = cal.length ? cal.reduce((s, x) => s + x, 0) / cal.length : 0;
  const mediana = cal.length ? (cal.length % 2 ? cal[(cal.length - 1) / 2] : (cal[cal.length / 2 - 1] + cal[cal.length / 2]) / 2) : 0;
  const preguntas = [...preg.entries()].map(([id, v]) => ({ id, p: pct(v.ok, v.tot), r: porId.get(id), sec: SEC[secDe(id)] })).filter(x => x.r).sort((a, b) => a.p - b.p);
  return { SEC, total: filas.length, entregados: ent.length, pendientes: pend.map(f => f.alumno.nombre), alumnos, secciones, prom, mediana, max: cal[cal.length - 1] || 0, min: cal[0] || 0, preguntas };
}

// ---------------------------------------------------------------- 1) formato oficial del ITES
const escala = (p, cortes) => p >= cortes[0] ? 4 : p >= cortes[1] ? 3 : p >= cortes[2] ? 2 : 1;
function llenado(A) {
  const S = Object.fromEntries(A.secciones.map(s => [s.k, s]));
  const grupoSec = ks => ks.map(k => S[k]).filter(Boolean);
  const mejorPeor = lista => { const o = [...lista].sort((a, b) => b.p - a.p); return [o[0], o[o.length - 1]]; };
  const promDe = lista => lista.length ? Math.round(lista.reduce((s, x) => s + x.p, 0) / lista.length) : 0;
  const conoc = grupoSec(['a', 'b', 'c']), habil = grupoSec(['d', 'e']);
  const [cM, cP] = mejorPeor(conoc), pc = promDe(conoc), ph = promDe(habil);
  const part = pct(A.entregados, A.total);
  const apoyo = A.alumnos.filter(a => a.calif < 6);
  const todas = [...A.secciones].sort((a, b) => a.p - b.p), baja = todas[0];
  const num = x => x.toFixed(1);
  const I = [
    escala(pc, [80, 60, 45]),
    escala(ph, [80, 60, 45]),
    escala(part, [90, 75, 50]),
    A.prom >= 8 ? 1 : A.prom >= 4 ? 2 : 3,
    apoyo.length === 0 ? 2 : apoyo.length / Math.max(1, A.entregados) < 0.3 ? 3 : 4,
  ];
  const O = [
    `Promedio grupal de ${num(A.prom)}/10. En conocimientos previos, el mejor resultado fue en ${min(cM.nombre)} (${cM.p} %). Área de oportunidad: ${min(cP.nombre)} (${cP.p} %).`,
    habil.map(s => `${s.nombre} con ${s.p} % de aciertos`).join(' y ') + `: ${ph >= 60 ? 'habilidades base adecuadas para el curso' : 'habilidades que se reforzarán durante el curso'}.`,
    `${A.entregados} de ${A.total} alumnos (${part} %) respondieron la evaluación en tiempo y forma${part >= 75 ? ', con buena disposición hacia la materia' : ''}.`,
    I[3] <= 2 ? `No se requiere modificar el plan. Lo más bajo (${min(baja.nombre)}, ${baja.p} %) se atenderá con estrategias dentro de los temas del programa: ${ATENCION[baja.k] || 'actividades de refuerzo'}.`
      : `Se ajustará el ritmo de las primeras sesiones para atender ${min(baja.nombre)} (${baja.p} %), sin modificar los contenidos del programa.`,
    apoyo.length ? `${apoyo.length} ${apoyo.length === 1 ? 'alumno obtuvo' : 'alumnos obtuvieron'} menos de 6.0 y ${apoyo.length === 1 ? 'recibirá' : 'recibirán'} actividades de refuerzo y seguimiento en la plataforma.${A.pendientes.length ? ` ${A.pendientes.length === 1 ? 'Queda un alumno pendiente' : `Quedan ${A.pendientes.length} alumnos pendientes`} de presentar el diagnóstico.` : ''}`
      : `Ningún alumno obtuvo menos de 6.0; se dará seguimiento a quienes tengan su sección más baja por debajo del 60 %.${A.pendientes.length ? ` ${A.pendientes.length === 1 ? 'Queda un alumno pendiente' : `Quedan ${A.pendientes.length} alumnos pendientes`} de presentar el diagnóstico.` : ''}`,
  ];
  const fuertes = todas.slice().reverse().slice(0, 2), debiles = todas.filter(s => s.p < 60);
  const OBS = [
    `Promedio general de ${num(A.prom)} sobre 10, con participación del ${part} % (${A.entregados} de ${A.total} alumnos). Mejores resultados: ${fuertes.map(s => `${min(s.nombre)} (${s.p} %)`).join(' y ')}. ` +
    (debiles.length ? `Menor desempeño: ${debiles.map(s => `${min(s.nombre)} (${s.p} %)`).join('; ')}; ${debiles.length > 1 ? 'se reforzarán' : 'se reforzará'} durante el curso con actividades en la plataforma y en las etapas del protocolo. `
      : `Ninguna sección quedó por debajo del 60 %. `) +
    `Se dará seguimiento a los alumnos con calificación inferior a 6.0${A.pendientes.length ? ' y se aplicará el diagnóstico a quienes están pendientes' : ''}.`,
  ];
  return { I, O, OBS };
}

export async function informeOficial({ filas, banco, nombreGrupo }) {
  const A = analizar(filas, banco);
  if (!A.entregados) throw new Error('Todavía nadie ha entregado el diagnóstico.');
  const P = await (await fetch('data/informe-diagnostico.json', { cache: 'no-store' })).json();
  const { I, O, OBS } = llenado(A);
  const hoy = new Date();
  let s = P['word/document.xml'].t;
  I.forEach((v, n) => { for (let k = 1; k <= 4; k++) s = s.replace(`{{I${n + 1}_${k}}}`, k === v ? 'X' : ''); });
  O.forEach((t, n) => { s = s.replace(`{{O${n + 1}}}`, xml(t)); });
  s = s.replace('{{OBS}}', OBS.map(xml).join('</w:t><w:br/><w:br/><w:t xml:space="preserve">'));
  s = s.replace('{{FECHA}}', `${hoy.getDate()} de ${MESES[hoy.getMonth()]} del ${hoy.getFullYear()}`).replace('{{ESTRATEGIA_PRE}}', '');
  const archivos = Object.entries(P).map(([n, v]) => [n, n === 'word/document.xml' ? s : Uint8Array.from(atob(v.b), c => c.charCodeAt(0))]);
  const blob = new Blob([zipDocx(archivos)], { type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' });
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob);
  a.download = `Informe de evaluación diagnóstica - ${nombreGrupo}.docx`; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  return A;
}

// ---------------------------------------------------------------- 2) reporte detallado para el docente
export async function reporteDocente({ filas, banco, nombreGrupo }) {
  const A = analizar(filas, banco);
  if (!A.entregados) throw new Error('Todavía nadie ha entregado el diagnóstico.');
  const d = new DocITES({ carrera: MATERIA.carrera });
  await d.cargarLogo('assets/escudo.png', null);
  d.portada({ kicker: 'Reporte del docente · uso interno', titulo: 'Resultados de la evaluación diagnóstica', subtitulo: `${MATERIA.nombre} · ${nombreGrupo}`, fecha: new Date() });
  d.h1('Resumen del grupo');
  d.tabla([['Dato', 'Resultado'],
    ['Alumnos que entregaron', `${A.entregados} de ${A.total} (${pct(A.entregados, A.total)} %)`],
    ['Promedio del grupo', `${A.prom.toFixed(1)} / 10`], ['Mediana', `${A.mediana.toFixed(1)} / 10`],
    ['Calificación más alta y más baja', `${A.max.toFixed(1)} y ${A.min.toFixed(1)}`],
    ['Alumnos con menos de 6.0', String(A.alumnos.filter(a => a.calif < 6).length)]], { anchos: [4680, 4680] });
  d.h1('Resultados por sección');
  d.tabla([['Sección', 'Aciertos del grupo', 'Nivel'], ...A.secciones.map(s => [s.nombre, `${s.p} %`, nivel(s.p)])], { anchos: [5200, 2080, 2080] });
  d.nota('Fortaleza: 80 % o más. En proceso: de 60 a 79 %. A reforzar: menos de 60 %.');
  d.h1('Las preguntas que más se fallaron');
  A.preguntas.slice(0, 6).forEach((x, i) => {
    d.h2(`${i + 1}. ${x.p} % de aciertos`, C.azafran, x.sec);
    d.p([[x.r.pregunta, { b: true }]], { despues: 40 });
    if (x.r.opciones) d.p([['Respuesta correcta: ', { b: true, color: '2E7D4F' }], [x.r.opciones[x.r.correcta] || '', { color: '2E7D4F' }]], { despues: 40 });
    if (x.r.explicacion) d.p([[x.r.explicacion, { i: true, color: C.suave, tam: 10 }]], { despues: 120 });
  });
  d.h1('Alumnos');
  d.tabla([['Alumno', 'Calificación', 'Su sección más baja', 'Seguimiento'],
    ...A.alumnos.map(a => [a.nombre, a.calif.toFixed(1), `${a.debil} (${a.debilPct} %)`, a.calif < 6 ? 'Refuerzo y seguimiento' : a.debilPct < 60 ? 'Atender su sección más baja' : '—'])], { anchos: [3300, 1300, 3000, 1760] });
  if (A.pendientes.length) { d.h2('Pendientes de presentar el diagnóstico'); d.p(A.pendientes.join(', ')); }
  d.h1('Qué haré con estos resultados');
  [...A.secciones].sort((a, b) => a.p - b.p).slice(0, 3).forEach(s => d.p([[`${s.nombre} (${s.p} %): `, { b: true }], [(ATENCION[s.k] || '') + '.']], { despues: 80 }));
  d.p('Los alumnos con menos de 6.0 tendrán seguimiento en la plataforma: se revisa su avance en Actividades de aprendizaje y en «Mi protocolo» durante las primeras semanas.');
  d.nota('Este reporte es para uso del docente. Para Coordinación Académica se entrega el Informe de la evaluación diagnóstica en el formato oficial.');
  d.descargar(`Reporte diagnóstico (docente) - ${nombreGrupo}.docx`);
  return A;
}
