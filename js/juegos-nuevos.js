/* juegos-nuevos.js — Cinco formas de juego distintas a «elegir la opción».
   · clasificar: tocas una tarjeta y la mandas a su cubeta (o la arrastras).
   · ordenar:    acomodas las piezas en el orden correcto.
   · memorama:   encuentras las parejas palabra-definición.
   · armar:      construyes una oración eligiendo una pieza para cada hueco.
   · mision:     retos encadenados, como un cuarto de escape: cada acierto abre un candado.
   Todos son práctica: no cuentan para la calificación. Guardan la mejor marca en el navegador
   y avisan al Monitor del docente con H.reportar(). H trae las utilidades de tareas.js. */

const CSS = `
.jn{--jn-az:#2E6FA8;--jn-ve:#3F7A4F;--jn-ro:#C0503F;--jn-os:#16213A;font-size:1rem}
.jn-top{display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;justify-content:space-between;margin:.2rem 0 .8rem;font-weight:700;color:var(--jn-os)}
.jn-top span{background:#fff;border:1px solid #DDE2EA;border-radius:999px;padding:.25rem .75rem}
.jn-intro{margin:.2rem 0 1rem;color:#374151;line-height:1.5}
.jn-btn{font:700 1rem var(--font-body,sans-serif);background:var(--jn-os);color:#fff;border:0;border-radius:999px;padding:.7rem 1.4rem;cursor:pointer}
.jn-btn.sec{background:#fff;color:var(--jn-os);border:2px solid var(--jn-os)}
.jn-btns{display:flex;gap:.6rem;flex-wrap:wrap;margin-top:1rem}
.jn-fb{margin-top:.8rem;padding:.8rem 1rem;border-radius:14px;line-height:1.45}
.jn-fb.ok{background:#E2F1E6;border:2px solid #9CC7A8}.jn-fb.mal{background:#FCE8E4;border:2px solid #E8A99C}
.jn-fin{text-align:center;padding:1.2rem .6rem}.jn-fin .jn-trofeo{font-size:4rem;animation:jnBrinca .8s cubic-bezier(.3,1.6,.5,1) infinite alternate}
.jn-fin h3{font:700 1.6rem "Fraunces",serif;margin:.4rem 0}
@keyframes jnBrinca{to{transform:translateY(-12px) scale(1.08)}}
@keyframes jnSacude{0%,100%{transform:none}25%{transform:translateX(-8px)}75%{transform:translateX(8px)}}
@keyframes jnEntra{from{opacity:0;transform:translateY(24px) scale(.96)}to{opacity:1;transform:none}}
@keyframes jnPop{0%{transform:scale(1)}50%{transform:scale(1.12)}100%{transform:scale(1)}}
/* clasificar */
.jc-mazo{min-height:9rem;display:grid;place-items:center;margin-bottom:1rem}
.jc-carta{background:#fff;border:3px solid var(--jn-os);border-radius:18px;padding:1rem 1.2rem;max-width:560px;width:100%;box-shadow:0 10px 24px rgba(0,0,0,.12);text-align:center;animation:jnEntra .4s ease both;cursor:grab;touch-action:none;user-select:none}
.jc-carta .e{font-size:2.2rem;display:block}.jc-carta p{margin:.4rem 0 0;font-weight:600;font-size:1.08rem;line-height:1.4}
.jc-carta.sel{outline:4px solid #F2C14E;outline-offset:3px}.jc-carta.mal{animation:jnSacude .4s}
.jc-carta.vuela{transition:transform .45s cubic-bezier(.5,0,.6,1),opacity .45s;opacity:0}
.jc-cubetas{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:.7rem}
.jc-cub{border:3px dashed var(--c);background:color-mix(in srgb,var(--c) 10%,#fff);border-radius:18px;padding:.8rem .6rem;text-align:center;cursor:pointer;font:700 1rem var(--font-body,sans-serif);color:var(--jn-os);min-height:5.5rem;transition:transform .15s,background .2s}
.jc-cub .i{font-size:1.7rem;display:block}.jc-cub small{display:block;font-weight:600;color:#555;margin-top:.2rem}
.jc-cub:hover,.jc-cub.sobre{transform:translateY(-3px);background:color-mix(in srgb,var(--c) 22%,#fff)}
.jc-cub.pop{animation:jnPop .4s}
/* ordenar */
.jo-lista{list-style:none;padding:0;margin:0;display:grid;gap:.5rem}
.jo-pieza{display:flex;align-items:center;gap:.7rem;background:#fff;border:2px solid #C9CED6;border-radius:14px;padding:.7rem .9rem;font-weight:600;cursor:pointer;user-select:none;animation:jnEntra .35s ease both}
.jo-pieza b{display:grid;place-items:center;min-width:2rem;height:2rem;border-radius:50%;background:#EDEFF2;color:var(--jn-os)}
.jo-pieza.sel{border-color:#F2C14E;box-shadow:0 0 0 3px #F2C14E55;transform:scale(1.02)}
.jo-pieza.ok{border-color:var(--jn-ve);background:#E2F1E6}.jo-pieza.ok b{background:var(--jn-ve);color:#fff}
.jo-pieza.mal{border-color:var(--jn-ro);background:#FCE8E4;animation:jnSacude .4s}
.jo-ayuda{font-size:.92rem;color:#555;margin:.2rem 0 .7rem}
/* memorama */
.jm-tablero{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:.6rem;perspective:900px}
.jm-carta{position:relative;height:8.5rem;cursor:pointer;transform-style:preserve-3d;transition:transform .45s}
.jm-carta.vuelta,.jm-carta.hecha{transform:rotateY(180deg)}
.jm-cara{position:absolute;inset:0;border-radius:14px;backface-visibility:hidden;display:grid;place-items:center;padding:.5rem;text-align:center;line-height:1.25}
.jm-dorso{background:linear-gradient(135deg,#16213A,#2E6FA8);color:#fff;font-size:2.2rem;box-shadow:0 6px 14px rgba(0,0,0,.18)}
.jm-frente{background:#fff;border:3px solid #C9CED6;transform:rotateY(180deg);font-size:.88rem;font-weight:600}
.jm-frente.t{font:700 1.02rem "Fraunces",serif;color:var(--jn-ro)}
.jm-carta.hecha .jm-frente{border-color:var(--jn-ve);background:#E2F1E6}
/* armar */
.ja-frase{background:#fff;border:3px solid var(--jn-os);border-radius:18px;padding:1rem 1.2rem;font-size:1.15rem;line-height:1.9;margin-bottom:1rem}
.ja-hueco{display:inline-block;min-width:7rem;border-bottom:3px dashed #9AA3B2;padding:0 .3rem;color:#9AA3B2;font-weight:700;transition:all .3s}
.ja-hueco.lleno{border-bottom-style:solid;color:var(--jn-os);background:#FFF4DE;border-radius:6px 6px 0 0}
.ja-hueco.activo{border-bottom-color:#F2C14E;color:#B07A00}
.ja-hueco.ok{background:#E2F1E6;border-bottom-color:var(--jn-ve)}.ja-hueco.mal{background:#FCE8E4;border-bottom-color:var(--jn-ro)}
.ja-paso{font-weight:700;margin:.2rem 0 .5rem}
.ja-ops{display:grid;gap:.5rem}
.ja-op{text-align:left;font:600 1rem var(--font-body,sans-serif);background:#fff;border:2px solid #C9CED6;border-radius:12px;padding:.7rem .9rem;cursor:pointer;animation:jnEntra .3s ease both}
.ja-op:hover{border-color:var(--jn-az)}
/* misión */
.jmi-candados{display:flex;gap:.5rem;justify-content:center;font-size:2rem;margin:.3rem 0 .8rem}
.jmi-candados span{transition:transform .4s}.jmi-candados span.abre{animation:jnPop .5s}
.jmi-vidas{letter-spacing:.15em}
.jmi-historia{background:#16213A;color:#F4F5F8;border-radius:18px;padding:1rem 1.2rem;line-height:1.55;margin-bottom:1rem;animation:jnEntra .4s ease both}
.jmi-historia b{color:#F2C14E}
.jmi-reto{background:#fff;border:3px solid var(--jn-os);border-radius:18px;padding:1rem 1.2rem;animation:jnEntra .4s ease both}
.jmi-reto h4{margin:0 0 .6rem;font:700 1.15rem "Fraunces",serif}
`;
let cssPuesto = false;
const ponerCSS = () => { if (cssPuesto) return; cssPuesto = true; const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); };
const mezclar = a => { const c = [...a]; for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; };
const reloj = () => { const t0 = Date.now(); return () => Math.round((Date.now() - t0) / 1000); };
const mmss = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

