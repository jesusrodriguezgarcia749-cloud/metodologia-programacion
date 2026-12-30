// protocolo.js — «Mi protocolo»: el alumno construye su protocolo de investigación
// paso a paso, siguiendo la ruta de Sampieri del enfoque que elija.
// Se guarda en grupos/{grupo}/alumnos/{alumno}/investigacion/taller (el mismo
// documento que permiten las reglas para el trabajo de investigación del alumno).
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, doc, getDoc, getDocFromServer, setDoc, collection, getDocs, query, orderBy, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
import { MATERIA } from "./materia.js";
import { PERFIL } from "./perfil.js?v=2026123001";
import { ENFOQUES, PREGUNTAS_ENFOQUE, ALCANCES, BUSCADORES, INSTRUMENTOS, TIPOS_RESPUESTA, TIPOS_HIPOTESIS, EJ_HIPOTESIS, EJ_VARIABLE, EJ_ITEM, EJ_ITEM_CUALI, EJ_OBJETIVO, EJ_PREGUNTA, EJ_REF } from "./protocolo-datos.js?v=2026123001";
import { rutaDe, estadoPunto, estadoPaso, avance, vacio, oracionObjetivo, verbosPara, revisarVerbo, revisarPregunta, sugerirPregunta, refAPA, refCompleta, protocoloHTML, wordProtocolo, palabras, esc, md } from "./protocolo-motor.js?v=2026123001";

const db = getFirestore(initializeApp(firebaseConfig));
const AREA = MATERIA.area;
const SESSION_KEY = `${MATERIA.prefijo}_sesion_alumno`;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const slug = n => n.trim().toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
const lsGet = k => { try { return localStorage.getItem(k); } catch { return null; } };
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch { /* sin almacenamiento */ } };
const copia = o => JSON.parse(JSON.stringify(o));
const RUTA_F = { cuanti: 'cuantitativa', cuali: 'cualitativa', mixta: 'mixta' };
const ej = o => (o && (o[AREA] || o.programacion)) || '';

let sesion = null, T = null, paso = 0, punto = 0, timer = null, nube = true, ultimoError = null;

// ======================================================= acceso
async function cargarGrupos() {
  const s = $('#pr-grupo');
  try {
    const snap = await getDocs(query(collection(db, 'grupos'), orderBy('nombre')));
    s.innerHTML = '<option value="">Elige tu grupo</option>';
    snap.forEach(d => { const o = document.createElement('option'); o.value = d.id; o.textContent = d.data().nombre; s.appendChild(o); });
  } catch { s.innerHTML = '<option value="">No se pudieron cargar los grupos</option>'; }
}
$('#pr-form').addEventListener('submit', async e => {
  e.preventDefault();
  const err = $('#pr-error'); err.hidden = true;
  const grupoId = $('#pr-grupo').value, nombre = $('#pr-nombre').value.trim(), pin = $('#pr-pin').value.trim();
  if (!grupoId || !nombre || !pin) { err.textContent = 'Completa grupo, nombre y PIN.'; err.hidden = false; return; }
  try {
    const alumnoId = slug(nombre);
    const snap = await getDoc(doc(db, 'grupos', grupoId, 'alumnos', alumnoId));
    if (!snap.exists() || String(snap.data().pin) !== pin) { err.textContent = 'No encontramos ese nombre y PIN en el grupo elegido. Revisa con tu maestro.'; err.hidden = false; return; }
    sesion = { grupoId, alumnoId, nombre: snap.data().nombre, pin };
    try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(sesion)); } catch { /* */ }
    entrar();
  } catch (e2) { err.textContent = 'No se pudo entrar: ' + (e2.message || e2); err.hidden = false; }
});
$('#pr-invitado').addEventListener('click', () => { sesion = { anon: true, nombre: '' }; entrar(); });
$('#pr-salir').addEventListener('click', async () => { await guardarYa(); try { sessionStorage.removeItem(SESSION_KEY); } catch { /* */ } location.reload(); });

const claveLocal = () => sesion.anon ? `proto_${MATERIA.id}_invitado` : `proto_${MATERIA.id}_${sesion.grupoId}_${sesion.alumnoId}`;
const docRef = () => doc(db, 'grupos', sesion.grupoId, 'alumnos', sesion.alumnoId, 'investigacion', 'taller');

async function entrar() {
  $('#pr-acceso').hidden = true; $('#pr-app').hidden = false;
  $('#pr-quien').textContent = sesion.anon ? 'Modo de prueba (no se guarda en tu cuenta)' : sesion.nombre;
  let local = null; try { local = JSON.parse(lsGet(claveLocal()) || 'null'); } catch { local = null; }
  let remoto = null;
  if (!sesion.anon) {
    try { const s = await getDoc(docRef()); if (s.exists()) remoto = s.data().datos || null; } catch { nube = false; }
  }
  const t = x => (x && x._t) || 0;
  T = Object.assign(vacio(), (t(local) >= t(remoto) ? local : remoto) || {});
  estado(sesion.anon ? 'Se guarda solo en este dispositivo' : 'Tu avance se guarda en tu cuenta');
  const R = ruta();
  paso = Math.min(T.pos?.paso ?? 0, R.length - 1);
  if (!accesible(paso)) paso = primerPendiente();
  punto = Math.max(0, Math.min(T.pos?.punto ?? 0, R[paso].puntos.length - 1));
  pintarTodo();
}
(function auto() {
  cargarGrupos();
  try { const s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); if (s && s.grupoId && s.pin) { sesion = s; entrar(); } } catch { /* */ }
})();

