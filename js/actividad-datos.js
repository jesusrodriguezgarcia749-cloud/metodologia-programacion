// actividad-datos.js — lee el tiempo activo y lo escrito/pegado de un alumno (ver actividad.js)
// y lo junta por día, sumando todos sus dispositivos.
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

export function mesesDel(inicio, fin) {
  const out = []; let [y, m] = inicio.split('-').map(Number); const [yf, mf] = fin.split('-').map(Number);
  while (y < yf || (y === yf && m <= mf)) { out.push(`${y}-${String(m).padStart(2, '0')}`); m++; if (m > 12) { m = 1; y++; } }
  return out;
}

export async function leerActividad(db, g, a, meses) {
  const dias = {};
  await Promise.all(meses.map(async mes => {
    try {
      const s = await getDoc(doc(db, 'grupos', g, 'alumnos', a, 'atlas', 'tarea-actividad-' + mes));
      if (!s.exists()) return;
      const D = s.data();
      Object.keys(D).forEach(k => {
        const m = k.match(/^d_(\d{4}-\d{2}-\d{2})_/); if (!m) return;
        const x = D[k] || {}, t = dias[m[1]] || (dias[m[1]] = { s: 0, t: 0, q: 0, g: 0, p: {} });
        t.s += x.s || 0; t.t += x.t || 0; t.q += x.q || 0; t.g += x.g || 0;
        Object.entries(x.p || {}).forEach(([pg, v]) => { t.p[pg] = (t.p[pg] || 0) + v; });
      });
    } catch { /* sin datos de ese mes */ }
  }));
  return dias;
}

// Resumen: total, semana actual (lunes a domingo), porcentaje escrito y pegados grandes.
export function resumirActividad(dias, hoy = new Date()) {
  const lunes = new Date(hoy); lunes.setHours(0, 0, 0, 0); lunes.setDate(lunes.getDate() - ((lunes.getDay() + 6) % 7));
  const desde = lunes.toLocaleDateString('en-CA');
  let s = 0, sem = 0, t = 0, q = 0, g = 0; const paginas = {};
  Object.entries(dias).forEach(([f, d]) => {
    s += d.s; t += d.t; q += d.q; g += d.g; if (f >= desde) sem += d.s;
    Object.entries(d.p).forEach(([pg, v]) => { paginas[pg] = (paginas[pg] || 0) + v; });
  });
  const escrito = t + q ? Math.round(t / (t + q) * 100) : null;
  return { segundos: s, semana: sem, tecleado: t, pegado: q, grandes: g, escrito, paginas, diasActivos: Object.keys(dias).filter(f => dias[f].s > 0).length };
}

// Minutos de trabajo independiente que el calendario estima hasta una fecha.
export function minutosEstimados(curso, hasta) {
  let m = 0;
  (curso.sesiones || []).forEach(x => { if (x.fecha <= hasta) m += x.minIndep || 0; });
  (curso.eventos || []).forEach(x => { if (x.fecha <= hasta) m += x.minIndep || 0; });
  return m;
}
export function minutosTotales(curso) { return minutosEstimados(curso, '9999-12-31'); }

export const horasTexto = seg => {
  const min = Math.round(seg / 60), h = Math.floor(min / 60), r = min % 60;
  if (!h) return `${r} min`;
  return r ? `${h} h ${r} min` : `${h} h`;
};
