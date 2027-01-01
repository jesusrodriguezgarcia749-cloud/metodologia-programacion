// tiempo-docente.js — «Tiempo en la plataforma»: por alumno, tiempo activo (total y de la semana),
// comparado con las horas de trabajo independiente que estima el calendario, y qué tanto de su texto
// escribió o pegó. Los datos los registra actividad.js en atlas/tarea-actividad-AAAA-MM.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
import { leerActividad, resumirActividad, mesesDel, minutosEstimados, minutosTotales, horasTexto } from "./actividad-datos.js";

const app = initializeApp(firebaseConfig), auth = getAuth(app), db = getFirestore(app);
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const hoyISO = () => new Date().toLocaleDateString('en-CA');
const NOMBRE_PAG = { index: 'Portada', tareas: 'Tareas', actividades: 'Actividades', protocolo: 'Mi protocolo', compendio: 'Compendio', tema: 'Compendio', calendario: 'Calendario', 'mi-progreso': 'Mi progreso', biblioteca: 'Biblioteca', glosario: 'Glosario', 'curso-apa': 'Curso de APA' };
let CURSO = null;

onAuthStateChanged(auth, u => { $('#rd-login').hidden = !!u; $('#rd-app').hidden = !u; if (u) iniciar(); });
$('#rd-form').addEventListener('submit', async e => {
  e.preventDefault(); const err = $('#rd-error'); err.hidden = true;
  try { await signInWithEmailAndPassword(auth, $('#rd-correo').value.trim(), $('#rd-clave').value); }
  catch { err.textContent = 'Correo o contraseña incorrectos.'; err.hidden = false; }
});
$('#rd-salir').addEventListener('click', () => signOut(auth));

async function iniciar() {
  try { CURSO = await fetch('data/curso.json').then(r => r.json()); } catch { CURSO = { sesiones: [], eventos: [] }; }
  const s = $('#rd-grupo');
  const snap = await getDocs(query(collection(db, 'grupos'), orderBy('nombre')));
  s.innerHTML = '<option value="">Elige un grupo</option>' + snap.docs.map(d => `<option value="${d.id}">${esc(d.data().nombre)}</option>`).join('');
  if (snap.docs.length === 1) s.value = snap.docs[0].id;
  if (s.value) cargar();
}
$('#rd-grupo').addEventListener('change', cargar);
$('#rd-ver').addEventListener('click', cargar);

async function cargar() {
  const g = $('#rd-grupo').value, cont = $('#rd-reporte');
  if (!g) { cont.innerHTML = '<p>Elige un grupo.</p>'; return; }
  cont.innerHTML = '<p>Calculando…</p>';
  const ini = CURSO.inicio || '2027-01-01', fin = CURSO.fin || '2027-12-31', h = hoyISO();
  const meses = mesesDel(h < ini ? h : ini, h < fin ? h : fin);
  const alumnos = (await getDocs(collection(db, 'grupos', g, 'alumnos'))).docs.map(d => ({ id: d.id, ...d.data() })).sort((a, b) => String(a.nombre).localeCompare(String(b.nombre), 'es'));
  const filas = await Promise.all(alumnos.map(async a => ({ a, r: resumirActividad(await leerActividad(db, g, a.id, meses)) })));
  const estHoy = minutosEstimados(CURSO, hoyISO()), estTot = minutosTotales(CURSO);
  const conDatos = filas.filter(f => f.r.segundos > 0);
  const prom = conDatos.length ? conDatos.reduce((s, f) => s + f.r.segundos, 0) / conDatos.length : 0;

  const nivelEscrito = p => p === null ? ['', 'Sin texto aún'] : (p >= 80 ? ['ok', 'Escribe'] : (p >= 50 ? ['med', 'Mixto'] : ['mal', 'Pega mucho']));
  const filasHTML = filas.map(({ a, r }) => {
    const pct = estHoy ? Math.round(r.segundos / 60 / estHoy * 100) : null;
    const [c, t] = nivelEscrito(r.escrito);
    const top = Object.entries(r.paginas).sort((x, y) => y[1] - x[1]).slice(0, 2).map(([pg, v]) => `${esc(NOMBRE_PAG[pg] || pg)} (${horasTexto(v)})`).join(', ');
    return `<tr>
      <td>${esc(a.nombre)}</td>
      <td>${r.segundos ? horasTexto(r.segundos) : '—'}</td>
      <td>${r.semana ? horasTexto(r.semana) : '—'}</td>
      <td>${pct === null ? '—' : `${pct} %`}</td>
      <td>${r.escrito === null ? '—' : `${r.escrito} %`} <span class="rd-niv ${c}">${t}</span></td>
      <td>${r.grandes || 0}</td>
      <td>${top || '—'}</td>
    </tr>`;
  }).join('');

  cont.innerHTML = `
    <div class="rd-resumen">
      <div><b>${conDatos.length}</b><span>de ${alumnos.length} alumnos con tiempo registrado</span></div>
      <div><b>${horasTexto(prom)}</b><span>promedio de tiempo activo</span></div>
      <div><b>${horasTexto(estHoy * 60)}</b><span>de trabajo independiente estimado hasta hoy (de ${horasTexto(estTot * 60)} en el cuatrimestre)</span></div>
    </div>
    <p class="field-hint">Solo cuenta el tiempo <strong>activo</strong>: la pestaña a la vista y actividad en los últimos dos minutos. «Escrito» es el porcentaje de letras tecleadas frente a las pegadas en sus espacios de escritura. «Pegados grandes» son textos de trescientas letras o más que llegaron de golpe. Es un indicador para saber con quién platicar, no una prueba: alguien puede escribir en Word y pegar, o copiar a mano.</p>
    <div class="mz-scroll"><table class="pd-tabla">
      <thead><tr><th>Alumno</th><th>Tiempo activo total</th><th>Esta semana</th><th>Contra lo estimado a hoy</th><th>Escrito</th><th>Pegados grandes</th><th>Dónde trabajó más</th></tr></thead>
      <tbody>${filasHTML}</tbody>
    </table></div>`;
}