// Pantalla final común: marca, récord y botones.
function final(cont, H, C, { titulo, detalle, marca, marcaTxt, mejorEsMenor }, otra) {
  const clave = `clase_${C.clave}_mejor`, previa = H.lsGet(clave), pv = previa ? Number(String(previa).split('|')[0]) : null;
  const record = pv === null || (mejorEsMenor ? marca < pv : marca > pv);
  if (record) H.lsSet(clave, `${marca}|${marcaTxt}`);
  H.reportar({ estado: 'termino', marca, detalle: marcaTxt, rondas: H.increment(1), mejor: record ? marcaTxt : String(previa || '').split('|')[1] || '' });
  cont.innerHTML = `<div class="jn jn-fin"><div class="jn-trofeo">${record ? '🏆' : '🎉'}</div><h3>${titulo}</h3><p>${detalle}</p>
    <p>${record ? '🏅 <b>¡Nueva mejor marca!</b>' : `Tu mejor marca: <b>${H.esc(String(previa).split('|')[1] || '')}</b>`}</p>
    <div class="jn-btns" style="justify-content:center"><button type="button" class="jn-btn" id="jn-otra">Jugar otra vez</button></div>
    <p style="font-size:.85rem;color:#666;margin-top:1rem">🎮 Juego de práctica: no cuenta para tu calificación.</p></div>`;
  cont.querySelector('#jn-otra').addEventListener('click', otra);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ============================================================ CLASIFICAR
// C: { clave, intro, cubetas: [[id, nombre, color, icono, ayuda]], items: [{e, q, c, x}], n }
export function clasificar(cont, C, H) {
  ponerCSS();
  const inicio = () => {
    const mazo = mezclar(C.items).slice(0, C.n || 10), t = reloj();
    let i = 0, bien = 0, fallos = 0, primerIntento = true;
    H.reportar({ estado: 'jugando', i: 0, n: mazo.length, bien: 0 });
    const pintar = () => {
      if (i >= mazo.length) return final(cont, H, C, { titulo: `${bien} de ${mazo.length} a la primera`, detalle: `Tiempo: ${mmss(t())} · errores: ${fallos}`, marca: bien * 1000 - t(), marcaTxt: `${bien}/${mazo.length} en ${mmss(t())}` }, inicio);
      const x = mazo[i]; primerIntento = true;
      cont.innerHTML = `<div class="jn"><div class="jn-top"><span>🃏 ${i + 1} de ${mazo.length}</span><span>✅ ${bien}</span><span>⏱ <b id="jc-t">${mmss(t())}</b></span></div>
        <p class="jn-intro">${C.intro}</p>
        <div class="jc-mazo"><div class="jc-carta" tabindex="0" id="jc-carta"><span class="e">${x.e || '🃏'}</span><p>${H.esc(x.q)}</p></div></div>
        <div class="jc-cubetas">${C.cubetas.map(([id, n, col, ico, ay]) => `<button type="button" class="jc-cub" data-c="${id}" style="--c:${col}"><span class="i">${ico || '📥'}</span>${H.esc(n)}${ay ? `<small>${H.esc(ay)}</small>` : ''}</button>`).join('')}</div>
        <div id="jc-fb" aria-live="polite"></div></div>`;
      const reloj1 = setInterval(() => { const e = cont.querySelector('#jc-t'); if (!e) return clearInterval(reloj1); e.textContent = mmss(t()); }, 1000);
      H.detener(() => clearInterval(reloj1));
      const carta = cont.querySelector('#jc-carta');
      const soltar = (c, cub) => {
        if (c === x.c) {
          if (primerIntento) bien++;
          cub.classList.add('pop'); carta.classList.add('vuela');
          const r1 = carta.getBoundingClientRect(), r2 = cub.getBoundingClientRect();
          carta.style.transform = `translate(${r2.left + r2.width / 2 - r1.left - r1.width / 2}px,${r2.top - r1.top}px) scale(.3)`;
          cont.querySelector('#jc-fb').innerHTML = `<div class="jn-fb ok"><b>${primerIntento ? '¡Bien!' : 'Ahora sí.'}</b> ${H.esc(x.x || '')}</div><div class="jn-btns"><button type="button" class="jn-btn" id="jc-sig">Siguiente →</button></div>`;
          cont.querySelectorAll('.jc-cub').forEach(b => b.disabled = true);
          H.reportar({ estado: 'jugando', i: i + 1, bien });
          cont.querySelector('#jc-sig').addEventListener('click', () => { clearInterval(reloj1); i++; pintar(); });
          cont.querySelector('#jc-sig').focus({ preventScroll: true });
        } else {
          if (primerIntento) { fallos++; H.fallo(x, C.cubetas.find(k => k[0] === x.c)[1], C.cubetas.find(k => k[0] === c)[1]); }
          primerIntento = false; carta.classList.remove('mal'); carta.style.animation = ''; void carta.offsetWidth; carta.classList.add('mal'); carta.addEventListener('animationend', () => { carta.style.animation = 'none'; }, { once: true });
          cont.querySelector('#jc-fb').innerHTML = `<div class="jn-fb mal"><b>No va ahí.</b> Piénsalo otra vez y elige otra cubeta.</div>`;
        }
      };
      cont.querySelectorAll('.jc-cub').forEach(b => b.addEventListener('click', () => soltar(b.dataset.c, b)));
      // Arrastrar con el dedo o el ratón (además de tocar la cubeta).
      let arr = null;
      // La animación de entrada se queda «pegada» y le gana al movimiento: se suelta al terminar y al tocar la tarjeta.
      carta.addEventListener('animationend', () => { carta.style.animation = 'none'; }, { once: true });
      carta.addEventListener('pointerdown', e => { carta.style.animation = 'none'; arr = { x: e.clientX, y: e.clientY }; carta.setPointerCapture(e.pointerId); carta.style.transition = 'none'; });
      carta.addEventListener('pointermove', e => {
        if (!arr) return; carta.style.transform = `translate(${e.clientX - arr.x}px,${e.clientY - arr.y}px) rotate(${(e.clientX - arr.x) / 30}deg)`;
        cont.querySelectorAll('.jc-cub').forEach(b => { const r = b.getBoundingClientRect(); b.classList.toggle('sobre', e.clientX > r.left && e.clientX < r.right && e.clientY > r.top && e.clientY < r.bottom); });
      });
      carta.addEventListener('pointerup', e => {
        if (!arr) return; arr = null; carta.style.transition = ''; const s = cont.querySelector('.jc-cub.sobre');
        cont.querySelectorAll('.jc-cub').forEach(b => b.classList.remove('sobre'));
        if (s) soltar(s.dataset.c, s); else carta.style.transform = '';
        if (s && s.dataset.c !== x.c) carta.style.transform = '';
      });
    };
    pintar();
  };
  inicio();
}

// ============================================================ ORDENAR
// C: { clave, intro, rondas: [{ titulo, pasos: ['primero', 'segundo', …], x }] }
export function ordenar(cont, C, H) {
  ponerCSS();
  const inicio = () => {
    const rondas = mezclar(C.rondas).slice(0, C.n || C.rondas.length), t = reloj();
    let r = 0, intentosTot = 0;
    H.reportar({ estado: 'jugando', i: 0, n: rondas.length });
    const ronda = () => {
      if (r >= rondas.length) return final(cont, H, C, { titulo: '¡Todo en orden!', detalle: `${rondas.length} ${rondas.length === 1 ? 'ronda' : 'rondas'} · ${intentosTot} revisiones · ${mmss(t())}`, marca: t() + intentosTot * 15, marcaTxt: `${intentosTot} revisiones en ${mmss(t())}`, mejorEsMenor: true }, inicio);
      const R = rondas[r]; let orden = mezclar(R.pasos.map((p, k) => ({ p, k }))); let sel = null, fijas = new Set(), intentos = 0;
      while (orden.every((o, k) => o.k === k) && orden.length > 1) orden = mezclar(orden);
      const pintar = (msg = '') => {
        cont.innerHTML = `<div class="jn"><div class="jn-top"><span>🧩 Ronda ${r + 1} de ${rondas.length}</span><span>🔁 Revisiones: ${intentos}</span><span>⏱ ${mmss(t())}</span></div>
          <p class="jn-intro"><b>${H.esc(R.titulo)}</b></p><p class="jo-ayuda">${C.intro}</p>
          <ol class="jo-lista">${orden.map((o, k) => `<li class="jo-pieza ${fijas.has(k) ? 'ok' : ''} ${sel === k ? 'sel' : ''}" data-k="${k}" tabindex="0"><b>${k + 1}</b><span>${H.esc(o.p)}</span></li>`).join('')}</ol>
          <div class="jn-btns"><button type="button" class="jn-btn" id="jo-rev">Revisar el orden</button></div><div id="jo-fb" aria-live="polite">${msg}</div></div>`;
        cont.querySelectorAll('.jo-pieza').forEach(li => li.addEventListener('click', () => {
          const k = Number(li.dataset.k); if (fijas.has(k)) return;
          if (sel === null) { sel = k; pintar(); return; }
          if (sel !== k) { [orden[sel], orden[k]] = [orden[k], orden[sel]]; }
          sel = null; pintar();
        }));
        cont.querySelector('#jo-rev').addEventListener('click', () => {
          intentos++; intentosTot++; fijas = new Set(orden.map((o, k) => o.k === k ? k : -1).filter(k => k >= 0));
          if (fijas.size === orden.length) {
            H.reportar({ estado: 'jugando', i: r + 1 });
            pintar(`<div class="jn-fb ok"><b>¡Orden correcto${intentos === 1 ? ' a la primera' : ''}!</b> ${H.esc(R.x || '')}</div><div class="jn-btns"><button type="button" class="jn-btn" id="jo-sig">${r + 1 >= rondas.length ? 'Ver resultado' : 'Siguiente ronda →'}</button></div>`);
            cont.querySelector('#jo-rev').disabled = true;
            cont.querySelector('#jo-sig').addEventListener('click', () => { r++; ronda(); });
          } else {
            if (intentos === 1) H.fallo({ q: R.titulo, x: R.x }, R.pasos.join(' → '), orden.map(o => o.p).join(' → '));
            pintar(`<div class="jn-fb mal">Las piezas en <b>verde</b> ya están en su lugar. Cambia de lugar las demás: toca una y luego la otra.</div>`);
            cont.querySelectorAll('.jo-pieza:not(.ok)').forEach(li => li.classList.add('mal'));
          }
        });
      };
      pintar();
    };
    ronda();
  };
  inicio();
}

// ============================================================ MEMORAMA
// C: { clave, intro, pares: [{ a: 'término', b: 'definición' }], n }
export function memorama(cont, C, H) {
  ponerCSS();
  const inicio = () => {
    const pares = mezclar(C.pares).slice(0, C.n || 6), t = reloj();
    const cartas = mezclar(pares.flatMap((p, k) => [{ k, txt: p.a, t: true }, { k, txt: p.b, t: false }]));
    let abiertas = [], hechas = new Set(), movs = 0, bloqueo = false;
    H.reportar({ estado: 'jugando', i: 0, n: pares.length });
    cont.innerHTML = `<div class="jn"><div class="jn-top"><span>🧠 Parejas: <b id="jm-p">0</b> de ${pares.length}</span><span>👆 Movimientos: <b id="jm-m">0</b></span><span>⏱ <b id="jm-t">0:00</b></span></div>
      <p class="jn-intro">${C.intro}</p>
      <div class="jm-tablero">${cartas.map((c, i) => `<div class="jm-carta" data-i="${i}" tabindex="0" role="button" aria-label="Carta ${i + 1}"><div class="jm-cara jm-dorso">❓</div><div class="jm-cara jm-frente ${c.t ? 't' : ''}">${H.esc(c.txt)}</div></div>`).join('')}</div>
      <div id="jm-fb" aria-live="polite"></div></div>`;
    const rel = setInterval(() => { const e = cont.querySelector('#jm-t'); if (!e) return clearInterval(rel); e.textContent = mmss(t()); }, 1000);
    H.detener(() => clearInterval(rel));
    cont.querySelectorAll('.jm-carta').forEach(el => el.addEventListener('click', () => {
      const i = Number(el.dataset.i); if (bloqueo || hechas.has(cartas[i].k) || abiertas.includes(i)) return;
      el.classList.add('vuelta'); abiertas.push(i);
      if (abiertas.length < 2) return;
      movs++; cont.querySelector('#jm-m').textContent = movs;
      const [a, b] = abiertas, A = cartas[a], B = cartas[b];
      if (A.k === B.k && A.t !== B.t) {
        hechas.add(A.k); abiertas = [];
        [a, b].forEach(j => cont.querySelector(`.jm-carta[data-i="${j}"]`).classList.add('hecha'));
        cont.querySelector('#jm-p').textContent = hechas.size;
        cont.querySelector('#jm-fb').innerHTML = `<div class="jn-fb ok"><b>${H.esc(pares[A.k].a)}:</b> ${H.esc(pares[A.k].b)}</div>`;
        H.reportar({ estado: 'jugando', i: hechas.size });
        if (hechas.size === pares.length) { clearInterval(rel); setTimeout(() => final(cont, H, C, { titulo: '¡Encontraste todas las parejas!', detalle: `${movs} movimientos · ${mmss(t())}`, marca: movs * 10 + t(), marcaTxt: `${movs} movimientos en ${mmss(t())}`, mejorEsMenor: true }, inicio), 900); }
      } else {
        bloqueo = true;
        setTimeout(() => { [a, b].forEach(j => cont.querySelector(`.jm-carta[data-i="${j}"]`).classList.remove('vuelta')); abiertas = []; bloqueo = false; }, 1100);
      }
    }));
  };
  inicio();
}

// ============================================================ ARMAR
// C: { clave, intro, retos: [{ titulo, partes: ['texto', {h: 'Nombre del hueco', ops: [{t, ok, x}]}, 'texto', …], x }] }
export function armar(cont, C, H) {
  ponerCSS();
  const inicio = () => {
    const retos = mezclar(C.retos).slice(0, C.n || C.retos.length), t = reloj();
    let r = 0, aciertos = 0, total = 0;
    H.reportar({ estado: 'jugando', i: 0, n: retos.length });
    const reto = () => {
      if (r >= retos.length) return final(cont, H, C, { titulo: `${aciertos} de ${total} piezas a la primera`, detalle: `${retos.length} ${retos.length === 1 ? 'oración armada' : 'oraciones armadas'} · ${mmss(t())}`, marca: aciertos * 1000 - t(), marcaTxt: `${aciertos}/${total} en ${mmss(t())}` }, inicio);
      const R = retos[r], huecos = R.partes.filter(p => typeof p !== 'string'), elegidas = [];
      let h = 0, primera = true;
      const frase = () => R.partes.map(p => {
        if (typeof p === 'string') return H.esc(p);
        const k = huecos.indexOf(p), e = elegidas[k];
        return `<span class="ja-hueco ${e ? 'lleno ok' : ''} ${k === h ? 'activo' : ''}">${e ? H.esc(e.t) : H.esc(p.h)}</span>`;
      }).join('');
      const pintar = (fb = '') => {
        const H0 = huecos[h];
        cont.innerHTML = `<div class="jn"><div class="jn-top"><span>🧱 Reto ${r + 1} de ${retos.length}</span><span>✅ ${aciertos}</span><span>⏱ ${mmss(t())}</span></div>
          <p class="jn-intro"><b>${H.esc(R.titulo)}</b> · ${C.intro}</p>
          <div class="ja-frase">${frase()}</div>
          ${H0 ? `<p class="ja-paso">Elige: <b>${H.esc(H0.h)}</b></p><div class="ja-ops">${mezclar(H0.ops.map((o, k) => ({ ...o, k }))).map(o => `<button type="button" class="ja-op" data-k="${o.k}">${H.esc(o.t)}</button>`).join('')}</div>` : ''}
          <div id="ja-fb" aria-live="polite">${fb}</div></div>`;
        cont.querySelectorAll('.ja-op').forEach(b => b.addEventListener('click', () => {
          const o = H0.ops[Number(b.dataset.k)];
          if (o.ok) {
            if (primera) aciertos++; total++; elegidas[h] = o; h++; primera = true;
            if (h >= huecos.length) {
              H.reportar({ estado: 'jugando', i: r + 1, bien: aciertos });
              pintar(`<div class="jn-fb ok"><b>¡Quedó armada!</b> ${H.esc(R.x || '')}</div><div class="jn-btns"><button type="button" class="jn-btn" id="ja-sig">${r + 1 >= retos.length ? 'Ver resultado' : 'Siguiente reto →'}</button></div>`);
              cont.querySelector('#ja-sig').addEventListener('click', () => { r++; reto(); });
            } else pintar(`<div class="jn-fb ok"><b>Bien.</b> ${H.esc(o.x || '')}</div>`);
          } else {
            if (primera) { total++; H.fallo({ q: R.titulo + ' · ' + H0.h, x: o.x }, H0.ops.find(z => z.ok).t, o.t); }
            primera = false; b.disabled = true; b.style.animation = 'jnSacude .4s';
            cont.querySelector('#ja-fb').innerHTML = `<div class="jn-fb mal"><b>Esa pieza no encaja.</b> ${H.esc(o.x || '')}</div>`;
          }
        }));
      };
      pintar();
    };
    reto();
  };
  inicio();
}

// ============================================================ MISIÓN (cuarto de escape)
// C: { clave, titulo, historia, vidas, retos: [{ titulo, q, ops: ['correcta', …], x, pista }], final }
export function mision(cont, C, H) {
  ponerCSS();
  const inicio = () => {
    const retos = C.retos, t = reloj();
    let r = 0, vidas = C.vidas || 3;
    H.reportar({ estado: 'jugando', i: 0, n: retos.length });
    const candados = () => retos.map((_, k) => `<span class="${k === r - 1 ? 'abre' : ''}">${k < r ? '🔓' : '🔒'}</span>`).join('');
    const intro = () => {
      cont.innerHTML = `<div class="jn"><div class="jmi-candados">${candados()}</div><div class="jmi-historia">${C.historia}</div>
        <p class="jn-intro">Tienes <b>${vidas} vidas</b>. Cada reto resuelto abre un candado. Si pierdes todas las vidas, vuelves a empezar la misión.</p>
        <div class="jn-btns"><button type="button" class="jn-btn" id="jmi-go">🚪 Empezar la misión</button></div></div>`;
      cont.querySelector('#jmi-go').addEventListener('click', reto);
    };
    const reto = (fb = '') => {
      if (r >= retos.length) return final(cont, H, C, { titulo: '¡Misión cumplida!', detalle: `${C.final || 'Abriste todos los candados.'} · vidas restantes: ${vidas} · ${mmss(t())}`, marca: vidas * 1000 - t(), marcaTxt: `${vidas} ${vidas === 1 ? 'vida' : 'vidas'} en ${mmss(t())}` }, inicio);
      const R = retos[r], ops = mezclar(R.ops.map((o, k) => ({ o, k })));
      cont.innerHTML = `<div class="jn"><div class="jn-top"><span>🗝️ Reto ${r + 1} de ${retos.length}</span><span class="jmi-vidas">${'❤️'.repeat(vidas)}${'🤍'.repeat(Math.max(0, (C.vidas || 3) - vidas))}</span><span>⏱ ${mmss(t())}</span></div>
        <div class="jmi-candados">${candados()}</div>
        <div class="jmi-reto"><h4>${H.esc(R.titulo)}</h4><p>${R.q}</p><div class="ja-ops">${ops.map(x => `<button type="button" class="ja-op" data-k="${x.k}">${H.esc(x.o)}</button>`).join('')}</div>
        ${R.pista ? '<button type="button" class="jn-btn sec" id="jmi-pista" style="margin-top:.7rem">💡 Pista</button><p id="jmi-pt" hidden></p>' : ''}</div>
        <div id="jmi-fb" aria-live="polite">${fb}</div></div>`;
      const bp = cont.querySelector('#jmi-pista'); if (bp) bp.addEventListener('click', () => { bp.hidden = true; const p = cont.querySelector('#jmi-pt'); p.hidden = false; p.innerHTML = '💡 ' + H.esc(R.pista); });
      cont.querySelectorAll('.ja-op').forEach(b => b.addEventListener('click', () => {
        const k = Number(b.dataset.k);
        if (k === 0) {
          r++; H.reportar({ estado: 'jugando', i: r });
          cont.querySelectorAll('.ja-op').forEach(x => x.disabled = true); b.style.borderColor = '#3F7A4F'; b.style.background = '#E2F1E6';
          cont.querySelector('#jmi-fb').innerHTML = `<div class="jn-fb ok"><b>🔓 ¡Candado abierto!</b> ${H.esc(R.x || '')}</div><div class="jn-btns"><button type="button" class="jn-btn" id="jmi-sig">${r >= retos.length ? '🏁 Salir' : 'Siguiente candado →'}</button></div>`;
          cont.querySelector('.jmi-candados').innerHTML = candados();
          cont.querySelector('#jmi-sig').addEventListener('click', () => reto());
        } else {
          vidas--; H.fallo({ q: R.titulo, x: R.x }, R.ops[0], R.ops[k]);
          if (vidas <= 0) {
            cont.innerHTML = `<div class="jn jn-fin"><div class="jn-trofeo">💥</div><h3>¡Te quedaste sin vidas!</h3><p>Llegaste al candado ${r + 1} de ${retos.length}. Repasa y vuelve a intentarlo.</p><p class="jn-fb ok" style="text-align:left"><b>La respuesta era:</b> ${H.esc(R.ops[0])}. ${H.esc(R.x || '')}</p><div class="jn-btns" style="justify-content:center"><button type="button" class="jn-btn" id="jn-otra">Empezar de nuevo</button></div></div>`;
            H.reportar({ estado: 'termino', detalle: `sin vidas en el candado ${r + 1}` });
            cont.querySelector('#jn-otra').addEventListener('click', inicio); return;
          }
          b.disabled = true; b.style.animation = 'jnSacude .4s'; b.style.borderColor = '#C0503F';
          cont.querySelector('.jmi-vidas').innerHTML = `${'❤️'.repeat(vidas)}${'🤍'.repeat((C.vidas || 3) - vidas)}`;
          cont.querySelector('#jmi-fb').innerHTML = `<div class="jn-fb mal"><b>💔 Perdiste una vida.</b> Intenta otra vez.</div>`;
        }
      }));
    };
    intro();
  };
  inicio();
}