// ======================================================= guardado
function estado(t, clase = '') { const e = $('#pr-estado'); e.textContent = t; e.className = 'pr-estado ' + clase; }
function cambio() {
  T._t = Date.now(); T.pos = { paso, punto };
  lsSet(claveLocal(), JSON.stringify(T));
  estado('Cambios sin subir…');
  clearTimeout(timer); timer = setTimeout(guardarYa, 4000);
}
async function guardarYa() {
  clearTimeout(timer); timer = null;
  if (!T) return;
  if (sesion.anon) { estado('Guardado en este dispositivo ✓', 'ok'); return; }
  try {
    const R = ruta(), a = avance(T, R, MATERIA);
    await setDoc(docRef(), {
      pinVerificado: sesion.pin, nombre: sesion.nombre, tipo: 'protocolo', datos: copia(T),
      pregunta: (T.preguntas && T.preguntas.general) || '', paradigma: T.enfoque || '',
      avance: a, actualizado: serverTimestamp(),
    });
    nube = true; estado('Guardado en tu cuenta ✓', 'ok');
  } catch (e) { nube = false; ultimoError = e; estado('Guardado solo en este dispositivo. No se pudo subir a tu cuenta.', 'mal'); }
}
async function guardarComprobado(btn, m) {
  const txt0 = btn.textContent;
  btn.disabled = true; btn.textContent = 'Guardando…'; m.className = 'pr-save-msg'; m.textContent = '';
  try {
    if (sesion.anon) { await guardarYa(); m.textContent = '✓ Guardado en este dispositivo. Para que tu maestro lo vea, entra con tu nombre y PIN.'; m.classList.add('ok'); return; }
    ultimoError = null; T._t = Date.now(); lsSet(claveLocal(), JSON.stringify(T)); await guardarYa();
    if (!nube) throw ultimoError || new Error('sin conexión');
    const sn = await getDocFromServer(docRef());
    const R = sn.exists() ? (sn.data().datos || {}) : {};
    if ((R._t || 0) !== T._t) throw new Error('El servidor todavía no tiene tu última versión.');
    const pend = estadoPunto(T, puntoActual(), MATERIA).falta;
    m.innerHTML = `✓ Guardado en tu cuenta y comprobado a las ${new Date().toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' }).replace(/\.$/, '')}. Tu maestro ya lo puede ver.`
      + (pend.length ? `<br><span class="pr-falta-inline">En este punto todavía te falta: ${pend.map(esc).join('; ')}.</span>` : '');
    m.classList.add('ok');
  } catch (e) {
    const code = (e && e.code) || '';
    m.textContent = code === 'permission-denied' ? '⚠️ No se pudo guardar: tu sesión ya no es válida. Toca «Salir», vuelve a entrar con tu nombre y PIN y guarda otra vez. Lo que escribiste sigue en este dispositivo.'
      : !navigator.onLine || code === 'unavailable' ? '⚠️ Sin internet: lo que escribiste sigue en este dispositivo. Cuando regrese la señal, toca «Guardar» otra vez.'
      : `⚠️ No se pudo comprobar el guardado (${e.message || code || 'error'}). Toca «Guardar» otra vez; si sigue, avísale a tu maestro.`;
    m.classList.add('mal');
  } finally { btn.disabled = false; btn.textContent = txt0; }
}
window.addEventListener('beforeunload', () => { if (timer) guardarYa(); });
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && timer) guardarYa(); });

// ======================================================= navegación
const ruta = () => rutaDe(T, MATERIA);
const puntoActual = () => ruta()[paso].puntos[punto];
function accesible(i) {
  const R = ruta();
  for (let k = 0; k < i; k++) if (!estadoPaso(T, R[k], MATERIA).completo) return false;
  return true;
}
function primerPendiente() { const R = ruta(); const i = R.findIndex(p => !estadoPaso(T, p, MATERIA).completo); return i < 0 ? R.length - 1 : i; }
function irPaso(i, p = 0) {
  if (!accesible(i)) return;
  paso = i; punto = p; T.pos = { paso, punto }; lsSet(claveLocal(), JSON.stringify(T));
  pintarTodo(); window.scrollTo({ top: $('#pr-app').offsetTop - 70, behavior: 'smooth' });
}

// ======================================================= pintar
function pintarTodo() { pintarRuta(); pintarPaso(); pintarResumen(); }

function pintarRuta() {
  const R = ruta(), a = avance(T, R, MATERIA);
  $('#pr-avance').innerHTML = `<div class="pr-avance-txt"><strong>${T.enfoque ? 'Ruta ' + RUTA_F[T.enfoque] : 'Elige tu enfoque para ver tu ruta completa'}</strong>
    <span>Vas en: ${esc(etiquetaPaso(R[paso]))} · ${a.hechos} de ${a.total} puntos (${a.pct} %)</span></div>
    <div class="pr-barra"><span style="width:${a.pct}%"></span></div>`;
  $('#pr-ruta').innerHTML = R.map((p, i) => {
    const st = estadoPaso(T, p, MATERIA), cls = i === paso ? 'actual' : st.completo ? 'hecho' : accesible(i) ? 'abierto' : 'cerrado';
    return `<button type="button" class="pr-chip ${cls}" data-paso="${i}" ${cls === 'cerrado' ? 'disabled' : ''} title="${esc(etiquetaPaso(p))}">
      <span class="pr-chip-n">${st.completo ? '✓' : p.num ?? (p.tipoPaso === 'cierre' ? '★' : '·')}</span><span class="pr-chip-t">${esc(p.titulo)}</span></button>`;
  }).join('') + (T.enfoque ? '' : '<span class="pr-chip fantasma">Tu ruta aparecerá cuando elijas tu enfoque</span>');
  $$('#pr-ruta [data-paso]').forEach(b => b.onclick = () => irPaso(+b.dataset.paso));
}
const etiquetaPaso = p => (p.num ? `Paso ${p.num}. ` : '') + p.titulo;

