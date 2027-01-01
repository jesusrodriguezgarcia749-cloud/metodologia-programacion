// aviso-autogestiva.js — «Tu clase autogestiva de esta semana»: tarjeta en la portada y en Juegos y tareas.
// Muestra la autogestiva vigente (entre su fecha de apertura y su cierre), el avance del alumno si ya inició
// sesión, la cuenta regresiva y el botón «Continuar donde me quedé».
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
import { TAREAS_DIG } from "./tareas-datos.js?v=2027010201";
import { RUTAS } from "./ruta-datos.js?v=2027010201";

const SESSION_KEY = 'mp_sesion_alumno';
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sesion = (() => { try { return JSON.parse(sessionStorage.getItem(SESSION_KEY) || localStorage.getItem(SESSION_KEY) || 'null'); } catch { return null; } })();

function vigente(ahora = Date.now()) {
  const lista = Object.values(TAREAS_DIG).filter(a => a.tipo === 'ruta' && RUTAS[a.id] && a.cierre)
    .sort((x, y) => x.fecha.localeCompare(y.fecha));
  // La de esta semana: ya abrió y no ha cerrado. Si ninguna, la próxima en abrir (para avisar con tiempo).
  return lista.find(a => ahora >= Date.parse(a.fecha + 'T00:00') && ahora <= Date.parse(a.cierre)) || null;
}

function faltaTxt(ms) {
  if (ms <= 0) return 'cerrada';
  const d = Math.floor(ms / 86400000), h = Math.floor(ms % 86400000 / 3600000);
  if (d >= 1) return `te quedan ${d} día${d === 1 ? '' : 's'} y ${h} hora${h === 1 ? '' : 's'}`;
  const m = Math.floor(ms % 3600000 / 60000);
  return `te quedan ${h} hora${h === 1 ? '' : 's'} y ${m} minuto${m === 1 ? '' : 's'}`;
}

async function pintar() {
  const a = vigente(); if (!a) return;
  const R = RUTAS[a.id], E = R.estaciones;
  if (!document.getElementById('ag-css')) {
    const st = document.createElement('style'); st.id = 'ag-css';
    st.textContent = `.ag-tarjeta{max-width:1100px;margin:18px auto;padding:18px 20px;border-radius:18px;background:linear-gradient(135deg,#16213A,#24345A);color:#fff;box-shadow:0 14px 30px -16px rgba(0,0,0,.5);font-family:var(--font-body,sans-serif)}
      .ag-kicker{font-size:.78rem;letter-spacing:.1em;text-transform:uppercase;color:#9FE3D6;font-weight:700;margin:0}
      .ag-tarjeta h2{font-family:var(--font-display,serif);font-size:1.35rem;margin:4px 0 8px;color:#fff}
      .ag-barra{height:12px;border-radius:99px;background:rgba(255,255,255,.18);overflow:hidden;margin:8px 0}
      .ag-barra i{display:block;height:100%;background:#2BA3A0;border-radius:99px;transition:width .6s}
      .ag-linea{display:flex;flex-wrap:wrap;gap:6px 16px;font-size:.95rem;opacity:.95;margin:4px 0 12px}
      .ag-btn{display:inline-block;background:#E9C46A;color:#16213A;font-weight:800;padding:10px 18px;border-radius:12px;text-decoration:none}
      .ag-btn:hover{filter:brightness(1.05)}
      .ag-sig{font-size:.9rem;opacity:.85;margin:10px 0 0}`;
    document.head.appendChild(st);
  }
  let S = null;
  if (sesion && sesion.grupoId && sesion.alumnoId) {
    try { const db = getFirestore(initializeApp(firebaseConfig, 'autogestiva'));
      const s = await getDoc(doc(db, 'grupos', sesion.grupoId, 'alumnos', sesion.alumnoId, 'atlas', R.ind)); S = s.exists() ? s.data() : {}; } catch { S = null; }
  }
  const hechas = S ? E.filter(e => (S.hechas || {})[e.id]).length : 0, pct = Math.round(100 * hechas / E.length);
  const sig = S ? E.find(e => !(S.hechas || {})[e.id]) : E[0];
  const el = document.createElement('section'); el.className = 'ag-tarjeta'; el.setAttribute('aria-label', 'Tu clase autogestiva de esta semana');
  el.innerHTML = `<p class="ag-kicker">Tu clase autogestiva de esta semana · cuenta para Tareas</p>
    <h2>${esc(R.titulo)}</h2>
    ${S ? `<div class="ag-barra" aria-hidden="true"><i style="width:${pct}%"></i></div>` : ''}
    <div class="ag-linea"><span>${S ? (S.entregado ? '✅ <b>Entregada.</b>' : `<b>${hechas} de ${E.length}</b> estaciones terminadas`) : `${E.length} estaciones · unas seis horas`}</span><span>⏰ Cierra el ${esc(new Date(a.cierre).toLocaleString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }))}: <b id="ag-falta">${esc(faltaTxt(Date.parse(a.cierre) - Date.now()))}</b></span></div>
    <a class="ag-btn" href="tareas.html#${encodeURIComponent(a.id)}">${S && hechas ? 'Continuar donde me quedé →' : 'Empezar mi clase →'}</a>
    ${sig && !(S && S.entregado) ? `<p class="ag-sig">Sigue: ${esc(sig.ico)} ${esc(sig.titulo)} (≈ ${sig.min} min)</p>` : ''}`;
  const donde = document.querySelector('.hero, .atlas-hero');
  if (donde) donde.insertAdjacentElement('afterend', el); else document.body.prepend(el);
  setInterval(() => { const f = document.getElementById('ag-falta'); if (f) f.textContent = faltaTxt(Date.parse(a.cierre) - Date.now()); }, 60000);
}
// En la página de Juegos y tareas no se muestra mientras el alumno ya está dentro de la autogestiva.
if (!(location.pathname.endsWith('tareas.html') && location.hash.startsWith('#autogestiva'))) pintar();
