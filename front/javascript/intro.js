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

/* La intro es la puerta: ¡Empezar! entra en la biblioteca actual
   (biblioteca.html, conectada a listarcuentos.php) y el enlace de abajo
   entra en el login del panel del administrador. */
