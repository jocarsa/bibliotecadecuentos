/* CUENTITOS — vista del usuario
   Responsable: Wilamys (animación + conexión)
   Flujo: vídeo de intro -> listarcuentos.php -> tarjetas -> damepagina.php -> lector */
"use strict";

/* ================= 1. INTRO ANIMADA ================= */
const video = document.getElementById("video-intro");
const bloqueTitulo = document.getElementById("bloque-titulo");
const btnSaltar = document.getElementById("btn-saltar");
const btnRepetir = document.getElementById("btn-repetir");
const indicadorBajar = document.getElementById("indicador-bajar");
const sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
let tituloMostrado = false;

function mostrarTitulo() {
  if (tituloMostrado) return;
  tituloMostrado = true;
  bloqueTitulo.classList.add("visible");
  bloqueTitulo.setAttribute("aria-hidden", "false");
  btnSaltar.hidden = true;
  btnRepetir.hidden = false;
  indicadorBajar.hidden = false;
}

/* El título entra cuando la cámara se aleja y deja sitio a la derecha (~6,2 s) */
video.addEventListener("timeupdate", () => {
  if (video.currentTime >= 6.2) mostrarTitulo();
});
video.addEventListener("ended", mostrarTitulo);
video.addEventListener("error", mostrarTitulo, true);

btnSaltar.addEventListener("click", () => {
  video.pause();
  if (isFinite(video.duration)) video.currentTime = Math.max(0, video.duration - 0.05);
  mostrarTitulo();
});
btnRepetir.addEventListener("click", () => {
  tituloMostrado = false;
  bloqueTitulo.classList.remove("visible");
  bloqueTitulo.setAttribute("aria-hidden", "true");
  btnRepetir.hidden = true;
  indicadorBajar.hidden = true;
  btnSaltar.hidden = false;
  video.currentTime = 0;
  video.play().catch(mostrarTitulo);
});

if (sinMovimiento) {
  video.removeAttribute("autoplay");
  video.pause();
  mostrarTitulo();
} else {
  /* Algunos navegadores bloquean el autoplay: si pasa, enseñamos el título igual */
  const intento = video.play();
  if (intento) intento.catch(mostrarTitulo);
}

/* ================= 2. CONEXIÓN CON LA BASE DE DATOS ================= */
const estado = document.getElementById("estado-conexion");
const rejilla = document.getElementById("rejilla-cuentos");
const mensajeVacio = document.getElementById("mensaje-vacio");
const buscador = document.getElementById("buscador");
const filtrosGenero = document.getElementById("filtros-genero");

let cuentos = [];
let generoActivo = "Todos";
let modoDemo = false;

/* Solo se usa si el servidor PHP/base de datos aún no responde
   (por ejemplo al abrir index.html con doble clic). */
const CUENTOS_DEMO = [
  { id: 1, titulo: "El sol que guiñaba", autores: "Pareja de ejemplo", numerodepaginas: 3,
    descripcion: "Un sol travieso aprende a compartir su luz con todo el bosque.",
    genero: "Aventura", sonido: "", animacion: "flotar", imagenportada: "" },
  { id: 2, titulo: "El camino de papel", autores: "Pareja de ejemplo", numerodepaginas: 3,
    descripcion: "Un sendero de colores lleva a dos amigos hasta la biblioteca mágica.",
    genero: "Fantasía", sonido: "", animacion: "saltar", imagenportada: "" },
  { id: 3, titulo: "La estrella dormilona", autores: "Pareja de ejemplo", numerodepaginas: 3,
    descripcion: "Cada noche, una estrellita se queda dormida y hay que despertarla cantando.",
    genero: "Para dormir", sonido: "", animacion: "aparecer", imagenportada: "" }
];
const PAGINAS_DEMO = {
  1: ["Había una vez un sol que guiñaba un ojo cada mañana…",
      "Los árboles del bosque le pidieron un poco de su luz.",
      "Y desde entonces, el sol brilla para todos. Fin."],
  2: ["En la primera página apareció un camino de papel…",
      "El camino cruzaba ríos azules y montañas verdes.",
      "Al final del camino estaba la biblioteca. Fin."],
  3: ["La estrella más pequeña bostezaba en el cielo…",
      "La luna le cantó una canción suavecita.",
      "Y la estrella brilló toda la noche. Fin."]
};

