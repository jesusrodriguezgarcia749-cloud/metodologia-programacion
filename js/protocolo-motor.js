// protocolo-motor.js — reglas del constructor del protocolo: qué falta en cada punto,
// avance, revisión del objetivo y de las preguntas, referencias APA y el documento final.
// Lo usan la página del alumno y el panel docente, para que muestren lo mismo.
import { RUTAS, ENFOQUES, ALCANCES, VERBOS_CUALI, VERBOS_DEBILES, VERBOS_INTERVENCION, INSTRUMENTOS, TIPOS_HIPOTESIS } from "./protocolo-datos.js?v=2026123001";
import { descargarAPA } from "./apa-word.js?v=2026102708";

export const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?![*\w])/g, '$1<em>$2</em>');
export const palabras = t => (String(t || '').trim().match(/\S+/g) || []).length;
const sinAcento = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

export const vacio = () => ({ enfoque: '', enfoqueResp: [], campos: {}, checks: {}, elige: {}, alcanceT: '', alcance: '', objetivo: {}, preguntas: {}, refs: [], hip: {}, variables: [], instr: {}, pos: { paso: 0, punto: 0 } });

const CIERRE = { id: 'cierre', titulo: 'Tu protocolo', num: null, tipoPaso: 'cierre', intro: '', puntos: [] };
export function rutaDe(T, M) {
  const base = RUTAS[T.enfoque] || RUTAS.cuanti;
  const pasos = T.enfoque ? base : base.slice(0, 2);
  return [...pasos.filter(p => M.protocoloCompleto || !p.soloCompleto), ...(T.enfoque ? [CIERRE] : [])];
}

// ---------------------------------------------------------------- objetivo
export function verbosPara(T, cuali) {
  if (cuali) return VERBOS_CUALI;
  const a = T.alcance || T.alcanceT;
  return a ? ALCANCES[a].verbos : Object.values(ALCANCES).flatMap(x => x.verbos);
}
export function oracionObjetivo(o) {
  if (!o || !(o.verbo || o.que)) return '';
  const v = String(o.verbo || '').trim(), partes = [v, o.que, o.verbo2 ? 'y ' + String(o.verbo2).trim() : '', o.que2, o.quienes, o.donde, o.cuando].map(s => String(s || '').trim()).filter(Boolean);
  let t = partes.join(' ');
  if (String(o.para || '').trim()) t += ', ' + String(o.para).trim().replace(/^,\s*/, '');
  t = t.replace(/\s+/g, ' ').replace(/[.\s]+$/, '');
  return t ? t.charAt(0).toUpperCase() + t.slice(1) + '.' : '';
}
export function revisarVerbo(v, T, cuali) {
  const w = sinAcento(v).trim(); if (!w) return null;
  const primera = w.split(/\s+/)[0];
  if (VERBOS_DEBILES[primera]) return { nivel: 'mal', texto: `⚠ «${primera}» ${VERBOS_DEBILES[primera]}` };
  const iv = Object.keys(VERBOS_INTERVENCION).find(k => sinAcento(k) === primera);
  if (iv) return { nivel: 'mal', texto: `⚠ «${iv}» ${VERBOS_INTERVENCION[iv]}` };
  if (!/(ar|er|ir)$/.test(primera)) return { nivel: 'mal', texto: '⚠ El objetivo empieza con un verbo en infinitivo, terminado en ar, er o ir.' };
  const lista = verbosPara(T, cuali).map(sinAcento);
  if (!lista.some(x => w.startsWith(x.split(' ')[0]))) {
    const a = T.alcance || T.alcanceT;
    return { nivel: 'medio', texto: cuali ? 'Ese verbo no es de los más usados en la ruta cualitativa. Revisa la lista.' : a ? `Ese verbo no es de un alcance ${ALCANCES[a].nombre.toLowerCase()}. Revisa la lista o tu alcance.` : 'Elige tu alcance para saber si ese verbo te sirve.' };
  }
  return { nivel: 'ok', texto: '✓ Buen verbo para tu alcance.' };
}
const verboValido = (v, T, cuali) => { const r = revisarVerbo(v, T, cuali); return r && r.nivel !== 'mal'; };

