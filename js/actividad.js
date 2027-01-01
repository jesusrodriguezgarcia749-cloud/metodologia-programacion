// actividad.js — tiempo ACTIVO del alumno en la plataforma y cuánto texto escribió o pegó.
// · Solo cuenta mientras la pestaña está a la vista y hubo actividad (teclear, tocar, desplazarse)
//   en los últimos dos minutos. Dejar la página abierta no suma.
// · En cada espacio de escritura distingue lo tecleado de lo pegado. Al pegar sale un aviso amable.
// · Se acumula en el celular y se sube cada minuto a grupos/{g}/alumnos/{a}/atlas/tarea-actividad-AAAA-MM
//   (lo permiten las reglas de las tareas del alumno). Un campo por día y por dispositivo: d_AAAA-MM-DD_xxxx.
import { MATERIA } from './materia.js';
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const KEY = `${MATERIA.prefijo}_sesion_alumno`;
const INACTIVO = 120000, PASO = 5, AVISO_CADA = 300000, GRANDE = 300;
let db = null;
try { db = getFirestore(initializeApp(firebaseConfig, 'actividad')); } catch { db = null; }

const hoy = () => new Date().toLocaleDateString('en-CA');
const pagina = () => (location.pathname.split('/').pop() || 'index.html').replace(/\.html$/, '') || 'index';
const sesion = () => { try { const s = JSON.parse(sessionStorage.getItem(KEY) || 'null'); return s && s.grupoId && s.alumnoId && s.pin ? s : null; } catch { return null; } };
let dev = ''; try { dev = localStorage.getItem('act_dev') || ''; if (!dev) { dev = Math.random().toString(36).slice(2, 6); localStorage.setItem('act_dev', dev); } } catch { dev = 'x'; }

const claveLocal = s => `act_${MATERIA.prefijo}_${s.grupoId}_${s.alumnoId}`;
function leer(s) { try { return JSON.parse(localStorage.getItem(claveLocal(s)) || '{}'); } catch { return {}; } }
function guardar(s, L) { try { localStorage.setItem(claveLocal(s), JSON.stringify(L)); } catch { /* sin espacio */ } }
function dia(L, f) { return L[f] || (L[f] = { s: 0, p: {}, t: 0, q: 0, g: 0 }); }

let ultima = Date.now(), sucio = false;
const activo = () => { ultima = Date.now(); };
['keydown', 'pointerdown', 'touchstart', 'wheel', 'input'].forEach(ev => document.addEventListener(ev, activo, { passive: true, capture: true }));
document.addEventListener('scroll', activo, { passive: true, capture: true });
let ultMov = 0;
document.addEventListener('mousemove', () => { const n = Date.now(); if (n - ultMov > 3000) { ultMov = n; activo(); } }, { passive: true });

// Reloj: cada cinco segundos suma si la pestaña está a la vista y hubo actividad reciente.
setInterval(() => {
  if (document.visibilityState !== 'visible' || Date.now() - ultima > INACTIVO) return;
  const s = sesion(); if (!s) return;
  const L = leer(s), d = dia(L, hoy()), pg = pagina();
  d.s += PASO; d.p[pg] = (d.p[pg] || 0) + PASO;
  guardar(s, L); sucio = true;
}, PASO * 1000);

// Escrito o pegado: se mide cuánto crece el texto de cada campo y con qué tipo de entrada.
const largos = new WeakMap();
const esCampo = el => el && (el.tagName === 'TEXTAREA' || (el.tagName === 'INPUT' && /^(text|search|url|)$/i.test(el.type || '')));
document.addEventListener('focusin', e => { if (esCampo(e.target)) largos.set(e.target, (e.target.value || '').length); }, true);
document.addEventListener('input', e => {
  const el = e.target; if (!esCampo(el)) return;
  const antes = largos.has(el) ? largos.get(el) : 0, ahora = (el.value || '').length;
  largos.set(el, ahora);
  const delta = ahora - antes; if (delta <= 0) return;
  const s = sesion(); if (!s) return;
  const L = leer(s), d = dia(L, hoy());
  const tipo = e.inputType || '';
  if (tipo === 'insertFromPaste' || tipo === 'insertFromDrop' || tipo === 'insertFromPasteAsQuotation') {
    d.q += delta; if (delta >= GRANDE) d.g++;
    avisar();
  } else {
    d.t += delta;
  }
  guardar(s, L); sucio = true;
}, true);

let ultAviso = 0;
function avisar() {
  const n = Date.now(); if (n - ultAviso < AVISO_CADA) return; ultAviso = n;
  let t = document.getElementById('act-aviso');
  if (!t) {
    t = document.createElement('div'); t.id = 'act-aviso'; t.setAttribute('role', 'status');
    t.style.cssText = 'position:fixed;left:50%;bottom:22px;transform:translateX(-50%);max-width:92vw;width:460px;z-index:9999;background:#1F4E8C;color:#fff;padding:14px 18px;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.25);font-size:1.02rem;line-height:1.45;transition:opacity .4s';
    document.body.appendChild(t);
  }
  t.innerHTML = '📝 <strong>Pegaste texto.</strong> Recuerda escribir con tus propias palabras y, si tomaste la idea de una fuente, citarla. Tu maestro valora lo que tú piensas.';
  t.style.opacity = '1'; t.hidden = false;
  clearTimeout(t._h); t._h = setTimeout(() => { t.style.opacity = '0'; setTimeout(() => { t.hidden = true; }, 450); }, 7000);
}

// Subida: cada minuto, y al salir o esconder la pestaña.
async function subir() {
  if (!sucio || !db) return;
  const s = sesion(); if (!s) return;
  const L = leer(s), f = hoy();
  const ay = new Date(Date.now() - 864e5).toLocaleDateString('en-CA');
  sucio = false;
  // Se suben hoy y ayer (por si ayer se cerró antes del minuto), cada uno en el documento de su mes.
  for (const x of [ay, f]) {
    const d = L[x]; if (!d) continue;
    try {
      await setDoc(doc(db, 'grupos', s.grupoId, 'alumnos', s.alumnoId, 'atlas', 'tarea-actividad-' + x.slice(0, 7)),
        { pinVerificado: s.pin, nombre: s.nombre || '', mes: x.slice(0, 7), [`d_${x}_${dev}`]: d, actualizado: serverTimestamp() }, { merge: true });
    } catch { sucio = true; }
  }
  // Limpieza: en el celular solo se guardan los últimos 40 días.
  const fechas = Object.keys(L).sort(); if (fechas.length > 40) { fechas.slice(0, fechas.length - 40).forEach(k => delete L[k]); guardar(s, L); }
}
setInterval(subir, 60000);
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') subir(); });
window.addEventListener('pagehide', subir);
