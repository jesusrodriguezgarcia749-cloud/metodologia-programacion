/* =====================================================================
   MOTOR DE DIAPOSITIVAS — Metodología de la Investigación · LudoMente Studio
   Este archivo NO se edita. Lo usan todas las presentaciones.
   ===================================================================== */
(function () {
  const REVEAL = "https://cdn.jsdelivr.net/npm/reveal.js@5.1.0/";
  const AQUI = (document.currentScript && document.currentScript.src) || location.href;   // para cargar pasos.js junto a este archivo

  /* ---------- 1. Estilos ---------- */
  function link(href) {
    const l = document.createElement("link");
    l.rel = "stylesheet"; l.href = href;
    document.head.appendChild(l);
  }
  link(REVEAL + "dist/reveal.css");
  link("https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Public+Sans:wght@400;500;600;700&display=swap");

  const css = `
  :root{--marino:#16213A;--marino2:#22304F;--rojo:#2E5E8C;--beige:#F4F6F9;--arena:#D3D9E3;--tinta:#1A1A1A;--gris:#4F5868;--blanco:#FFFFFF}
  html,body{height:100%;margin:0;background:var(--beige)}
  .reveal{font-family:"Public Sans",Calibri,Arial,sans-serif;color:var(--tinta);font-size:40px}
  .reveal .slides{text-align:left}
  .reveal .slides section{padding:0 56px;box-sizing:border-box}
  .reveal h1,.reveal h2,.reveal h3{font-family:"Fraunces",Cambria,Georgia,serif;color:var(--marino);text-transform:none;letter-spacing:-.01em;line-height:1.12;margin:0 0 .55em}
  .reveal h1{font-size:2.2em;font-weight:700}
  .reveal h2{font-size:1.45em;font-weight:600}
  .reveal h3{font-size:1.05em;font-weight:600}
  .reveal p{line-height:1.45;margin:.35em 0}
  .reveal .backgrounds .slide-background{background:var(--beige)}
  .reveal .backgrounds .slide-background::after{content:"";position:absolute;left:0;right:0;bottom:0;height:8px;background:var(--rojo)}
  /* Listas */
  .reveal ul.puntos{list-style:none;margin:0;padding:0}
  .reveal ul.puntos li{position:relative;padding-left:1.15em;margin:.5em 0;line-height:1.38}
  .reveal ul.puntos li::before{content:"";position:absolute;left:0;top:.5em;width:.42em;height:.42em;background:var(--rojo)}
  .reveal ul.puntos li b{color:var(--marino)}
  /* Dos columnas con imagen */
  .con-imagen{display:grid;grid-template-columns:1.6fr 1fr;gap:36px;align-items:center}
  .con-imagen ul.puntos{font-size:1em}
  .con-imagen.sin-imagen{grid-template-columns:1fr}
  .obs{display:grid;grid-template-columns:1fr 1.3fr;gap:36px;align-items:center}
  .obs img{width:100%;height:600px;object-fit:cover;object-position:var(--encuadre,50% 50%);margin:0;border:0}
  .obs .completa img{height:auto;max-height:600px;object-fit:contain}
  .obs ul.puntos{font-size:.88em}
  .obs ul.puntos li{margin:.38em 0}
  .obs h2{font-size:1.15em;margin-bottom:.35em}
  .con-imagen img,.d-imagen img{width:100%;max-height:520px;object-fit:cover;margin:0;border:0;box-shadow:0 0 0 1px var(--arena)}
  .etiqueta{display:inline-block;width:fit-content;background:var(--rojo);color:#fff;font:600 .6em "Public Sans",sans-serif;padding:.3em .8em;margin-bottom:.8em}
  /* Portada del día */
  .d-portadaDia{color:#fff}
  .d-portadaDia .pd{display:grid;grid-template-columns:1.1fr 1fr;gap:56px;align-items:center}
  .d-portadaDia .pd.sola{grid-template-columns:1fr}
  .d-portadaDia .tema{font-size:.68em;color:var(--arena);margin-bottom:1.6em}
  .d-portadaDia .dia{font-size:.75em;color:#E3C47E;font-weight:600;margin-bottom:.3em}
  .d-portadaDia h1{color:#fff;font-size:1.9em}
  .d-portadaDia .sub{color:var(--arena);font-size:.85em;margin-top:.2em}
  .d-portadaDia .duracion{display:inline-block;margin-top:1.4em;background:var(--rojo);color:#fff;font-weight:600;font-size:.68em;padding:.45em 1.3em;border-radius:999px}
  .d-portadaDia img{width:100%;height:auto;max-height:560px;object-fit:contain;margin:0;border:0;box-shadow:0 18px 40px rgba(0,0,0,.35)}
  /* Objetivos */
  .d-objetivos .banda{background:var(--rojo);color:#fff;font:600 .8em "Public Sans",sans-serif;padding:.7em 1.2em;margin:0 -56px 1.1em}
  .d-objetivos .intro{font-style:italic;color:var(--gris);margin-bottom:.8em}
  /* Dato */
  .d-dato{text-align:center}
  .d-dato .cifra{font-family:"Fraunces",serif;font-weight:700;color:var(--rojo);font-size:4.2em;line-height:1;margin:0 0 .2em}
  .d-dato .texto{font-size:1.05em;max-width:24em;margin:0 auto;color:var(--marino)}
  .d-dato .fuente{font-size:.6em;color:var(--gris);margin-top:1.2em}
  /* Tabla */
  .reveal table.tabla{width:100%;border-collapse:collapse;font-size:.9em;margin:0}
  .reveal table.tabla th{background:var(--marino);color:#fff;text-align:left;padding:.55em .8em;border:0;font-weight:600}
  .reveal table.tabla td{padding:.6em .8em;border:0;border-bottom:1px solid var(--arena);vertical-align:top;line-height:1.35}
  .reveal table.tabla tr:nth-child(even) td{background:#E9EDF3}
  .reveal table.tabla td:first-child{font-weight:600;color:var(--marino)}
  .reveal table.tabla.densa{font-size:.68em}
  .reveal table.tabla.densa td{padding:.45em .8em}
  .pista-abajo{font-size:.6em;color:var(--gris);margin-top:.9em}
  /* Pausa activa */
  .d-pausa{color:#fff}
  .d-pausa h2{color:#fff;font-size:1.7em}
  .d-pausa .dur{font-size:.7em;color:#D3D9E3;margin-bottom:1em}
  .d-pausa .caja{background:rgba(255,255,255,.12);padding:.9em 1.1em;line-height:1.45}
  .d-pausa .pa-nombre{color:#fff;font-size:1.25em;margin:.1em 0 .45em}
  .d-pausa .pa-pasos{text-align:left;margin:0 auto;padding:.8em 1.1em .8em 2.4em;max-width:30em}
  .d-pausa .pa-pasos li{margin:.35em 0;font-size:.82em}
  .d-pausa .pa-otra{margin-top:1em;font:inherit;font-size:.5em;color:#fff;background:rgba(255,255,255,.15);border:1px solid rgba(255,255,255,.45);border-radius:999px;padding:.4em 1.2em;cursor:pointer}
  .d-pausa .pa-otra:hover{background:rgba(255,255,255,.28)}
  /* Imagen y video */
  .d-imagen figure{margin:0}
  .d-imagen figcaption,.d-video .pie{font-size:.65em;color:var(--gris);margin-top:.6em}
  .vacio{border:3px dashed var(--gris);color:var(--gris);padding:2em 1em;text-align:center;font-size:.7em;line-height:1.5}
  .marco-video{position:relative;width:100%;max-width:920px;margin:0 auto;aspect-ratio:16/9;background:#000}
  .abrir-yt{color:var(--rojo);font-weight:600;text-decoration:none}
  .abrir-yt:hover{text-decoration:underline}
  .marco-video iframe,.marco-video video{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}
  /* Pregunta */
  .d-pregunta{text-align:center}
  .d-pregunta .preg{font-family:"Fraunces",serif;font-size:1.4em;font-weight:600;color:var(--marino);max-width:18em;margin:0 auto .9em;line-height:1.2}
  .d-pregunta .resp{display:inline-block;background:var(--marino);color:#fff;padding:.55em 1em;font-size:.95em;line-height:1.4;max-width:30em;text-align:left}
  .d-pregunta .pista{font-size:.6em;color:var(--gris);margin-top:1em}
  /* Ejemplo del proyecto */
  .ej-cab{display:grid;grid-template-columns:auto 1fr;gap:.2em .9em;align-items:baseline;margin-bottom:.7em}
  .ej-num{font:700 .6em "Public Sans",sans-serif;background:var(--rojo);color:#fff;padding:.4em .8em;white-space:nowrap;align-self:start}
  .ej-preg{font-family:"Fraunces",serif;font-weight:600;font-size:1.05em;color:var(--marino);line-height:1.25}
  .ej-resp{background:#fff;border-left:8px solid var(--marino);padding:.7em .9em;font-size:.78em;line-height:1.45}
  .ej-fuente{font-size:.58em;color:var(--gris);margin-top:.7em;line-height:1.4}
  /* Repaso relámpago */
  .reveal ol.rep{list-style:none;margin:0;padding:0;counter-reset:r}
  .reveal ol.rep li{counter-increment:r;position:relative;padding-left:1.9em;margin:0 0 .55em;font-size:.82em;line-height:1.3}
  .reveal ol.rep li::before{content:counter(r);position:absolute;left:0;top:0;width:1.35em;height:1.35em;border-radius:50%;background:var(--rojo);color:#fff;font-weight:700;font-size:.85em;display:flex;align-items:center;justify-content:center}
  .reveal ol.rep .q{display:block;font-weight:600;color:var(--marino)}
  .reveal ol.rep .a{display:inline-block;margin-top:.2em;background:var(--marino);color:#fff;padding:.15em .6em;font-size:.9em}
  /* Cita */
  .d-cita blockquote{font-family:"Fraunces",serif;font-size:1.35em;font-weight:500;color:var(--marino);margin:0;padding:0 0 0 .8em;border-left:8px solid var(--rojo);box-shadow:none;width:auto;background:none;font-style:normal;line-height:1.3}
  .d-cita .autor{color:var(--gris);font-size:.68em;margin-top:1em;padding-left:1.5em}
  /* Proyecto del curso: ensayo final */
  .d-proyecto{color:#fff}
  .d-proyecto .marca{font-size:.7em;color:var(--arena);margin-bottom:.4em}
  .d-proyecto h2{color:#fff}
  .d-proyecto .pr{display:grid;grid-template-columns:auto 1fr;gap:.2em 1em;margin:.7em 0;align-items:baseline}
  .d-proyecto .num{font:600 .68em "Public Sans",sans-serif;background:var(--rojo);padding:.35em .8em;white-space:nowrap}
  .d-proyecto .txt{font-family:"Fraunces",serif;font-size:1.05em;line-height:1.3}
  /* Cierre */
  .d-cierre .cols{display:grid;grid-template-columns:repeat(3,1fr);gap:24px}
  .d-cierre .col{background:#fff;padding:.8em .9em;border-top:6px solid var(--rojo);font-size:.82em;line-height:1.45}
  .d-cierre .col h3{font-family:"Public Sans",sans-serif;font-size:.85em;color:var(--rojo);font-weight:700;margin:0 0 .5em}
  /* Botón volver y controles */
  .volver{position:fixed;top:calc(10px + env(safe-area-inset-top,0px));left:10px;z-index:30;font:600 12px "Public Sans",sans-serif;color:var(--marino);background:rgba(255,255,255,.85);border:1px solid rgba(0,0,0,.15);border-radius:999px;padding:5px 11px;text-decoration:none;opacity:.9;transition:opacity .4s}
  .volver:hover{opacity:1}
  .volver.oculto{opacity:0;pointer-events:none}
  .volver:focus-visible{outline:3px solid var(--rojo);outline-offset:2px}
  .reveal .progress{color:var(--rojo);height:5px}
  .reveal .controls{color:var(--marino)}
  .reveal .slide-number{background:transparent;color:var(--gris);font-family:"Public Sans",sans-serif;bottom:16px}
  .panel-docente{position:fixed;left:0;right:0;bottom:0;z-index:35;background:rgba(22,33,58,.95);color:#fff;font:400 15px/1.45 "Public Sans",sans-serif;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));max-height:38vh;overflow-y:auto;border-top:4px solid var(--rojo)}
  .panel-docente b{color:#E3C47E;font-weight:600}
  .panel-docente.oculto{display:none}
  .btn-notas{position:fixed;top:calc(12px + env(safe-area-inset-top,0px));right:12px;z-index:36;font:600 14px "Public Sans",sans-serif;color:#fff;background:var(--rojo);border:0;padding:7px 12px;cursor:pointer}
  .btn-notas:focus-visible{outline:3px solid var(--marino);outline-offset:2px}
  /* Actividad en la plataforma: pasos a la izquierda, QR para entrar a la derecha */
  .d-plataforma .plat{display:grid;grid-template-columns:1fr auto;gap:1.2em;align-items:start}
  .d-plataforma .plat ol{margin:.2em 0 0 1.1em;padding:0;font-size:.68em;line-height:1.36}
  .d-plataforma .plat ol li{margin:.25em 0}
  .d-plataforma .qr-dia{background:#fff;padding:.35em;border:3px solid var(--marino);width:7.4em;text-align:center}
  .d-plataforma .qr-dia svg{display:block;width:100%;height:auto}
  .d-plataforma .qr-dia span{display:block;font:600 .36em "Public Sans",sans-serif;color:var(--marino);margin-top:.3em;line-height:1.3}
  .d-plataforma .tipo-act{display:inline-block;font:600 .5em "Public Sans",sans-serif;color:var(--marino);border:2px solid var(--marino);padding:.2em .7em;margin:0 0 .6em .4em}
  @media (max-width:700px){.d-plataforma .plat{grid-template-columns:1fr}.d-plataforma .qr-dia{width:6em}}
  /* Diagrama que se arma paso a paso: a la izquierda la figura, a la derecha una tarjeta por paso */
  .d-diagramaPasos h2{margin-bottom:.35em}
  .dp{display:grid;grid-template-columns:1.05fr 1fr;gap:.9em;align-items:center}
  .dp-fig svg{display:block;width:100%;height:auto;max-height:560px;overflow:visible}
  .reveal .slides section .dp-fig svg .fragment{transform-box:fill-box;transform-origin:center;transition:opacity .45s ease,transform .6s cubic-bezier(.3,1.35,.55,1),visibility .45s}
  .reveal .slides section .dp-fig svg .dpa-zoom{transform:scale(.2)}
  .reveal .slides section .dp-fig svg .dpa-expandir{transform:scale(1.45)}
  .reveal .slides section .dp-fig svg .dpa-caer{transform:translate(-60px,-170px)}
  .reveal .slides section .dp-fig svg .dpa-derecha{transform:translateX(-90px)}
  /* «resaltar»: la parte ya se ve tenue desde el inicio y se enciende en su paso */
  .reveal .slides section .dp-fig svg .fragment.dpa-resaltar{opacity:.2;visibility:inherit}
  .reveal .slides section .dp-fig svg .fragment.visible{opacity:1;transform:none}
  .reveal .slides section .dp-fig svg .golpe:nth-of-type(2){transition-delay:.15s}
  .reveal .slides section .dp-fig svg .golpe:nth-of-type(3){transition-delay:.3s}
  .reveal .slides section .dp-fig svg .current-fragment.dpa-resaltar{animation:dpLatido 1.4s ease-in-out .3s 2}
  @keyframes dpLatido{0%,100%{transform:scale(1)}50%{transform:scale(1.06)}}
  .dp-cards{display:grid}
  .dp-card{grid-area:1/1;background:#fff;border:2px solid var(--arena);border-top:10px solid var(--c,var(--marino));padding:.65em .8em;box-shadow:0 10px 24px rgba(22,33,58,.12)}
  .reveal .slides section .dp-card.fragment{transform:translateY(-36px);transition:opacity .4s,transform .55s cubic-bezier(.3,1.35,.55,1),visibility .4s}
  .reveal .slides section .dp-card.fragment.visible{transform:none}
  .reveal .slides section .dp-card.fragment.visible.fade-in-then-out:not(.current-fragment){opacity:0;visibility:hidden}
  .dp-card .num{font:700 .44em "Public Sans",sans-serif;letter-spacing:.08em;text-transform:uppercase;color:var(--c,var(--marino))}
  .dp-card h3{font:700 .78em "Fraunces",serif;color:var(--marino);margin:.1em 0 .3em}
  .dp-card p{font-size:.55em;line-height:1.4;margin:.25em 0}
  .dp-card .ej{background:var(--beige);border-left:5px solid var(--c,var(--marino));padding:.35em .55em;margin-top:.45em;font-size:.5em;line-height:1.38}
  .dp-card.intro{border-top-color:var(--arena);text-align:center}
  .dp-card.intro p{font-size:.6em}
  @media (prefers-reduced-motion:reduce){.dp-fig svg .fragment,.dp-card.fragment{transition:opacity .2s!important;transform:none!important}}
  @media (prefers-reduced-motion:reduce){.reveal .slides section{transition:none!important}}`;
  const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  /* ---------- 2. Utilidades ---------- */
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  // Permite **negritas** dentro del texto
  const txt = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\*(.+?)\*/g, "<i>$1</i>");
  function idYoutube(v) {
    if (!v) return "";
    const m = String(v).match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/|live\/)([\w-]{11})/);
    if (m) return m[1];
    return /^[\w-]{11}$/.test(String(v).trim()) ? String(v).trim() : "";
  }
  const lista = (items, paso) => `<ul class="puntos">${(items || []).map(p => `<li${paso ? ' class="fragment"' : ""}>${txt(p)}</li>`).join("")}</ul>`;
  const img = (ruta, alt) => `<img data-src="${esc(ruta)}" alt="${esc(alt || "")}" data-ruta="${esc(ruta)}">`;

  /* ---------- Banco de pausas activas ----------
     Ligeras, en el lugar (de pie junto a la silla o sentados), sin caminar por el salón y sin tocar al compañero.
     No tienen que ver con el tema: solo despiertan. Cada presentación toma una distinta y el botón «Otra pausa»
     cambia a la siguiente. */
  const PAUSAS = [
    { t: "Respiración 4-4-6", k: "Respira", min: 2, pasos: ["De pie, pies separados al ancho de la cadera y hombros sueltos.", "Inhala por la nariz contando **4**.", "Sostén el aire contando **4**.", "Suelta por la boca, despacio, contando **6**. Repite **5 veces**."] },
    { t: "El globo", k: "Respira", min: 2, pasos: ["Pon las dos manos sobre el abdomen.", "Inhala lento por la nariz: siente cómo **se infla el globo** bajo tus manos.", "Exhala lento por la boca: el globo **se desinfla**.", "Cinco respiraciones, cada una más lenta que la anterior."] },
    { t: "Respiración cuadrada", k: "Respira", min: 2, pasos: ["Dibuja un cuadrado en el aire con el dedo mientras respiras.", "Lado 1: inhala en **4** tiempos. Lado 2: sostén en **4**.", "Lado 3: exhala en **4**. Lado 4: sostén vacío en **4**.", "Dibuja **cuatro cuadrados** completos."] },
    { t: "Estírate al cielo", k: "Estira", min: 2, pasos: ["De pie, entrelaza los dedos y sube los brazos con las palmas hacia el techo.", "Crece como si alguien te jalara de la cabeza: **10 segundos**.", "Sin bajar los brazos, inclínate a la derecha **10 segundos** y luego a la izquierda.", "Baja los brazos despacio, soltando el aire."] },
    { t: "Cuello sin prisa", k: "Estira", min: 2, pasos: ["Lleva la oreja derecha hacia el hombro derecho, sin subir el hombro: **15 segundos**.", "Ahora la oreja izquierda hacia el hombro izquierdo.", "Barbilla al pecho y deja que la cabeza pese: **15 segundos**.", "Mira por encima del hombro derecho y luego del izquierdo, lento."] },
    { t: "Hombros fuera", k: "Estira", min: 2, pasos: ["**10 círculos** de hombros hacia atrás, grandes y lentos.", "**10 círculos** hacia adelante.", "Sube los hombros hasta las orejas, apriétalos **5 segundos**… y suéltalos de golpe.", "Repite el apretón **tres veces**: nota la diferencia entre tensión y relajación."] },
    { t: "Manos de escritor", k: "Estira", min: 1, pasos: ["Abre y cierra las manos con fuerza **10 veces**.", "Círculos de muñecas: **10** hacia un lado y **10** hacia el otro.", "Toca cada dedo con el pulgar, ida y vuelta, cada vez más rápido.", "Sacude las manos como si las tuvieras mojadas."] },
    { t: "Torsión en la silla", k: "Estira", min: 2, pasos: ["Sentado, espalda recta y pies en el piso.", "Gira el tronco a la derecha y apóyate en el respaldo: **15 segundos**, respirando.", "Regresa al centro y gira a la izquierda.", "Termina con los brazos colgando hacia el piso, la cabeza relajada, **10 segundos**."] },
    { t: "Piernas despiertas", k: "Estira", min: 2, pasos: ["De pie, apóyate en el respaldo de tu silla.", "Lleva el talón derecho hacia el glúteo y sostén el pie: **15 segundos**. Cambia de pierna.", "Ponte de puntitas y baja despacio: **10 veces**.", "Sacude cada pierna como si te quitaras una hormiga."] },
    { t: "Ojos 20-20", k: "Estira", min: 1, pasos: ["Busca por la ventana o al fondo del salón **el punto más lejano** que veas.", "Míralo fijamente **20 segundos**, sin ver el celular ni la pantalla.", "Frota las palmas hasta calentarlas y cubre los ojos cerrados: **20 segundos** de oscuridad.", "Abre los ojos despacio y parpadea varias veces."] },
    { t: "La sacudida 5-4-3-2-1", k: "Despierta", min: 2, pasos: ["Todos de pie. Sacude la **mano derecha** contando en voz alta del 5 al 1.", "Luego la **izquierda**, la **pierna derecha** y la **pierna izquierda**, del 5 al 1.", "Otra ronda contando del 4 al 1, luego del 3, del 2 y del 1… cada vez más rápido.", "Termina con un grito de grupo: «¡Despiertos!»."] },
    { t: "Marcha en el lugar", k: "Despierta", min: 2, pasos: ["Sin moverte de tu lugar, marcha subiendo las rodillas **30 segundos**.", "Agrega los brazos como si corrieras.", "**10 segundos** a toda velocidad.", "Baja el ritmo poco a poco y termina con tres respiraciones profundas."] },
    { t: "Sentadilla de silla", k: "Despierta", min: 1, pasos: ["De pie frente a tu silla.", "Baja como si te fueras a sentar, roza la silla sin sentarte y vuelve a subir.", "**10 veces**, al ritmo que marque el profesor.", "La última: quédate abajo **5 segundos** antes de subir."] },
    { t: "Cruzados", k: "Coordina", min: 2, pasos: ["De pie: el **codo derecho** toca la **rodilla izquierda**.", "Ahora el **codo izquierdo** a la **rodilla derecha**.", "Alterna **20 veces**, al ritmo de palmadas del profesor.", "Ronda difícil: **mano derecha al talón izquierdo** por detrás. Al cruzar la línea del cuerpo trabajan los dos lados del cerebro."] },
    { t: "Ocho acostado", k: "Coordina", min: 1, pasos: ["Estira el brazo derecho con el pulgar hacia arriba.", "Dibuja en el aire un **8 acostado** (∞) grande y lento; síguelo solo con los ojos, sin mover la cabeza.", "**Cinco veces** con la mano derecha, cinco con la izquierda.", "Y cinco con las dos manos juntas."] },
    { t: "Nariz y oreja", k: "Coordina", min: 1, pasos: ["Mano derecha a la **nariz**; mano izquierda a la **oreja derecha**.", "Aplaude una vez y **cambia**: mano izquierda a la nariz, derecha a la oreja izquierda.", "Repite cada vez más rápido.", "Se vale reírse: es parte del ejercicio."] },
    { t: "Pulgar y meñique", k: "Coordina", min: 1, pasos: ["Cierra los puños frente a ti.", "En una mano saca el **pulgar** y en la otra el **meñique**.", "A la señal, **cambia**: pulgar donde estaba el meñique y meñique donde estaba el pulgar.", "Diez cambios, cada vez más rápido."] },
    { t: "Haz lo que digo, no lo que hago", k: "Juego", min: 2, pasos: ["El profesor da órdenes rápidas: «manos arriba», «tócate la cabeza», «aplaude», «siéntate».", "Pero **hace otra cosa** con su cuerpo para confundir.", "Ustedes obedecen **lo que dice**, no lo que hace.", "Quien se equivoca, se sienta… y la última persona de pie gana."] },
    { t: "Simón dice", k: "Juego", min: 2, pasos: ["Solo se obedece si la orden empieza con **«Simón dice…»**.", "«Simón dice: estírense». «Simón dice: brinquen en su lugar». «¡Siéntense!» (esa no se vale).", "Órdenes cada vez más rápidas.", "Quien se equivoca, se sienta."] },
    { t: "Ritmo en eco", k: "Juego", min: 2, pasos: ["El profesor marca un ritmo corto con palmadas, chasquidos o golpes en la mesa.", "El grupo lo **repite igualito**.", "Cada ronda, el ritmo es un poco más largo o más rápido.", "Al final, que un voluntario invente el ritmo."] },
    { t: "Uno, dos, tres", k: "Juego", min: 3, pasos: ["En parejas, de pie, frente a frente. Cuentan del 1 al 3 por turnos: «uno», «dos», «tres», «uno»…", "Ronda 2: el **uno** se cambia por una **palmada**.", "Ronda 3: el **dos** se cambia por un **chasquido**.", "Ronda 4: el **tres** se cambia por un **brinco**. Casi nadie llega sin reírse."] },
    { t: "Cuenta grupal", k: "Juego", min: 2, pasos: ["Todos de pie y con los ojos cerrados.", "El grupo cuenta del **1 al 20**, una persona a la vez, **sin orden** y sin ponerse de acuerdo.", "Si dos dicen el mismo número al mismo tiempo, **se empieza de nuevo** desde el 1.", "Exige escucharse: es una pausa para la atención."] },
    { t: "Espejo", k: "Juego", min: 2, pasos: ["En parejas, frente a frente y sin tocarse.", "Uno mueve los brazos y la cara **muy despacio**; el otro es su espejo.", "A los **40 segundos**, cambien de papel.", "Reto: que el profesor no adivine quién guía y quién imita."] },
    { t: "Piedra, papel o tijera de cuerpo entero", k: "Juego", min: 2, pasos: ["**Piedra**: agáchate hecho bolita. **Papel**: brazos y piernas abiertos como estrella. **Tijera**: brazos cruzados al frente.", "En parejas, a la cuenta de tres, cada quien hace su figura.", "Tres rondas: quien gana dos se queda de pie, quien pierde da cinco sentadillas suaves.", "Sin moverse de su lugar."] },
    { t: "El árbol", k: "Equilibrio", min: 2, pasos: ["Párate en el pie derecho y apoya la planta del izquierdo en el tobillo o la pantorrilla.", "Junta las palmas frente al pecho: **20 segundos**.", "Cambia de pie.", "Reto: hazlo con los **ojos cerrados**. Se vale apoyarse en la silla."] },
    { t: "Bostezo permitido", k: "Respira", min: 1, pasos: ["Hoy está permitido bostezar: **bosteza a propósito**, grande, con los brazos estirados.", "Otra vez, como gato que despierta: estírate de las puntas de los pies a las puntas de los dedos.", "Tres bostezos más (se contagian solos).", "Termina con una sonrisa forzada de **5 segundos**: la cara también se estira."] },
    { t: "Cinco, cuatro, tres, dos, uno", k: "Respira", min: 2, pasos: ["Sentados, en silencio, nombra para ti **5 cosas que ves**.", "**4 cosas que puedes tocar** desde tu lugar.", "**3 sonidos** que escuchas ahora mismo.", "**2 olores** y **1 respiración** profunda. Sirve para regresar al salón cuando la cabeza anda en otro lado."] },
    { t: "Tamborileo", k: "Despierta", min: 1, pasos: ["Con las yemas de los dedos, tamborilea sobre la mesa **lento**, como lluvia que empieza.", "Cada vez **más rápido**, hasta un aguacero.", "Agrega palmadas sobre los muslos: ¡tormenta!", "Y baja poco a poco hasta el silencio."] },
    { t: "Masaje a uno mismo", k: "Estira", min: 2, pasos: ["Con las yemas, da golpecitos suaves en la cabeza, como lluvia.", "Masajea en círculos las sienes y la mandíbula: ahí se guarda mucha tensión.", "Aprieta suave tus propios hombros y la nuca.", "Termina frotándote las manos y pasándolas por la cara, como si te lavaras."] },
    { t: "Contrarios", k: "Juego", min: 2, pasos: ["El profesor dice una orden y el grupo hace **lo contrario**.", "«Arriba»: se agachan. «Rápido»: se mueven lento. «Silencio»: hacen ruido.", "«Derecha»: miran a la izquierda. «Siéntense»: se ponen de pie.", "Órdenes cada vez más rápidas."] },
  ];
  const hashTxt = s => { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
  const pausaHTML = i => { const p = PAUSAS[((i % PAUSAS.length) + PAUSAS.length) % PAUSAS.length];
    return `<div class="dur">${esc(p.k)} · unos ${p.min} minuto${p.min === 1 ? "" : "s"} · en tu lugar</div>
      <h3 class="pa-nombre">${esc(p.t)}</h3>
      <ol class="caja pa-pasos">${p.pasos.map(x => `<li>${txt(x)}</li>`).join("")}</ol>
      <button type="button" class="pa-otra" title="Cambiar por otra pausa">🔀 Otra pausa</button>`; };
  let nPausa = 0;
  document.addEventListener("click", e => { const b = e.target.closest && e.target.closest(".pa-otra"); if (!b) return; e.stopPropagation(); const c = b.closest(".pa-cuerpo"), i = +c.dataset.i + 1; c.dataset.i = i; c.innerHTML = pausaHTML(i); });

  /* ---------- 3. Plantillas ---------- */
  const P = (typeof PRESENTACION !== "undefined") ? PRESENTACION : { materia: "", diapositivas: [] };
  const COLOR = { portadaDia: "#16213A", pausa: "#2E5E8C", proyecto: "#16213A" };


  // ---------------------------------------------------------------- DIAPOSITIVAS ESPECIALES
  // ruleta:    gira con los nombres del grupo (de la plataforma) y elige a quien participa.
  // encuesta:  los alumnos votan desde su celular y las barras crecen en vivo en la pantalla.
  // viajeMapa: la cámara parte del mapa de las tres rutas y se acerca a la etapa del día.
  const EXTRA_PLANTILLAS = {
    ruleta: d => `
      <h2>${esc(d.titulo || "¿A quién le toca?")}</h2>
      <div class="rl">
        <div class="rl-rueda"><canvas width="620" height="620"></canvas><div class="rl-flecha"></div></div>
        <div class="rl-lado">
          <select class="rl-grupo" aria-label="Grupo"><option value="">Cargando grupos…</option></select>
          <button type="button" class="rl-girar">🎡 Girar</button>
          <div class="rl-ganador">${txt(d.pregunta || "")}</div>
          <label class="rl-quitar"><input type="checkbox" checked> Quitar de la ruleta a quien ya participó</label>
        </div>
      </div>`,
    encuesta: d => `
      <span class="etiqueta">Encuesta en vivo</span>
      <h2>${esc(d.pregunta)}</h2>
      <div class="en">
        <div class="en-barras">${(d.opciones || []).map((o, i) => `<div class="en-fila" data-i="${i}"><span class="en-op">${esc(o)}</span><span class="en-barra"><i></i></span><b class="en-n">0</b></div>`).join("")}</div>
        <div class="en-lado">
          <div class="en-qr"></div>
          <p class="en-ins">Escanea y contesta con tu nombre y PIN</p>
          <select class="en-grupo" aria-label="Grupo"><option value="">Cargando grupos…</option></select>
          <p class="en-total">0 respuestas</p>
        </div>
      </div>`,
    viajeMapa: d => `
      <h2>${esc(d.titulo || "¿En qué parte del camino vamos?")}</h2>
      <div class="vm"><div class="vm-lienzo">${MAPA_RUTAS}</div></div>
      <p class="vm-pie">${txt(d.texto || "")}</p>`,
  };
  const ETAPAS = ["Idea", "Problema", "Literatura", "Alcance", "Hipótesis", "Diseño", "Muestra", "Datos", "Análisis", "Reporte"];
  const MAPA_RUTAS = `<svg viewBox="0 0 1200 560" role="img" aria-label="Mapa de las tres rutas de la investigación"><g font-family="Public Sans,sans-serif" text-anchor="middle">
    <text x="600" y="40" font-size="30" font-weight="700" fill="#1F4E8C">Ruta cuantitativa: diez etapas</text>
    ${ETAPAS.map((e, i) => { const x = 30 + i * 115; return `<g class="vm-et" data-etapa="${i + 1}"><rect x="${x}" y="70" width="105" height="120" rx="16" fill="#E3ECF8" stroke="#2E6FA8" stroke-width="4"/><text x="${x + 52}" y="120" font-size="36" font-weight="700" fill="#1F4E8C">${i + 1}</text><text x="${x + 52}" y="160" font-size="17" font-weight="700" fill="#252734">${e}</text></g>`; }).join("")}
    ${ETAPAS.slice(0, 9).map((e, i) => { const x = 30 + i * 115; return `<path d="M${x + 105} 130 L${x + 115} 130" stroke="#2E6FA8" stroke-width="4"/>`; }).join("")}
    <g><rect x="60" y="250" width="500" height="260" rx="22" fill="#E2F1E6" stroke="#3F7A4F" stroke-width="4"/><text x="310" y="300" font-size="28" font-weight="700" fill="#2E5E3B">Ruta cualitativa</text><circle cx="310" cy="400" r="70" fill="none" stroke="#3F7A4F" stroke-width="6" stroke-dasharray="14 10"/><text x="310" y="412" font-size="26" font-weight="700" fill="#252734">9 etapas</text></g>
    <g><rect x="640" y="250" width="500" height="260" rx="22" fill="#FCEBDD" stroke="#E07B39" stroke-width="4"/><text x="890" y="300" font-size="28" font-weight="700" fill="#A8541F">Ruta mixta</text><circle cx="850" cy="400" r="46" fill="#2E6FA8" fill-opacity=".8"/><circle cx="930" cy="400" r="46" fill="#3F7A4F" fill-opacity=".8"/><text x="890" y="490" font-size="24" font-weight="700" fill="#252734">integración</text></g>
  </g></svg>`;

  // Firebase solo se carga si la diapositiva lo necesita (ruleta o encuesta).
  let FB = null;
  async function firebase() {
    if (FB) return FB;
    const [{ initializeApp }, fs, cfg] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js"),
      import(new URL("../js/firebase-config.js", AQUI).href)]);
    const db = fs.getFirestore(initializeApp(cfg.firebaseConfig, "diapositivas"));
    FB = { db, fs }; return FB;
  }
  async function llenarGrupos(sel) {
    try {
      const { db, fs } = await firebase();
      const snap = await fs.getDocs(fs.collection(db, "grupos"));
      const g = snap.docs.map(x => ({ id: x.id, n: x.data().nombre || x.id })).sort((a, b) => a.n.localeCompare(b.n, "es"));
      sel.innerHTML = '<option value="">Elige el grupo</option>' + g.map(x => `<option value="${esc(x.id)}">${esc(x.n)}</option>`).join("");
      let guardado = ""; try { guardado = localStorage.getItem("diap_grupo") || ""; } catch (e) { /* */ }
      if (g.length === 1) sel.value = g[0].id; else if (guardado && g.some(x => x.id === guardado)) sel.value = guardado;
      sel.addEventListener("change", () => { try { localStorage.setItem("diap_grupo", sel.value); } catch (e) { /* */ } });
      return sel.value;
    } catch (e) { sel.innerHTML = '<option value="">Sin conexión con la plataforma</option>'; return ""; }
  }
  const COL_RULETA = ["#C0503F", "#2E6FA8", "#3F7A4F", "#E07B39", "#8E5BA8", "#C98A2C", "#2BA3A0", "#A63D2F"];

  function iniciarRuleta(sec) {
    if (sec.dataset.listo) return; sec.dataset.listo = "1";
    const cv = sec.querySelector("canvas"), ctx = cv.getContext("2d"), sel = sec.querySelector(".rl-grupo");
    const btn = sec.querySelector(".rl-girar"), gan = sec.querySelector(".rl-ganador"), quitar = sec.querySelector(".rl-quitar input");
    let nombres = [], ang = 0, girando = false;
    const dibujar = () => {
      const n = Math.max(nombres.length, 1), c = 310, r = 300; ctx.clearRect(0, 0, 620, 620);
      for (let i = 0; i < n; i++) {
        const a0 = ang + i * 2 * Math.PI / n, a1 = a0 + 2 * Math.PI / n;
        ctx.beginPath(); ctx.moveTo(c, c); ctx.arc(c, c, r, a0, a1); ctx.closePath();
        ctx.fillStyle = nombres.length ? COL_RULETA[i % COL_RULETA.length] : "#C9CED6"; ctx.fill();
        ctx.strokeStyle = "#fff"; ctx.lineWidth = 3; ctx.stroke();
        if (nombres.length) {
          ctx.save(); ctx.translate(c, c); ctx.rotate(a0 + Math.PI / n); ctx.fillStyle = "#fff";
          ctx.font = `700 ${n > 24 ? 15 : n > 14 ? 19 : 24}px "Public Sans",sans-serif`; ctx.textAlign = "right";
          ctx.fillText(nombres[i].split(" ").slice(0, 2).join(" "), r - 16, 7); ctx.restore();
        }
      }
      ctx.beginPath(); ctx.arc(c, c, 42, 0, 2 * Math.PI); ctx.fillStyle = "#16213A"; ctx.fill();
    };
    const cargar = async () => {
      const g = sel.value; if (!g) { nombres = []; dibujar(); return; }
      const { db, fs } = await firebase();
      const snap = await fs.getDocs(fs.collection(db, "grupos", g, "alumnos"));
      nombres = snap.docs.map(x => x.data().nombre).filter(Boolean).sort(() => Math.random() - .5);
      dibujar();
    };
    sel.addEventListener("change", cargar);
    llenarGrupos(sel).then(cargar); dibujar();
    btn.addEventListener("click", e => {
      e.stopPropagation(); if (girando || !nombres.length) return; girando = true; gan.textContent = "…";
      const total = 2 * Math.PI * (5 + Math.random() * 3), t0 = performance.now(), dur = 4800, a0 = ang;
      const paso = t => {
        const k = Math.min(1, (t - t0) / dur), e2 = 1 - Math.pow(1 - k, 4); ang = a0 + total * e2; dibujar();
        if (k < 1) return requestAnimationFrame(paso);
        const n = nombres.length, rel = ((-Math.PI / 2 - ang) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
        const i = Math.floor(rel / (2 * Math.PI / n)) % n, quien = nombres[i];
        gan.innerHTML = `🎉 <b>${esc(quien)}</b>`; confeti(80);
        if (quitar.checked) setTimeout(() => { nombres.splice(i, 1); dibujar(); }, 1800);
        girando = false;
      };
      requestAnimationFrame(paso);
    });
  }

  function iniciarEncuesta(sec, d, idx) {
    if (sec.dataset.listo) return; sec.dataset.listo = "1";
    const id = d.id || ("s" + idx + "-" + location.pathname.split("/").pop().replace(/\.html$/, "")).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    const url = new URL(`../encuesta.html?id=${encodeURIComponent(id)}&p=${encodeURIComponent(d.pregunta)}&o=${encodeURIComponent((d.opciones || []).join("|"))}`, AQUI).href;
    const qr = sec.querySelector(".en-qr");
    const dibujaQR = () => {
      try {
        const q = qrcode(0, "M"); q.addData(url); q.make();
        const n = q.getModuleCount(), m = 4, t = n + 2 * m; let dd = "";
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) dd += `M${c + m} ${r + m}h1v1h-1z`;
        qr.innerHTML = `<svg viewBox="0 0 ${t} ${t}" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="#fff"/><path d="${dd}" fill="#000"/></svg>`;
      } catch (e) { qr.innerHTML = `<a href="${esc(url)}" target="_blank" rel="noopener">Abrir la encuesta</a>`; }
    };
    if (typeof qrcode === "function") dibujaQR();
    else { const sc = document.createElement("script"); sc.src = new URL("../js/vendor/qrcode.js", AQUI).href; sc.onload = dibujaQR; document.head.appendChild(sc); }
    const sel = sec.querySelector(".en-grupo"), tot = sec.querySelector(".en-total");
    let subs = [];
    const escuchar = async () => {
      subs.forEach(u => u()); subs = [];
      const g = sel.value; if (!g) return;
      const { db, fs } = await firebase();
      const al = await fs.getDocs(fs.collection(db, "grupos", g, "alumnos"));
      const votos = {};
      const pintar = () => {
        const n = (d.opciones || []).map((_, i) => Object.values(votos).filter(v => v === i).length);
        const t = n.reduce((a, b) => a + b, 0), max = Math.max(1, ...n);
        sec.querySelectorAll(".en-fila").forEach((f, i) => { f.querySelector("i").style.width = (n[i] / max * 100) + "%"; f.querySelector(".en-n").textContent = n[i]; });
        tot.textContent = `${t} respuesta${t === 1 ? "" : "s"} de ${al.size}`;
      };
      al.docs.forEach(a => {
        subs.push(fs.onSnapshot(fs.doc(db, "grupos", g, "alumnos", a.id, "atlas", "tarea-encuesta-" + id), s => {
          if (s.exists() && Number.isInteger(s.data().r)) votos[a.id] = s.data().r; else delete votos[a.id];
          pintar();
        }, () => {}));
      });
      pintar();
    };
    sel.addEventListener("change", escuchar);
    llenarGrupos(sel).then(escuchar);
  }

  function iniciarViaje(sec, d) {
    const l = sec.querySelector(".vm-lienzo"); if (!l) return;
    l.style.transition = "none"; l.style.transform = "none";
    sec.querySelectorAll(".vm-et").forEach(g => g.classList.remove("vm-on"));
    const e = Number(d.etapa) || 0; if (!e) return;
    const g = sec.querySelector(`.vm-et[data-etapa="${e}"]`); if (!g) return;
    setTimeout(() => {
      // Se calcula el centro de la etapa dentro del lienzo y la cámara se acerca hacia ella.
      const lr = l.getBoundingClientRect(), gr = g.getBoundingClientRect(), esc2 = 1.7;
      const cx = (gr.left + gr.width / 2 - lr.left) / lr.width, cy = (gr.top + gr.height / 2 - lr.top) / lr.height;
      l.style.transformOrigin = `${cx * 100}% ${cy * 100}%`;
      l.style.transition = "transform 2.2s cubic-bezier(.45,0,.2,1)";
      l.style.transform = `scale(${esc2})`;
      g.classList.add("vm-on");
    }, 1100);
  }

  // Cronómetro: en diapositivas con «cronometro: minutos», un botón lo inicia; el anillo se vacía y se pone rojo al final.
  function cronometro(min) {
    document.querySelectorAll(".crono").forEach(x => x.remove());
    const c = document.createElement("div"); c.className = "crono";
    c.innerHTML = `<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" class="cr-f"/><circle cx="60" cy="60" r="52" class="cr-a"/></svg><b></b><button type="button" title="Cerrar">✕</button>`;
    document.body.appendChild(c);
    const total = min * 60, t0 = Date.now(), arco = c.querySelector(".cr-a"), txt2 = c.querySelector("b"), L = 2 * Math.PI * 52;
    arco.style.strokeDasharray = L;
    const tic = () => {
      const r = Math.max(0, total - (Date.now() - t0) / 1000);
      arco.style.strokeDashoffset = L * (1 - r / total);
      txt2.textContent = `${Math.floor(r / 60)}:${String(Math.floor(r % 60)).padStart(2, "0")}`;
      c.classList.toggle("ultimo", r <= 60);
      if (r <= 0) { c.classList.add("fin"); campana(); clearInterval(h); }
    };
    const h = setInterval(tic, 250); tic();
    c.querySelector("button").onclick = e => { e.stopPropagation(); clearInterval(h); c.remove(); };
  }
  function campana() {
    try { const a = new (window.AudioContext || window.webkitAudioContext)(); [0, .35, .7].forEach(t => { const o = a.createOscillator(), g = a.createGain(); o.frequency.value = 880; o.connect(g); g.connect(a.destination); g.gain.setValueAtTime(.001, a.currentTime + t); g.gain.exponentialRampToValueAtTime(.3, a.currentTime + t + .02); g.gain.exponentialRampToValueAtTime(.001, a.currentTime + t + .3); o.start(a.currentTime + t); o.stop(a.currentTime + t + .32); }); } catch (e) { /* */ }
  }

  // Confeti: en el cierre, al elegir en la ruleta, o con la tecla C.
  function confeti(n = 140) {
    const cv = document.createElement("canvas"); cv.className = "confeti"; cv.width = innerWidth; cv.height = innerHeight; document.body.appendChild(cv);
    const x = cv.getContext("2d"), col = ["#C0503F", "#2E6FA8", "#3F7A4F", "#F2C14E", "#E07B39", "#8E5BA8"];
    const ps = Array.from({ length: n }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * innerWidth * .4, y: innerHeight * .35, vx: (Math.random() - .5) * 16, vy: -Math.random() * 16 - 6, r: Math.random() * 6 + 5, c: col[Math.floor(Math.random() * col.length)], a: Math.random() * 6, va: (Math.random() - .5) * .3 }));
    const t0 = performance.now();
    const paso = t => {
      x.clearRect(0, 0, cv.width, cv.height);
      ps.forEach(p => { p.vy += .38; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r, -p.r / 2, p.r * 2, p.r); x.restore(); });
      if (t - t0 < 4200) requestAnimationFrame(paso); else cv.remove();
    };
    requestAnimationFrame(paso);
  }

  // Títulos tipo terminal (Programación): el título se escribe letra por letra con un cursor.
  function escribirTitulo(sec) {
    const h = sec.querySelector("h2, h1"); if (!h || h.dataset.escrito) return;
    h.dataset.escrito = "1";
    const html = h.innerHTML, texto = h.textContent; h.textContent = ""; h.classList.add("tecleando");
    let i = 0; const paso = () => { i++; h.textContent = texto.slice(0, i); if (i < texto.length) setTimeout(paso, 28); else { h.innerHTML = html; h.classList.remove("tecleando"); } };
    setTimeout(paso, 250);
  }

  function activarExtras() {
    const prog = /programaci/i.test(location.pathname + " " + (P.materia || ""));
    const st = document.createElement("style");
    st.textContent = `
      .rl{display:grid;grid-template-columns:auto 1fr;gap:1.2em;align-items:center}
      .rl-rueda{position:relative;width:460px;height:460px}.rl-rueda canvas{width:100%;height:100%;filter:drop-shadow(0 12px 20px rgba(0,0,0,.2))}
      .rl-flecha{position:absolute;top:-10px;left:50%;transform:translateX(-50%);border:22px solid transparent;border-top:38px solid #16213A}
      .rl-lado{display:flex;flex-direction:column;gap:.5em;text-align:left}
      .rl-grupo,.en-grupo{font:600 .5em "Public Sans",sans-serif;padding:.3em .5em;border-radius:10px;border:2px solid #C9CED6;max-width:16em}
      .rl-girar{font:700 .9em "Public Sans",sans-serif;background:#C0503F;color:#fff;border:0;border-radius:999px;padding:.35em 1.1em;cursor:pointer;width:max-content;box-shadow:0 8px 18px rgba(192,80,63,.35)}
      .rl-ganador{font:700 1.2em "Fraunces",serif;color:#16213A;min-height:1.3em}
      .rl-quitar{font-size:.45em;color:#5C5A55}
      .en{display:grid;grid-template-columns:1fr auto;gap:1em;align-items:center}
      .en-fila{display:grid;grid-template-columns:8em 1fr 2.2em;gap:.4em;align-items:center;margin:.35em 0;font-size:.8em;text-align:left}
      .en-barra{height:1.1em;background:#EDEFF2;border-radius:999px;overflow:hidden}.en-barra i{display:block;height:100%;width:0;background:linear-gradient(90deg,#2E6FA8,#3F7A4F);border-radius:999px;transition:width .8s cubic-bezier(.3,1.3,.5,1)}
      .en-n{font-family:"Fraunces",serif;color:#C0503F}
      .en-lado{text-align:center}.en-qr svg{width:220px;height:220px;background:#fff;padding:6px;border:3px solid #16213A}
      .en-ins,.en-total{font-size:.45em;color:#5C5A55;margin:.3em 0}
      .vm{overflow:hidden;border-radius:18px;background:#fff;box-shadow:0 10px 30px rgba(0,0,0,.1)}.vm-lienzo{padding:1.2em .6em}.vm-lienzo svg{width:100%;height:auto;max-height:430px;display:block}
      .vm-et.vm-on rect{fill:#FFF4DE;stroke:#C0503F;stroke-width:6}.vm-pie{font-size:.7em;margin-top:.5em}
      .crono{position:fixed;right:22px;top:22px;width:150px;height:150px;z-index:99980;background:#fff;border-radius:50%;box-shadow:0 10px 30px rgba(0,0,0,.25);display:grid;place-items:center}
      .crono svg{position:absolute;inset:8px;transform:rotate(-90deg)}.crono .cr-f{fill:none;stroke:#EDEFF2;stroke-width:12}.crono .cr-a{fill:none;stroke:#3F7A4F;stroke-width:12;stroke-linecap:round;transition:stroke-dashoffset .25s linear,stroke .4s}
      .crono b{font:700 34px "Public Sans",sans-serif;color:#16213A;position:relative}.crono button{position:absolute;top:-6px;right:-6px;width:32px;height:32px;border-radius:50%;border:0;background:#16213A;color:#fff;cursor:pointer}
      .crono.ultimo .cr-a{stroke:#C0503F}.crono.fin{animation:crLat .6s ease-in-out 4}
      @keyframes crLat{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
      .btn-crono{font:700 .5em "Public Sans",sans-serif;background:#16213A;color:#fff;border:0;border-radius:999px;padding:.4em 1em;cursor:pointer;margin-top:.6em}
      .confeti{position:fixed;inset:0;z-index:99990;pointer-events:none}
      .tecleando::after{content:"▌";color:#7FD1B9;animation:cursor .7s steps(1) infinite;margin-left:.05em}
      @keyframes cursor{50%{opacity:0}}
      @keyframes glitch{0%{clip-path:inset(0 0 0 0);transform:none}20%{clip-path:inset(12% 0 60% 0);transform:translate(-6px,2px)}40%{clip-path:inset(55% 0 18% 0);transform:translate(6px,-2px)}60%{clip-path:inset(30% 0 40% 0);transform:translate(-3px,0)}100%{clip-path:inset(0 0 0 0);transform:none}}
      .prog-glitch .reveal .slides section.present{animation:glitch .35s steps(2) 1}`;
    document.head.appendChild(st);
    if (prog) document.documentElement.classList.add("prog-glitch");
    const secciones = [...document.querySelectorAll(".reveal .slides > section")];
    // Botón de cronómetro en las diapositivas que lo piden.
    secciones.forEach((sec, i) => {
      const d = P.diapositivas[i] || {};
      if (d.cronometro) {
        const b = document.createElement("button"); b.type = "button"; b.className = "btn-crono"; b.textContent = `⏱ Iniciar cronómetro · ${d.cronometro} min`;
        b.onclick = e => { e.stopPropagation(); cronometro(d.cronometro); };
        (sec.querySelector(".puntos, ol, .plat") || sec).after ? (sec.querySelector(".puntos, .plat") || sec.lastElementChild).insertAdjacentElement("afterend", b) : sec.appendChild(b);
      }
    });
    const alLlegar = () => {
      const sec = Reveal.getCurrentSlide(), i = secciones.indexOf(sec), d = P.diapositivas[i] || {};
      if (d.tipo === "ruleta") iniciarRuleta(sec);
      if (d.tipo === "encuesta") iniciarEncuesta(sec, d, i);
      if (d.tipo === "viajeMapa") iniciarViaje(sec, d);
      if (d.tipo === "cierre" && d.confeti !== false) setTimeout(() => confeti(), 700);
      if (prog) escribirTitulo(sec);
    };
    Reveal.on("slidechanged", alLlegar); Reveal.on("ready", alLlegar);
    document.addEventListener("keydown", e => { if (e.key === "c" || e.key === "C") confeti(); });
  }

  const plantillas = {
    portadaDia: d => `
      <div class="pd${d.imagen ? "" : " sola"}">
        <div>
          ${d.tema ? `<div class="tema">${esc(d.tema)}</div>` : ""}
          ${d.dia ? `<div class="dia">${esc(d.dia)}</div>` : ""}
          <h1>${esc(d.titulo)}</h1>
          ${d.subtitulo ? `<p class="sub">${esc(d.subtitulo)}</p>` : ""}
          ${d.duracion ? `<span class="duracion">${esc(d.duracion)}</span>` : ""}
        </div>
        ${d.imagen ? `<div>${img(d.imagen, d.titulo)}</div>` : ""}
      </div>`,

    objetivos: d => `
      <div class="banda">${esc(d.titulo || "Hoy vas a aprender y hacer esto")}</div>
      ${d.intro ? `<p class="intro">${txt(d.intro)}</p>` : ""}
      ${lista(d.puntos, d.pasoAPaso)}`,

    tema: d => {
      const cuerpo = `${d.etiqueta ? `<span class="etiqueta">${esc(d.etiqueta)}</span>` : ""}
        <h2>${esc(d.titulo)}</h2>${lista(d.puntos, d.pasoAPaso)}`;
      return d.imagen ? `<div class="con-imagen"><div>${cuerpo}</div><div>${img(d.imagen, d.titulo)}</div></div>` : cuerpo;
    },

    tarea: d => plantillas.tema(Object.assign({ etiqueta: "Tarea" }, d)),

    // Imagen grande a la izquierda y lo que hay que observar en ella a la derecha
    observa: d => `
      <div class="obs">
        <div${d.completa ? ' class="completa"' : ""}${d.encuadre ? ` style="--encuadre:${esc(d.encuadre)}"` : ""}>${img(d.imagen, d.titulo)}</div>
        <div><span class="etiqueta">${esc(d.etiqueta || "Observa la imagen")}</span>
          <h2>${esc(d.titulo)}</h2>${lista(d.puntos, d.pasoAPaso !== false)}</div>
      </div>`,

    dato: d => `
      ${d.titulo ? `<h3>${esc(d.titulo)}</h3>` : ""}
      <p class="cifra">${esc(d.cifra)}</p>
      <p class="texto">${txt(d.texto)}</p>
      ${d.fuente ? `<p class="fuente">${esc(d.fuente)}</p>` : ""}`,

    tabla: d => `
      <h2>${esc(d.titulo)}</h2>
      <table class="tabla${(d.filas || []).length > 4 ? " densa" : ""}">
        <thead><tr>${(d.columnas || []).map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead>
        <tbody>${(d.filas || []).map(f => `<tr${d.pasoAPaso ? ' class="fragment"' : ""}>${f.map(c => `<td>${txt(c)}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>
      ${d.subtemas && d.subtemas.length ? `<p class="pista-abajo">Baja con la flecha ↓ para ver cada región a detalle.</p>` : ""}`,

    // Pausa activa: sale del banco (distinta en cada presentación); «fija: true» conserva el texto escrito en la diapositiva.
    pausa: d => d.fija ? `
      <h2>${esc(d.titulo || "¡Pausa activa!")}</h2>
      ${d.duracion ? `<div class="dur">${esc(d.duracion)}</div>` : ""}
      <div class="caja">${txt(d.texto)}</div>` : (i => `
      <h2>¡Pausa activa!</h2>
      <div class="pa-cuerpo" data-i="${i}">${pausaHTML(i)}</div>`)(hashTxt((P.materia || "") + document.title) + 7 * nPausa++),

    // Diagrama que se arma paso a paso. En el SVG, cada elemento con data-paso="n" aparece en el paso n
    // (data-anim: zoom, expandir, caer, derecha o fade); a la derecha va una tarjeta por paso.
    imagen: d => `
      <h2>${esc(d.titulo)}</h2>
      <figure>${img(d.imagen, d.pie || d.titulo)}${d.pie ? `<figcaption>${esc(d.pie)}</figcaption>` : ""}</figure>`,

    video: d => {
      const id = idYoutube(d.youtube);
      const sub = d.subtitulos ? `&cc_load_policy=1&cc_lang_pref=${encodeURIComponent(d.subtitulos)}&hl=${encodeURIComponent(d.subtitulos)}` : "";
      return `
      <h2>${esc(d.titulo)}</h2>
      ${d.mp4
        ? `<div class="marco-video"><video controls preload="none" playsinline src="${esc(d.mp4)}" title="${esc(d.titulo)}"></video></div>`
        : id
        ? `<div class="marco-video"><iframe data-src="https://www.youtube-nocookie.com/embed/${id}?rel=0${sub}" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="${esc(d.titulo)}"></iframe></div>`
        : `<div class="vacio">Aquí va el video. Copia el enlace del video de YouTube y pégalo en el campo youtube.</div>`}
      ${d.pie ? `<p class="pie">${esc(d.pie)}</p>` : ""}
      ${id ? `<p class="pie"><a class="abrir-yt" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener">¿No carga? Ábrelo en YouTube ↗</a></p>` : ""}`;
    },

    // Repaso relámpago: cada pregunta aparece con un clic y su respuesta con el siguiente
    repaso: d => `
      <span class="etiqueta">Repaso relámpago</span>
      <h2>${esc(d.titulo || "¿Qué tanto recuerdas?")}</h2>
      <ol class="rep">${(d.preguntas || []).map(p => `
        <li class="fragment"><span class="q">${txt(p.pregunta)}</span>
          <span class="a fragment">${txt(p.respuesta)}</span></li>`).join("")}</ol>`,

    // Pregunta del proyecto con la respuesta modelo del docente
    ejemplo: d => `
      <div class="ej-cab"><span class="ej-num">Pregunta ${esc(d.numero)}</span>
        <span class="ej-preg">${txt(d.pregunta)}</span></div>
      <div class="ej-resp fragment">${txt(d.respuesta)}</div>
      ${d.fuente ? `<p class="ej-fuente fragment">${txt(d.fuente)}</p>` : ""}`,

    pregunta: d => `
      <p class="preg">${esc(d.pregunta)}</p>
      <p class="fragment"><span class="resp">${txt(d.respuesta)}</span></p>
      <p class="pista">Piénsalo antes de avanzar.</p>`,

    cita: d => `
      <blockquote>“${esc(d.texto)}”</blockquote>
      ${d.autor ? `<p class="autor">— ${esc(d.autor)}</p>` : ""}`,

    proyecto: d => `
      <div class="marca">Proyecto del curso</div>
      <h2>${esc(d.titulo || "Tu protocolo de investigación")}</h2>
      ${(d.preguntas || []).map(p => `<div class="pr"><span class="num">${p.numero === "·" ? "Avance" : "Pregunta " + esc(p.numero)}</span><span class="txt">${esc(p.texto)}</span></div>`).join("")}`,

    cierre: d => `
      <h2>${esc(d.titulo || "Cierre de la sesión")}</h2>
      <div class="cols">
        <div class="col"><h3>Evidencia de logro</h3>${txt(d.evidencia || "—")}</div>
        <div class="col"><h3>Materiales</h3>${txt(d.materiales || "—")}</div>
        <div class="col"><h3>Para la próxima clase</h3>${txt(d.proxima || "—")}</div>
      </div>`,

    // Actividad que se hace en la plataforma (Tareas): pasos y QR para que los alumnos entren desde el celular
    plataforma: d => `
      <span class="etiqueta">${esc(d.etiqueta || "En la plataforma")}</span>${d.tipoAct ? `<span class="tipo-act">${esc(d.tipoAct)}</span>` : ""}
      <h2>${esc(d.titulo)}</h2>
      <div class="plat"><ol>${(d.pasos || []).map(p => `<li${d.pasoAPaso ? ' class="fragment"' : ""}>${txt(p)}</li>`).join("")}</ol>
        ${d.enlace ? `<div class="qr-dia" data-qr="${esc(d.enlace)}"><span>Escanea con tu celular<br>${esc(d.textoEnlace || "Aula Virtual → Tareas")}</span></div>` : ""}</div>`,

    portada: d => `
      <h1>${esc(d.titulo)}</h1>
      ${d.subtitulo ? `<p>${esc(d.subtitulo)}</p>` : ""}`
  };

  function crear(d) {
    const sec = document.createElement("section");
    const fn = plantillas[d.tipo] || (window.PASOS && window.PASOS.plantillas[d.tipo]);
    sec.className = "d-" + (fn ? d.tipo : "tema");
    if (d.ajuste) sec.dataset.fijo = d.ajuste;
    sec.innerHTML = fn ? fn(d) : `<div class="vacio">Tipo de diapositiva desconocido: “${esc(d.tipo)}”.</div>`;
    if (COLOR[d.tipo]) sec.setAttribute("data-background-color", COLOR[d.tipo]);
    const nota = [d.minutos ? "Minutos " + d.minutos : "", d.evaluacion || "", d.notas || ""].filter(Boolean).join(" · ");
    if (nota) {
      const n = document.createElement("aside");
      n.className = "notes"; n.textContent = nota;
      sec.appendChild(n);
    }
    return sec;
  }

  /* ---------- 4. Construcción ---------- */
  Object.assign(plantillas, EXTRA_PLANTILLAS);
  function construir() {
    const volver = document.createElement("a");
    volver.className = "volver";
    volver.href = P.enlaceVolver || "index.html";
    volver.textContent = "← " + (P.textoVolver || "Todas las diapositivas");
    document.body.appendChild(volver);
    // Se esconde sola para no tapar la diapositiva; reaparece al mover el mouse o tocar la pantalla.
    let espera;
    const mostrar = () => {
      volver.classList.remove("oculto");
      clearTimeout(espera);
      espera = setTimeout(() => volver.classList.add("oculto"), 3000);
    };
    ["mousemove", "touchstart", "keydown"].forEach(ev => document.addEventListener(ev, mostrar, { passive: true }));
    mostrar();

    const reveal = document.createElement("div");
    reveal.className = "reveal";
    const cont = document.createElement("div");
    cont.className = "slides";
    reveal.appendChild(cont);
    document.body.appendChild(reveal);

    (P.diapositivas || []).forEach(d => {
      if (d.subtemas && d.subtemas.length) {
        const pila = document.createElement("section");
        pila.appendChild(crear(d));
        d.subtemas.forEach(s => pila.appendChild(crear(s)));
        cont.appendChild(pila);
      } else cont.appendChild(crear(d));
    });

    cont.querySelectorAll("img[data-ruta]").forEach(im => {
      im.addEventListener("error", () => {
        const doble = im.closest(".con-imagen, .pd, .obs");
        if (doble) {                       // en diapositivas de texto + imagen, la imagen faltante simplemente no se muestra
          im.parentElement.remove();
          if (doble.classList.contains("obs")) doble.style.gridTemplateColumns = "1fr";
          else doble.classList.add(doble.classList.contains("pd") ? "sola" : "sin-imagen");
          console.warn("Falta la imagen: " + im.dataset.ruta);
          return;
        }
        const v = document.createElement("div");
        v.className = "vacio";
        v.textContent = "Falta la imagen: " + im.dataset.ruta + ". Súbela a la carpeta diapositivas/img/.";
        im.replaceWith(v);
      });
    });

    const qrs = cont.querySelectorAll("[data-qr]");
    if (qrs.length) {
      const pintarQR = () => qrs.forEach(el => {
        try {
          const q = qrcode(0, "H"); q.addData(new URL(el.dataset.qr, location.href).href); q.make();
          const n = q.getModuleCount(), m = 4, t = n + 2 * m; let dd = "";
          for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) dd += `M${c + m} ${r + m}h1v1h-1z`;
          el.insertAdjacentHTML("afterbegin", `<svg viewBox="0 0 ${t} ${t}" shape-rendering="crispEdges" role="img" aria-label="Código QR"><rect width="${t}" height="${t}" fill="#fff"/><path d="${dd}" fill="#000"/></svg>`);
        } catch (e) { console.warn("No se pudo dibujar el QR", e); }
      });
      if (typeof qrcode === "function") pintarQR();
      else { const sc = document.createElement("script"); sc.src = "../js/vendor/qrcode.js"; sc.onload = pintarQR; document.head.appendChild(sc); }
    }

    const t = (P.diapositivas || [])[0];
    if (t) document.title = t.titulo + " · " + (P.materia || "Diapositivas");
  }

  /* ---------- 5. Modo docente: notas visibles en celular con ?docente ---------- */
  const DOCENTE = new URLSearchParams(location.search).has("docente");

  function modoDocente() {
    const panel = document.createElement("div");
    panel.className = "panel-docente";
    panel.setAttribute("aria-live", "polite");
    const btn = document.createElement("button");
    btn.className = "btn-notas";
    btn.type = "button";
    btn.textContent = "Ocultar notas";
    btn.addEventListener("click", () => {
      const oculto = panel.classList.toggle("oculto");
      btn.textContent = oculto ? "Ver notas" : "Ocultar notas";
    });
    document.body.appendChild(panel);
    document.body.appendChild(btn);

    const actualizar = () => {
      const actual = Reveal.getCurrentSlide();
      const n = actual && actual.querySelector(":scope > aside.notes");
      const num = "Diapositiva " + (Reveal.getSlidePastCount() + 1) + " de " + Reveal.getTotalSlides();
      panel.innerHTML = "<b>" + num + "</b> · " + (n ? esc(n.textContent) : "Sin notas en esta diapositiva.");
    };
    Reveal.on("ready", actualizar);
    Reveal.on("slidechanged", actualizar);
    if (Reveal.isReady()) actualizar();
  }


  // ---------------------------------------------------------------- PASO ACTUAL, SUAVE
  // Cada paso que aparece con «siguiente» sube desde abajo y se queda resaltado (fondo claro y una barra de color)
  // mientras es el último en aparecer; al llegar el siguiente, el anterior vuelve a la normalidad. Sin ventanas encima.
  function activarFoco() {
    const st = document.createElement('style');
    st.textContent = `.reveal .slides section ul.puntos li.fragment,.reveal .slides section .plat li.fragment,.reveal .slides section .rep li.fragment,.reveal .slides section p.fragment,.reveal .slides section .ej-resp.fragment{transform:translateY(34px);transition:opacity .5s ease,transform .6s cubic-bezier(.22,1.2,.36,1),background-color .5s,box-shadow .5s}
      .reveal .slides section .fragment.visible{transform:none}
      .reveal .slides section tr.fragment{transition:opacity .5s ease,background-color .5s}
      .reveal .slides section .reciente{background:#FFF4DE;box-shadow:inset 7px 0 0 var(--rojo);border-radius:8px;font-size:1.09em;transition:font-size .45s ease,background-color .5s,box-shadow .5s}
      .reveal .slides section tr.reciente{transform:none!important}
      /* Palabras del glosario: que se noten al proyectar, y su definición en letra grande */
      .reveal .slides section .gl{border-bottom:.11em dotted #C0503F;background:rgba(255,228,180,.5);border-radius:.18em;padding:0 .08em;box-decoration-break:clone;-webkit-box-decoration-break:clone}
      .reveal .slides section .gl:hover,.reveal .slides section .gl:focus{background:rgba(255,206,130,.75)}
      html.reveal-full-page .gl-pop{max-width:min(620px,92vw);font-size:25px;line-height:1.4;padding:20px 24px 16px;border-width:3px;border-top-width:9px}
      html.reveal-full-page .gl-pop b{font-size:32px;margin-bottom:4px}
      html.reveal-full-page .gl-pop small{font-size:17px;margin-bottom:10px}
      html.reveal-full-page .gl-pop a{font-size:18px}
      html.reveal-full-page .gl-pop button{font-size:30px;top:8px;right:12px}
      .reveal .slides section.fit-peor .fragment:not(g):not(tr):not(.pz-tarjeta){font-size:1.09em;transition:none!important}
      .reveal .slides section ul.puntos li.reciente{padding-top:.12em;padding-bottom:.12em;margin-left:-.35em;padding-left:1.5em}
      .reveal .slides section ul.puntos li.reciente::before{left:.35em}
      .reveal .slides section tr.reciente td{background:#FFF4DE}`;
    document.head.appendChild(st);
    const marcar = () => {
      const sec = Reveal.getCurrentSlide(); if (!sec) return;
      sec.querySelectorAll('.reciente').forEach(x => x.classList.remove('reciente'));
      const vis = [...sec.querySelectorAll('.fragment.visible:not(.pz-tick):not(.a)')];
      const ult = vis.pop(); if (ult && !ult.classList.contains('gl-ficha')) ult.classList.add('reciente');
    };
    ['fragmentshown', 'fragmenthidden', 'slidechanged'].forEach(ev => Reveal.on(ev, marcar));
  }


  // ---------------------------------------------------------------- INMERSIÓN
  // Ancho de la diapositiva según la pantalla: en pantallas más anchas que 16:9 se usa el espacio de los lados.
  function anchoDiap() { return Math.max(1280, Math.min(1720, Math.round(720 * window.innerWidth / Math.max(1, window.innerHeight)))); }
  // Fondo con profundidad: un patrón muy tenue que se desliza al avanzar, como si la cámara viajara por un lienzo.
  const FONDO_PARALLAX = "data:image/svg+xml," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="2600" height="1100"><g fill="none" stroke="#16213A" stroke-opacity=".045" stroke-width="3"><circle cx="220" cy="210" r="140"/><circle cx="900" cy="860" r="220"/><circle cx="1650" cy="260" r="120"/><circle cx="2300" cy="780" r="190"/><path d="M0 560 C 400 420 700 700 1100 560 S 1800 420 2600 600"/><path d="M0 980 C 500 860 900 1060 1400 960 S 2200 860 2600 1000"/></g><g fill="#C0503F" fill-opacity=".05"><circle cx="520" cy="480" r="26"/><circle cx="1320" cy="180" r="18"/><circle cx="1980" cy="520" r="30"/><circle cx="2480" cy="200" r="16"/></g></svg>');
  // Coreografía al entrar a cada diapositiva: el título llega de la izquierda, la etiqueta se asoma, la imagen
  // entra por la derecha con un acercamiento lento (efecto Ken Burns), las tablas y diagramas suben; en la portada
  // flotan ingredientes (Gastronomía) o llueve código (Programación). Las tarjetas de los diagramas rebotan al llegar.
  function activarInmersion() {
    const prog = /programaci/i.test(location.pathname + ' ' + (P.materia || ''));
    const st = document.createElement('style');
    st.textContent = `
      @keyframes inIzq{from{opacity:0;transform:translateX(-60px)}to{opacity:1;transform:none}}
      @keyframes inDer{from{opacity:0;transform:translateX(70px) scale(.96)}to{opacity:1;transform:none}}
      @keyframes inArr{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
      @keyframes inPop{0%{opacity:0;transform:scale(.6)}70%{opacity:1;transform:scale(1.06)}100%{transform:none}}
      @keyframes kenBurns{from{transform:scale(1)}to{transform:scale(1.09)}}
      @keyframes rebote{0%{transform:translateY(46px);opacity:0}60%{transform:translateY(-8px);opacity:1}80%{transform:translateY(3px)}100%{transform:none}}
      @keyframes flota{0%{transform:translateY(0) rotate(0);opacity:0}10%{opacity:.9}90%{opacity:.9}100%{transform:translateY(-820px) rotate(40deg);opacity:0}}
      @keyframes lluvia{0%{transform:translateY(-80px);opacity:0}10%{opacity:.8}90%{opacity:.8}100%{transform:translateY(820px);opacity:0}}
      .reveal .slides section.present h2{animation:inIzq .7s cubic-bezier(.2,.9,.3,1) both}
      .reveal .slides section.present .etq,.reveal .slides section.present .kicker,.reveal .slides section.present .tipo{animation:inArr .5s .05s ease-out both}
      .reveal .slides section.present figure,.reveal .slides section.present .obs>img,.reveal .slides section.present .marco-video,.reveal .slides section.present .qr-dia{animation:inDer .8s .15s cubic-bezier(.2,.9,.3,1) both}
      .reveal .slides section.present figure img,.reveal .slides section.present .obs img,.reveal .slides section.present .pd img{animation:kenBurns 16s ease-out both}
      .reveal .slides section.present table.tabla,.reveal .slides section.present .pz-fig,.reveal .slides section.present .pz-mapa,.reveal .slides section.present .preg,.reveal .slides section.present .pz-ph{animation:inArr .7s .2s cubic-bezier(.2,.9,.3,1) both}
      .reveal .slides section.present .d-dato .cifra,.reveal .slides section.present .cifra{animation:inPop .8s .2s both}
      .reveal .slides section.present.d-portadaDia h1{animation:inArr .9s .1s cubic-bezier(.2,.9,.3,1) both}
      .reveal .slides section.present.d-portadaDia .duracion{animation:inPop .7s .6s both}
      .reveal .slides section .pz-tarjeta.pz-on{animation:rebote .7s cubic-bezier(.2,.9,.3,1) both}
      .reveal .slides section.d-portadaDia{isolation:isolate}.particulas{position:absolute;inset:-40px;overflow:hidden;pointer-events:none;z-index:-1;opacity:.55}
      .particulas span{position:absolute;bottom:-60px;font-size:44px;animation:flota linear infinite}
      .particulas.codigo span{top:-60px;bottom:auto;font:700 30px "Consolas","Courier New",monospace;color:#7FD1B9;animation-name:lluvia}
      .reveal .slides section.d-portadaDia .pd{position:relative;z-index:1}
      @media (prefers-reduced-motion:reduce){.reveal .slides section *{animation:none!important}}`;
    document.head.appendChild(st);
    // Transición propia por tipo de diapositiva: la portada y el cierre se acercan; los diagramas giran en 3D.
    const trans = { portadaDia: 'zoom', portada: 'zoom', cierre: 'zoom', diagramaPasos: 'convex', tablaPasos: 'convex', mapaRuta: 'convex', lineaTiempo: 'convex', pausa: 'fade', video: 'fade' };
    document.querySelectorAll('.reveal .slides > section').forEach(sec => {
      const t = [...sec.classList].find(c => c.startsWith('d-')); const tipo = t && t.slice(2);
      if (trans[tipo] && !sec.dataset.transition) sec.dataset.transition = trans[tipo];
      if (tipo === 'portadaDia' || tipo === 'portada') {
        const cont = document.createElement('div'); cont.className = 'particulas' + (prog ? ' codigo' : '');
        const piezas = prog ? ['{ }', '</>', '01', '=>', ';', '[ ]', 'if', '∑', '%', '#'] : ['🌶️', '🍋', '🧄', '🐟', '🌽', '🥑', '🍅', '🧂', '🌿', '🦐'];
        for (let i = 0; i < 16; i++) {
          const sp = document.createElement('span'); sp.textContent = piezas[i % piezas.length];
          sp.style.left = (3 + Math.random() * 94) + '%';
          sp.style.animationDuration = (9 + Math.random() * 9) + 's';
          sp.style.animationDelay = (-Math.random() * 14) + 's';
          sp.style.fontSize = prog ? (22 + Math.random() * 18) + 'px' : (30 + Math.random() * 26) + 'px';
          cont.appendChild(sp);
        }
        sec.insertBefore(cont, sec.firstChild);
      }
    });
  }


  // ---------------------------------------------------------------- MASCOTA: CHEF LUPA (Gastronomía) Y BIT (Programación)
  // Un personaje dibujado con código que aparece en algunas diapositivas: cruza caminando, se asoma desde abajo,
  // saluda o celebra, con un globo de diálogo. Se programa en cada diapositiva con
  //   mascota: { accion: "cruzar" | "asomar" | "saludar" | "celebrar", texto: "…", lado: "izq" | "der" }
  // En la portada aparece sola, cruzando. Tecla M: prende o apaga la mascota (se recuerda en este navegador).
  const SVG_CHEF = `<svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="m-cuerpo">
      <g class="m-pierna m-pi"><rect x="74" y="222" width="22" height="58" rx="10" fill="#27324A"/><ellipse cx="82" cy="284" rx="20" ry="10" fill="#1B1F2A"/></g>
      <g class="m-pierna m-pd"><rect x="104" y="222" width="22" height="58" rx="10" fill="#27324A"/><ellipse cx="118" cy="284" rx="20" ry="10" fill="#1B1F2A"/></g>
      <path d="M58 140 Q100 122 142 140 L150 232 Q100 246 50 232 Z" fill="#FFFFFF" stroke="#D7DCE4" stroke-width="3"/>
      <circle cx="92" cy="166" r="4" fill="#C9CED6"/><circle cx="108" cy="166" r="4" fill="#C9CED6"/><circle cx="92" cy="190" r="4" fill="#C9CED6"/><circle cx="108" cy="190" r="4" fill="#C9CED6"/>
      <path d="M84 138 L100 158 L116 138 Z" fill="#C0503F"/>
      <g class="m-brazo m-bi"><path d="M60 146 Q40 180 52 212" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="53" cy="214" r="11" fill="#E8B48A"/></g>
      <g class="m-brazo m-bd"><path d="M140 146 Q166 160 170 128" stroke="#FFFFFF" stroke-width="20" stroke-linecap="round" fill="none"/><circle cx="170" cy="124" r="11" fill="#E8B48A"/>
        <g transform="translate(168 96) rotate(20)"><circle r="22" fill="#D9ECFF" fill-opacity=".55" stroke="#8C6A2E" stroke-width="6"/><rect x="-5" y="20" width="10" height="34" rx="4" fill="#8C6A2E"/></g></g>
      <g class="m-cabeza">
        <circle cx="100" cy="100" r="40" fill="#F1C29B"/>
        <path d="M62 74 Q60 40 84 44 Q90 22 110 28 Q134 20 138 48 Q150 58 136 76 Z" fill="#FFFFFF" stroke="#D7DCE4" stroke-width="3"/>
        <rect x="64" y="68" width="72" height="14" rx="6" fill="#FFFFFF" stroke="#D7DCE4" stroke-width="3"/>
        <g class="m-ojos"><ellipse cx="86" cy="100" rx="5" ry="6" fill="#1B1F2A"/><ellipse cx="114" cy="100" rx="5" ry="6" fill="#1B1F2A"/></g>
        <circle cx="76" cy="114" r="6" fill="#F08A7A" fill-opacity=".5"/><circle cx="124" cy="114" r="6" fill="#F08A7A" fill-opacity=".5"/>
        <path d="M86 116 Q100 130 114 116" stroke="#8C3B2E" stroke-width="4" fill="none" stroke-linecap="round"/>
        <path d="M84 110 Q92 106 100 110 Q108 106 116 110" stroke="#5A3A22" stroke-width="5" fill="none" stroke-linecap="round"/>
      </g>
    </g></svg>`;
  const SVG_BIT = `<svg viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="m-cuerpo">
      <g class="m-pierna m-pi"><rect x="70" y="226" width="20" height="50" rx="8" fill="#5B6B86"/><rect x="60" y="272" width="38" height="14" rx="7" fill="#27324A"/></g>
      <g class="m-pierna m-pd"><rect x="110" y="226" width="20" height="50" rx="8" fill="#5B6B86"/><rect x="102" y="272" width="38" height="14" rx="7" fill="#27324A"/></g>
      <rect x="52" y="142" width="96" height="92" rx="18" fill="#2E6FA8" stroke="#1F4E8C" stroke-width="4"/>
      <rect x="70" y="160" width="60" height="38" rx="8" fill="#0F1B2D"/>
      <text x="100" y="186" text-anchor="middle" font-family="Consolas,monospace" font-size="20" font-weight="700" fill="#7FD1B9">&lt;/&gt;</text>
      <circle cx="78" cy="216" r="6" fill="#F2C14E"/><circle cx="100" cy="216" r="6" fill="#7FD1B9"/><circle cx="122" cy="216" r="6" fill="#F08A7A"/>
      <g class="m-brazo m-bi"><path d="M54 160 Q30 190 40 214" stroke="#5B6B86" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="41" cy="218" r="10" fill="#27324A"/></g>
      <g class="m-brazo m-bd"><path d="M146 160 Q172 164 174 132" stroke="#5B6B86" stroke-width="14" stroke-linecap="round" fill="none"/><circle cx="174" cy="128" r="10" fill="#27324A"/></g>
      <g class="m-cabeza">
        <line x1="100" y1="40" x2="100" y2="62" stroke="#5B6B86" stroke-width="6"/><circle class="m-antena" cx="100" cy="36" r="9" fill="#F2C14E"/>
        <rect x="56" y="60" width="88" height="76" rx="20" fill="#DCE6F2" stroke="#1F4E8C" stroke-width="4"/>
        <rect x="66" y="74" width="68" height="44" rx="12" fill="#0F1B2D"/>
        <g class="m-ojos"><rect x="80" y="86" width="12" height="16" rx="5" fill="#7FD1B9"/><rect x="108" y="86" width="12" height="16" rx="5" fill="#7FD1B9"/></g>
        <path d="M88 110 Q100 118 112 110" stroke="#7FD1B9" stroke-width="4" fill="none" stroke-linecap="round"/>
      </g>
    </g></svg>`;


  // Busca el lugar donde la mascota y su globo no tapen letras, imágenes ni diagramas:
  // prueba esquinas (derecha e izquierda) y tamaños; si ninguno queda libre, usa el que menos tape.
  const SEL_TEXTO = "h1,h2,h3,p,li,td,th,.etiqueta,.duracion,text,img,canvas,button,select,.pz-tarjeta,.en-qr,.tabla-pasos,iframe";
  function tapado(el, sec) {
    const cajas = [el.querySelector("svg"), el.querySelector(".globo")].filter(Boolean).map(x => x.getBoundingClientRect());
    let t = 0;
    sec.querySelectorAll(SEL_TEXTO).forEach(e => {
      if (e.closest(".masc")) return;
      // Cuenta también los pasos que aún no aparecen: cuando aparezcan, tampoco deben quedar tapados.
      for (const b of e.getClientRects()) for (const a of cajas) {
        const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (w > 0 && h > 0) t += w * h;
      }
    });
    // Si el globo o la mascota se salen de la pantalla, cuenta como si taparan mucho.
    const W = innerWidth, H = innerHeight;
    for (const a of cajas) { const fuera = Math.max(0, -a.left) + Math.max(0, a.right - W) + Math.max(0, -a.top) + Math.max(0, a.bottom - H); t += fuera * 400; }
    return t;
  }
  function colocar(el, sec, m) {
    const anim = el.style.animation; el.style.animation = "none"; el.classList.add("habla", "midiendo");
    const poner2 = (lado, esc, alto, arriba) => {
      el.classList.toggle("izq", lado === "izq"); el.classList.toggle("der", lado === "der"); el.classList.toggle("arriba", !!arriba);
      el.style.width = 200 * esc + "px"; el.style.height = 300 * esc + "px"; el.style.setProperty("--esc", esc);
      if (alto != null) { el.style.left = alto + "%"; el.style.right = "auto"; el.style.setProperty("--alto", alto + "%"); }
      else { el.style.left = ""; el.style.right = ""; }
    };
    const cand = [];
    const escalas = [1, .82, .66, .52];
    if (m.accion === "cruzar") { for (const e of escalas) for (const ar of [false, true]) for (const a of [40, 55, 25, 70, 10, 82]) cand.push(["izq", e, a, ar]); }
    else { const pref = m.lado || "der", otro = pref === "der" ? "izq" : "der"; for (const e of escalas) for (const ar of [false, true]) { cand.push([pref, e, null, ar]); cand.push([otro, e, null, ar]); for (const a of [60, 20, 40, 75]) cand.push(["izq", e, a, ar]); } }
    let mejor = null;
    for (const c of cand) { poner2(...c); const t = tapado(el, sec); if (!mejor || t < mejor.t) mejor = { c, t }; if (t === 0) break; }
    poner2(...mejor.c);
    if (m.accion === "cruzar") { el.style.left = ""; }
    el.classList.remove("habla", "midiendo"); void el.offsetWidth; el.style.animation = anim;
    el.dataset.tapa = Math.round(mejor.t);
  }

  function activarMascota() {
    const prog = /programaci/i.test(location.pathname + ' ' + (P.materia || ''));
    const NOMBRE = prog ? 'Bit' : 'Chef Lupa', SVG = prog ? SVG_BIT : SVG_CHEF;
    let on = true; try { on = localStorage.getItem('diap_mascota') !== '0'; } catch (e) { /* */ }
    const st = document.createElement('style');
    st.textContent = `
      .masc{position:absolute;bottom:1%;width:200px;height:300px;z-index:40;pointer-events:none}
      .masc svg{width:100%;height:100%;overflow:visible;filter:drop-shadow(0 8px 10px rgba(0,0,0,.22))}
      .masc .globo{position:absolute;bottom:88%;left:62%;font-size:calc(30px * var(--esc,1)) !important;background:#FFFDF8;color:#16213A;border:4px solid #16213A;border-radius:22px;padding:.45em .8em;font:600 30px/1.25 "Public Sans",sans-serif;width:max-content;max-width:520px;opacity:0;transform:scale(.4) translateY(20px);transform-origin:0 100%;transition:opacity .35s,transform .45s cubic-bezier(.3,1.5,.5,1);text-align:left}
      .masc .globo b{color:#C0503F}
      .masc .globo::after{content:"";position:absolute;left:18px;bottom:-22px;border:12px solid transparent;border-top:14px solid #16213A}
      .masc.der .globo{left:auto;right:62%;transform-origin:100% 100%}.masc.der .globo::after{left:auto;right:18px}.masc.arriba .globo{bottom:102%;left:0;right:auto;max-width:430px}.masc.arriba.der .globo{left:auto;right:0}.masc.arriba .globo::after{left:40px}.masc.arriba.der .globo::after{left:auto;right:40px}
      .masc.habla .globo{opacity:1;transform:none}.masc.midiendo .globo{transition:none}
      .masc .m-pierna{transform-box:fill-box;transform-origin:50% 0}
      .masc .m-brazo{transform-box:fill-box}
      .masc .m-bd{transform-origin:10% 20%}.masc .m-bi{transform-origin:90% 10%}
      .masc.camina .m-pi{animation:mPaso .5s ease-in-out infinite alternate}
      .masc.camina .m-pd{animation:mPaso .5s ease-in-out infinite alternate-reverse}
      .masc.camina .m-cuerpo{animation:mBob .25s ease-in-out infinite alternate}
      .masc.saluda .m-bd{animation:mSaludo .5s ease-in-out infinite alternate}
      .masc.celebra .m-cuerpo{animation:mBrinco .55s cubic-bezier(.3,1.6,.5,1) infinite alternate}
      .masc.celebra .m-bi,.masc.celebra .m-bd{animation:mSaludo .3s ease-in-out infinite alternate}
      .masc .m-ojos{animation:mParpadeo 4s infinite;transform-box:fill-box;transform-origin:center}
      .masc .m-antena{animation:mLuz 1.2s ease-in-out infinite alternate}
      .masc.paseo{width:340px;height:510px;bottom:-1%;left:-32%;--esc:1.12}
      .masc.paseo.regreso{left:auto;right:-32%}
      .masc.paseo.quieto .m-ojos{animation:mParpadeo 2.6s infinite,mMira 3.2s ease-in-out infinite}
      .masc.paseo.quieto .m-cuerpo{animation:mRespira 1.6s ease-in-out infinite alternate}
      .masc.paseo .globo.cambia{opacity:0 !important;transform:scale(.85) translateY(10px) !important}
      @keyframes mMira{0%,100%{translate:0 0}30%{translate:-5px 0}60%{translate:5px 0}}
      @keyframes mRespira{from{transform:translateY(0)}to{transform:translateY(-4px)}}
      .masc.paseo.regreso svg{transform:scaleX(-1)}
      .masc.paseo .globo{left:50%;right:auto;bottom:97%;transform-origin:50% 100%;translate:-50% 0;max-width:640px}
      .masc.paseo .globo::after{left:50%;margin-left:-12px}
      .masc.paseo.celebra .m-cuerpo{animation:mBrinco .45s cubic-bezier(.3,1.6,.5,1) infinite alternate}
      @keyframes mPaseo{from{left:-32%}to{left:110%}}
      @keyframes mPaseoR{from{right:-32%}to{right:110%}}
      @keyframes mPaso{from{transform:rotate(18deg)}to{transform:rotate(-18deg)}}
      @keyframes mBob{from{transform:translateY(0)}to{transform:translateY(-6px)}}
      @keyframes mSaludo{from{transform:rotate(-10deg)}to{transform:rotate(22deg)}}
      @keyframes mBrinco{from{transform:translateY(0)}to{transform:translateY(-38px)}}
      @keyframes mParpadeo{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}
      @keyframes mLuz{from{fill:#F2C14E}to{fill:#FF7A59}}
      @keyframes mCruza{0%{left:-16%}38%{left:var(--alto,42%)}62%{left:var(--alto,42%)}100%{left:112%}}
      @keyframes mAsoma{from{transform:translateY(115%)}to{transform:none}}
      .masc.a-cruzar{animation:mCruza 9s linear forwards}
      .masc.a-cruzar svg{transform:scaleX(1)}
      .masc.a-asomar,.masc.a-saludar,.masc.a-celebrar{animation:mAsoma .9s cubic-bezier(.2,1.2,.4,1) both}
      .masc.sale{transform:translateY(125%);transition:transform .7s ease-in}.masc.sale .globo{opacity:0}.masc.izq{left:1.5%}.masc.der{right:1.5%}
      .masc.der svg{transform:scaleX(-1)}`;
    document.head.appendChild(st);
    const secciones = [...document.querySelectorAll('.reveal .slides > section')];
    const datos = secciones.map((sec, i) => {
      const d = P.diapositivas[i] || {};
      if (d.mascota) return d.mascota;
      if (d.tipo === 'portadaDia' || d.tipo === 'portada') return { accion: 'cruzar', texto: `¡Hola! Soy <b>${NOMBRE}</b>. Hoy te acompaño.` };
      return null;
    });
    const timers = [];
    // ---- la voz de la mascota: la del propio dispositivo, en español (de México si la hay)
    let vozOn = true; try { vozOn = localStorage.getItem('diap_voz') !== '0'; } catch (x) { /* */ }
    const synth = 'speechSynthesis' in window ? window.speechSynthesis : null;
    const ES_ROBOT = /bit/i.test(NOMBRE);
    let laVoz = null;
    const elegirVoz = () => {
      if (!synth) return;
      const vs = synth.getVoices().filter(v => /^es([-_]|$)/i.test(v.lang)); if (!vs.length) return;
      const rango = v => (/MX/i.test(v.lang) ? 0 : /US|419/i.test(v.lang) ? 1 : 2) + (/natural|online|neural/i.test(v.name) ? -0.5 : 0);
      laVoz = vs.sort((a, b) => rango(a) - rango(b))[0];
    };
    if (synth) { elegirVoz(); synth.addEventListener('voiceschanged', elegirVoz); }
    // Texto del globo listo para decirse: sin etiquetas ni emojis, y con «Bit» pronunciado como se escribe.
    const paraDecir = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}]/gu, '').replace(/\s+/g, ' ').trim(); };
    let turno = 0;
    const callar = () => { turno++; if (synth) synth.cancel(); };
    const hablar = (html, alTerminar, minimo) => {
      const yo = ++turno, texto = paraDecir(html);
      let hecho = false; const fin = () => { if (hecho || yo !== turno) return; hecho = true; alTerminar(); };
      if (!vozOn || !synth || !texto) { timers.push(setTimeout(fin, minimo)); return; }
      synth.cancel();
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = laVoz ? laVoz.lang : 'es-MX'; if (laVoz) u.voice = laVoz;
      u.rate = ES_ROBOT ? 1.05 : 1; u.pitch = ES_ROBOT ? 1.45 : 1.15; u.volume = 1;
      const t0 = Date.now();
      u.onend = () => timers.push(setTimeout(fin, Math.max(0, 1200 - (Date.now() - t0))));
      u.onerror = () => timers.push(setTimeout(fin, Math.max(0, minimo - (Date.now() - t0))));
      // Por si el navegador no avisa que terminó: un tope según lo largo del texto.
      timers.push(setTimeout(fin, 2500 + texto.length * 110));
      synth.speak(u);
    };
    const quitar = () => { callar(); timers.splice(0).forEach(clearTimeout); document.querySelectorAll('.masc').forEach(m => m.remove()); };
    const poner = () => {
      quitar(); if (!on) return;
      const sec = Reveal.getCurrentSlide(), i = secciones.indexOf(sec), m = datos[i]; if (!m) return;
      // Entra caminando, se detiene a media pantalla, saluda, mira, habla en uno o dos globos y sigue su camino.
      // El texto puede ser una frase o dos: texto: "…" o texto: ["primer globo", "segundo globo"] (también «…||…»).
      const regreso = m.lado === 'der' || (m.lado !== 'izq' && i % 2 === 1);   // alterna el sentido para que no se vea repetido
      const lado = regreso ? 'right' : 'left';
      const frases = (Array.isArray(m.texto) ? m.texto : String(m.texto || '').split('||')).map(x => x.trim()).filter(Boolean);
      const el = document.createElement('div');
      el.className = `masc paseo camina ${regreso ? 'regreso' : ''}`;
      el.innerHTML = SVG + (frases.length ? `<div class="globo">${frases[0]}</div>` : '');
      el.style.visibility = 'hidden';
      sec.appendChild(el);
      const t = (ms, fn) => timers.push(setTimeout(fn, ms));
      const mover = (a, ms) => { el.style.transition = `${lado} ${ms}ms linear`; el.style[lado] = a; };
      let listo = false;
      const arrancar = () => {
        if (listo || !el.isConnected) return; listo = true;
        Reveal.off('slidetransitionend', alTerminar);
        el.style[lado] = '-32%'; el.style.visibility = '';
        const ENTRA = 2300, HABLA = 3600, SALE = 2600;
        requestAnimationFrame(() => requestAnimationFrame(() => mover(m.para || '52%', ENTRA)));
        // Llega y se detiene: deja de caminar, saluda y empieza a hablar.
        t(ENTRA, () => { el.classList.remove('camina'); el.classList.add('quieto', m.accion === 'celebrar' ? 'celebra' : 'saluda'); });
        t(ENTRA + 2200, () => el.classList.remove('saluda'));
        const g = el.querySelector('.globo');
        // Se despide y sigue caminando hasta salir de escena.
        const irse = () => { if (!el.isConnected) return; el.classList.remove('habla', 'celebra', 'quieto'); el.classList.add('camina'); mover('112%', SALE); t(SALE + 200, () => el.remove()); };
        // Cada globo se queda lo que tarda la voz en decirlo (o un tiempo fijo si la voz está apagada).
        const decir = (k) => {
          if (!el.isConnected) return;
          if (k >= frases.length) return irse();
          const siguiente = () => t(k + 1 < frases.length ? 450 : 700, () => {
            if (k + 1 < frases.length) { g.classList.add('cambia'); t(320, () => { g.innerHTML = frases[k + 1]; g.classList.remove('cambia'); decir(k + 1); }); }
            else irse();
          });
          hablar(frases[k], siguiente, HABLA);
        };
        t(ENTRA + 350, () => { el.classList.add('habla'); decir(0); });
        if (!frases.length) t(ENTRA + 1800, irse);
      };
      const alTerminar = () => t(150, arrancar);
      Reveal.on('slidetransitionend', alTerminar);
      t(1200, arrancar);
    };
    Reveal.on('slidechanged', poner); Reveal.on('ready', poner);
    document.addEventListener('keydown', e => {
      if ((e.key === 'v' || e.key === 'V') && !e.ctrlKey && !e.metaKey && !e.altKey) {
        vozOn = !vozOn; try { localStorage.setItem('diap_voz', vozOn ? '1' : '0'); } catch (x) { /* */ }
        if (!vozOn) callar();
        const a = document.createElement('div'); a.textContent = vozOn ? `Voz de ${NOMBRE}: encendida` : `Voz de ${NOMBRE}: apagada`;
        a.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:99995;background:#16213A;color:#fff;font:600 18px "Public Sans",sans-serif;padding:.5em 1.1em;border-radius:999px';
        document.body.appendChild(a); setTimeout(() => a.remove(), 1600); return;
      }
      if (e.key !== 'm' && e.key !== 'M') return;
      on = !on; try { localStorage.setItem('diap_mascota', on ? '1' : '0'); } catch (x) { /* */ }
      if (on) poner(); else quitar();
      const a = document.createElement('div'); a.className = 'foco-aviso'; a.textContent = on ? `${NOMBRE}: encendido` : `${NOMBRE}: apagado`;
      a.style.cssText = 'position:fixed;top:14px;left:50%;transform:translateX(-50%);z-index:99995;background:#16213A;color:#fff;font:600 18px "Public Sans",sans-serif;padding:.5em 1.1em;border-radius:999px';
      document.body.appendChild(a); setTimeout(() => a.remove(), 1600);
    });
  }

  function script(src) {
    return new Promise((ok, mal) => {
      const s = document.createElement("script");
      s.src = src; s.onload = ok; s.onerror = mal;
      document.head.appendChild(s);
    });
  }

  function iniciar() {
    script(new URL("pasos.js?v=2026123104", AQUI).href).catch(() => console.warn("No se pudo cargar pasos.js"))
      .then(() => { construir(); script(new URL("../js/siglos.js?v=2026111201", AQUI).href).catch(() => {}); return script(REVEAL + "dist/reveal.js"); })
      .then(() => script(REVEAL + "plugin/notes/notes.js").catch(() => {}))
      .then(() => {
        activarInmersion();   // antes de iniciar: así Reveal ya lee la transición de cada diapositiva
        Reveal.initialize({
          hash: true, slideNumber: "c/t", transition: "slide", center: true,
          width: anchoDiap(), height: 720, margin: 0.03, preloadIframes: false,
          backgroundTransition: "fade",
          parallaxBackgroundImage: FONDO_PARALLAX, parallaxBackgroundSize: "2600px 1100px", parallaxBackgroundHorizontal: 70, parallaxBackgroundVertical: 0,
          plugins: window.RevealNotes ? [RevealNotes] : []
        });
        if (window.PASOS) window.PASOS.activar(Reveal);
        window.addEventListener('resize', () => { const w = anchoDiap(); if (w !== Reveal.getConfig().width) Reveal.configure({ width: w }); });
        // Que nada quede fuera de pantalla: si el contenido de la diapositiva no cabe en 720 px, se reduce la letra hasta que quepa.
        // Alto del contenido sin contar globos flotantes (las definiciones del glosario son absolutas y engañaban a scrollHeight).
        const alto = sec => { let m = 0; for (const c of sec.children) { if (c.matches('aside, .notes, script, style') || (getComputedStyle(c).position === 'absolute' && !c.matches('.banda'))) continue; m = Math.max(m, c.offsetTop + c.offsetHeight); } return m; };
        const ALTO = 700, ajustar = () => {
          const sec = Reveal.getCurrentSlide(); if (!sec) return;
          // Presentaciones con tamaños ya revisados (ajusteFijo: true): la letra se queda al 100 %, salvo «ajuste» propio de la diapositiva.
          if (P.ajusteFijo) { sec.style.fontSize = (sec.dataset.fijo || 100) + '%'; return; }
          // Si la diapositiva todavía no tiene su ancho final (a media transición), la medida sale falsa: se espera.
          if (sec.offsetWidth < 1000) { setTimeout(ajustar, 200); return; }
          // Se mide de nuevo cada vez (antes se guardaba la primera medida y, si se tomó a media transición, la letra se quedaba chica).
          // Ya medida con este tamaño de pantalla: no se vuelve a tocar (volver a medir la hacía crecer y encoger).
          const clave = window.innerWidth + 'x' + window.innerHeight;
          if (sec.dataset.medida === clave && sec.dataset.ajuste) { sec.style.fontSize = sec.dataset.ajuste + '%'; return; }
          sec.dataset.medida = clave;
          let f = 100;
          sec.style.fontSize = f + '%';
          // El paso reciente se resalta con letra un poco más grande: se mide como si todos los pasos estuvieran resaltados
          // (el peor caso), para que ninguno se salga de la pantalla cuando le toque.
          sec.classList.add('fit-peor');
          const LIM = ALTO * 0.97;
          // Si sobra espacio, la letra crece (hasta 165 %) para que se lea en el proyector.
          for (let i = 0; i < 14 && alto(sec) * (f + 5) / f < LIM * 0.95 && f < 165; i++) { f += 5; sec.style.fontSize = f + '%'; }
          for (let i = 0; i < 12 && alto(sec) > LIM && f > 55; i++) { f -= 5; sec.style.fontSize = f + '%'; }
          sec.dataset.ajuste = f; Reveal.layout();
          requestAnimationFrame(() => requestAnimationFrame(() => sec.classList.remove('fit-peor')));
          // Segunda revisión ya con el acomodo final: si todavía no cabe, se reduce un poco más.
          requestAnimationFrame(() => { sec.classList.add('fit-peor'); let g = parseFloat(sec.style.fontSize) || f; for (let i = 0; i < 12 && alto(sec) > LIM && g > 55; i++) { g -= 5; sec.style.fontSize = g + '%'; } sec.classList.remove('fit-peor'); if (g !== f) { sec.dataset.ajuste = g; Reveal.layout(); } });
        };
        // Se mide al cambiar y otra vez al terminar la transición (a media transición la medida sale falsa).
        let tLuego = null;
        const luego = () => { clearTimeout(tLuego); tLuego = setTimeout(ajustar, 120); };
        const remedir = () => { document.querySelectorAll('.reveal .slides section').forEach(x => { delete x.dataset.medida; }); luego(); };
        // Letras más grandes en los diagramas y mapas, y lupa: un clic en una imagen o diagrama lo abre a pantalla completa.
        const st = document.createElement('style');
        st.textContent = `.pz-dp{grid-template-columns:1.15fr 1fr!important;gap:.7em!important}
          .pz-fig svg{max-height:600px!important}
          .pz-lt-ev{width:140px!important}.pz-lt-ev .fe{font-size:19px!important}.pz-lt-ev .ico{font-size:32px!important}
          .d-lineaTiempo .pz-tarjeta h3{font-size:1.05em!important}.d-lineaTiempo .pz-tarjeta .num,.d-lineaTiempo .pz-tarjeta .fecha{font-size:.6em!important}
          .d-lineaTiempo .pz-tarjeta p,.d-lineaTiempo .pz-tarjeta .resp p{font-size:.78em!important}.d-lineaTiempo .pz-tarjeta .ej,.d-lineaTiempo .pz-tarjeta .preg{font-size:.7em!important}
          .pz-tarjeta p,.pz-tarjeta .resp p{font-size:.82em}.pz-tarjeta .ej{font-size:.74em}
          .pz-mapa{grid-template-columns:1.7fr 1fr!important}
          .pz-mapa .lugar text{font-size:14px!important}.pz-mapa .rot{font-size:12px!important}
          .reveal .slides img,.reveal .slides svg,.reveal .slides table.tabla{cursor:zoom-in}
          .pz-fig{position:relative}.pz-fig::after,.d-tablaPasos table.tabla+.pista::before{content:"🔍 Toca el diagrama, la tabla o el texto para verlo en grande";display:block;font:600 15px "Public Sans",sans-serif;color:var(--gris);text-align:center;margin-top:4px}
          .d-tablaPasos table.tabla+.pista::before{text-align:left;margin:0 0 2px}
          .lupa-cap .lupa-tabla{background:#fff;max-width:96vw;max-height:94vh;overflow:auto;border-radius:6px;padding:1.2vh 1.2vw}
          .lupa-cap table{font-family:"Public Sans",sans-serif;font-size:clamp(15px,2.3vw,26px);border-collapse:collapse;width:100%}
          .lupa-cap table th,.lupa-cap table td{padding:.45em .6em;border-bottom:1px solid #ddd;text-align:left;vertical-align:top}
          .lupa-cap table th{background:#16213A;color:#fff}
          .lupa-cap .ph{display:none!important}
          .reveal .slides .pz-tarjeta,.reveal .slides li,.reveal .slides p,.reveal .slides blockquote,.reveal .slides .col,.reveal .slides .caja,.reveal .slides .pr{cursor:zoom-in}
          .lupa-texto{background:#fff;max-width:92vw;max-height:90vh;overflow:auto;padding:3vh 3.5vw;border-radius:10px;font-size:clamp(20px,3.6vw,38px);line-height:1.4;color:#16213A;text-align:left}
          .lupa-texto.t{font-size:clamp(30px,6.2vw,64px);border-top:12px solid var(--c,#16213A)}
          .lupa-texto>li{list-style:none}.lupa-texto ol,.lupa-texto ul{padding-left:1.2em}
          .lupa-texto .pz-tarjeta,.lupa-texto .fragment,.lupa-texto .pz{opacity:1!important;visibility:visible!important;transform:none!important;position:static!important;box-shadow:none!important;border:0!important;padding:0!important;margin:0!important;background:none!important}
          .lupa-texto .pz-tarjeta .ej{background:#F4EFE4!important;padding:.4em .6em!important;margin-top:.5em!important;border-left:5px solid var(--c,#16213A)!important}
          .lupa-cap{position:fixed;inset:0;z-index:99999;background:rgba(10,14,25,.92);display:flex;align-items:center;justify-content:center;cursor:zoom-out;padding:2vh 2vw}
          .lupa-cap img,.lupa-cap svg{max-width:96vw;max-height:94vh;width:auto;height:auto;background:#F7F1E6;border-radius:6px}
          .lupa-cap svg{width:96vw;height:94vh}
          .lupa-cap .pz-tenue,.lupa-cap .pz-resaltar,.lupa-cap .pz{opacity:1!important;visibility:visible!important;transform:none!important}`;
        document.head.appendChild(st);
        document.addEventListener('click', e => {
          const cap = document.querySelector('.lupa-cap'); if (cap) { cap.remove(); return; }
          if (e.target.closest('a, button, input, textarea, select, iframe, video, .gl, .controls, .lupa-cap')) return;
          // Texto: una tarjeta, un renglón de lista, un párrafo, una cita o una columna se abre grande para leerla en el celular.
          const tx = e.target.closest('.reveal .slides .pz-tarjeta.pz-on, .reveal .slides .col, .reveal .slides .rep li') || e.target.closest('.reveal .slides .col, .reveal .slides .caja, .reveal .slides blockquote, .reveal .slides .pr, .reveal .slides li, .reveal .slides p');
          if (tx && !e.target.closest('svg, table') && !tx.closest('.fragment:not(.visible)')) {
            const c = document.createElement('div'); c.className = 'lupa-cap'; c.title = 'Toca para cerrar';
            const w = document.createElement('div'); w.className = 'lupa-texto' + (tx.classList.contains('pz-tarjeta') ? ' t' : '');
            const k = tx.cloneNode(true); k.querySelectorAll('.fragment:not(.visible), .pz:not(.pz-on), .pz-tick').forEach(n => n.remove());
            const col = tx.style.getPropertyValue('--c'); if (col) w.style.setProperty('--c', col);
            w.appendChild(k); c.appendChild(w); document.body.appendChild(c); return;
          }
          const el = e.target.closest('.reveal .slides table.tabla, .reveal .slides img, .reveal .slides svg'); if (!el || el.closest('.qr, .no-lupa') || el.getBoundingClientRect().width < 60) return;
          const c = document.createElement('div'); c.className = 'lupa-cap'; c.title = 'Toca para cerrar';
          if (el.tagName === 'TABLE') { const w = document.createElement('div'); w.className = 'lupa-tabla'; w.appendChild(el.cloneNode(true)); c.appendChild(w); }
          else c.appendChild(el.cloneNode(true));
          document.body.appendChild(c);
        });
        document.addEventListener('keydown', e => { const cap = document.querySelector('.lupa-cap'); if (cap && e.key === 'Escape') cap.remove(); }, true);
        // Solo se mide al llegar a una diapositiva (al terminar la transición) o si cambia la pantalla.
        ['ready', 'slidetransitionend'].forEach(ev => Reveal.on(ev, luego));
        // Al saltar varias diapositivas (vista general, número o enlace) no siempre hay transición: se mide de todos modos.
        Reveal.on('slidechanged', () => setTimeout(luego, 900));
        Reveal.on('resize', remedir);
        luego();
        // Las letras de Google llegan después: al cargarse cambian la medida, así que se vuelve a medir una vez.
        if (document.fonts) document.fonts.ready.then(remedir);
        activarFoco();
        activarMascota();
        activarExtras();
        // Glosario: subraya las palabras del glosario en cada diapositiva y llena las «Palabras de hoy»
        if (P.glosario !== false) script(new URL("../js/glosario.js?v=2026111201", AQUI).href).then(() => window.GLOSARIO.listo).then(() => {
          document.querySelectorAll(".reveal .slides section").forEach(sec => {
            if (sec.querySelector("section")) return;
            window.GLOSARIO.marcar(sec);
            // Máximo seis palabras marcadas por diapositiva, para que no distraigan: se quedan las primeras.
            [...sec.querySelectorAll(".gl")].slice(6).forEach(g => g.replaceWith(document.createTextNode(g.textContent)));
            sec.normalize();
          });
          window.GLOSARIO.fichas(document);
          remedir();  // las palabras del glosario cambian la altura: se vuelve a medir
        }).catch(() => {});
        if (DOCENTE) modoDocente();
      })
      .catch(err => {
        console.error(err);
        const v = document.createElement("div");
        v.className = "vacio";
        v.style.cssText = "position:fixed;inset:auto 12px 12px 12px;background:#fff;z-index:40;font-size:15px";
        v.textContent = "No se pudieron cargar las diapositivas. Revisa tu conexión a internet y vuelve a abrir la página.";
        document.body.appendChild(v);
      });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", iniciar);
  else iniciar();
})();