// ---------------------------------------------------------------- preguntas
const SI_NO = /^¿\s*(es|son|hay|existe|existen|puede|pueden|tiene|tienen|se puede|está|están|influye|afecta|sirve|debe|deben)\b/i;
export function revisarPregunta(q, cuali, cuanti) {
  const t = String(q || '').trim();
  if (!t) return [];
  const r = [
    { ok: t.startsWith('¿') && t.endsWith('?'), t: 'Va entre signos de interrogación: ¿…?' },
    { ok: !SI_NO.test(t), t: 'Es abierta: no se contesta con sí o no' },
    { ok: palabras(t) >= 7, t: 'Es lo bastante precisa (dice qué, en quiénes y dónde)' },
  ];
  if (cuali) r.push({ ok: /^¿\s*(c[oó]mo|qu[eé]|de qu[eé] (manera|forma)|por qu[eé]|cu[aá]les)/i.test(t), t: 'Pregunta por experiencias o significados (cómo, qué significa, de qué manera)' });
  if (cuanti) r.push({ ok: /^¿\s*(cu[aá]nt|qu[eé] (porcentaje|proporci[oó]n|relaci[oó]n|diferencia|efecto|nivel)|cu[aá]l(es)?\b|en qu[eé] medida|con qu[eé] frecuencia)/i.test(t), t: 'Se contesta con datos medibles (cuánto, qué porcentaje, qué relación)' });
  return r;
}
const preguntaValida = (q, cuali, cuanti) => { const r = revisarPregunta(q, cuali, cuanti); return r.length && r.every(z => z.ok); };
export function sugerirPregunta(o, enfoque) {
  if (!o || !o.verbo || !o.que) return '';
  const v = sinAcento(o.verbo).split(/\s+/)[0];
  const resto = [o.que, o.quienes, o.donde, o.cuando].map(s => String(s || '').trim()).filter(Boolean).join(' ');
  const inicio = {
    explorar: '¿Qué caracteriza', identificar: '¿Cuáles son', indagar: '¿Qué se sabe sobre', detectar: '¿Cuáles son', reconocer: '¿Cuáles son',
    describir: enfoque === 'cuali' ? '¿Cómo son' : '¿Cómo se presentan', caracterizar: '¿Cuáles son las características de', determinar: '¿Cuál es', cuantificar: '¿Cuánto es', medir: '¿Cuál es el nivel de', comparar: '¿Qué diferencias hay en',
    relacionar: '¿Qué relación existe entre', asociar: '¿Qué relación existe entre', correlacionar: '¿Qué relación existe entre', analizar: '¿Qué relación existe entre', establecer: '¿Qué relación existe entre',
    explicar: '¿Por qué se presentan', evaluar: '¿Qué efecto tiene', demostrar: '¿Qué efecto tiene', comprobar: '¿Qué efecto tiene',
    comprender: '¿Cómo viven', interpretar: '¿Qué significado tienen', reconstruir: '¿Cómo se ha dado', develar: '¿Qué hay detrás de',
  }[v] || '¿Cuáles son';
  const limpio = resto.replace(/^(la|el|los|las)\s+relaci[oó]n\s+entre\s+/i, '').replace(/^el efecto de\s+/i, '');
  return `${inicio} ${limpio}?`.replace(/\s+/g, ' ');
}

// ---------------------------------------------------------------- referencias
export const refCompleta = r => r && palabras(r.autor) >= 1 && /^(\d{4}|s\.? ?f\.?)$/i.test(String(r.anio || '').trim()) && palabras(r.titulo) >= 2 && palabras(r.fuente) >= 1;
export function refAPA(r) {
  if (!r) return '';
  const autor = String(r.autor || '').trim().replace(/\.?$/, '.'), anio = String(r.anio || '').trim(), tit = String(r.titulo || '').trim().replace(/\.$/, '');
  const fuente = String(r.fuente || '').trim().replace(/\.$/, ''), url = String(r.url || '').trim();
  const mismo = sinAcento(fuente) === sinAcento(String(r.autor || '').trim().replace(/\.$/, ''));
  return `${autor} (${anio}). *${tit}*.${fuente && !mismo ? ' ' + fuente + '.' : ''}${url ? ' ' + url : ''}`.replace(/\.\./g, '.');
}