function aportaHTML(P) {
  const ids = (PERFIL.aportes || {})[P.id] || [];
  const caps = ids.map(id => (PERFIL.capacidades.find(c => c[0] === id) || [])[1]).filter(Boolean);
  return caps.length ? `<p class="pr-aporta"><strong>Este paso aporta a tu perfil de egreso:</strong> ${caps.map(esc).join(' ')}</p>` : '';
}
function ideasHTML() {
  return `<div class="pr-ideas"><p>¿No sabes por dónde empezar? Ideas de temas para tu carrera:</p><ul>${(PERFIL.ideas || []).map(([t]) => `<li>${esc(t)}</li>`).join('')}</ul></div>`;
}
function repasoHTML() {
  const R = ruta(), previos = R.slice(0, paso).filter(p => p.tipoPaso !== 'cierre');
  if (!previos.length) return '';
  return `<div class="pr-repaso"><p class="pr-repaso-t">Repaso: así vas</p><ol>${previos.map(p => `<li><span>✓</span> ${esc(etiquetaPaso(p))}</li>`).join('')}<li class="ahora"><span>▶</span> ${esc(etiquetaPaso(R[paso]))} <em>(aquí estás)</em></li></ol></div>`;
}

function pintarPaso() {
  const R = ruta(), P = R[paso];
  if (P.tipoPaso === 'cierre') return pintarCierre();
  const pts = P.puntos;
  $('#pr-paso').innerHTML = `
    <p class="eyebrow">${esc(P.num ? 'Paso ' + P.num : 'Decisión')}${T.enfoque ? ' · Ruta ' + RUTA_F[T.enfoque] : ''}</p>
    <h2>${esc(P.titulo)}</h2>
    <p class="pr-intro">${md(P.intro)}</p>
    ${aportaHTML(P)}
    ${punto === 0 ? repasoHTML() : ''}
    <div class="pr-puntos" role="tablist">${pts.map((x, i) => { const st = estadoPunto(T, x, MATERIA); return `<button type="button" class="pr-pt ${i === punto ? 'on' : ''} ${st.completo ? 'ok' : ''}" data-pt="${i}"><span>${st.completo ? '✓' : i + 1}</span>${esc(x.titulo)}<small>${x.tipo === 'ubica' ? 'Para ubicarte' : 'Construyes'}</small></button>`; }).join('')}</div>
    <article class="pr-punto" id="pr-punto"></article>
    <div class="pr-nav">
      <button type="button" class="btn pr-btn-sec" id="pr-ant">← Anterior</button>
      <div class="pr-guardar"><button type="button" class="btn btn-primary" id="pr-guardar">Guardar</button><p class="pr-save-msg" id="pr-save-msg" aria-live="polite"></p></div>
      <button type="button" class="btn pr-btn-sec" id="pr-sig">Siguiente →</button>
    </div>`;
  $$('#pr-paso [data-pt]').forEach(b => b.onclick = () => { punto = +b.dataset.pt; T.pos = { paso, punto }; pintarPaso(); });
  $('#pr-guardar').onclick = () => guardarComprobado($('#pr-guardar'), $('#pr-save-msg'));
  $('#pr-ant').onclick = () => { if (punto > 0) { punto--; pintarPaso(); } else if (paso > 0) irPaso(paso - 1, ruta()[paso - 1].puntos.length - 1); };
  $('#pr-sig').onclick = siguiente;
  $('#pr-ant').disabled = paso === 0 && punto === 0;
  pintarPunto();
}

function siguiente() {
  const R = ruta(), P = R[paso];
  if (punto < P.puntos.length - 1) { punto++; T.pos = { paso, punto }; pintarPaso(); window.scrollTo({ top: $('#pr-paso').offsetTop - 70, behavior: 'smooth' }); return; }
  const st = estadoPaso(T, P, MATERIA);
  if (!st.completo) {
    const faltan = P.puntos.map((x, i) => [i, x, estadoPunto(T, x, MATERIA)]).filter(([, , s]) => !s.completo);
    $('#pr-save-msg').className = 'pr-save-msg mal';
    $('#pr-save-msg').innerHTML = `Para pasar al siguiente paso te falta terminar: ${faltan.map(([i, x]) => `<button type="button" class="pr-link" data-ir="${i}">${esc(x.titulo)}</button>`).join(', ')}.`;
    $$('#pr-save-msg [data-ir]').forEach(b => b.onclick = () => { punto = +b.dataset.ir; pintarPaso(); });
    return;
  }
  guardarYa();
  irPaso(paso + 1);
}

function pintarPunto() {
  const x = puntoActual(), c = $('#pr-punto');
  let h = `<h3>${esc(x.titulo)}</h3><div class="pr-explica">${md(x.explica)}</div>`;
  if (x.check) h += checkHTML(x);
  if (x.tipo === 'enfoque') h += enfoqueHTML(x);
  if (x.tipo === 'alcanceTentativo' || x.tipo === 'alcanceFinal') h += alcanceHTML(x);
  if (x.tipo === 'objetivo') h += objetivoHTML(x);
  if (x.tipo === 'pregunta') h += preguntaHTML(x);
  if (x.tipo === 'referencias') h += refsHTML(x);
  if (x.tipo === 'hipotesis') h += hipotesisHTML(x);
  if (x.tipo === 'variables') h += variablesHTML(x);
  if (x.tipo === 'items') h += itemsHTML(x);
  if (x.elige) h += eligeHTML(x);
  if (x.id === 'idea-tema') h += ideasHTML();
  if (x.campos) h += x.campos.map(cp => campoHTML(cp)).join('');
  h += `<div class="pr-falta" id="pr-falta"></div>`;
  c.innerHTML = h;
  enlazarPunto(x);
  refrescar();
}