function normalizarTexto(s) {
  return String(s ?? "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/* imagenportada / imagen pueden venir como URL, ruta, data: o base64 pelado */
function urlDeImagen(valor) {
  const v = String(valor ?? "").trim();
  if (!v) return "";
  if (/^(https?:|data:|\/|\.\.?\/)/i.test(v)) return v;
  if (/\.(png|jpe?g|gif|webp|svg)$/i.test(v)) return v;
  if (/^[A-Za-z0-9+/=\s]{100,}$/.test(v)) return "data:image/jpeg;base64," + v.replace(/\s/g, "");
  return v;
}

const COLORES_PORTADA = ["#fdeecb", "#d9efe3", "#dbeffd", "#ffe3d9", "#e9e2fb", "#fff3c9"];

function crearTarjeta(cuento, indice) {
  const tarjeta = document.createElement("button");
  tarjeta.type = "button";
  tarjeta.className = "tarjeta";
  tarjeta.style.animationDelay = (indice * 0.07) + "s";
  tarjeta.setAttribute("aria-label", "Leer el cuento " + (cuento.titulo || "sin título"));

  const portada = document.createElement("div");
  portada.className = "tarjeta__portada";
  portada.style.background = COLORES_PORTADA[indice % COLORES_PORTADA.length];
  const urlPortada = urlDeImagen(cuento.imagenportada);
  if (urlPortada) {
    const img = document.createElement("img");
    img.src = urlPortada;
    img.alt = "Portada de " + (cuento.titulo || "cuento");
    img.loading = "lazy";
    img.addEventListener("error", () => { img.remove(); portada.appendChild(solDePapel()); });
    portada.appendChild(img);
  } else {
    portada.appendChild(solDePapel());
  }

  const cuerpo = document.createElement("div");
  cuerpo.className = "tarjeta__cuerpo";
  const paginas = Number(cuento.numerodepaginas) || 0;
  cuerpo.innerHTML =
    (cuento.genero ? '<span class="tarjeta__genero"></span>' : "") +
    "<h3></h3><p class='tarjeta__autores'></p>" +
    (cuento.descripcion ? '<p class="tarjeta__descripcion"></p>' : "") +
    '<p class="tarjeta__meta">' + (paginas ? "📖 " + paginas + (paginas === 1 ? " página" : " páginas") : "📖 Leer ahora") +
    (cuento.sonido ? " · 🔊 con sonido" : "") + "</p>";
  if (cuento.genero) cuerpo.querySelector(".tarjeta__genero").textContent = cuento.genero;
  cuerpo.querySelector("h3").textContent = cuento.titulo || "Cuento sin título";
  cuerpo.querySelector(".tarjeta__autores").textContent = cuento.autores ? "por " + cuento.autores : "";
  if (cuento.descripcion) cuerpo.querySelector(".tarjeta__descripcion").textContent = cuento.descripcion;

  tarjeta.append(portada, cuerpo);
  tarjeta.addEventListener("click", () => abrirCuento(cuento));
  return tarjeta;
}

function solDePapel() {
  const sol = document.createElement("div");
  sol.className = "tarjeta__sol";
  sol.setAttribute("aria-hidden", "true");
  return sol;
}

function pintarCuentos() {
  const q = normalizarTexto(buscador.value.trim());
  const visibles = cuentos.filter(c =>
    (generoActivo === "Todos" || c.genero === generoActivo) &&
    (!q || normalizarTexto((c.titulo || "") + " " + (c.autores || "")).includes(q))
  );
  rejilla.replaceChildren(...visibles.map(crearTarjeta));
  mensajeVacio.hidden = visibles.length > 0;
}

function pintarFiltros() {
  const generos = ["Todos", ...new Set(cuentos.map(c => c.genero).filter(Boolean))];
  filtrosGenero.replaceChildren(...generos.map(genero => {
    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "filtro" + (genero === generoActivo ? " activo" : "");
    boton.textContent = genero;
    boton.addEventListener("click", () => { generoActivo = genero; pintarFiltros(); pintarCuentos(); });
    return boton;
  }));
}

buscador.addEventListener("input", pintarCuentos);

async function cargarCuentos() {
  try {
    const respuesta = await fetch("controladores/listarcuentos.php", { headers: { "Accept": "application/json" } });
    if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
    const datos = await respuesta.json();
    if (!Array.isArray(datos)) throw new Error("Respuesta no válida");
    cuentos = datos;
    modoDemo = false;
    estado.textContent = cuentos.length
      ? "✓ Conectado a la base de datos · " + cuentos.length + (cuentos.length === 1 ? " cuento" : " cuentos")
      : "✓ Conectado a la base de datos · todavía no hay cuentos subidos";
    estado.className = "estado ok";
  } catch (error) {
    /* Sin servidor PHP (doble clic) o base de datos aún no enlazada: modo demostración */
    /* Los cuentos registrados en el panel (modo demostración) aparecen primero */
    let registrados = [];
    try { registrados = JSON.parse(localStorage.getItem("cuentitos_demo")) || []; } catch { registrados = []; }
    cuentos = [...registrados, ...CUENTOS_DEMO];
    modoDemo = true;
    estado.textContent = "Modo demostración: abre el proyecto con un servidor PHP para ver los cuentos reales de la base de datos.";
    estado.className = "estado demo";
  }
  pintarFiltros();
  pintarCuentos();
}

/* ================= 3. LECTOR DE PÁGINAS ================= */
const lector = document.getElementById("lector");
const lectorTitulo = document.getElementById("lector-titulo");
const lectorAutores = document.getElementById("lector-autores");
const lectorPagina = document.getElementById("lector-pagina");
const lectorImagen = document.getElementById("lector-imagen");
const lectorTexto = document.getElementById("lector-texto");
const lectorSonido = document.getElementById("lector-sonido");
const lectorContador = document.getElementById("lector-contador");
const btnAnterior = document.getElementById("btn-anterior");
const btnSiguiente = document.getElementById("btn-siguiente");

const ANIMACIONES = ["flotar", "saltar", "girar", "aparecer"];
let cuentoActual = null;
let paginaActual = 1;
let totalPaginas = 1;

async function abrirCuento(cuento) {
  cuentoActual = cuento;
  paginaActual = 1;
  totalPaginas = Math.max(1, Number(cuento.numerodepaginas) || 1);
  lectorTitulo.textContent = cuento.titulo || "Cuento sin título";
  lectorAutores.textContent = cuento.autores ? "por " + cuento.autores : "";
  if (cuento.sonido) {
    lectorSonido.src = cuento.sonido;
    lectorSonido.hidden = false;
  } else {
    lectorSonido.removeAttribute("src");
    lectorSonido.hidden = true;
  }
  lector.hidden = false;
  document.body.style.overflow = "hidden";
  await mostrarPagina(1, 1);
}

function cerrarCuento() {
  lector.hidden = true;
  document.body.style.overflow = "";
  lectorSonido.pause();
}

async function mostrarPagina(numero, direccion) {
  paginaActual = Math.min(Math.max(1, numero), totalPaginas);
  lectorContador.textContent = "Página " + paginaActual + " de " + totalPaginas;
  btnAnterior.disabled = paginaActual <= 1;
  btnSiguiente.disabled = paginaActual >= totalPaginas;
  btnSiguiente.textContent = paginaActual >= totalPaginas ? "Fin 🌟" : "Siguiente →";

  lectorPagina.classList.remove("pasando", "pasando-atras", ...ANIMACIONES.map(a => "anim-" + a));
  void lectorPagina.offsetWidth; /* reinicia la animación de paso de página */
  lectorPagina.classList.add(direccion < 0 ? "pasando-atras" : "pasando");
  const animacion = normalizarTexto(cuentoActual.animacion);
  if (ANIMACIONES.includes(animacion)) lectorPagina.classList.add("anim-" + animacion);

  if (modoDemo) {
    const imagenRegistrada = Array.isArray(cuentoActual.paginas)
      ? urlDeImagen(cuentoActual.paginas[paginaActual - 1]) : "";
    if (imagenRegistrada) {
      lectorImagen.src = imagenRegistrada;
      lectorImagen.alt = "Página " + paginaActual + " de " + (cuentoActual.titulo || "cuento");
      lectorImagen.hidden = false;
      lectorTexto.textContent = "";
    } else {
      lectorImagen.removeAttribute("src");
      lectorImagen.hidden = true;
      lectorTexto.textContent = (PAGINAS_DEMO[cuentoActual.id] || [])[paginaActual - 1] || "";
    }
    return;
  }

  lectorTexto.textContent = "Cargando página…";
  lectorImagen.hidden = true;
  try {
    const url = "controladores/damepagina.php?id_cuento=" + encodeURIComponent(cuentoActual.id) +
                "&pagina=" + encodeURIComponent(paginaActual);
    const respuesta = await fetch(url, { headers: { "Accept": "application/json" } });
    if (!respuesta.ok) throw new Error("HTTP " + respuesta.status);
    const datos = await respuesta.json();
    const fila = Array.isArray(datos) ? datos[0] : datos;
    const urlImagen = urlDeImagen(fila && fila.imagen);
    if (urlImagen) {
      lectorImagen.src = urlImagen;
      lectorImagen.alt = "Página " + paginaActual + " de " + (cuentoActual.titulo || "cuento");
      lectorImagen.hidden = false;
      lectorTexto.textContent = (fila && fila.texto) || "";
    } else {
      lectorTexto.textContent = (fila && fila.texto) || "Esta página todavía no tiene imagen en la base de datos.";
    }
  } catch (error) {
    lectorTexto.textContent = "No se pudo cargar esta página. Revisa que el servidor PHP y la base de datos estén enlazados.";
  }
}

btnAnterior.addEventListener("click", () => mostrarPagina(paginaActual - 1, -1));
btnSiguiente.addEventListener("click", () => mostrarPagina(paginaActual + 1, 1));
lector.querySelectorAll("[data-cerrar]").forEach(el => el.addEventListener("click", cerrarCuento));
document.addEventListener("keydown", (e) => {
  if (lector.hidden) return;
  if (e.key === "Escape") cerrarCuento();
  if (e.key === "ArrowRight") mostrarPagina(paginaActual + 1, 1);
  if (e.key === "ArrowLeft") mostrarPagina(paginaActual - 1, -1);
});

cargarCuentos();