// ---------------------------------------------------------------- estado de cada punto
const minVars = T => ['exploratorio', 'descriptivo'].includes(T.alcance || T.alcanceT) ? 1 : 2;
export function estadoPunto(T, x, M) {
  if (!x) return { completo: true, falta: [] };
  const falta = [], C = T.campos || {};
  if (x.check && T.checks[x.id] !== true) falta.push('contestar bien la pregunta de comprobación');
  (x.campos || []).forEach(c => { if (c.min && palabras(C[c.id]) < c.min) falta.push(`«${c.etq}» (mínimo ${c.min} palabras)`); });
  if (x.elige && !T.elige[x.elige.id]) falta.push('elegir una opción');
  switch (x.tipo) {
    case 'enfoque':
      if ((T.enfoqueResp || []).filter(Boolean).length < 5) falta.push('contestar las cinco preguntas');
      if (!T.enfoque) falta.push('elegir tu enfoque');
      if (palabras(C[x.campo.id]) < x.campo.min) falta.push('explicar por qué elegiste ese enfoque');
      break;
    case 'alcanceTentativo': if (!T.alcanceT) falta.push('elegir tu alcance tentativo'); break;
    case 'alcanceFinal':
      if (!(T.alcance || T.alcanceT)) falta.push('elegir tu alcance');
      if (palabras(C.porqueAlcance) < 15) falta.push('explicar por qué es tu alcance (mínimo 15 palabras)');
      break;
    case 'objetivo': {
      const o = T.objetivo || {};
      if (!verboValido(o.verbo, T, !!x.cuali)) falta.push(o.verbo ? 'cambiar el verbo (lee el aviso)' : 'el verbo');
      ['que', 'quienes', 'donde', 'cuando'].forEach(k => { if (palabras(o[k]) < 1) falta.push({ que: 'qué', quienes: 'en quiénes', donde: 'dónde', cuando: 'cuándo' }[k]); });
      if (x.mixta) { if (!verboValido(o.verbo2, T, true)) falta.push('el verbo de la parte cualitativa'); if (palabras(o.que2) < 1) falta.push('qué vas a comprender'); }
      break;
    }
    case 'pregunta': {
      const q = T.preguntas || {}, cuali = T.enfoque === 'cuali';
      if (!preguntaValida(q.general, cuali, false)) falta.push('una pregunta general que pase la revisión');
      if (x.mixta) { if (!preguntaValida(q.cuanti, false, true)) falta.push('la pregunta cuantitativa'); if (!preguntaValida(q.cuali, true, false)) falta.push('la pregunta cualitativa'); }
      else [C.especifico1, C.especifico2, C.especifico3].forEach((s, i) => { if (palabras(s) >= 3 && !preguntaValida(q['esp' + (i + 1)], cuali, false)) falta.push(`la pregunta específica ${['uno', 'dos', 'tres'][i]}`); });
      break;
    }
    case 'referencias': { const n = (T.refs || []).filter(refCompleta).length; if (n < x.min) falta.push(`${x.min - n} fuente${x.min - n === 1 ? '' : 's'} más con autor, año, título y fuente`); break; }
    case 'hipotesis': {
      const h = T.hip || {};
      if (!h.tipo) falta.push('elegir el tipo de hipótesis');
      else if (h.tipo === 'ninguna') { if (palabras(C.porqueSinHip) < 10) falta.push('explicar por qué no lleva hipótesis'); }
      else { if (palabras(h.hi) < 8) falta.push('tu hipótesis de investigación'); if (palabras(h.h0) < 8) falta.push('tu hipótesis nula'); }
      break;
    }
    case 'variables': {
      const ok = (T.variables || []).filter(v => palabras(v.nombre) >= 1 && palabras(v.conceptual) >= 6 && palabras(v.operacional) >= 6).length, m = minVars(T);
      if (ok < m) falta.push(`${m - ok} variable${m - ok === 1 ? '' : 's'} más con nombre y sus dos definiciones (mínimo seis palabras cada una)`);
      break;
    }
    case 'items': {
      const k = x.cuali ? 'cuali' : 'cuanti', I = (T.instr || {})[k] || { items: [] };
      if (!I.tipo) falta.push('elegir tu instrumento');
      const ok = (I.items || []).filter(it => palabras(it.texto) >= 3 && palabras(it.variable) >= 1 && (x.cuali || it.tipo)).length;
      if (ok < 8) falta.push(`${8 - ok} pregunta${8 - ok === 1 ? '' : 's'} más${x.cuali ? ' con su tema' : ' con su variable y tipo de respuesta'}`);
      if (!x.cuali) { const cubiertas = new Set((I.items || []).map(it => it.variable)); const sin = (T.variables || []).map(v => v.nombre).filter(n => n && !cubiertas.has(n)); if (sin.length) falta.push(`al menos una pregunta para: ${sin.join(', ')}`); }
      break;
    }
  }
  return { completo: falta.length === 0, falta };
}
export function estadoPaso(T, P, M) {
  if (P.tipoPaso === 'cierre') return { completo: false, hechos: 0, total: 0 };
  const st = P.puntos.map(x => estadoPunto(T, x, M));
  return { completo: st.every(s => s.completo), hechos: st.filter(s => s.completo).length, total: st.length };
}
export function avance(T, R, M) {
  let hechos = 0, total = 0, actual = null;
  R.forEach(P => { if (P.tipoPaso === 'cierre') return; const s = estadoPaso(T, P, M); hechos += s.hechos; total += s.total; if (!actual && !s.completo) actual = P; });
  return { hechos, total, pct: total ? Math.round(hechos / total * 100) : 0, enfoque: T.enfoque || '', paso: actual ? (actual.num ? `Paso ${actual.num}. ` : '') + actual.titulo : 'Ruta terminada', terminado: !actual && !!T.enfoque };
}