// ---- piezas de interfaz
const campoHTML = (cp, valor) => {
  const v = valor !== undefined ? valor : (T.campos[cp.id] || '');
  const larga = cp.largo || cp.min >= 10;
  return `<div class="pr-campo"><label for="c-${cp.id}">${esc(cp.etq)}${cp.min ? '' : ' <span class="pr-opc">(opcional)</span>'}</label>
    ${larga ? `<textarea id="c-${cp.id}" data-campo="${cp.id}" rows="${cp.min >= 35 ? 6 : 4}">${esc(v)}</textarea>` : `<input id="c-${cp.id}" data-campo="${cp.id}" value="${esc(v)}" autocomplete="off">`}
    <div class="pr-campo-pie"><span class="pr-cuenta" data-cuenta="${cp.id}" data-min="${cp.min}"></span></div>
    ${cp.ej ? `<p class="pr-ej"><span>Ejemplo guía (otro caso, no lo copies):</span> ${esc(ej(cp.ej)).replace(/\n/g, '<br>')}</p>` : ''}</div>`;
};
function checkHTML(x) {
  const r = T.checks[x.id];
  return `<div class="pr-check"><p class="pr-check-q">Comprueba: ${esc(x.check.q)}</p><div class="pr-check-ops">${x.check.ops.map((o, i) => `<button type="button" class="pr-op ${r === true && i === x.check.ok ? 'bien' : ''}" data-op="${i}">${esc(o)}</button>`).join('')}</div>
    <p class="pr-check-r" id="pr-check-r">${r === true ? '✓ ¡Correcto! ' + esc(x.check.porque) : ''}</p></div>`;
}
function enfoqueHTML(x) {
  const resp = T.enfoqueResp || [];
  const cuenta = { cuanti: 0, cuali: 0, mixta: 0 }; resp.forEach(k => { if (k) cuenta[k]++; });
  const listo = resp.filter(Boolean).length === PREGUNTAS_ENFOQUE.length;
  const sug = listo ? Object.entries(cuenta).sort((a, b) => b[1] - a[1])[0][0] : '';
  return `<div class="pr-cuest">${PREGUNTAS_ENFOQUE.map((q, i) => `<fieldset><legend>${i + 1}. ${esc(q.q)}</legend>${q.ops.map(([k, t]) => `<label class="pr-radio"><input type="radio" name="enf-${i}" value="${k}" data-enfq="${i}" ${resp[i] === k ? 'checked' : ''}> ${esc(t)}</label>`).join('')}</fieldset>`).join('')}</div>
    ${listo ? `<p class="pr-sug">La plataforma te sugiere el enfoque <strong>${ENFOQUES[sug].nombre.toLowerCase()}</strong>. Tú decides:</p>` : '<p class="pr-sug">Contesta las cinco preguntas para ver la sugerencia.</p>'}
    <div class="pr-cartas">${Object.entries(ENFOQUES).map(([k, e]) => `<button type="button" class="pr-carta ${T.enfoque === k ? 'on' : ''} ${sug === k ? 'sug' : ''}" data-enfoque="${k}" style="--c:${e.color}"><strong>${e.nombre}${sug === k ? ' · sugerido' : ''}</strong><span>${esc(e.desc)}</span></button>`).join('')}</div>
    <div class="pr-aviso" id="pr-cambio-enfoque" hidden></div>
    ${campoHTML(x.campo)}`;
}
function alcanceHTML(x) {
  const final = x.tipo === 'alcanceFinal', sel = final ? (T.alcance || T.alcanceT) : T.alcanceT;
  let extra = '';
  if (final) {
    const g = oracionObjetivo(T.objetivo || {});
    extra = `<div class="pr-recuerda"><p><strong>Tu objetivo general:</strong> ${esc(g) || '<em>todavía no lo escribes</em>'}</p><p id="pr-coherencia"></p></div>`;
  }
  return `${extra}<p class="pr-sug">${final ? 'Elige tu alcance definitivo' : 'Termina la frase: «Con mi investigación quiero…»'}</p>
    <div class="pr-cartas">${Object.entries(ALCANCES).map(([k, a]) => `<button type="button" class="pr-carta ${sel === k ? 'on' : ''}" data-alcance="${k}" data-final="${final ? 1 : 0}"><strong>${a.nombre}</strong><span>${esc(a.corto)}. ${esc(a.desc)}</span><em>Verbos: ${a.verbos.join(', ')}</em></button>`).join('')}</div>
    ${final ? campoHTML({ id: 'porqueAlcance', etq: '¿Por qué es ese tu alcance?', min: 15, ej: { programacion: 'Es correlacional porque quiero saber si la capacitación se relaciona con el uso de contraseñas seguras, y ya hay estudios que describen esos hábitos.', gastronomia: 'Es descriptivo porque quiero saber cuánto y qué se desperdicia; todavía no busco las causas.' } }) : ''}`;
}
function objetivoHTML(x) {
  const o = T.objetivo || {}, e = ej(EJ_OBJETIVO);
  const fila = (k, etq, ph, opc) => `<div class="pr-pieza"><label for="o-${k}">${etq}${opc ? ' <span class="pr-opc">(opcional)</span>' : ''}</label><input id="o-${k}" data-obj="${k}" value="${esc(o[k] || '')}" placeholder="${esc(ph)}" autocomplete="off"></div>`;
  const verbos = x.mixta ? verbosPara(T, false) : verbosPara(T, !!x.cuali);
  const selVerbo = (k, lista, etq) => `<div class="pr-pieza"><label for="o-${k}">${etq}</label><input id="o-${k}" data-obj="${k}" value="${esc(o[k] || '')}" list="lv-${k}" placeholder="Elige o escribe un verbo" autocomplete="off"><datalist id="lv-${k}">${lista.map(v => `<option value="${esc(v)}">`).join('')}</datalist>
    <div class="pr-verbos">${lista.map(v => `<button type="button" class="pr-verbo" data-verbo="${esc(v)}" data-k="${k}">${esc(v)}</button>`).join('')}</div><p class="pr-aviso-v" data-avisov="${k}"></p></div>`;
  const sinAlcance = !x.cuali && !T.alcanceT ? '<p class="pr-aviso">Primero elige tu alcance tentativo en el punto anterior, para que te salgan los verbos correctos.</p>' : '';
  return `${sinAlcance}<div class="pr-armador">
    ${selVerbo('verbo', verbos, x.mixta ? 'Uno. Verbo de la parte cuantitativa' : 'Uno. Verbo en infinitivo')}
    ${fila('que', x.mixta ? 'Dos. ¿Qué vas a medir?' : 'Dos. ¿Qué? (el fenómeno o las variables)', e.que)}
    ${x.mixta ? selVerbo('verbo2', verbosPara(T, true), 'Tres. Verbo de la parte cualitativa') + fila('que2', 'Cuatro. ¿Qué vas a comprender?', 'cómo viven ese fenómeno') : ''}
    ${fila('quienes', x.mixta ? 'Cinco. ¿En quiénes?' : 'Tres. ¿En quiénes?', e.quienes)}
    ${fila('donde', x.mixta ? 'Seis. ¿Dónde?' : 'Cuatro. ¿Dónde?', e.donde)}
    ${fila('cuando', x.mixta ? 'Siete. ¿Cuándo?' : 'Cinco. ¿Cuándo?', e.cuando)}
    ${fila('para', x.mixta ? 'Ocho. ¿Para qué?' : 'Seis. ¿Para qué?', e.para, true)}
  </div>
  <div class="pr-oracion"><p class="pr-oracion-t">Así queda tu objetivo general:</p><p id="pr-oracion"></p></div>
  <p class="pr-ej"><span>Ejemplo guía (otro caso, no lo copies):</span> ${esc(oracionObjetivo(e))}</p>`;
}
function preguntaHTML(x) {
  const q = T.preguntas || {}, e = ej(EJ_PREGUNTA);
  const esp = [T.campos.especifico1, T.campos.especifico2, T.campos.especifico3].filter(s => palabras(s) >= 3);
  const g = oracionObjetivo(T.objetivo || {});
  const fila = (k, etq, ejemplo, recuerda) => `<div class="pr-campo"><label for="q-${k}">${etq}</label>${recuerda ? `<p class="pr-de">De tu objetivo: «${esc(recuerda)}»</p>` : ''}
    <input id="q-${k}" data-preg="${k}" value="${esc(q[k] || '')}" autocomplete="off" placeholder="¿…?"><p class="pr-rev" data-rev="${k}"></p>
    ${ejemplo ? `<p class="pr-ej"><span>Ejemplo guía (otro caso):</span> ${esc(ejemplo)}</p>` : ''}</div>`;
  let h = `<button type="button" class="btn btn-small pr-btn-sec" id="pr-sugerir">Sugerirme una pregunta a partir de mi objetivo</button>`;
  h += fila('general', 'Pregunta general', e.general, g);
  if (x.mixta) { h += fila('cuanti', 'Pregunta cuantitativa', e.cuanti); h += fila('cuali', 'Pregunta cualitativa', e.cuali); }
  else esp.forEach((s, i) => { h += fila('esp' + (i + 1), `Pregunta específica ${['uno', 'dos', 'tres'][i]}`, '', s); });
  if (!x.mixta && !esp.length) h += '<p class="pr-aviso">Escribe primero tus objetivos específicos para que aparezcan aquí sus preguntas.</p>';
  return h;
}
function refsHTML(x) {
  const L = T.refs.length ? T.refs : [{}];
  const e = ej(EJ_REF);
  return `<p class="pr-buscadores">Busca en: ${BUSCADORES.map(([n, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(n)}</a>`).join(' · ')}</p>
    <div class="pr-lista">${L.map((r, i) => `<div class="pr-fila-ref"><p class="pr-fila-n">Fuente ${i + 1}</p>
      <div class="pr-grid2">
        <label>Autor o autores (Apellido, Inicial.)<input data-ref="${i}" data-k="autor" value="${esc(r.autor || '')}" placeholder="${esc(e.autor)}"></label>
        <label>Año<input data-ref="${i}" data-k="anio" value="${esc(r.anio || '')}" placeholder="${esc(e.anio)}" inputmode="numeric"></label>
        <label class="ancho">Título<input data-ref="${i}" data-k="titulo" value="${esc(r.titulo || '')}" placeholder="${esc(e.titulo)}"></label>
        <label>Revista, editorial u organismo<input data-ref="${i}" data-k="fuente" value="${esc(r.fuente || '')}" placeholder="${esc(e.fuente)}"></label>
        <label>Enlace (si es en línea)<input data-ref="${i}" data-k="url" value="${esc(r.url || '')}" placeholder="https://…"></label>
      </div><p class="pr-apa" data-apa="${i}"></p>${L.length > 1 ? `<button type="button" class="pr-quitar" data-quitar-ref="${i}">Quitar esta fuente</button>` : ''}</div>`).join('')}</div>
    <button type="button" class="btn btn-small pr-btn-sec" id="pr-mas-ref">+ Agregar otra fuente</button>
    <p class="pr-ej"><span>Ejemplo guía:</span> ${md(refAPA(e))}</p>`;
}
function hipotesisHTML() {
  const h = T.hip || {}, e = ej(EJ_HIPOTESIS), al = T.alcance || T.alcanceT;
  const sug = { exploratorio: 'ninguna', descriptivo: 'descriptiva', correlacional: 'correlacional', explicativo: 'causal' }[al];
  return `${al ? `<p class="pr-sug">Tu alcance es <strong>${ALCANCES[al].nombre.toLowerCase()}</strong>. ${al === 'exploratorio' ? 'Los estudios exploratorios no llevan hipótesis.' : 'Te sugerimos el tipo marcado.'}</p>` : ''}
    <div class="pr-cartas pr-cartas-chicas">${Object.entries(TIPOS_HIPOTESIS).map(([k, t]) => `<button type="button" class="pr-carta ${h.tipo === k ? 'on' : ''} ${sug === k ? 'sug' : ''}" data-hip="${k}"><strong>${esc(t.split(':')[0])}${sug === k ? ' · sugerido' : ''}</strong><span>${esc(t.split(':')[1] || '')}</span></button>`).join('')}</div>
    ${h.tipo === 'ninguna' ? campoHTML({ id: 'porqueSinHip', etq: '¿Por qué tu estudio no lleva hipótesis?', min: 10, ej: { programacion: 'Mi estudio es exploratorio: casi no hay información del tema en Campeche.', gastronomia: 'Mi estudio es exploratorio: no encontré datos previos de restaurantes locales.' } })
      : h.tipo ? `<div class="pr-campo"><label for="h-hi">Hipótesis de investigación</label><textarea id="h-hi" data-hipk="hi" rows="3">${esc(h.hi || '')}</textarea><p class="pr-ej"><span>Ejemplo guía:</span> ${esc(e.hi)}</p></div>
        <div class="pr-campo"><label for="h-h0">Hipótesis nula (lo contrario)</label><textarea id="h-h0" data-hipk="h0" rows="3">${esc(h.h0 || '')}</textarea><p class="pr-ej"><span>Ejemplo guía:</span> ${esc(e.h0)}</p></div>` : ''}`;
}
function variablesHTML() {
  const L = T.variables.length ? T.variables : [{}], e = ej(EJ_VARIABLE);
  return `<div class="pr-lista">${L.map((v, i) => `<div class="pr-fila-ref"><p class="pr-fila-n">Variable ${i + 1}</p>
    <label>Nombre de la variable<input data-var="${i}" data-k="nombre" value="${esc(v.nombre || '')}" placeholder="${esc(e.nombre)}"></label>
    <label>Definición conceptual (qué es)<textarea data-var="${i}" data-k="conceptual" rows="2" placeholder="${esc(e.conceptual)}">${esc(v.conceptual || '')}</textarea></label>
    <label>Definición operacional (cómo la vas a medir)<textarea data-var="${i}" data-k="operacional" rows="2" placeholder="${esc(e.operacional)}">${esc(v.operacional || '')}</textarea></label>
    ${L.length > 1 ? `<button type="button" class="pr-quitar" data-quitar-var="${i}">Quitar esta variable</button>` : ''}</div>`).join('')}</div>
    <button type="button" class="btn btn-small pr-btn-sec" id="pr-mas-var">+ Agregar otra variable</button>
    <p class="pr-ej"><span>Ejemplo guía (otro caso):</span> <strong>${esc(e.nombre)}.</strong> Conceptual: ${esc(e.conceptual)} Operacional: ${esc(e.operacional)}</p>`;
}
function itemsHTML(x) {
  const k = x.cuali ? 'cuali' : 'cuanti', I = T.instr[k] || { tipo: '', items: [] }, L = I.items.length ? I.items : [{}];
  const e = ej(x.cuali ? EJ_ITEM_CUALI : EJ_ITEM);
  const vars = T.variables.map(v => v.nombre).filter(Boolean);
  return `<div class="pr-campo"><label for="i-tipo">Tu instrumento</label><select id="i-tipo" data-itipo="${k}"><option value="">Elige</option>${INSTRUMENTOS[k].map(([v, t]) => `<option value="${v}" ${I.tipo === v ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
    <ol class="pr-items">${L.map((it, i) => `<li><input data-item="${i}" data-ik="${k}" data-k="texto" value="${esc(it.texto || '')}" placeholder="${i === 0 ? esc(e.texto) : (x.cuali ? 'Pregunta abierta o aspecto a observar' : 'Pregunta o ítem')}">
      <div class="pr-item-meta">${!x.cuali && vars.length ? `<select data-item="${i}" data-ik="${k}" data-k="variable"><option value="">¿Qué variable mide?</option>${vars.map(v => `<option ${it.variable === v ? 'selected' : ''}>${esc(v)}</option>`).join('')}</select>`
        : `<input data-item="${i}" data-ik="${k}" data-k="variable" value="${esc(it.variable || '')}" placeholder="${x.cuali ? 'Tema o categoría' : '¿Qué mide?'}">`}
      ${x.cuali ? '' : `<select data-item="${i}" data-ik="${k}" data-k="tipo"><option value="">Tipo de respuesta</option>${TIPOS_RESPUESTA.map(t => `<option ${it.tipo === t ? 'selected' : ''}>${t}</option>`).join('')}</select>`}
      ${L.length > 1 ? `<button type="button" class="pr-quitar" data-quitar-item="${i}" data-ik="${k}" aria-label="Quitar">✕</button>` : ''}</div></li>`).join('')}</ol>
    <button type="button" class="btn btn-small pr-btn-sec" id="pr-mas-item" data-ik="${k}">+ Agregar otra pregunta</button>
    <p class="pr-ej"><span>Ejemplo guía (otro caso):</span> «${esc(e.texto)}» · mide: ${esc(e.variable)} · ${esc(e.tipo)}</p>`;
}
function eligeHTML(x) {
  const v = T.elige[x.elige.id];
  return `<div class="pr-cartas pr-cartas-chicas">${x.elige.ops.map(([k, t, d]) => `<button type="button" class="pr-carta ${v === k ? 'on' : ''}" data-elige="${x.elige.id}" data-v="${k}"><strong>${esc(t)}</strong><span>${esc(d)}</span></button>`).join('')}</div>`;
}

// ---- eventos del punto
function enlazarPunto(x) {
  const c = $('#pr-punto');
  c.oninput = e => {
    const t = e.target;
    if (t.dataset.campo) T.campos[t.dataset.campo] = t.value;
    else if (t.dataset.obj) T.objetivo[t.dataset.obj] = t.value;
    else if (t.dataset.preg) T.preguntas[t.dataset.preg] = t.value;
    else if (t.dataset.ref) { (T.refs[+t.dataset.ref] ||= {})[t.dataset.k] = t.value; }
    else if (t.dataset.var) { (T.variables[+t.dataset.var] ||= {})[t.dataset.k] = t.value; }
    else if (t.dataset.hipk) T.hip[t.dataset.hipk] = t.value;
    else if (t.dataset.item) { const I = (T.instr[t.dataset.ik] ||= { tipo: '', items: [] }); (I.items[+t.dataset.item] ||= {})[t.dataset.k] = t.value; }
    else if (t.dataset.itipo) { (T.instr[t.dataset.itipo] ||= { tipo: '', items: [] }).tipo = t.value; }
    else if (t.dataset.enfq !== undefined) { T.enfoqueResp[+t.dataset.enfq] = t.value; cambio(); pintarPunto(); return; }
    else return;
    cambio(); refrescar();
  };
  c.onchange = c.oninput;
  c.onclick = e => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.op !== undefined) {
      const i = +b.dataset.op, ok = i === x.check.ok;
      $$('.pr-op', c).forEach(o => o.classList.remove('bien', 'mal')); b.classList.add(ok ? 'bien' : 'mal');
      $('#pr-check-r').textContent = ok ? '✓ ¡Correcto! ' + x.check.porque : 'Todavía no. Vuelve a leer la explicación y prueba otra opción.';
      if (ok) { T.checks[x.id] = true; cambio(); refrescar(); pintarChipsPuntos(); }
      return;
    }
    if (b.dataset.enfoque) return elegirEnfoque(b.dataset.enfoque);
    if (b.dataset.alcance) { if (b.dataset.final === '1') T.alcance = b.dataset.alcance; else T.alcanceT = b.dataset.alcance; cambio(); pintarPunto(); return; }
    if (b.dataset.verbo) { T.objetivo[b.dataset.k] = b.dataset.verbo; $('#o-' + b.dataset.k).value = b.dataset.verbo; cambio(); refrescar(); return; }
    if (b.dataset.hip) { T.hip.tipo = b.dataset.hip; cambio(); pintarPunto(); return; }
    if (b.dataset.elige) { T.elige[b.dataset.elige] = b.dataset.v; cambio(); pintarPunto(); return; }
    if (b.id === 'pr-mas-ref') { if (!T.refs.length) T.refs.push({}); T.refs.push({}); cambio(); pintarPunto(); return; }
    if (b.dataset.quitarRef !== undefined) { T.refs.splice(+b.dataset.quitarRef, 1); cambio(); pintarPunto(); return; }
    if (b.id === 'pr-mas-var') { if (!T.variables.length) T.variables.push({}); T.variables.push({}); cambio(); pintarPunto(); return; }
    if (b.dataset.quitarVar !== undefined) { T.variables.splice(+b.dataset.quitarVar, 1); cambio(); pintarPunto(); return; }
    if (b.id === 'pr-mas-item') { const I = (T.instr[b.dataset.ik] ||= { tipo: '', items: [] }); if (!I.items.length) I.items.push({}); I.items.push({}); cambio(); pintarPunto(); return; }
    if (b.dataset.quitarItem !== undefined) { T.instr[b.dataset.ik].items.splice(+b.dataset.quitarItem, 1); cambio(); pintarPunto(); return; }
    if (b.id === 'pr-sugerir') {
      const s = sugerirPregunta(T.objetivo || {}, T.enfoque);
      if (!s) { $('#pr-falta').innerHTML = '<p class="pr-aviso">Primero arma tu objetivo general.</p>'; return; }
      T.preguntas.general = s; $('#q-general').value = s; cambio(); refrescar();
      $('#q-general').focus(); return;
    }
  };
}
function elegirEnfoque(k) {
  if (T.enfoque && T.enfoque !== k) {
    const a = $('#pr-cambio-enfoque'); a.hidden = false;
    a.innerHTML = `Vas a cambiar de la ruta <strong>${RUTA_F[T.enfoque]}</strong> a la <strong>${RUTA_F[k]}</strong>. Lo que ya escribiste se conserva, pero tu ruta de pasos cambia. <button type="button" class="btn btn-small btn-primary" id="pr-si-cambio">Sí, cambiar</button> <button type="button" class="btn btn-small pr-btn-sec" id="pr-no-cambio">No</button>`;
    $('#pr-si-cambio').onclick = () => { T.enfoque = k; cambio(); pintarTodo(); };
    $('#pr-no-cambio').onclick = () => { a.hidden = true; };
    return;
  }
  T.enfoque = k; cambio(); pintarTodo();
}

