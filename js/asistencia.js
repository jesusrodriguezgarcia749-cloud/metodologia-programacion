// asistencia.js — El alumno registra su asistencia con el QR (o el código de cuatro números) que proyecta el docente.
// Primera vez: entra con su nombre y PIN (queda recordado en su celular). Después, escanear basta.
// Los candados los revisa la base de datos (firestore.rules): código vigente, dentro de los 10 minutos
// y un solo alumno por celular cada día.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, doc, getDoc, getDocs, collection, query, orderBy, writeBatch, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
import { MATERIA } from "./materia.js";

const db = getFirestore(initializeApp(firebaseConfig));
const SESSION_KEY = `${MATERIA.prefijo}_sesion_alumno`;
const $ = id => document.getElementById(id);
const dos = n => String(n).padStart(2, '0');
const hoy = () => { const d = new Date(); return `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`; };
const slug = n => n.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-');
const params = new URLSearchParams(location.search);
let codigoUrl = (params.get('c') || '').replace(/\D/g, '').slice(0, 4);
const paseUrl = params.get('p') || '';
if (codigoUrl || paseUrl) history.replaceState(null, '', location.pathname);   // que el código no se quede en el historial

function dispositivo() {
  try {
    let d = localStorage.getItem('asis_dispositivo');
    if (!d) { d = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)).replace(/[^a-z0-9-]/gi, ''); localStorage.setItem('asis_dispositivo', d); }
    return d;
  } catch { return 'sin-almacen-' + Date.now(); }
}
const sesion = () => { try { const s = JSON.parse(sessionStorage.getItem(SESSION_KEY) || 'null'); return s && s.grupoId && s.alumnoId ? s : null; } catch { return null; } };
function ver(id) { ['as-login', 'as-codigo', 'as-ok', 'as-error'].forEach(x => { $(x).hidden = x !== id; }); }
function error(html) { $('as-error-txt').innerHTML = html; ver('as-error'); }

async function cargarGrupos() {
  const sel = $('as-grupo');
  const snap = await getDocs(query(collection(db, 'grupos'), orderBy('nombre')));
  sel.innerHTML = '<option value="">— Elige tu grupo —</option>';
  snap.forEach(d => { const o = document.createElement('option'); o.value = d.id; o.textContent = d.data().nombre; sel.appendChild(o); });
  const g = paseUrl.split('_')[0]; if (g && [...sel.options].some(o => o.value === g)) sel.value = g;
}

$('as-form-login').addEventListener('submit', async e => {
  e.preventDefault();
  const err = $('as-login-error'); err.hidden = true;
  const grupoId = $('as-grupo').value, nombre = $('as-nombre').value.trim(), pin = $('as-pin').value.trim();
  if (!grupoId || !nombre || !pin) return;
  try {
    const alumnoId = slug(nombre);
    const s = await getDoc(doc(db, 'grupos', grupoId, 'alumnos', alumnoId));
    if (!s.exists() || String(s.data().pin) !== pin) { err.textContent = 'No encontramos ese nombre y PIN. Verifica con tu docente.'; err.hidden = false; return; }
    sessionStorage.setItem(SESSION_KEY, JSON.stringify({ grupoId, alumnoId, nombre: s.data().nombre, pin }));
    seguir();
  } catch (x) { err.textContent = 'No se pudo entrar: ' + (x.message || x); err.hidden = false; }
});

$('as-form-codigo').addEventListener('submit', e => { e.preventDefault(); const c = $('as-cod').value.replace(/\D/g, ''); if (c.length === 4) registrar(c); });
$('as-otra').addEventListener('click', () => { $('as-cod').value = ''; codigoUrl = ''; seguir(); });
$('as-salir').addEventListener('click', () => { sessionStorage.removeItem(SESSION_KEY); location.reload(); });

async function registrar(codigo) {
  const s = sesion(); if (!s) { seguir(); return; }
  const paseId = `${s.grupoId}_${hoy()}`;
  if (paseUrl && paseUrl !== paseId) { error('Este código es de <b>otro grupo o de otro día</b>. Escanea el código que está en la pantalla de tu salón.'); return; }
  $('as-estado').textContent = 'Registrando tu asistencia…';
  try {
    const yo = await getDoc(doc(db, 'pases', paseId, 'registros', s.alumnoId));
    if (yo.exists()) { exito(yo.data().hora, true); return; }
    let pin = s.pin;
    if (!pin) { const a = await getDoc(doc(db, 'grupos', s.grupoId, 'alumnos', s.alumnoId)); pin = a.exists() ? String(a.data().pin) : ''; }
    const dev = dispositivo(), dref = doc(db, 'pases', paseId, 'dispositivos', dev);
    const d = await getDoc(dref);
    if (d.exists() && d.data().alumno !== s.alumnoId) { error('Este celular <b>ya registró a otro compañero</b> hoy. Cada quien registra su asistencia desde <b>su propio celular</b>. Si no traes el tuyo, avisa a tu docente.'); return; }
    const b = writeBatch(db);
    if (!d.exists()) b.set(dref, { alumno: s.alumnoId, pinVerificado: pin, hora: serverTimestamp() });
    b.set(doc(db, 'pases', paseId, 'registros', s.alumnoId), { codigo, dispositivo: dev, nombre: s.nombre || '', pinVerificado: pin, hora: serverTimestamp() });
    await b.commit();
    exito(null, false);
  } catch (x) {
    if (x && x.code === 'permission-denied') error('No se pudo registrar. Puede ser por tres razones:<br>• <b>El código ya cambió</b>: cambia cada veinte segundos. Escanea otra vez el de la pantalla.<br>• <b>Ya pasaron los diez minutos</b> del pase de lista: avisa a tu docente.<br>• <b>Tu PIN cambió</b>: toca «Salir» y vuelve a entrar.');
    else error('No se pudo registrar: ' + esc((x && x.message) || x) + '. Revisa tu conexión y vuelve a escanear.');
  }
}
const esc = t => String(t ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function exito(t, antes) {
  const d = t && t.toDate ? t.toDate() : new Date();
  $('as-ok-txt').innerHTML = `${antes ? 'Ya tenías' : 'Quedó registrada'} tu asistencia de hoy a las <b>${d.getHours()}:${dos(d.getMinutes())}</b>.`;
  ver('as-ok');
}

function seguir() {
  const s = sesion();
  if (!s) { ver('as-login'); return; }
  $('as-quien').textContent = s.nombre || '';
  if (codigoUrl) { const c = codigoUrl; codigoUrl = ''; ver('as-codigo'); registrar(c); return; }
  $('as-estado').textContent = ''; ver('as-codigo'); $('as-cod').focus();
}

cargarGrupos().catch(() => { /* sin grupos: el login mostrará el error al entrar */ });
seguir();
