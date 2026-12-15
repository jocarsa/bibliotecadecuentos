/* CUENTITOS — panel del administrador: entrar y registrar cuentos
   Con servidor PHP guarda en la base de datos (controladores/).
   Sin servidor (doble clic) entra en modo demostración y guarda en el
   navegador, para que el cuento aparezca igualmente en la biblioteca. */
"use strict";

const CLAVE_DEMO = "cuentitos_demo";
let modoDemo = false;

function leerDemo() {
  try { return JSON.parse(localStorage.getItem(CLAVE_DEMO)) || []; }
  catch { return []; }
}
function guardarDemo(cuentos) {
  localStorage.setItem(CLAVE_DEMO, JSON.stringify(cuentos));
}
async function pedirJSON(url, opciones) {
  const respuesta = await fetch(url, {
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    ...opciones
  });
  const datos = await respuesta.json().catch(() => ({}));
  if (!respuesta.ok) throw new Error(datos.error || ("HTTP " + respuesta.status));
  return datos;
}
/* Lee la foto (de la galería o recién hecha con el móvil) y la reduce
   a un tamaño razonable antes de guardarla en la base de datos. */
function leerArchivoComoDataURL(archivo) {
  return new Promise((resolver, rechazar) => {
    const lector = new FileReader();
    lector.onerror = rechazar;
    lector.onload = () => {
      const img = new Image();
      img.onerror = () => resolver(lector.result);
      img.onload = () => {
        const maximo = 1400;
        const escala = Math.min(1, maximo / Math.max(img.width, img.height));
        if (escala === 1 && archivo.size < 600000) { resolver(lector.result); return; }
        const lienzo = document.createElement("canvas");
        lienzo.width = Math.round(img.width * escala);
        lienzo.height = Math.round(img.height * escala);
        lienzo.getContext("2d").drawImage(img, 0, 0, lienzo.width, lienzo.height);
        resolver(lienzo.toDataURL("image/jpeg", 0.82));
      };
      img.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  });
}

/* ================= ENTRADA (index.html) ================= */
const formLogin = document.getElementById("form-login");
if (formLogin) {
  const mensaje = document.getElementById("mensaje-login");
  const campoPersonas = document.getElementById("campo-personas");
  const campoCodigo = document.getElementById("campo-codigo");
  const btnPrimera = document.getElementById("btn-primera-cuenta");
  const btnEntrar = document.getElementById("btn-entrar");
  let creandoPrimera = false;

  btnPrimera.addEventListener("click", () => {
    creandoPrimera = !creandoPrimera;
    campoPersonas.hidden = !creandoPrimera;
    campoCodigo.hidden = !creandoPrimera;
    btnEntrar.textContent = creandoPrimera ? "Crear cuenta y entrar" : "Entrar al panel";
    btnPrimera.textContent = creandoPrimera
      ? "Ya tengo cuenta, quiero entrar"
      : "¿Todavía no tienes cuenta? Crear mi cuenta";
  });

  formLogin.addEventListener("submit", async (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(formLogin));
    mensaje.className = "mensaje";
    mensaje.textContent = "Comprobando…";
    try {
      const r = await pedirJSON("controladores/login.php", {
        method: "POST",
        body: JSON.stringify({ accion: creandoPrimera ? "registrar" : "entrar", ...datos })
      });
      sessionStorage.setItem("cuentitos_admin", r.usuario || datos.usuario);
      location.href = "escritorio.html";
    } catch (error) {
      if (error instanceof TypeError) {
        /* Sin servidor PHP: modo demostración */
        sessionStorage.setItem("cuentitos_admin_demo", datos.usuario);
        location.href = "escritorio.html";
      } else {
        mensaje.className = "mensaje error";
        mensaje.textContent = error.message;
      }
    }
  });
}