// ---------------------------------------------------------------- documento
const par = t => String(t || '').split(/\n+/).map(s => s.trim()).filter(Boolean);
const NOM_ELIGE = Object.fromEntries(Object.values(RUTAS).flat().flatMap(p => p.puntos).filter(x => x.elige).flatMap(x => x.elige.ops.map(([k, t]) => [x.elige.id + ':' + k, t])));
export function secciones(T) {
  const C = T.campos || {}, o = T.objetivo || {}, q = T.preguntas || {}, e = T.enfoque, al = T.alcance || T.alcanceT;
  const S = [];
  const add = (titulo, parrafos) => { const p = parrafos.flat().filter(Boolean); if (p.length) S.push({ titulo, parrafos: p }); };
  add('Antecedentes', [par(C.antecedente1), par(C.antecedente2), par(C.queFalta)]);
  if (e === 'mixta') add('¿Por qué un enfoque mixto?', par(C.razonMixta));
  add('Objetivos', [oracionObjetivo(o) && 'Objetivo general: ' + oracionObjetivo(o), ...[C.especifico1, C.especifico2, C.especifico3].filter(s => palabras(s) >= 3).map((s, i) => `Objetivo específico ${i + 1}: ${s.trim()}`)]);
  add('Preguntas de investigación', [q.general && 'Pregunta general: ' + q.general, q.cuanti && 'Pregunta cuantitativa: ' + q.cuanti, q.cuali && 'Pregunta cualitativa: ' + q.cuali, ...[1, 2, 3].map(i => q['esp' + i] && palabras(C['especifico' + i]) >= 3 ? `Pregunta específica ${i}: ${q['esp' + i]}` : '')]);
  add('Justificación', par(C.justificacion));
  add('Viabilidad', par(C.viabilidad));
  add('Deficiencias en el conocimiento', par(C.deficiencias));
  add('Inmersión inicial', [C.ambiente && 'Ambiente: ' + C.ambiente.trim(), C.informantes && 'Informantes clave: ' + C.informantes.trim(), ...par(C.notasCampo)]);
  add(e === 'cuali' ? 'Conceptos orientadores' : 'Marco teórico', [par(C.indiceMarco).join(' · '), par(C.conceptoCentral)]);
  if (e !== 'cuali' && al) add('Alcance de la investigación', [`El estudio tiene un alcance ${ALCANCES[al].nombre.toLowerCase()}.`, par(C.porqueAlcance)]);
  const h = T.hip || {};
  if (e === 'cuanti' && h.tipo) add('Hipótesis', h.tipo === 'ninguna' ? par(C.porqueSinHip) : [`Tipo: ${TIPOS_HIPOTESIS[h.tipo].split(':')[0].toLowerCase()}.`, h.hi && 'Hipótesis de investigación (Hi): ' + h.hi.trim(), h.h0 && 'Hipótesis nula (Ho): ' + h.h0.trim()]);
  if ((T.variables || []).some(v => v.nombre)) add('Variables', T.variables.filter(v => v.nombre).map(v => `${v.nombre.trim()}. Definición conceptual: ${String(v.conceptual || '').trim()} Definición operacional: ${String(v.operacional || '').trim()}`));
  const dis = T.elige.diseno, mu = T.elige.tipoMuestra;
  add('Método', [
    e && `Enfoque: ${ENFOQUES[e].nombre.toLowerCase()}. ${String(C.porqueEnfoque || '').trim()}`,
    dis && `Diseño: ${NOM_ELIGE['diseno:' + dis] || dis}. ${String(C.porqueDiseno || '').trim()}`,
    C.poblacion && (e === 'cuali' ? 'Participantes: ' : 'Población: ') + C.poblacion.trim(),
    (mu || C.tamanoMuestra) && `Muestra${mu ? ' ' + (NOM_ELIGE['tipoMuestra:' + mu] || mu).toLowerCase() : ''}. ${String(C.tamanoMuestra || '').trim()}`,
    C.muestraCuali && 'Muestra cualitativa: ' + C.muestraCuali.trim(),
  ]);
  ['cuanti', 'cuali'].forEach(k => {
    const I = (T.instr || {})[k]; if (!I || !I.tipo) return;
    const nom = (INSTRUMENTOS[k].find(([v]) => v === I.tipo) || [, I.tipo])[1];
    add(`Instrumento: ${nom}`, (I.items || []).filter(it => palabras(it.texto) >= 1).map((it, i) => `${i + 1}. ${it.texto.trim()}${it.variable ? ` (${k === 'cuali' ? 'tema' : 'mide'}: ${it.variable}${it.tipo ? '; respuesta: ' + it.tipo.toLowerCase() : ''})` : ''}`));
  });
  add(e === 'cuali' ? 'Consentimiento y ética' : 'Validez y confiabilidad', [par(C.validacion), par(C.etica)]);
  add('Aplicación del instrumento', par(C.aplicacion));
  add('Resultados', [par(C.resultadosDesc), par(C.resultadosInf), par(C.categorias)]);
  add('Integración de resultados', par(C.metainferencias));
  add('Rigor de la investigación', par(C.rigor));
  add('Discusión', par(C.discusion));
  add('Conclusiones', par(C.conclusiones));
  add('Limitaciones y recomendaciones', par(C.limitaciones));
  return S;
}
export function referencias(T) { return (T.refs || []).filter(refCompleta).map(refAPA); }
export function protocoloHTML(T, M, nombre) {
  const S = secciones(T), R = referencias(T);
  return `<h1 class="pr-doc-tit">${esc((T.campos || {}).temaAcotado || 'Protocolo de investigación')}</h1>
    <p class="pr-doc-autor">${esc(nombre || '')} · ${esc(M.nombre)} · ITES René Descartes</p>
    ${S.map(s => `<h2>${esc(s.titulo)}</h2>${s.parrafos.map(p => `<p>${md(p)}</p>`).join('')}`).join('') || '<p><em>Todavía no hay contenido.</em></p>'}
    ${R.length ? `<h2>Referencias</h2>${[...R].sort((a, b) => a.replace(/\*/g, '').localeCompare(b.replace(/\*/g, ''), 'es')).map(r => `<p class="pr-ref">${md(r)}</p>`).join('')}` : ''}`;
}
const slugArchivo = s => String(s || 'borrador').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '');
export async function wordProtocolo(T, M, nombre, { soloBlob = false } = {}) {
  const R = referencias(T);
  return descargarAPA({
    titulo: (T.campos || {}).temaAcotado || 'Protocolo de investigación',
    autor: nombre || '', programa: M.carrera, institucion: 'ITES René Descartes', curso: M.nombre, docente: 'Mtro. Jesús Rodríguez García',
    secciones: secciones(T),
    referencias: R.length ? R : ['Agrega aquí tus referencias en APA 7, en orden alfabético y con sangría francesa.'],
    archivo: `Protocolo_${slugArchivo(nombre)}`, soloBlob,
  });
}
