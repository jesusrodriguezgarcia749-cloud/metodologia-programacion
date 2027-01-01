// tema.js — página de un subtema individual (tema.html?id=4.3). Reconoce
// "§ " como título de sección, "• " como punto de lista, "TABLA: " como tabla,
// los recuadros del libro ("PARA PENSAR:", "EN EL AULA MEXICANA:",
// "ACTIVIDAD:", "TALLER APA:"…) como cajas de color, y cualquier otra línea
// como párrafo. Admite **negritas** y *cursivas*.
//
// Si se llega con ?buscar=término, ese término se resalta y la página salta
// automáticamente al primer párrafo donde aparece.

const DATA_FILES = Array.from({ length: 2 }, (_, i) => `data/bloque${i + 1}.json`);

const LAB = {};
function enlaceLab(id) {
  const l = LAB[id]; if (!l) return '';
  const mods = l.filter(([h]) => !h.startsWith('constelacion=')), aut = l.filter(([h]) => h.startsWith('constelacion='));
  return `<div class="tema-lab"><strong>En el Laboratorio:</strong> ${mods.map(([h, t]) => `<a href="laboratorio.html#${h}">${t} →</a>`).join(' ')}${aut.length ? `<span class="tema-lab-aut">Fichas de autores: ${aut.map(([h, t]) => `<a href="laboratorio.html#${h}">${t}</a>`).join(' · ')}</span>` : ''}</div>`;
}

