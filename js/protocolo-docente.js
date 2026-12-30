// protocolo-docente.js — panel docente del constructor del protocolo:
// en qué paso va cada alumno, su avance, ver su protocolo y descargarlo en Word.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, doc, getDoc, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
import { MATERIA } from "./materia.js";
import { ENFOQUES } from "./protocolo-datos.js?v=2026123001";
import { rutaDe, avance, protocoloHTML, wordProtocolo, esc } from "./protocolo-motor.js?v=2026123001";

const app = initializeApp(firebaseConfig), auth = getAuth(app), db = getFirestore(app);
const $ = s => document.querySelector(s);
let filas = [];

onAuthStateChanged(auth, u => {
  $('#pd-login').hidden = !!u; $('#pd-app').hidden = !u;
  if (u) cargarGrupos();
});
$('#pd-form').addEventListener('submit', async e => {
  e.preventDefault(); const err = $('#pd-error'); err.hidden = true;
  try { await signInWithEmailAndPassword(auth, $('#pd-correo').value.trim(), $('#pd-clave').value); }
  catch { err.textContent = 'Correo o contraseña incorrectos.'; err.hidden = false; }
});
$('#pd-salir').addEventListener('click', () => signOut(auth));

async function cargarGrupos() {
  const s = $('#pd-grupo');
  const snap = await getDocs(query(collection(db, 'grupos'), orderBy('nombre')));
  s.innerHTML = '<option value="">Elige un grupo</option>' + snap.docs.map(d => `<option value="${d.id}">${esc(d.data().nombre)}</option>`).join('');
  if (snap.docs.length === 1) { s.value = snap.docs[0].id; cargar(); }
}
$('#pd-grupo').addEventListener('change', cargar);
$('#pd-recargar').addEventListener('click', cargar);

async function cargar() {
  const g = $('#pd-grupo').value, cont = $('#pd-tabla');
  if (!g) { cont.innerHTML = ''; return; }
  cont.innerHTML = '<p>Cargando…</p>';
  const alumnos = (await getDocs(collection(db, 'grupos', g, 'alumnos'))).docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), 'es'));
  filas = await Promise.all(alumnos.map(async a => {
    let T = null, act = null;
    try { const s = await getDoc(doc(db, 'grupos', g, 'alumnos', a.id, 'investigacion', 'taller')); if (s.exists() && s.data().tipo === 'protocolo') { T = s.data().datos; act = s.data().actualizado; } } catch { /* */ }
    const av = T ? avance(T, rutaDe(T, MATERIA), MATERIA) : null;
    return { a, T, act, av };
  }));
  const fecha = t => t && t.toDate ? t.toDate().toLocaleString('es-MX', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }) : '—';
  const empezaron = filas.filter(f => f.T).length, terminaron = filas.filter(f => f.av && f.av.terminado).length;
  cont.innerHTML = `<p class="pd-res">${empezaron} de ${filas.length} alumnos ya empezaron su protocolo · ${terminaron} terminaron su ruta.</p>
    <div style="overflow-x:auto"><table class="pd-tabla"><thead><tr><th>Alumno</th><th>Enfoque</th><th>Va en</th><th>Avance</th><th>Última vez</th><th></th></tr></thead><tbody>
    ${filas.map((f, i) => `<tr><td>${esc(f.a.nombre)}</td><td>${f.T && f.T.enfoque ? ENFOQUES[f.T.enfoque].nombre : '—'}</td><td>${f.av ? esc(f.av.paso) : '<em>no ha empezado</em>'}</td>
      <td>${f.av ? `<span class="pd-mini"><span style="width:${f.av.pct}%"></span></span>${f.av.pct} %` : '—'}</td><td>${fecha(f.act)}</td>
      <td>${f.T ? `<div class="pd-acc"><button type="button" class="btn btn-small pr-btn-sec" data-ver="${i}">Ver</button><button type="button" class="btn btn-small btn-primary" data-word="${i}">Word</button></div>` : ''}</td></tr>`).join('')}
    </tbody></table></div>`;
  cont.querySelectorAll('[data-ver]').forEach(b => b.onclick = () => ver(+b.dataset.ver));
  cont.querySelectorAll('[data-word]').forEach(b => b.onclick = async () => { b.disabled = true; try { const f = filas[+b.dataset.word]; await wordProtocolo(f.T, MATERIA, f.a.nombre); } finally { b.disabled = false; } });
}
function ver(i) {
  const f = filas[i], d = $('#pd-doc'); d.hidden = false;
  d.innerHTML = `<div class="pr-doc-barra"><strong>${esc(f.a.nombre)} · ${esc(f.av.paso)} · ${f.av.pct} %</strong><div><button type="button" class="btn btn-small btn-primary" id="pd-word1">Descargar en Word</button> <button type="button" class="btn btn-small pr-btn-sec" id="pd-cerrar">Cerrar</button></div></div>
    <div class="pr-doc-cuerpo">${protocoloHTML(f.T, MATERIA, f.a.nombre)}</div>`;
  $('#pd-cerrar').onclick = () => { d.hidden = true; };
  $('#pd-word1').onclick = () => wordProtocolo(f.T, MATERIA, f.a.nombre);
  d.scrollIntoView({ behavior: 'smooth' });
}
