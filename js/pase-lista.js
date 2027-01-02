// pase-lista.js — Pase de lista con QR (panel docente, para proyectar).
// El docente abre el pase: sale un QR y un código de cuatro números que cambia cada 20 segundos.
// Cada alumno lo escanea desde su celular (asistencia.html) y queda registrado. La base de datos
// (firestore.rules) solo acepta el registro si el código es el de la pantalla (o el anterior),
// si todavía no pasan los 10 minutos y si ese celular no registró ya a otro alumno ese día.
// Al cerrar, se guarda la asistencia del día: quien se registró, «presente»; los demás, «falta».
import {
  doc, setDoc, updateDoc, collection, onSnapshot, serverTimestamp, Timestamp, writeBatch
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { qrSvg } from './equipos.js';
import { parcialDeFecha } from './materia.js';

export const MINUTOS_PASE = 10;         // del inicio de la clase: minuto 11 ya es falta
const CAMBIO_MS = 20000;                // el código cambia cada 20 segundos
const PARTICULAS = new Set(['de', 'del', 'la', 'las', 'los', 'y', 'e', 'van', 'von', 'da', 'di', 'mc']);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const dos = n => String(n).padStart(2, '0');
export const fechaLocal = (d = new Date()) => `${d.getFullYear()}-${dos(d.getMonth() + 1)}-${dos(d.getDate())}`;
const horaTexto = d => `${d.getHours()}:${dos(d.getMinutes())}`;
const codigoNuevo = viejo => { let c; do { c = String(Math.floor(1000 + Math.random() * 9000)); } while (c === viejo); return c; };

// «Juan Carlos Pech Uc» → «JUAN CARLOS Pech Uc»: el nombre en mayúsculas para aprenderlo; los dos apellidos, normales.
export function nombreClase(nombre) {
  const w = String(nombre || '').trim().split(/\s+/).filter(Boolean);
  if (w.length < 2) return w.join(' ').toUpperCase();
  let i = w.length, apellidos = 0;
  while (i > 1 && apellidos < 2) {          // toma dos apellidos desde el final, con sus partículas (de la, del…)
    i--; while (i > 1 && PARTICULAS.has(w[i - 1].toLowerCase())) i--;
    apellidos++;
  }
  if (i < 1) i = 1;
  return [w.slice(0, i).join(' ').toUpperCase(), w.slice(i).join(' ')].filter(Boolean).join(' ');
}

// Hora de inicio de la clase de hoy según el calendario (data/curso.json), o null si hoy no hay clase.
async function inicioDeHoy(hoy) {
  try {
    const c = await (await fetch('data/curso.json', { cache: 'no-store' })).json();
    const s = (c.sesiones || []).find(x => x.fecha === hoy);
    const m = s && String(s.hora || '').match(/(\d{1,2}):(\d{2})/);
    if (!m) return null;
    const d = new Date(); d.setHours(+m[1], +m[2], 0, 0); return d;
  } catch { return null; }
}

export async function abrirPaseLista({ db, grupoId, nombreGrupo, alumnos, alGuardar }) {
  const hoy = fechaLocal(), paseId = `${grupoId}_${hoy}`;
  const ahora = new Date(), inicio = await inicioDeHoy(hoy);
  let fin = inicio ? new Date(inicio.getTime() + MINUTOS_PASE * 60000) : null;
  if (!fin || fin <= ahora) fin = new Date(ahora.getTime() + MINUTOS_PASE * 60000);  // clase sin calendario o empezada tarde
  const lista = [...alumnos].sort((a, b) => nombreClase(a.nombre).localeCompare(nombreClase(b.nombre), 'es'));
  const manual = new Set(), quitados = new Set();
  let registros = {}, codigo = codigoNuevo(), prev = '', timerCod = null, timerReloj = null, unsub = null, guardado = false;

  const ref = doc(db, 'pases', paseId);
  await setDoc(ref, { grupo: grupoId, fecha: hoy, codigo, codigoPrev: '', fin: Timestamp.fromDate(fin), abierto: true, creado: serverTimestamp() }, { merge: true });

  const caja = document.createElement('div');
  caja.className = 'pl-over';
  caja.innerHTML = `<style>
    .pl-over{position:fixed;inset:0;z-index:9999;background:#F7F3EC;color:#1c1c1c;display:flex;flex-direction:column;padding:1.2rem 1.6rem;overflow:auto;font-family:'Public Sans',system-ui,sans-serif}
    .pl-top{display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap}
    .pl-top h2{margin:0;font-family:Fraunces,Georgia,serif;font-size:2rem}
    .pl-cuerpo{display:grid;grid-template-columns:minmax(300px,1fr) minmax(280px,1fr);gap:2rem;align-items:start;margin-top:1rem;flex:1}
    @media (max-width:820px){.pl-cuerpo{grid-template-columns:1fr}}
    .pl-qr{background:#fff;border-radius:18px;padding:1rem;box-shadow:0 6px 24px rgba(0,0,0,.08);text-align:center}
    .pl-qr svg{width:min(52vh,100%);height:auto;display:block;margin:0 auto}
    .pl-cod{font-size:clamp(3rem,9vh,5.5rem);font-weight:800;letter-spacing:.35em;margin:.2rem 0 0;font-variant-numeric:tabular-nums}
    .pl-barra{height:8px;background:#e8e0d2;border-radius:99px;overflow:hidden;margin:.4rem 1rem 0}.pl-barra i{display:block;height:100%;background:#B5532E;transition:width 1s linear}
    .pl-inst{font-size:1.3rem;margin:.6rem 0 0}
    .pl-cuenta{font-size:clamp(3.5rem,11vh,6.5rem);font-weight:800;line-height:1;margin:0}
    .pl-cierre{font-size:1.5rem;margin:.3rem 0 1rem}
    .pl-h{font-size:1.15rem;margin:1rem 0 .4rem;color:#5b4a3a}
    .pl-nombres{display:flex;flex-wrap:wrap;gap:.45rem}
    .pl-n{border:0;border-radius:99px;padding:.45rem .9rem;font-size:1.05rem;cursor:pointer;font-family:inherit}
    .pl-n.si{background:#DDEBDD;color:#1f4d2b}.pl-n.no{background:#fff;color:#333;border:1.5px dashed #c9b9a3}.pl-n.man{background:#E6E0F3;color:#3c2a6b}
    .pl-bot{display:flex;gap:.6rem;flex-wrap:wrap}
    .pl-b{border:0;border-radius:12px;padding:.8rem 1.2rem;font-size:1.05rem;font-weight:700;cursor:pointer;font-family:inherit}
    .pl-b.p{background:#B5532E;color:#fff}.pl-b.s{background:#fff;color:#333;border:1.5px solid #ccc}
    .pl-msg{font-size:1.1rem;margin-top:.8rem}
  </style>
  <div class="pl-top"><h2>📲 Pase de lista · ${esc(nombreGrupo)}</h2>
    <div class="pl-bot"><button type="button" class="pl-b p" data-pl="guardar">Cerrar y guardar</button><button type="button" class="pl-b s" data-pl="salir">Salir sin guardar</button></div></div>
  <div class="pl-cuerpo">
    <div class="pl-qr"><div data-pl="qr"></div><p class="pl-cod" data-pl="cod"></p><div class="pl-barra"><i data-pl="barra"></i></div>
      <p class="pl-inst">Escanea el código con tu celular. Si no puedes, entra a <b>Asistencia</b> en la plataforma y escribe los cuatro números.</p></div>
    <div><p class="pl-cuenta" data-pl="cuenta"></p><p class="pl-cierre" data-pl="cierre"></p>
      <p class="pl-h">Faltan por registrarse <small>(toca un nombre para marcarlo tú)</small></p><div class="pl-nombres" data-pl="faltan"></div>
      <p class="pl-h">Ya registrados <small>(toca para quitarlo si no está en el salón)</small></p><div class="pl-nombres" data-pl="estan"></div>
      <p class="pl-msg" data-pl="msg"></p></div>
  </div>`;
  document.body.appendChild(caja);
  const $ = k => caja.querySelector(`[data-pl="${k}"]`);
  const urlCod = c => new URL(`asistencia.html?p=${encodeURIComponent(paseId)}&c=${c}`, location.href).href;
  let cambio = Date.now();

  const presentes = () => lista.filter(a => (registros[a.id] && !quitados.has(a.id)) || manual.has(a.id));
  function pintarLista() {
    const p = presentes(), ids = new Set(p.map(a => a.id));
    $('cuenta').textContent = `${p.length} de ${lista.length}`;
    $('estan').innerHTML = p.map(a => `<button type="button" class="pl-n ${manual.has(a.id) && !registros[a.id] ? 'man' : 'si'}" data-id="${esc(a.id)}">${esc(nombreClase(a.nombre))}${registros[a.id] ? ` · ${esc(registros[a.id])}` : ' · a mano'}</button>`).join('') || '<span>Todavía nadie.</span>';
    $('faltan').innerHTML = lista.filter(a => !ids.has(a.id)).map(a => `<button type="button" class="pl-n no" data-id="${esc(a.id)}">${esc(nombreClase(a.nombre))}</button>`).join('') || '<span>¡Están todos!</span>';
  }
  function pintarCodigo() {
    $('qr').innerHTML = qrSvg(urlCod(codigo), { titulo: 'Pase de lista' });
    $('cod').textContent = codigo;
  }
  function reloj() {
    const falta = fin - Date.now();
    $('barra').style.width = `${Math.max(0, 100 - (Date.now() - cambio) / CAMBIO_MS * 100)}%`;
    if (falta <= 0) {
      $('cierre').textContent = `El registro cerró a las ${horaTexto(fin)}. Quien no se registró tiene falta.`;
      $('qr').innerHTML = '<p style="font-size:1.6rem;padding:3rem 1rem">⏰ El registro ya cerró.</p>'; $('cod').textContent = '';
      clearInterval(timerCod); timerCod = null; if (!guardado) guardar(true);
      return;
    }
    const m = Math.floor(falta / 60000), s = Math.floor(falta % 60000 / 1000);
    $('cierre').textContent = `Cierra a las ${horaTexto(fin)} · quedan ${m}:${dos(s)}`;
  }
  async function rotar() {
    prev = codigo; codigo = codigoNuevo(prev); cambio = Date.now();
    pintarCodigo();
    try { await updateDoc(ref, { codigo, codigoPrev: prev }); } catch (e) { $('msg').textContent = 'Sin conexión: el código no se pudo actualizar.'; }
  }
  async function guardar(auto) {
    if (guardado) return; guardado = true;
    const ids = new Set(presentes().map(a => a.id));
    $('msg').textContent = 'Guardando la asistencia…';
    try {
      const b = writeBatch(db);
      lista.forEach(a => b.set(doc(db, 'grupos', grupoId, 'alumnos', a.id, 'asistencias', hoy),
        { estado: ids.has(a.id) ? 'presente' : 'falta', fecha: hoy, parcial: parcialDeFecha(hoy) || 'p1', origen: 'qr', actualizado: serverTimestamp() }));
      b.update(ref, { abierto: false, cerrado: serverTimestamp(), ...(auto ? {} : { fin: Timestamp.now() }) });
      await b.commit();
      if (!auto) { fin = new Date(); clearInterval(timerCod); timerCod = null; reloj(); }
      $('msg').innerHTML = `✓ Asistencia guardada: <b>${ids.size}</b> ${ids.size === 1 ? 'presente' : 'presentes'} y <b>${lista.length - ids.size}</b> ${lista.length - ids.size === 1 ? 'falta' : 'faltas'}. Si alguien trae justificante, cámbialo en la pestaña Asistencia.`;
      if (alGuardar) alGuardar(hoy);
    } catch (e) { guardado = false; $('msg').textContent = 'No se pudo guardar: ' + (e.message || e) + '. Vuelve a tocar «Cerrar y guardar».'; }
  }
  function cerrar() { clearInterval(timerCod); clearInterval(timerReloj); if (unsub) unsub(); caja.remove(); }

  caja.addEventListener('click', async e => {
    const n = e.target.closest('.pl-n'); const b = e.target.closest('[data-pl]');
    if (n && n.dataset.id) {
      const id = n.dataset.id, esta = presentes().some(a => a.id === id);
      if (esta) { manual.delete(id); if (registros[id]) quitados.add(id); } else { quitados.delete(id); if (!registros[id]) manual.add(id); }
      if (guardado) { guardado = false; $('msg').textContent = 'Cambiaste la lista: toca «Cerrar y guardar» otra vez.'; }
      pintarLista(); return;
    }
    if (!b) return;
    if (b.dataset.pl === 'guardar') { if (!guardado) await guardar(false); else cerrar(); b.textContent = 'Listo, cerrar'; }
    if (b.dataset.pl === 'salir') { if (!guardado) { try { await updateDoc(ref, { abierto: false, fin: Timestamp.now() }); } catch { /* */ } } cerrar(); }
  });

  unsub = onSnapshot(collection(db, 'pases', paseId, 'registros'), snap => {
    registros = {}; snap.forEach(d => { const t = d.data().hora; registros[d.id] = t && t.toDate ? horaTexto(t.toDate()) : 'ahora'; });
    pintarLista();
  }, () => { $('msg').textContent = 'No se pudo leer a quién ya se registró. Revisa la conexión.'; });

  pintarCodigo(); pintarLista(); reloj();
  timerCod = setInterval(rotar, CAMBIO_MS);
  timerReloj = setInterval(reloj, 1000);
}