/* ================= ESCRITORIO (escritorio.html) ================= */
const formCuento = document.getElementById("form-cuento");
if (formCuento) {
  const estado = document.getElementById("estado-panel");
  const mensajeGuardar = document.getElementById("mensaje-guardar");
  const contenedorPaginas = document.getElementById("paginas");
  const plantilla = document.getElementById("plantilla-pagina");
  const lista = document.getElementById("lista-cuentos");

  document.getElementById("quien").textContent =
    sessionStorage.getItem("cuentitos_admin") || sessionStorage.getItem("cuentitos_admin_demo") || "";

  document.getElementById("btn-salir").addEventListener("click", async () => {
    try { await pedirJSON("controladores/login.php", { method: "POST", body: JSON.stringify({ accion: "salir" }) }); }
    catch { /* modo demostración */ }
    sessionStorage.removeItem("cuentitos_admin");
    sessionStorage.removeItem("cuentitos_admin_demo");
    location.href = "index.html";
  });

  /* --- páginas dinámicas --- */
  function renumerar() {
    contenedorPaginas.querySelectorAll(".pagina legend").forEach((leyenda, i) => {
      leyenda.textContent = "Página " + (i + 1);
    });
  }
  function anadirPagina() {
    const nodo = plantilla.content.cloneNode(true);
    const campo = nodo.querySelector(".pagina");
    const url = nodo.querySelector(".url-pagina");
    const previa = nodo.querySelector(".previa");
    const pintar = (src) => { previa.innerHTML = src ? "" : "<span>Vista previa</span>";
      if (src) { const img = document.createElement("img"); img.src = src; previa.appendChild(img); } };
    /* Elegir imagen o hacer la foto con el móvil: se carga y se ve al momento */
    nodo.querySelectorAll(".archivo-pagina, .camara-pagina").forEach(archivo => {
      archivo.addEventListener("change", async () => {
        if (archivo.files[0]) { url.value = await leerArchivoComoDataURL(archivo.files[0]); pintar(url.value); }
      });
    });
    url.addEventListener("input", () => pintar(url.value.trim()));
    nodo.querySelector(".quitar-pagina").addEventListener("click", () => { campo.remove(); renumerar(); });
    contenedorPaginas.appendChild(nodo);
    renumerar();
  }
  document.getElementById("btn-anadir-pagina").addEventListener("click", anadirPagina);
  anadirPagina(); anadirPagina(); anadirPagina();

  /* --- portada --- */
  const campoPortada = formCuento.elements.imagenportada;
  const previaPortada = document.getElementById("previa-portada");
  const pintarPortada = (src) => { previaPortada.innerHTML = src ? "" : "<span>Vista previa de la portada</span>";
    if (src) { const img = document.createElement("img"); img.src = src; previaPortada.appendChild(img); } };
  /* Elegir imagen o hacer la foto con el móvil: se carga y se ve al momento */
  ["archivo-portada", "camara-portada"].forEach(id => {
    const archivo = document.getElementById(id);
    archivo.addEventListener("change", async () => {
      if (archivo.files[0]) {
        campoPortada.value = await leerArchivoComoDataURL(archivo.files[0]);
        pintarPortada(campoPortada.value);
      }
    });
  });
  campoPortada.addEventListener("input", () => pintarPortada(campoPortada.value.trim()));

  /* --- lista de cuentos registrados --- */
  function pintarLista(cuentos) {
    if (!cuentos.length) {
      lista.innerHTML = '<p class="vacio">Todavía no hay cuentos registrados. ¡Registra el primero arriba!</p>';
      return;
    }
    lista.replaceChildren(...cuentos.map(c => {
      const fila = document.createElement("div");
      fila.className = "fila";
      const texto = document.createElement("div");
      const titulo = document.createElement("strong");
      titulo.textContent = c.titulo || "Sin título";
      const detalle = document.createElement("small");
      detalle.textContent = [c.autores, c.genero,
        c.numerodepaginas ? c.numerodepaginas + " páginas" : ""].filter(Boolean).join(" · ");
      texto.append(titulo, detalle);
      const borrar = document.createElement("button");
      borrar.type = "button";
      borrar.className = "boton boton--borrar";
      borrar.textContent = "Borrar";
      borrar.addEventListener("click", async () => {
        if (!confirm('¿Borrar el cuento "' + (c.titulo || "") + '" de la biblioteca?')) return;
        if (modoDemo) {
          guardarDemo(leerDemo().filter(x => x.id !== c.id));
        } else {
          await pedirJSON("controladores/insertar.php", {
            method: "POST", body: JSON.stringify({ accion: "eliminar", id: c.id })
          }).catch(err => alert(err.message));
        }
        cargarLista();
      });
      fila.appendChild(texto);
      if (modoDemo || c.puede_borrar) fila.appendChild(borrar);
      return fila;
    }));
  }

  async function cargarLista() {
    try {
      const cuentos = await pedirJSON("controladores/listar.php");
      modoDemo = false;
      estado.className = "mensaje ok";
      estado.textContent = "✓ Conectado a la base de datos.";
      pintarLista(Array.isArray(cuentos) ? cuentos : []);
    } catch (error) {
      if (error instanceof TypeError || sessionStorage.getItem("cuentitos_admin_demo")) {
        modoDemo = true;
        estado.className = "mensaje demo";
        estado.textContent = "Modo demostración: sin servidor PHP, los cuentos se guardan en este navegador y aparecen en la biblioteca.";
        pintarLista(leerDemo());
      } else {
        location.href = "index.html"; /* sesión no válida */
      }
    }
  }

  /* --- guardar un cuento nuevo --- */
  formCuento.addEventListener("submit", async (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(formCuento));
    const paginas = [...contenedorPaginas.querySelectorAll(".url-pagina")]
      .map(campo => campo.value.trim()).filter(Boolean);
    const cuento = { ...datos, numerodepaginas: paginas.length, paginas };

    mensajeGuardar.className = "mensaje";
    mensajeGuardar.textContent = "Guardando…";
    try {
      if (modoDemo) throw new TypeError("demo");
      const r = await pedirJSON("controladores/insertar.php", {
        method: "POST", body: JSON.stringify({ accion: "insertar", ...cuento })
      });
      mensajeGuardar.className = "mensaje ok";
      mensajeGuardar.textContent = "✓ Cuento guardado en la biblioteca (id " + r.id + "). Ya se puede leer desde ¡Empezar!";
    } catch (error) {
      if (error instanceof TypeError) {
        const demo = leerDemo();
        demo.push({ id: "demo-" + Date.now(), ...cuento });
        try {
          guardarDemo(demo);
          mensajeGuardar.className = "mensaje ok";
          mensajeGuardar.textContent = "✓ Cuento guardado (demostración). Abre la biblioteca y búscalo por su título.";
        } catch {
          mensajeGuardar.className = "mensaje error";
          mensajeGuardar.textContent = "Las imágenes pesan demasiado para la demostración. Prueba con imágenes más pequeñas o con el servidor PHP.";
          return;
        }
      } else {
        mensajeGuardar.className = "mensaje error";
        mensajeGuardar.textContent = error.message;
        return;
      }
    }
    formCuento.reset();
    pintarPortada("");
    contenedorPaginas.replaceChildren();
    anadirPagina(); anadirPagina(); anadirPagina();
    cargarLista();
  });

  cargarLista();
}
