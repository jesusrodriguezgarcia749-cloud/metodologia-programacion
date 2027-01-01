// Encuesta en vivo: el alumno entra con su grupo, nombre y PIN y elige una opción.
// Su voto se guarda en grupos/{g}/alumnos/{a}/atlas/tarea-encuesta-{id}; la diapositiva lo ve al instante.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { getFirestore, collection, getDocs, getDoc, doc, setDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
import { MATERIA } from "./materia.js";

const db = getFirestore(initializeApp(firebaseConfig));
const SESSION_KEY = `${MATERIA.prefijo}_sesion_alumno`;
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const q = new URLSearchParams(location.search);
const id = (q.get("id") || "").toLowerCase().replace(/[^a-z0-9-]+/g, "-").slice(0, 60);
const pregunta = q.get("p") || "", opciones = (q.get("o") || "").split("|").filter(Boolean).slice(0, 8);
const slug = n => n.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-");
let sesion = null;
try { sesion = JSON.parse(sessionStorage.getItem(SESSION_KEY)); } catch (e) { /* */ }

$("en-pregunta").textContent = pregunta || "Encuesta";
if (!id || !opciones.length) { $("en-login").hidden = true; $("en-msg").textContent = "Este enlace no es válido. Escanea de nuevo el código de la diapositiva."; }

async function grupos() {
  const sel = $("en-grupo");
  try {
    const s = await getDocs(collection(db, "grupos"));
    sel.innerHTML = '<option value="">— Elige tu grupo —</option>' + s.docs.map(d => `<option value="${esc(d.id)}">${esc(d.data().nombre || d.id)}</option>`).join("");
  } catch (e) { sel.innerHTML = '<option value="">No se pudieron cargar los grupos</option>'; }
}
function votar() {
  $("en-login").hidden = true; $("en-votar").hidden = false;
  $("en-hola").textContent = `Hola, ${sesion.nombre.split(" ")[0]}. Elige una opción:`;
  $("en-ops").innerHTML = opciones.map((o, i) => `<button type="button" class="en-op" data-i="${i}">${esc(o)}</button>`).join("");
  $("en-ops").querySelectorAll("button").forEach(b => b.addEventListener("click", async () => {
    const r = Number(b.dataset.i);
    $("en-ops").querySelectorAll("button").forEach(x => x.disabled = true);
    try {
      await setDoc(doc(db, "grupos", sesion.grupoId, "alumnos", sesion.alumnoId, "atlas", "tarea-encuesta-" + id),
        { r, opcion: opciones[r], pregunta, nombre: sesion.nombre, pinVerificado: sesion.pin, fecha: serverTimestamp() });
      $("en-ops").querySelectorAll("button").forEach(x => x.classList.toggle("elegida", x === b));
      $("en-msg").textContent = "✅ ¡Listo! Tu respuesta ya aparece en la pantalla. Puedes cambiarla si quieres.";
    } catch (e) { $("en-msg").textContent = "No se pudo enviar. Revisa tu conexión e intenta otra vez."; }
    $("en-ops").querySelectorAll("button").forEach(x => x.disabled = false);
  }));
}
$("en-form").addEventListener("submit", async e => {
  e.preventDefault();
  const g = $("en-grupo").value, nombre = $("en-nombre").value, pin = $("en-pin").value.trim();
  if (!g || !nombre.trim() || !pin) return;
  const a = slug(nombre), s = await getDoc(doc(db, "grupos", g, "alumnos", a)).catch(() => null);
  if (!s || !s.exists() || String(s.data().pin) !== pin) { $("en-msg").textContent = "No encontramos ese nombre y PIN en el grupo elegido."; return; }
  sesion = { grupoId: g, alumnoId: a, nombre: s.data().nombre, pin };
  try { sessionStorage.setItem(SESSION_KEY, JSON.stringify(sesion)); } catch (x) { /* */ }
  $("en-msg").textContent = ""; votar();
});
if (id && opciones.length) { if (sesion && sesion.grupoId) votar(); else grupos(); }