// Actualiza contadores, avisos y el estado de completo sin volver a pintar (para no perder el cursor).
function refrescar() {
  const x = puntoActual();
  $$('[data-cuenta]').forEach(s => { const n = palabras(T.campos[s.dataset.cuenta]), m = +s.dataset.min; s.textContent = m ? `${n} palabras · mínimo ${m}` : `${n} palabras`; s.className = 'pr-cuenta ' + (m && n >= m ? 'ok' : ''); });
  if (x.tipo === 'objetivo') {
    $('#pr-oracion').textContent = oracionObjetivo(T.objetivo) || 'Llena las piezas y aquí verás tu objetivo armado.';
    ['verbo', 'verbo2'].forEach(k => { const el = $(`[data-avisov="${k}"]`); if (!el) return; const r = revisarVerbo(T.objetivo[k], T, k === 'verbo2' || !!x.cuali); el.textContent = r ? r.texto : ''; el.className = 'pr-aviso-v ' + (r ? r.nivel : ''); });
  }
  if (x.tipo === 'pregunta') $$('[data-rev]').forEach(el => { const k = el.dataset.rev, r = revisarPregunta(T.preguntas[k], k === 'cuali' || (T.enfoque === 'cuali'), k === 'cuanti'); el.innerHTML = r.map(z => `<span class="${z.ok ? 'ok' : 'mal'}">${z.ok ? '✓' : '✗'} ${esc(z.t)}</span>`).join(''); });
  if (x.tipo === 'referencias') $$('[data-apa]').forEach(el => { const r = T.refs[+el.dataset.apa] || {}; el.innerHTML = refCompleta(r) ? `<span class="ok">✓ Así queda en APA:</span> ${md(refAPA(r))}` : '<span class="pr-gris">Llena autor, año, título y fuente para ver tu referencia en APA.</span>'; });
  if (x.tipo === 'alcanceFinal') { const el = $('#pr-coherencia'), al = T.alcance || T.alcanceT, v = (T.objetivo.verbo || '').trim().toLowerCase(); if (el) el.innerHTML = !al || !v ? '' : ALCANCES[al].verbos.some(z => v.startsWith(z)) ? `<span class="ok">✓ Tu verbo «${esc(v)}» coincide con el alcance ${ALCANCES[al].nombre.toLowerCase()}.</span>` : `<span class="mal">⚠ Tu verbo «${esc(v)}» no es de un alcance ${ALCANCES[al].nombre.toLowerCase()}. Verbos de ese alcance: ${ALCANCES[al].verbos.join(', ')}. Puedes regresar al paso dos a corregir tu objetivo.</span>`; }
  const st = estadoPunto(T, x, MATERIA);
  $('#pr-falta').innerHTML = st.completo ? '<p class="pr-listo">✓ Este punto está completo.</p>' : `<p class="pr-pendiente">Para completar este punto te falta: ${st.falta.map(esc).join('; ')}.</p>`;
  pintarChipsPuntos(); pintarRutaLigero();
}
function pintarChipsPuntos() { $$('#pr-paso [data-pt]').forEach(b => { const st = estadoPunto(T, ruta()[paso].puntos[+b.dataset.pt], MATERIA); b.classList.toggle('ok', st.completo); b.querySelector('span').textContent = st.completo ? '✓' : (+b.dataset.pt + 1); }); }
let tRuta = null;
function pintarRutaLigero() { clearTimeout(tRuta); tRuta = setTimeout(() => { pintarRuta(); pintarResumen(); }, 400); }