function escaparHTML(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Marcado ligero dentro del texto: **negritas** y *cursivas*.
function marcado(htmlEscapado) {
  return htmlEscapado
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

// Escapa, aplica el marcado y resalta el término buscado solo en el texto
// (nunca dentro de las etiquetas HTML).
function resaltarTexto(texto, termino) {
  const html = marcado(escaparHTML(texto));
  if (!termino) return html;
  const seguro = termino.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(`(${seguro})`, 'ig');
  return html.split(/(<[^>]+>)/).map(trozo =>
    trozo.startsWith('<') ? trozo : trozo.replace(re, '<mark class="tema-highlight">$1</mark>')
  ).join('');
}

// Recuadros del libro. Cada uno es una sola línea "ETIQUETA: texto"; dentro
// del texto, " ¶ " separa párrafos y "¶• " marca un punto de lista.
const RECUADROS = {
  'RECUERDA': 'callout',
  'IMPORTANTE': 'callout',
  'NOTA': 'callout',
  'PREGUNTAS DE ARRANQUE': 'arranque',
  'PARA PENSAR': 'pensar',
  'EN EL AULA MEXICANA': 'aula',
  'ACTIVIDAD': 'actividad',
  'TALLER APA': 'apa',
  'CONEXIÓN CON TU CARRERA': 'conexion',
  'IDEA CLAVE': 'idea',
  'RESUMEN DEL TEMA': 'resumen',
  'EN LA INDUSTRIA GASTRONÓMICA': 'aula',
  'EN LA INDUSTRIA DEL SOFTWARE': 'aula',
  'Y SI TU ESTUDIO ES CUALITATIVO': 'pensar',
  'Y SI TU ESTUDIO ES MIXTO': 'pensar',
  'ERRORES COMUNES': 'apa',
  'TU PROTOCOLO': 'actividad',
  'PARA SABER MÁS': 'conexion',
  'EJEMPLO RESUELTO': 'resuelto',
  'CASO COMPLETO': 'caso',
  'EJERCICIOS': 'ejercicios',
  'ASÍ SE VE EN UN ARTÍCULO': 'articulo',
};
const RE_RECUADRO = new RegExp(`^(${Object.keys(RECUADROS).join('|')}):\\s*(.*)$`, 's');

// Etiqueta de origen: lo que marca el programa del ITES o lo que agrega el docente.
function etiquetaOrigen(s) {
  const p = [];
  if (s.etapa) p.push(`<span class="et et-etapa">${escaparHTML(s.etapa)}</span>`);
  (s.ites || []).forEach(x => p.push(`<span class="et et-ites">Programa ITES · ${escaparHTML(x)}</span>`));
  (s.complemento || []).forEach(x => p.push(`<span class="et et-docente">Complemento del docente · ${escaparHTML(x)}</span>`));
  return p.length ? `<div class="et-fila" style="margin:6px 0 18px">${p.join('')}</div>` : '';
}

function tipoDeLinea(linea) {
  if (linea.startsWith('§ ')) return 'titulo';
  if (linea.startsWith('TABLA: ')) return 'tabla';
  if (linea.startsWith('MAPA: ')) return 'mapa';
  if (linea.startsWith('FLUJO: ')) return 'flujo';
  if (linea.startsWith('IMAGEN: ')) return 'imagen';
  if (RE_RECUADRO.test(linea)) return 'recuadro';
  if (linea.startsWith('• ')) return 'bullet';
  return 'parrafo';
}

function cuerpoRecuadro(texto, termino) {
  let html = '';
  let lista = [];
  const cerrar = () => { if (lista.length) { html += `<ul class="tema-bullet-list">${lista.join('')}</ul>`; lista = []; } };
  texto.split(/\s*¶\s*/).forEach(trozo => {
    if (!trozo) return;
    if (trozo.startsWith('• ')) { lista.push(`<li>${resaltarTexto(trozo.slice(2), termino)}</li>`); return; }
    cerrar();
    html += `<p>${resaltarTexto(trozo, termino)}</p>`;
  });
  cerrar();
  return html;
}

function tablaHTML(texto, termino) {
  const filas = texto.split(/\s*¶\s*/).filter(Boolean).map(f => f.split('|').map(c => c.trim()));
  const [cab, ...resto] = filas;
  return `<div class="tema-tabla-wrap"><table class="tema-tabla">
    <thead><tr>${cab.map(c => `<th>${resaltarTexto(c, termino)}</th>`).join('')}</tr></thead>
    <tbody>${resto.map(f => `<tr>${f.map(c => `<td>${resaltarTexto(c, termino)}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>`;
}

// ---- Visuales del compendio
// MAPA: Centro ¶ 🎯 Rama uno: idea; idea ¶ 🧪 Rama dos: idea ¶ …   (mapa conceptual: centro y ramas)
const COL_MAPA = ['#2E6FA8', '#3F7A4F', '#C0503F', '#8E5BA8', '#E07B39', '#2BA3A0', '#C98A2C', '#5B6B86'];
function mapaHTML(texto, termino) {
  const [centro, ...ramas] = texto.split(/\s*¶\s*/).filter(Boolean);
  const R = ramas.map((r, i) => {
    const k = r.indexOf(':'), tit = k > 0 ? r.slice(0, k) : r, det = k > 0 ? r.slice(k + 1).split(/\s*;\s*/).filter(Boolean) : [];
    return `<div class="mc-rama" style="--c:${COL_MAPA[i % COL_MAPA.length]}"><b>${resaltarTexto(tit.trim(), termino)}</b>${det.length ? `<ul>${det.map(d => `<li>${resaltarTexto(d, termino)}</li>`).join('')}</ul>` : ''}</div>`;
  });
  const mitad = Math.ceil(R.length / 2);
  return `<figure class="mc-mapa" aria-label="Mapa conceptual: ${escaparHTML(centro)}"><div class="mc-col">${R.slice(0, mitad).join('')}</div><div class="mc-centro"><span>${resaltarTexto(centro, termino)}</span></div><div class="mc-col">${R.slice(mitad).join('')}</div><figcaption>Mapa conceptual</figcaption></figure>`;
}
// FLUJO: Paso uno: texto ¶ Paso dos: texto ¶ …   (diagrama de pasos en orden)
function flujoHTML(texto, termino) {
  const P = texto.split(/\s*¶\s*/).filter(Boolean);
  return `<ol class="fl-flujo">${P.map((p, i) => { const k = p.indexOf(':'); return `<li style="--c:${COL_MAPA[i % COL_MAPA.length]}"><span class="fl-n">${i + 1}</span><div><b>${resaltarTexto(k > 0 ? p.slice(0, k) : p, termino)}</b>${k > 0 ? `<p>${resaltarTexto(p.slice(k + 1).trim(), termino)}</p>` : ''}</div></li>`; }).join('')}</ol>`;
}
// IMAGEN: ruta | pie de imagen
function imagenHTML(texto) {
  const [src, pie] = texto.split('|').map(x => x.trim());
  return `<figure class="tema-fig"><img src="${escaparHTML(src)}" alt="${escaparHTML(pie || '')}" loading="lazy">${pie ? `<figcaption>${escaparHTML(pie)}</figcaption>` : ''}</figure>`;
}
// En EJERCICIOS, los trozos que empiezan con «R:» son la respuesta comentada, que se abre con un clic.
function ejerciciosHTML(texto, termino) {
  let html = '', n = 0;
  texto.split(/\s*¶\s*/).filter(Boolean).forEach(t => {
    if (t.startsWith('R:')) html += `<details class="ej-resp"><summary>Ver la respuesta comentada</summary><p>${resaltarTexto(t.slice(2).trim(), termino)}</p></details>`;
    else { n++; html += `<p class="ej-preg"><b>${n}.</b> ${resaltarTexto(t.replace(/^•\s*/, ''), termino)}</p>`; }
  });
  return html;
}

function renderContenido(contenido, termino) {
  let html = '';
  let bulletBuffer = [];

  const cerrarLista = () => {
    if (bulletBuffer.length) {
      html += `<ul class="tema-bullet-list">${bulletBuffer.map(b => `<li>${resaltarTexto(b, termino)}</li>`).join('')}</ul>`;
      bulletBuffer = [];
    }
  };

  contenido.forEach(linea => {
    const tipo = tipoDeLinea(linea);
    if (tipo === 'bullet') { bulletBuffer.push(linea.slice(2)); return; }
    cerrarLista();

    if (tipo === 'titulo') {
      html += `<h3 class="tema-section-title">${resaltarTexto(linea.slice(2), termino)}</h3>`;
    } else if (tipo === 'tabla') {
      html += tablaHTML(linea.slice(7), termino);
    } else if (tipo === 'mapa') {
      html += mapaHTML(linea.slice(6), termino);
    } else if (tipo === 'flujo') {
      html += flujoHTML(linea.slice(7), termino);
    } else if (tipo === 'imagen') {
      html += imagenHTML(linea.slice(8));
    } else if (tipo === 'recuadro') {
      const m = linea.match(RE_RECUADRO);
      const etiqueta = m[1].toUpperCase();
      const clase = RECUADROS[etiqueta];
      if (clase === 'callout') {
        html += `<div class="tema-callout"><span class="tema-callout-tag">${etiqueta}</span><p>${resaltarTexto(m[2], termino)}</p></div>`;
      } else if (clase === 'idea') {
        html += `<blockquote class="tema-idea">${resaltarTexto(m[2], termino)}</blockquote>`;
      } else if (clase === 'ejercicios') {
        html += `<div class="tema-recuadro tema-recuadro-ejercicios"><span class="tema-recuadro-tag">${etiqueta}</span>${ejerciciosHTML(m[2], termino)}</div>`;
      } else {
        html += `<div class="tema-recuadro tema-recuadro-${clase}"><span class="tema-recuadro-tag">${etiqueta}</span>${cuerpoRecuadro(m[2], termino)}</div>`;
      }
    } else {
      html += `<p>${resaltarTexto(linea, termino)}</p>`;
    }
  });

  cerrarLista();
  return html;
}

async function init(idDirecto) {
  const params = new URLSearchParams(window.location.search);
  const idBuscado = idDirecto || params.get('id');
  const termino = idDirecto ? '' : (params.get('buscar') || '').trim();
  const root = document.getElementById('tema-root');
  const pager = document.getElementById('tema-pager');

  if (!idBuscado) {
    root.innerHTML = `<div class="tema-card"><p>No se especificó ningún subtema. <a href="compendio.html">Volver al compendio</a>.</p></div>`;
    return;
  }

  const bloquesData = await Promise.all(DATA_FILES.map(url => fetch(url).then(r => r.json())));

  const plano = [];
  bloquesData.forEach(b => {
    b.subtemas.forEach(s => plano.push({ bloqueNum: b.bloque, bloqueNombre: b.nombre, subtema: s }));
  });

  const idx = plano.findIndex(item => item.subtema.id === idBuscado);

  if (idx === -1) {
    root.innerHTML = `<div class="tema-card"><p>No encontramos el subtema "${escaparHTML(idBuscado)}". <a href="compendio.html">Volver al compendio</a>.</p></div>`;
    return;
  }

  const actual = plano[idx];
  const s = actual.subtema;

  document.title = `${s.titulo} — Métodos de la investigación`;

  const notaBusqueda = termino
    ? `<p class="tema-buscar-nota" style="margin:0 0 16px; font-size:.85em; color:#8A8177;">
        Resultado para "<strong>${escaparHTML(termino)}</strong>" —
        <a href="compendio.html?buscar=${encodeURIComponent(termino)}">ver todos los resultados</a>
      </p>`
    : '';

  root.innerHTML = `
    <article class="tema-card">
      <p class="tema-block-label">Tema ${actual.bloqueNum} · ${escaparHTML(actual.bloqueNombre)}</p>
      <div class="tema-head">
        <span class="tema-id">${escaparHTML(s.id)}</span>
        <h1>${resaltarTexto(s.titulo, termino)}</h1>
      </div>
      ${etiquetaOrigen(s)}
      ${notaBusqueda}
      ${renderContenido(s.contenido, termino)}
      ${enlaceLab(s.id)}
    </article>
  `;

  if (termino) {
    requestAnimationFrame(() => {
      const marca = root.querySelector('mark.tema-highlight');
      if (marca) marca.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  const anterior = idx > 0 ? plano[idx - 1] : null;
  const siguiente = idx < plano.length - 1 ? plano[idx + 1] : null;

  pager.innerHTML = `
    ${anterior
      ? `<a href="tema.html?id=${encodeURIComponent(anterior.subtema.id)}"><span class="pager-label">← Anterior</span><span class="pager-title">${anterior.subtema.id} ${escaparHTML(anterior.subtema.titulo)}</span></a>`
      : `<span class="placeholder"></span>`}
    ${siguiente
      ? `<a href="tema.html?id=${encodeURIComponent(siguiente.subtema.id)}" class="next"><span class="pager-label">Siguiente →</span><span class="pager-title">${siguiente.subtema.id} ${escaparHTML(siguiente.subtema.titulo)}</span></a>`
      : `<span class="placeholder"></span>`}
  `;
  document.dispatchEvent(new CustomEvent('tema:renderizado', { detail: { id: s.id } }));
}

function conectarBuscador() {
  const form = document.getElementById('tema-search-form');
  const input = document.getElementById('tema-search-input');
  if (!form || !input) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (q) window.location.href = `compendio.html?buscar=${encodeURIComponent(q)}`;
  });
}

// Cambia de subtema sin recargar la página (lo usa el lector en voz alta
// para seguir leyendo el siguiente subtema sin interrumpirse).
window.irASubtema = async (id) => {
  history.pushState({ id }, '', `tema.html?id=${encodeURIComponent(id)}`);
  await init(id);
  window.scrollTo({ top: 0, behavior: 'smooth' });
};
window.addEventListener('popstate', () => init());

document.addEventListener('DOMContentLoaded', () => {
  conectarBuscador();
  init();
});