// ======================================================= resumen y cierre
function pintarResumen() {
  const g = oracionObjetivo(T.objetivo || {}), al = T.alcance || T.alcanceT;
  const li = (t, v) => `<li><span>${t}</span>${v ? esc(v) : '<em>pendiente</em>'}</li>`;
  $('#pr-resumen').innerHTML = `<summary>Lo que llevas de tu protocolo</summary><ul>
    ${li('Tema', T.campos.temaAcotado)}${li('Enfoque', T.enfoque && ENFOQUES[T.enfoque].nombre)}${li('Objetivo general', g)}
    ${li('Pregunta general', T.preguntas.general)}${T.enfoque === 'cuali' ? '' : li('Alcance', al && ALCANCES[al].nombre)}
    ${T.enfoque === 'cuanti' ? li('Hipótesis', T.hip.tipo === 'ninguna' ? 'Sin hipótesis' : T.hip.hi) + li('Variables', T.variables.filter(v => v.nombre).map(v => v.nombre).join(', ')) : ''}
    ${li('Fuentes', T.refs.filter(refCompleta).length ? T.refs.filter(refCompleta).length + ' fuentes' : '')}
  </ul><button type="button" class="btn btn-small pr-btn-sec" id="pr-ver-doc">Ver mi protocolo completo</button>`;
  $('#pr-ver-doc').onclick = () => verDocumento();
}
function verDocumento() {
  const d = $('#pr-doc'); d.hidden = false;
  d.innerHTML = `<div class="pr-doc-barra"><strong>Mi protocolo (vista previa)</strong><div><button type="button" class="btn btn-small btn-primary" id="pr-word">Descargar en Word</button> <button type="button" class="btn btn-small pr-btn-sec" id="pr-cerrar-doc">Cerrar</button></div></div>
    <div class="pr-doc-cuerpo">${protocoloHTML(T, MATERIA, sesion.nombre)}</div>`;
  $('#pr-cerrar-doc').onclick = () => { d.hidden = true; };
  $('#pr-word').onclick = descargar;
  d.scrollIntoView({ behavior: 'smooth' });
}
async function descargar() {
  const b = $('#pr-word') || $('#pr-word2'); if (b) { b.disabled = true; b.textContent = 'Preparando…'; }
  try { await wordProtocolo(T, MATERIA, sesion.anon ? '' : sesion.nombre); }
  finally { if (b) { b.disabled = false; b.textContent = 'Descargar en Word'; } }
}
function pintarCierre() {
  const R = ruta(), a = avance(T, R, MATERIA);
  $('#pr-paso').innerHTML = `<p class="eyebrow">Final de tu ruta</p><h2>Tu protocolo de investigación</h2>
    ${repasoHTML()}
    <p class="pr-intro">${a.pct === 100 ? '¡Terminaste tu ruta! Revisa tu protocolo completo y descárgalo en Word. Si tu maestro te pide cambios, regresa al paso que corresponda: todo lo que corrijas se actualiza aquí.' : 'Todavía te faltan puntos por completar. Revisa la barra de arriba.'}</p>
    <p class="pr-intro">${MATERIA.protocoloCompleto ? '' : 'En este curso llegamos hasta el diseño del instrumento: tu protocolo queda listo para aplicarse.'}</p>
    <div class="pr-nav"><button type="button" class="btn btn-primary" id="pr-word2">Descargar en Word</button><button type="button" class="btn pr-btn-sec" id="pr-ver2">Ver mi protocolo</button>
    <div class="pr-guardar"><button type="button" class="btn pr-btn-sec" id="pr-guardar">Guardar</button><p class="pr-save-msg" id="pr-save-msg" aria-live="polite"></p></div></div>`;
  $('#pr-word2').onclick = descargar; $('#pr-ver2').onclick = verDocumento;
  $('#pr-guardar').onclick = () => guardarComprobado($('#pr-guardar'), $('#pr-save-msg'));
}
