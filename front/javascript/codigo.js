(function(){
  "use strict";

  /* ---------- Datos de los cuentos ---------- */
  var LIBROS = [
    { id:"bosque", titulo:"El bosque mágico", autor:"Ana López", genero:"Fantasía", tinta:"#134837",
      capa:"assets/capas/bosque.jpg", capaAlt:"Portada de El bosque mágico: un sendero entre árboles y setas rojas",
      selos:[["Fantasía","genero"],["Con audio","audio"]], audio:"assets/audios/bosque.mp3",
      paginas:[
        { img:"assets/capas/bosque.jpg", alt:"Un sendero de piedra entre árboles y setas rojas",
          texto:"Leo oyó que alguien pasaba una página dentro del roble. Llamó con los nudillos y, entre dos raíces, se abrió una puerta diminuta." },
        { img:"assets/paginas/bosque-2.jpg", alt:"Un jardín secreto lleno de flores",
          texto:"Un búho le ofreció un libro en blanco. «Te toca a ti», le dijo. Leo escribió la primera palabra y, allá arriba, al roble le brotó una hoja." },
        { img:"assets/capas/bosque.jpg", alt:"El sendero del bosque mágico entre los árboles",
          texto:"Leo escribió sobre el sol, la lluvia y una puerta diminuta. Cuando cerró el libro, el bosque entero susurró: «Mañana, otra historia». Y Leo volvió a casa con una hoja verde en el bolsillo." }
      ] },
    { id:"princesa", titulo:"La princesa valiente", autor:"Laura García", genero:"Aventura", tinta:"#942d3a",
      capa:"assets/capas/princesa.jpg", capaAlt:"Portada de La princesa valiente",
      selos:[["Aventura","genero"],["Nuevo","novo"],["Con audio","audio"]], audio:"assets/audios/princesa.mp3",
      paginas:[
        { img:"assets/capas/princesa.jpg", alt:"La princesa Valentina con su linterna", pos:"center 20%",
          texto:"La princesa Valentina guardaba una espada de madera y un corazón muy valiente. Una noche, la luz del faro del reino se apagó y los barcos no encontraban el puerto." },
        { img:"assets/capas/princesa.jpg", alt:"Valentina cruzando el puente de piedra", pos:"center 55%",
          texto:"Valentina cruzó el puente de piedra con su linterna encendida. El viento soplaba fuerte, pero ella cantaba bajito para no tener miedo." },
        { img:"assets/capas/princesa.jpg", alt:"El faro encendido sobre el puerto", pos:"center 85%",
          texto:"Al llegar, encendió el faro con ayuda del viejo farolero. Los barcos volvieron a casa y todo el reino aplaudió a su princesa valiente." }
      ] },
    { id:"dragon", titulo:"El dragón de colores", autor:"Marta Ruiz", genero:"Fantasía", tinta:"#13567b",
      capa:"assets/capas/dragon.jpg", capaAlt:"Portada de El dragón de colores",
      selos:[["Fantasía","genero"],["Con audio","audio"]], audio:"assets/audios/dragon.mp3",
      paginas:[
        { img:"assets/capas/dragon.jpg", alt:"Dino, el dragón pequeño, soplando burbujas de colores", pos:"center 20%",
          texto:"Dino era un dragón pequeño que no echaba fuego: echaba burbujas de colores. Cada mañana pintaba el cielo de rosa, verde y azul." },
        { img:"assets/capas/dragon.jpg", alt:"La plaza llena de burbujas brillantes", pos:"center 55%",
          texto:"Un día, las nubes se pusieron grises y el pueblo perdió la sonrisa. Dino sopló y sopló hasta llenar la plaza de burbujas brillantes." },
        { img:"assets/capas/dragon.jpg", alt:"Los niños persiguiendo los colores de Dino", pos:"center 85%",
          texto:"Los niños reían persiguiendo los colores. Desde entonces, cuando el cielo se pone gris, todos llaman a Dino, el dragón de colores." }
      ] },
    { id:"luna", titulo:"Un viaje a la luna", autor:"Carlos Pérez", genero:"Espacio", tinta:"#253768",
      capa:"assets/capas/luna.jpg", capaAlt:"Portada de Un viaje a la luna",
      selos:[["Espacio","genero"],["Con audio","audio"]], audio:"assets/audios/luna.mp3",
      paginas:[
        { img:"assets/capas/luna.jpg", alt:"El cohete de cajas de Tomás listo para despegar", pos:"center 20%",
          texto:"Tomás construyó un cohete con cajas, una manta y mucha imaginación. Su gata Luna se sentó a su lado con el casco puesto." },
        { img:"assets/capas/luna.jpg", alt:"El cohete pasando junto a las estrellas", pos:"center 55%",
          texto:"¡Tres, dos, uno… despegue! Pasaron junto a las estrellas y saludaron a un cometa que llevaba prisa." },
        { img:"assets/capas/luna.jpg", alt:"Tomás y Luna comiendo galletas en la Luna", pos:"center 85%",
          texto:"En la Luna plantaron una banderita y comieron galletas flotando. Al volver, Tomás dibujó el viaje para no olvidarlo nunca." }
      ] },
    { id:"estrella", titulo:"La estrella perdida", autor:"Elena Torres", genero:"Fantasía", tinta:"#513878",
      capa:"assets/capas/estrella.jpg", capaAlt:"Portada de La estrella perdida",
      selos:[["Fantasía","genero"],["Nuevo","novo"],["Con audio","audio"]], audio:"assets/audios/estrella.mp3",
      paginas:[
        { img:"assets/capas/estrella.jpg", alt:"La estrellita Brisa cayendo en el jardín de Nora", pos:"center 20%",
          texto:"Una noche, la estrellita Brisa se cayó del cielo y aterrizó suavemente en el jardín de Nora." },
        { img:"assets/capas/estrella.jpg", alt:"Brisa brillando dentro de un tarro de cristal", pos:"center 55%",
          texto:"Nora la guardó en un tarro de cristal y le contó cuentos para que no tuviera miedo de la oscuridad." },
        { img:"assets/capas/estrella.jpg", alt:"Brisa brillando de nuevo en el cielo", pos:"center 85%",
          texto:"Al amanecer, el viento la subió de nuevo al cielo. Desde entonces, Brisa brilla un poquito más fuerte sobre la casa de Nora." }
      ] },
    { id:"gato", titulo:"El gato aventurero", autor:"Pablo Sánchez", genero:"Aventura", tinta:"#8f3227",
      capa:"assets/capas/gato.jpg", capaAlt:"Portada de El gato aventurero: Milo, un gato naranja con pañuelo rojo, sentado sobre un muro de piedra al atardecer",
      selos:[["Aventura","genero"],["Con audio","audio"]], audio:"assets/audios/gato.mp3",
      paginas:[
        { img:"assets/capas/gato.jpg", alt:"Milo, el gato naranja con pañuelo rojo, sentado sobre un muro mirando la ciudad al atardecer",
          texto:"Milo era un gato aventurero con un mapa dibujado en una servilleta. Buscaba el tesoro escondido del barrio." },
        { img:"assets/capas/gato.jpg", alt:"Milo, el gato naranja con pañuelo rojo, sentado sobre un muro mirando la ciudad al atardecer",
          texto:"Cruzó el mercado, saludó a las palomas y siguió las huellas de patitas hasta el parque." },
        { img:"assets/capas/gato.jpg", alt:"Milo, el gato naranja con pañuelo rojo, sentado sobre un muro mirando la ciudad al atardecer",
          texto:"El tesoro era una caja de sardinas y una manta suave al sol. Milo compartió el festín con sus amigos. ¡Qué gran aventura!" }
      ] }
  ];

  function $(id){ return document.getElementById(id); }
  var vistaIntro = $("vista-intro"), vistaBiblio = $("vista-biblioteca"),
      vistaLogin = $("vista-login"), vistaCrear = $("vista-crear"), vistaPanel = $("vista-panel");
  var vistaActual = "intro", libroActual = null, sesion = null;

  /* ---------- Aviso ---------- */
  var toast = $("toast"), toastTimer = null;
  function mostrarAviso(texto){
    toast.textContent = texto;
    toast.classList.add("mostra");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("mostra"); }, 4200);
  }
  Array.prototype.forEach.call(document.querySelectorAll("[data-admin]"), function(el){
    el.addEventListener("click", function(){ irA(sesion ? "#admin/panel" : "#admin"); });
  });
  Array.prototype.forEach.call(document.querySelectorAll("[data-ir-intro]"), function(el){
    el.addEventListener("click", function(){ irA("#"); });
  });

  /* ---------- Intro animada ---------- */
  var video = $("video-intro"), introFinal = $("intro-final"), bloqueTitulo = $("bloque-titulo"),
      btnSaltar = $("btn-saltar"), btnRepetir = $("btn-repetir"),
      indicadorBajar = $("indicador-bajar"),
      sinMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      tituloMostrado = false;

  function mostrarTitulo(){
    if (tituloMostrado) return;
    tituloMostrado = true;
    /* El fotograma final queda visible al lado del título tanto si el
       vídeo terminó solo como si se saltó la intro. */
    introFinal.hidden = false;
    /* No telemóvel, esta classe faz a cena subir para o topo e deixar
       o bloco do título por baixo (no desktop não muda nada). */
    vistaIntro.classList.add("titulo-visivel");
    bloqueTitulo.classList.add("visible");
    bloqueTitulo.setAttribute("aria-hidden", "false");
    btnSaltar.hidden = true;
    btnRepetir.hidden = false;
    indicadorBajar.hidden = false;
  }
  /* Primero la intro entera: el título y el botón ¡Empezar! solo entran
     cuando el vídeo termina (o al pulsar «Saltar intro»). Sin respaldos
     por tiempo ni por tocar el vídeo. La única excepción es un fallo
     real de carga, sin ninguna fuente usable (ni MP4 ni WebM), para que
     la portada no quede atrapada; mientras tanto «Saltar intro» queda
     siempre visible. Un error de una sola fuente no basta: el navegador
     aún puede estar probando la siguiente. */
  video.addEventListener("ended", mostrarTitulo);
  video.addEventListener("error", function(){
    if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE || video.error) {
      mostrarTitulo();
    }
  }, true);

  btnSaltar.addEventListener("click", function(){
    /* Nada de saltar (seek) al último instante en pausa: ese salto es lo
       que dejaba el vídeo en blanco y el libro del lado desaparecía.
       Se pausa donde esté y mostrarTitulo() pone encima el fotograma
       final, igual que cuando el vídeo termina solo. */
    video.pause();
    mostrarTitulo();
  });
  btnRepetir.addEventListener("click", function(){
    tituloMostrado = false;
    introFinal.hidden = true;
    vistaIntro.classList.remove("titulo-visivel");
    bloqueTitulo.classList.remove("visible");
    bloqueTitulo.setAttribute("aria-hidden", "true");
    btnRepetir.hidden = true;
    indicadorBajar.hidden = true;
    btnSaltar.hidden = false;
    try { video.currentTime = 0; } catch (e) { /* idem */ }
    var intento = video.play();
    /* Si no arranca, «Saltar intro» sigue visible para volver al título. */
    if (intento) intento.catch(function(){});
  });
  $("btn-empezar").addEventListener("click", function(){ irA("#biblioteca"); });
  indicadorBajar.addEventListener("click", function(){ irA("#biblioteca"); });
  $("btn-portada").addEventListener("click", function(){ irA("#"); });

  if (sinMovimiento) {
    video.removeAttribute("autoplay");
    video.pause();
    mostrarTitulo();
  }

  /* ---------- Navegación entre vistas ---------- */
  function mostrarVista(nombre, foco){
    if (typeof lectorAbierto !== "undefined" && lectorAbierto) cerrarLector(true, false);
    vistaActual = nombre;
    vistaIntro.hidden = nombre !== "intro";
    vistaBiblio.hidden = nombre !== "biblioteca";
    vistaLogin.hidden = nombre !== "login";
    vistaCrear.hidden = nombre !== "crear";
    vistaPanel.hidden = nombre !== "panel";
    if (nombre !== "intro") video.pause();
    window.scrollTo(0, 0);
    if (foco) { var el = $(foco); if (el) el.focus({ preventScroll:true }); }
  }
  /* A vista troca já no clique, sem depender do hashchange: em algumas
     webviews (iframe sandboxed) mudar location.hash não dispara o
     evento e o botão parecia morto. O hash fica só como sincronização
     do histórico, em try/catch porque pushState pode ser recusado. */
  function irA(hash){
    enrutar(hash);
    try { history.pushState(null, "", hash); } catch (e) { /* vista já trocada */ }
  }
  function enrutar(hashDestino){
    var h = typeof hashDestino === "string" ? hashDestino : (location.hash || "");
    if (h === "#biblioteca") { mostrarVista("biblioteca"); }
    else if (h === "#admin") {
      if (sesion) { mostrarVista("panel", "panel-titulo"); }
      else { mostrarVista("login", "login-titulo"); }
    }
    else if (h === "#admin/crear") { mostrarVista("crear", "crear-titulo"); }
    else if (h === "#admin/panel") {
      if (sesion) { renderPanel(); mostrarVista("panel", "panel-titulo"); }
      else { mostrarVista("login", "login-titulo"); }
    }
    else if (h.indexOf("#libro/") === 0) {
      var id = h.slice(7), libro = null;
      LIBROS.forEach(function(l){ if (l.id === id) libro = l; });
      if (!libro) { mostrarVista("biblioteca"); return; }
      if (lectorAbierto && lectorAbierto.libro === libro) return;
      if (vistaActual !== "biblioteca") mostrarVista("biblioteca");
      var ficha = null;
      fichas.forEach(function(f){ if (f.libro === libro) ficha = f; });
      abrirLector(libro, { ficha: ficha, retorno: "#biblioteca",
                           foco: ficha && ficha.boton, instantaneo: true, sinHash: true });
    } else {
      mostrarVista("intro");
      if (!tituloMostrado && !sinMovimiento) {
        var p = video.play(); if (p) p.catch(function(){});
      }
    }
  }
  window.addEventListener("hashchange", function(){ enrutar(); });
  window.addEventListener("popstate", function(){ enrutar(); });

  /* ---------- Biblioteca: tomos 3D que abrem (original codigo.js) ---------- */
  var grade = $("grade-contos"), campo = $("campo-busca"), campoGenero = $("campo-genero"),
      contagem = $("contagem"), semResultado = $("sem-resultado"),
      biblioInner = document.querySelector(".biblio-inner");
  var fichas = [], muestra = null, enPuntero = null, sinHover = null,
      relojDemo = 0, demoHecha = false, cuentaCapas = 1;
  var punteroFino = window.matchMedia("(any-hover:hover) and (any-pointer:fine)");
  function sinMov(){ return window.matchMedia("(prefers-reduced-motion: reduce)").matches; }
  var curva = function(t){ return t * t * (3 - 2 * t); };
  var limitar = function(a, v, b){ return Math.min(b, Math.max(a, v)); };
  var tramo = function(v, a, b){ return curva(limitar(0, (v - a) / (b - a), 1)); };
  var px = function(v){ return v + "px"; };
  var ADORNO = '<svg class="bc-adorno" viewBox="0 0 124 16" aria-hidden="true"><path d="M1 8Q16 6.7 47 8 21 9.3 1 8Zm122 0q-15-1.3-46 0 26 1.3 46 0ZM62 0c-1 5-2 6.3-7 8 5 1.7 6 3 7 8 1-5 2-6.3 7-8-5-1.7-6-3-7-8Z" fill="currentColor"/><circle cx="50" cy="8" r="1.5" fill="currentColor"/><circle cx="74" cy="8" r="1.5" fill="currentColor"/></svg>';

  function animar(obj, clave, desde, hasta, duracion, aplicar, alFinal, instantaneo){
    cancelAnimationFrame(obj[clave]);
    var inicio = performance.now();
    function paso(ahora){
      var t = (instantaneo || sinMov() || !duracion) ? 1 : limitar(0, (ahora - inicio) / duracion, 1);
      aplicar(desde + (hasta - desde) * t, t);
      if (t < 1) obj[clave] = requestAnimationFrame(paso);
      else { obj[clave] = 0; if (alFinal) alFinal(); }
    }
    paso(inicio);
  }

  function el(clase, texto){
    var n = document.createElement("span");
    if (clase) n.className = clase;
    if (texto != null) n.textContent = texto;
    return n;
  }
  function estampaDe(img, alt, contida, animacion){
    var e = el("bc-estampa" + (contida ? " contida" : ""));
    var i = document.createElement("img");
    i.src = img; i.alt = alt || ""; i.draggable = false;
    if (animacion) i.setAttribute("data-animacion", animacion);
    e.appendChild(i);
    return e;
  }
  function guarda(){ return el("bc-guarda"); }
  function cara(clases, hijo){
    var c = el("bc-cara " + clases);
    if (hijo) c.appendChild(hijo);
    return c;
  }
  function hoja(clases, frente, dorso){
    var h = el("bc-hoja " + clases);
    h.appendChild(frente);
    if (dorso) h.appendChild(dorso);
    return h;
  }
  function paginaTexto(libro, pagina, indice, esInicio){
    var t = el("bc-texto" + (esInicio ? " bc-inicio" : " bc-final"));
    if (esInicio) {
      t.appendChild(el("bc-rubro", libro.genero || ""));
      t.appendChild(el("bc-titulo-libro", libro.titulo));
      t.appendChild(el("bc-firma", libro.autor));
      var ad = document.createElement("span"); ad.innerHTML = ADORNO;
      t.appendChild(ad.firstChild);
    }
    var texto = (pagina && pagina.texto) || "";
    if (texto) t.appendChild(el("bc-parrafo", texto));
    else if (!esInicio) {
      t.appendChild(el("bc-titulo-libro", libro.titulo));
      t.appendChild(el("bc-firma", libro.autor));
    }
    if (indice === libro.paginas.length - 1 && texto) {
      var ad2 = document.createElement("span"); ad2.innerHTML = ADORNO;
      t.appendChild(ad2.firstChild);
    }
    t.appendChild(el("bc-folio", String(indice * 2 + 2)));
    return t;
  }
  function laminaDe(libro, pagina){
    var img = (pagina && pagina.img) || libro.capa;
    return cara("bc-vuelta bc-lamina",
      estampaDe(img, "", !!(pagina && pagina.contida), libro.animacion));
  }

  /* Tomo: contracapa com bloco de paginas, capa dura, guardas, lamina e
     pagina de titulo; no leitor, uma folha por pagina mais a despedida. */
  function crearTomo(libro, grande){
    var tomo = el("bc-tomo");
    tomo.style.setProperty("--tinta-livro", libro.tinta || "#134837");
    tomo.setAttribute("aria-hidden", "true");
    tomo.appendChild(el("bc-tabla"));
    var portada = cara("bc-portada", estampaDe(libro.capa, "", !!libro.generica));
    tomo.appendChild(hoja("bc-carton", portada, cara("bc-vuelta", guarda())));
    tomo.appendChild(hoja("bc-primera", cara("", guarda()), cara("bc-vuelta", guarda())));
    tomo.appendChild(hoja("bc-segunda", cara("", guarda()), laminaDe(libro, libro.paginas[0])));
    if (!grande) {
      tomo.appendChild(hoja("bc-pasar",
        cara("", paginaTexto(libro, libro.paginas[0], 0, true)), null));
    } else {
      libro.paginas.forEach(function(pagina, i){
        var dorso = i + 1 < libro.paginas.length
          ? laminaDe(libro, libro.paginas[i + 1])
          : cara("bc-vuelta", guarda());
        tomo.appendChild(hoja("bc-pasar",
          cara("", paginaTexto(libro, pagina, i, i === 0)), dorso));
      });
      var despedida = el("bc-despedida");
      var retrato = el("bc-retrato" + (libro.generica ? " contida" : ""));
      var ri = document.createElement("img");
      ri.src = libro.capa; ri.alt = ""; ri.draggable = false;
      retrato.appendChild(ri);
      despedida.appendChild(retrato);
      despedida.appendChild(el("bc-fin", "Fin"));
      var ad = document.createElement("span"); ad.innerHTML = ADORNO;
      despedida.appendChild(ad.firstChild);
      tomo.appendChild(hoja("bc-derecha", cara("", despedida), cara("bc-vuelta", guarda())));
    }
    return { libro: libro, tomo: tomo,
             capas: Array.prototype.slice.call(tomo.querySelectorAll(".bc-hoja")),
             apertura: 0, lectura: 0, ancho: 300 };
  }

  /* Cada folha atravessa a lombada a seu tempo; o empilhamento inverte
     ao cruzar o lombo (original: girar/desplegar). */
  function girar(libro, i, t){
    var hojaEl = libro.capas[i];
    if (!hojaEl) return;
    hojaEl.style.zIndex = t > .5 ? String(2 + i) : String(10 - i);
    hojaEl.style.transform = t === 0 ? "none"
      : "perspective(" + px(libro.ancho * 4.85) + ") rotateY(-" + (t * 180).toFixed(3) + "deg)";
    if (t > 0 && t < 1) {
      var sombra = Math.sin(t * Math.PI);
      hojaEl.style.boxShadow = (Math.cos(Math.PI * t) * sombra * libro.ancho * .09).toFixed(2) +
        "px 2px " + px(sombra * libro.ancho * .106) + " rgba(63,38,12," + (.31 * sombra).toFixed(2) + ")";
    } else hojaEl.style.boxShadow = "none";
  }
  function desplegar(libro, p){
    libro.apertura = p;
    girar(libro, 0, tramo(p, 0, .81));
    girar(libro, 1, tramo(p, .13, .91));
    girar(libro, 2, tramo(p, .26, 1));
  }
  function girarPagina(libro, p){
    libro.lectura = p;
    for (var i = 0; i < libro.libro.paginas.length; i++) {
      girar(libro, 3 + i, curva(limitar(0, p - i, 1)));
    }
  }

  /* Previa ao passar o cursor: desdobra para a esquerda por cima da grade */
  function situar(libro){
    var caja = libro.hueco.getBoundingClientRect();
    var borde = biblioInner.getBoundingClientRect();
    libro.ancho = caja.width;
    var escala = Math.min(1.075, (borde.width - 18) / (caja.width * 2));
    libro.zoom = escala;
    var margen = escala * caja.width + 8;
    libro.dx = limitar(borde.left + margen - caja.left, caja.width * .5, borde.right - margen - caja.left);
  }
  function colocar(libro, p){
    var subir = tramo(p, 0, .76);
    var x = libro.dx * tramo(p, 0, .75);
    var escala = 1 + (libro.zoom - 1) * subir;
    var y = -(.081 * libro.ancho) * subir;
    libro.tomo.style.transform = p === 0 ? "none"
      : "translate(" + px(x) + "," + px(y) + ") scale(" + escala + ")";
    libro.pos = { x: x, y: y, escala: escala };
    desplegar(libro, p);
  }
  function previsualizar(libro, si){
    if (!libro || libro.boton.hidden || (lectorAbierto && lectorAbierto.libro === libro.libro)) return;
    if (si) {
      if (muestra && muestra !== libro) previsualizar(muestra, false);
      muestra = libro;
      libro.boton.style.zIndex = String(++cuentaCapas);
      situar(libro);
    } else {
      if (muestra === libro) muestra = null;
      libro.boton.classList.remove("bc-abierto");
    }
    var meta = si ? 1 : 0;
    animar(libro, "anim", libro.apertura, meta,
      (si ? 1040 : 700) * Math.abs(meta - libro.apertura),
      function(p){ colocar(libro, p); },
      function(){
        if (!si) libro.boton.style.zIndex = "";
        else libro.boton.classList.add("bc-abierto");
      });
  }
  function detenerDemo(){
    clearTimeout(relojDemo);
    demoHecha = true;
    if (muestra && enPuntero !== muestra) previsualizar(muestra, false);
  }
  function demo(retardo){
    clearTimeout(relojDemo);
    if (sinMov()) return;
    demoHecha = true;
    relojDemo = setTimeout(function(){
      if (lectorAbierto || muestra || enPuntero || vistaActual !== "biblioteca") return;
      var libro = null;
      fichas.forEach(function(f){ if (!libro && !f.boton.hidden) libro = f; });
      if (!libro) return;
      previsualizar(libro, true);
      relojDemo = setTimeout(function(){
        if (muestra === libro && !enPuntero) previsualizar(libro, false);
      }, 2550);
    }, retardo);
  }

  function renderBiblioteca(){
    grade.innerHTML = "";
    fichas = [];
    muestra = null; enPuntero = null;
    LIBROS.forEach(function(libro){
      if (libro.oculto) return;
      var ficha = crearTomo(libro, false);
      var boton = document.createElement("button");
      boton.type = "button";
      boton.className = "bc-ficha";
      boton.setAttribute("data-titulo", libro.titulo);
      boton.setAttribute("aria-label", "Abrir " + libro.titulo + ", " + libro.autor);
      boton.setAttribute("aria-haspopup", "dialog");
      var hueco = el("bc-hueco");
      hueco.appendChild(ficha.tomo);
      boton.appendChild(hueco);
      boton.appendChild(el("bc-nombre", libro.titulo));
      boton.appendChild(el("bc-autor", libro.autor));
      ficha.hueco = hueco;
      ficha.boton = boton;
      fichas.push(ficha);
      grade.appendChild(boton);
      boton.addEventListener("pointerenter", function(ev){
        if (ev.pointerType !== "mouse" || !punteroFino.matches || sinMov() || lectorAbierto || sinHover === ficha) return;
        sinHover = null;
        enPuntero = ficha;
        detenerDemo();
        relojDemo = setTimeout(function(){
          if (!lectorAbierto && muestra !== ficha && enPuntero === ficha) previsualizar(ficha, true);
        }, 170);
      });
      boton.addEventListener("pointerleave", function(){
        if (sinHover === ficha) sinHover = null;
        if (enPuntero !== ficha) return;
        enPuntero = null;
        clearTimeout(relojDemo);
        if (!lectorAbierto && muestra === ficha) previsualizar(ficha, false);
      });
      boton.addEventListener("click", function(){
        abrirLector(libro, { ficha: ficha, retorno: "#biblioteca", foco: boton });
      });
    });
    /* Generos presentes na estanteria */
    var valor = campoGenero.value, generos = [];
    LIBROS.forEach(function(l){
      if (!l.oculto && l.genero && generos.indexOf(l.genero) === -1) generos.push(l.genero);
    });
    generos.sort(function(a, b){ return a.localeCompare(b, "es"); });
    campoGenero.innerHTML = "";
    var todas = document.createElement("option");
    todas.value = ""; todas.textContent = "Todos los géneros";
    campoGenero.appendChild(todas);
    generos.forEach(function(g){
      var o = document.createElement("option");
      o.value = g; o.textContent = g;
      campoGenero.appendChild(o);
    });
    campoGenero.value = generos.indexOf(valor) !== -1 ? valor : "";
    filtrar();
  }

  function normalizar(s){
    return s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function filtrar(){
    var q = normalizar(campo.value.trim()), genero = campoGenero.value, visiveis = 0;
    fichas.forEach(function(f){
      var mostra = (!genero || f.libro.genero === genero) &&
        (!q || normalizar(f.libro.titulo).indexOf(q) !== -1);
      f.boton.hidden = !mostra;
      if (mostra) visiveis++;
      if (f.apertura > 0 || f.anim) {
        cancelAnimationFrame(f.anim);
        colocar(f, 0);
        f.boton.classList.remove("bc-abierto");
        f.boton.style.zIndex = "";
      }
    });
    muestra = null;
    semResultado.hidden = visiveis !== 0;
    grade.hidden = visiveis === 0;
    var enEstanteria = LIBROS.filter(function(l){ return !l.oculto; }).length;
    if (enEstanteria === 0) {
      $("vazio-titulo").textContent = "La estantería está vacía";
      $("vazio-texto").textContent = "Todavía no hay cuentos para leer. Vuelve pronto.";
      $("btn-todos").hidden = true;
      contagem.textContent = "0 libros";
    } else {
      $("vazio-titulo").textContent = "No hay cuentos que coincidan con tu búsqueda";
      $("vazio-texto").textContent = "Prueba con otra palabra o mira todos los libros de la estantería.";
      $("btn-todos").hidden = false;
      contagem.textContent = visiveis + (visiveis === 1 ? " libro" : " libros");
    }
  }
  campo.addEventListener("input", function(){ detenerDemo(); filtrar(); });
  campoGenero.addEventListener("change", function(){ detenerDemo(); filtrar(); });
  $("btn-todos").addEventListener("click", function(){
    campo.value = ""; campoGenero.value = ""; filtrar(); campo.focus();
  });
  $("btn-explorar").addEventListener("click", function(){
    detenerDemo();
    document.querySelector(".biblio-cabeca").scrollIntoView({
      block: "start", behavior: sinMov() ? "auto" : "smooth"
    });
    demo(670);
  });
  renderBiblioteca();
  /* Primeiro livro abre sozinho uma vez quando entra no ecra (original) */
  if (window.IntersectionObserver && fichas.length) {
    var observarDemo = new IntersectionObserver(function(entradas){
      if (entradas[0].isIntersecting && entradas[0].intersectionRatio >= .68 &&
          vistaActual === "biblioteca" && !demoHecha) {
        demo(1100);
        observarDemo.disconnect();
      }
    }, { threshold: .68 });
    observarDemo.observe(fichas[0].hueco);
  }

  /* ---------- Leitor: o mesmo livro voa para o centro ja aberto (FLIP) ---------- */
  var lectorEl = $("vista-leitor"), atril = $("leitor-atril"), mesa = $("leitor-mesa"),
      fondo = $("leitor-fondo"), utiles = lectorEl.querySelector(".bc-utiles"),
      barraNav = lectorEl.querySelector(".bc-nav"),
      anterior = $("btn-anterior"), siguiente = $("btn-siguiente"),
      siguienteTexto = $("btn-siguiente-texto"), contadorEl = $("contador"),
      escuchar = $("btn-escuchar"), audioEstado = $("audio-estado"),
      audio = $("audio-conto"), vozEl = $("leitor-voz");
  var lectorAbierto = null, altoOriginal = "";

  function ajustarLector(v){
    var vw = window.innerWidth, vh = window.innerHeight;
    var horizontal = vh <= 540 && vw > vh;
    var anchoUtil = vw - (horizontal ? 150 : vw < 540 ? 24 : 72);
    var altoUtil = vh - (horizontal ? 32 : 252);
    var w = Math.min(410, Math.floor(anchoUtil / 2), Math.floor(Math.max(altoUtil, 170) * .75));
    w = Math.max(120, w);
    var h = Math.min(Math.max(190, altoUtil), Math.max(Math.round(w * 1.335), w < 270 ? 400 : 0));
    var cX = vw / 2, cY = vh / 2 + (horizontal ? 0 : 18);
    var arriba = cY - h / 2;
    atril.style.left = px(cX - w);
    atril.style.top = px(arriba);
    atril.style.width = px(2 * w);
    atril.style.height = px(h);
    v.ancho = w;
    v.alto = h;
    var origen = v.origenEl.getBoundingClientRect();
    v.origen = { x: origen.left - cX, y: origen.top - arriba, w: origen.width, h: origen.height };
  }
  function encuadrar(v, p, esCierre){
    var t = tramo(p, 0, .95), o = v.origen;
    var pos = esCierre ? null : v.pos;
    var escalaPos = (pos && pos.escala) || 1;
    var sx = escalaPos * o.w / v.ancho;
    var sy = escalaPos * o.h / v.alto;
    var x = o.x + ((pos && pos.x) || 0);
    var y = o.y + ((pos && pos.y) || 0) + o.h * (1 - escalaPos) * .5;
    var elevar = Math.sin(Math.PI * t) * Math.min(18, o.h * .09);
    v.tomo.style.transform = t === 1 ? "none"
      : "translate(" + px((1 - t) * x) + "," + px((1 - t) * y - elevar) +
        ") scale(" + (sx + (1 - sx) * t) + "," + (sy + (1 - sy) * t) + ")";
    fondo.style.opacity = tramo(p, 0, .91);
    var botones = tramo(p, .56, .99);
    utiles.style.opacity = botones;
    barraNav.style.opacity = botones;
    barraNav.style.transform = "translateY(" + px((1 - botones) * 8) + ")";
    v.encuadre = p;
  }
  function controles(v){
    var libro = v.libro, final = v.hoja === v.pliegos - 1;
    if (!v.hoja && document.activeElement === anterior) siguiente.focus({ preventScroll: true });
    anterior.disabled = v.hoja === 0;
    var accion = final ? "Volver a leer" : "Siguiente";
    siguienteTexto.textContent = accion;
    siguiente.setAttribute("aria-label", final ? "Volver a leer desde el principio" : "Página siguiente");
    contadorEl.textContent = (v.hoja + 1) + " / " + v.pliegos;
    var pagina = libro.paginas[Math.min(v.hoja, libro.paginas.length - 1)];
    vozEl.textContent = final
      ? libro.titulo + ". Fin del cuento. " + contadorEl.textContent
      : [libro.titulo, libro.autor, pagina && pagina.texto, contadorEl.textContent]
          .filter(Boolean).join(". ");
  }
  function abrirLector(libro, opciones){
    if (lectorAbierto) return;
    opciones = opciones || {};
    clearTimeout(relojDemo);
    demoHecha = true;
    enPuntero = null;
    var ficha = opciones.ficha || null;
    if (muestra && muestra !== ficha) previsualizar(muestra, false);
    muestra = null;
    if (ficha) cancelAnimationFrame(ficha.anim);
    var v = crearTomo(libro, true);
    lectorAbierto = v;
    libroActual = libro;
    v.pos = ficha ? ficha.pos : null;
    v.ficha = ficha;
    v.retorno = opciones.retorno || "#biblioteca";
    v.foco = opciones.foco || (ficha && ficha.boton);
    v.origenEl = ficha ? ficha.hueco : (opciones.el || mesa);
    v.hoja = 0;
    v.pliegos = libro.paginas.length + 1;
    v.saliendo = false;
    var p0 = ficha ? ficha.apertura : 0;
    mesa.innerHTML = "";
    mesa.appendChild(v.tomo);
    lectorEl.setAttribute("aria-label", libro.titulo);
    $("leitor-titulo").textContent = libro.titulo;
    $("btn-inicio-texto").textContent = v.retorno === "#admin/panel" ? "Panel" : "Inicio";
    $("btn-inicio").setAttribute("aria-label", v.retorno === "#admin/panel"
      ? "Cerrar el libro y volver al panel del administrador"
      : "Cerrar el libro y volver a la biblioteca");
    pararAudio();
    if (libro.audio) {
      audio.src = libro.audio;
      escuchar.disabled = false;
    } else {
      audio.removeAttribute("src");
      escuchar.disabled = true;
      escuchar.setAttribute("aria-label", "Este cuento todavía no tiene audio");
      audioEstado.textContent = "Este cuento todavía no tiene audio.";
    }
    lectorEl.hidden = false;
    altoOriginal = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    if (ficha) ficha.boton.classList.add("bc-seleccionado");
    [vistaBiblio, vistaPanel, vistaIntro, vistaLogin, vistaCrear].forEach(function(sec){
      if (!sec.hidden) sec.inert = true;
    });
    ajustarLector(v);
    controles(v);
    $("btn-inicio").focus({ preventScroll: true });
    girarPagina(v, 0);
    if (!opciones.sinHash) {
      try { history.pushState(null, "", "#libro/" + libro.id); } catch (e) { /* iframe */ }
    }
    animar(v, "anim", 0, 1, 1110 - 570 * p0, function(progreso){
      encuadrar(v, progreso, false);
      desplegar(v, p0 + (1 - p0) * limitar(0, (progreso - .08) / .92, 1));
    }, null, !!opciones.instantaneo);
  }
  function cerrarLector(instantaneo, actualizarHash){
    var v = lectorAbierto;
    if (!v || (v.saliendo && !instantaneo)) return;
    v.saliendo = true;
    pararAudio();
    cancelAnimationFrame(v.paso);
    var desde = v.apertura, otra = v.lectura, zoom = v.encuadre == null ? 1 : v.encuadre;
    var ficha = v.ficha;
    ajustarLector(v);
    animar(v, "anim", 0, 1, 875 * Math.max(desde, zoom), function(t){
      if (otra) girarPagina(v, otra * (1 - limitar(0, t / .66, 1)));
      desplegar(v, desde * (1 - limitar(0, (t - .05) / .93, 1)));
      encuadrar(v, zoom * (1 - t), true);
    }, function(){
      document.documentElement.style.overflow = altoOriginal;
      if (ficha) {
        if (ficha.apertura || ficha.pos) colocar(ficha, 0);
        ficha.boton.classList.remove("bc-seleccionado", "bc-abierto");
        ficha.boton.style.zIndex = "";
        sinHover = ficha;
        requestAnimationFrame(function(){
          if (!ficha.boton.matches(":hover") && sinHover === ficha) sinHover = null;
        });
      }
      lectorEl.hidden = true;
      mesa.innerHTML = "";
      [vistaBiblio, vistaPanel, vistaIntro, vistaLogin, vistaCrear].forEach(function(sec){
        sec.inert = false;
      });
      lectorAbierto = null;
      libroActual = null;
      if (actualizarHash !== false) {
        try { history.pushState(null, "", v.retorno); } catch (e) { /* iframe */ }
      }
      if (v.foco) v.foco.focus({ preventScroll: true });
    }, !!instantaneo);
  }
  function cambiarHoja(destino){
    var v = lectorAbierto;
    if (!v || v.saliendo || destino === v.hoja || destino < 0 || destino >= v.pliegos) return;
    if (v.anim) return;
    var desde = v.lectura;
    v.hoja = destino;
    animar(v, "paso", desde, destino, 850 * Math.abs(destino - desde),
      function(p){ girarPagina(v, p); });
    controles(v);
  }
  function mover(paso){
    if (lectorAbierto) cambiarHoja(limitar(0, lectorAbierto.hoja + paso, lectorAbierto.pliegos - 1));
  }
  $("btn-inicio").addEventListener("click", function(){ cerrarLector(false); });
  fondo.addEventListener("click", function(){ cerrarLector(false); });
  anterior.addEventListener("click", function(){ mover(-1); });
  siguiente.addEventListener("click", function(){
    if (!lectorAbierto) return;
    if (lectorAbierto.hoja === lectorAbierto.pliegos - 1) cambiarHoja(0);
    else mover(1);
  });
  var comienzoX = null;
  mesa.addEventListener("pointerdown", function(ev){
    comienzoX = ev.clientX;
    if (ev.isPrimary && mesa.setPointerCapture) {
      try { mesa.setPointerCapture(ev.pointerId); } catch (e) { /* ok */ }
    }
  });
  mesa.addEventListener("pointercancel", function(){ comienzoX = null; });
  mesa.addEventListener("pointerup", function(ev){
    if (comienzoX === null || !ev.isPrimary) return;
    var delta = ev.clientX - comienzoX;
    comienzoX = null;
    if (Math.abs(delta) > 30) mover(delta < 0 ? 1 : -1);
    else mover(ev.clientX > mesa.getBoundingClientRect().left + mesa.offsetWidth / 2 ? 1 : -1);
  });
  lectorEl.addEventListener("keydown", function(ev){
    if (!lectorAbierto) return;
    if (ev.key === "Escape") cerrarLector(false);
    else if (ev.key === "ArrowRight") siguiente.click();
    else if (ev.key === "ArrowLeft") anterior.click();
    else if (ev.key === "Tab") {
      var enfocados = [$("btn-inicio"), escuchar, anterior, siguiente]
        .filter(function(b){ return !b.disabled; });
      var indice = enfocados.indexOf(document.activeElement);
      enfocados[(indice + (ev.shiftKey ? -1 : 1) + enfocados.length) % enfocados.length]
        .focus({ preventScroll: true });
    } else return;
    ev.preventDefault();
  });
  function reajustar(){
    if (lectorAbierto && !lectorAbierto.saliendo) {
      ajustarLector(lectorAbierto);
      encuadrar(lectorAbierto, lectorAbierto.encuadre == null ? 1 : lectorAbierto.encuadre, false);
    }
    if (muestra && !lectorAbierto) { situar(muestra); colocar(muestra, muestra.apertura); }
  }
  window.addEventListener("resize", reajustar);

  /* ---------- Audio del cuento ---------- */
  function pararAudio(){
    if (!audio.paused) audio.pause();
    try { audio.currentTime = 0; } catch (e) {}
    escuchar.setAttribute("aria-pressed", "false");
    if (!escuchar.disabled) escuchar.setAttribute("aria-label", "Escuchar el cuento");
    audioEstado.textContent = "";
  }
  escuchar.addEventListener("click", function(){
    if (!libroActual) return;
    if (audio.paused) {
      var intento = audio.play();
      if (intento) intento.catch(function(){
        audioEstado.textContent = "Audio no disponible";
      });
    } else {
      audio.pause();
    }
  });
  audio.addEventListener("play", function(){
    escuchar.setAttribute("aria-pressed", "true");
    escuchar.setAttribute("aria-label", "Pausar el audio");
    audioEstado.textContent = "Escuchando «" + libroActual.titulo + "»…";
  });
  audio.addEventListener("pause", function(){
    if (audio.ended) return;
    escuchar.setAttribute("aria-pressed", "false");
    escuchar.setAttribute("aria-label", "Escuchar el cuento");
    if (audio.currentTime > 0) audioEstado.textContent = "Audio en pausa.";
  });
  audio.addEventListener("ended", function(){
    escuchar.setAttribute("aria-pressed", "false");
    escuchar.setAttribute("aria-label", "Escuchar el cuento otra vez");
    audioEstado.textContent = "Fin del cuento. ¡A leer otro!";
  });

  /* ---------- Admin: sesión ---------- */
  function actualizarSesionUI(){
    $("panel-saludo").textContent = sesion ? "Hola, " + sesion.usuario : "";
  }
  function entrarEnPanel(usuario, mensaje){
    sesion = { usuario: usuario };
    actualizarSesionUI();
    renderPanel();
    irA("#admin/panel");
    if (mensaje) mostrarAviso(mensaje);
  }
  function validarCampos(pares, cajaError){
    var primero = null, mensajes = [];
    pares.forEach(function(par){
      var vacio = !par[0].value.trim();
      par[0].setAttribute("aria-invalid", vacio ? "true" : "false");
      if (vacio) { mensajes.push(par[1]); if (!primero) primero = par[0]; }
    });
    if (mensajes.length) {
      cajaError.textContent = "Falta: " + mensajes.join(", ") + ".";
      cajaError.hidden = false;
      primero.focus();
      return false;
    }
    cajaError.hidden = true;
    return true;
  }
  $("form-login").addEventListener("submit", function(ev){
    ev.preventDefault();
    var usuario = $("login-usuario"), clave = $("login-clave");
    if (!validarCampos([[usuario, "el usuario"], [clave, "la contraseña"]], $("login-error"))) return;
    clave.value = "";
    entrarEnPanel(usuario.value.trim(), "¡Hola, " + usuario.value.trim() + "!");
  });
  $("form-crear").addEventListener("submit", function(ev){
    ev.preventDefault();
    var usuario = $("crear-usuario"), clave = $("crear-clave"), codigo = $("crear-codigo");
    if (!validarCampos([[usuario, "el usuario"], [clave, "la contraseña"],
                        [codigo, "el código de invitación de la sala"]], $("crear-error"))) return;
    clave.value = ""; codigo.value = "";
    entrarEnPanel(usuario.value.trim(), "Cuenta creada. ¡Hola, " + usuario.value.trim() + "!");
  });
  $("ir-crear").addEventListener("click", function(){ irA("#admin/crear"); });
  $("ir-login").addEventListener("click", function(){ irA("#admin"); });
  $("btn-ver-biblioteca").addEventListener("click", function(){ irA("#biblioteca"); });
  $("btn-salir").addEventListener("click", function(){
    sesion = null;
    actualizarSesionUI();
    irA("#");
    mostrarAviso("Sesión cerrada. Hasta pronto.");
  });

  /* ---------- Admin: lista de cuentos ---------- */
  var libroAEliminar = null, ultimoFocoModal = null;
  function estadoChip(texto, clase){
    var s = document.createElement("span");
    s.className = "estado " + clase; s.textContent = texto;
    return s;
  }
  function renderPanel(){
    var lista = $("lista-admin");
    lista.innerHTML = "";
    var visibles = LIBROS.filter(function(l){ return !l.oculto; }).length;
    $("panel-contagem").textContent = LIBROS.length === 0
      ? "Todavía no hay cuentos."
      : LIBROS.length + (LIBROS.length === 1 ? " cuento" : " cuentos") +
        " · " + visibles + " en la estantería";
    $("panel-vazio").hidden = LIBROS.length !== 0;
    LIBROS.forEach(function(libro){
      var fila = document.createElement("div"); fila.className = "fila-admin";
      var mini = document.createElement("img");
      mini.src = libro.capa; mini.alt = "";
      mini.className = "mini" + (libro.generica ? " generica recurso" : "");
      fila.appendChild(mini);

      var datos = document.createElement("div"); datos.className = "fila-datos";
      var t = document.createElement("span"); t.className = "t"; t.textContent = libro.titulo;
      var a = document.createElement("span"); a.className = "a"; a.textContent = libro.autor;
      datos.appendChild(t); datos.appendChild(a);
      var estados = document.createElement("div"); estados.className = "fila-estado";
      estados.appendChild(libro.oculto
        ? estadoChip("Oculto", "estado-oculto")
        : estadoChip("En la estantería", "estado-ok"));
      estados.appendChild(estadoChip(libro.genero || libro.selos[0][0], "estado-info"));
      estados.appendChild(estadoChip(
        libro.paginas.length + (libro.paginas.length === 1 ? " página" : " páginas"), "estado-info"));
      estados.appendChild(estadoChip(libro.audio ? "Con audio" : "Sin audio", "estado-info"));
      datos.appendChild(estados);
      fila.appendChild(datos);

      var botones = document.createElement("div"); botones.className = "fila-botones";
      var ver = document.createElement("button");
      ver.type = "button"; ver.className = "btn-fila"; ver.textContent = "Ver";
      ver.setAttribute("aria-label", "Ver el cuento " + libro.titulo);
      ver.addEventListener("click", function(){
        abrirLector(libro, { el: mini, retorno: "#admin/panel", foco: ver });
      });
      var ocultar = document.createElement("button");
      ocultar.type = "button"; ocultar.className = "btn-fila";
      ocultar.textContent = libro.oculto ? "Mostrar" : "Ocultar";
      ocultar.setAttribute("aria-label", (libro.oculto ? "Mostrar en la estantería " : "Ocultar de la estantería ") + libro.titulo);
      ocultar.addEventListener("click", function(){
        libro.oculto = !libro.oculto;
        renderBiblioteca(); renderPanel();
        mostrarAviso(libro.oculto
          ? "«" + libro.titulo + "» ya no se ve en la estantería."
          : "«" + libro.titulo + "» vuelve a la estantería.");
      });
      var eliminar = document.createElement("button");
      eliminar.type = "button"; eliminar.className = "btn-fila peligro"; eliminar.textContent = "Eliminar";
      eliminar.setAttribute("aria-label", "Eliminar el cuento " + libro.titulo);
      eliminar.addEventListener("click", function(){ pedirEliminar(libro, eliminar); });
      botones.appendChild(ver); botones.appendChild(ocultar); botones.appendChild(eliminar);
      fila.appendChild(botones);
      lista.appendChild(fila);
    });
  }
  function pedirEliminar(libro, boton){
    libroAEliminar = libro;
    ultimoFocoModal = boton;
    $("modal-texto").textContent = "«" + libro.titulo + "», de " + libro.autor +
      ", saldrá de la biblioteca y los niños ya no podrán leerlo.";
    $("modal-eliminar").hidden = false;
    $("modal-cancelar").focus();
  }
  function cerrarModal(){
    $("modal-eliminar").hidden = true;
    libroAEliminar = null;
    if (ultimoFocoModal) ultimoFocoModal.focus();
  }
  $("modal-cancelar").addEventListener("click", cerrarModal);
  $("modal-eliminar").addEventListener("click", function(ev){
    if (ev.target === this) cerrarModal();
  });
  document.addEventListener("keydown", function(ev){
    if (ev.key === "Escape" && !$("modal-eliminar").hidden) cerrarModal();
  });
  $("modal-confirmar").addEventListener("click", function(){
    if (!libroAEliminar) return;
    var titulo = libroAEliminar.titulo;
    LIBROS = LIBROS.filter(function(l){ return l !== libroAEliminar; });
    cerrarModal();
    renderBiblioteca(); renderPanel();
    $("panel-titulo").focus({ preventScroll:true });
    mostrarAviso("«" + titulo + "» eliminado de la biblioteca.");
  });

  /* ---------- Admin: nuevo cuento ---------- */
  var capaNueva = null;
  function procesarImagen(archivo, listo, fallo){
    if (!archivo || archivo.type.indexOf("image/") !== 0) { fallo(); return; }
    var url = URL.createObjectURL(archivo), img = new Image();
    img.onload = function(){
      var max = 1200, escala = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
      var lienzo = document.createElement("canvas");
      lienzo.width = Math.max(1, Math.round(img.naturalWidth * escala));
      lienzo.height = Math.max(1, Math.round(img.naturalHeight * escala));
      var ctx = lienzo.getContext("2d");
      ctx.fillStyle = "#f9f5ea"; ctx.fillRect(0, 0, lienzo.width, lienzo.height);
      ctx.drawImage(img, 0, 0, lienzo.width, lienzo.height);
      URL.revokeObjectURL(url);
      listo(lienzo.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = function(){ URL.revokeObjectURL(url); fallo(); };
    img.src = url;
  }
  $("conto-capa").addEventListener("change", function(){
    var archivo = this.files && this.files[0];
    if (!archivo) return;
    procesarImagen(archivo, function(datos){
      capaNueva = datos;
      var previa = $("capa-previa");
      previa.src = datos; previa.hidden = false;
      $("btn-quitar-capa").hidden = false;
    }, function(){ mostrarAviso("Esa portada no es una imagen válida."); });
  });
  $("btn-quitar-capa").addEventListener("click", function(){
    capaNueva = null;
    $("conto-capa").value = "";
    $("capa-previa").hidden = true;
    this.hidden = true;
  });

  var paginasForm = $("paginas-form"), contadorPaginas = 0;
  function renumerarPaginas(){
    Array.prototype.forEach.call(paginasForm.children, function(fs, i){
      fs.querySelector("legend").textContent = "Página " + (i + 1);
      fs.querySelector(".btn-quitar-pagina").hidden = paginasForm.children.length === 1;
    });
  }
  function anadirPaginaForm(){
    contadorPaginas++;
    var n = contadorPaginas;
    var fs = document.createElement("fieldset");
    fs.className = "pagina-form";
    fs._imagen = null;
    var leyenda = document.createElement("legend");
    leyenda.textContent = "Página";
    fs.appendChild(leyenda);

    var campoTexto = document.createElement("div"); campoTexto.className = "campo";
    var etiquetaTexto = document.createElement("label");
    etiquetaTexto.htmlFor = "pagina-texto-" + n;
    etiquetaTexto.textContent = "Texto de la página";
    var texto = document.createElement("textarea");
    texto.id = "pagina-texto-" + n;
    texto.placeholder = "Escribe aquí lo que se lee en esta página…";
    campoTexto.appendChild(etiquetaTexto); campoTexto.appendChild(texto);
    fs.appendChild(campoTexto);

    var campoFoto = document.createElement("div"); campoFoto.className = "campo";
    var etiquetaFoto = document.createElement("span");
    etiquetaFoto.className = "etiqueta"; etiquetaFoto.id = "etiqueta-foto-" + n;
    etiquetaFoto.textContent = "Foto o dibujo de la página";
    var subida = document.createElement("div"); subida.className = "subida";
    var foto = document.createElement("input");
    foto.type = "file"; foto.accept = "image/*";
    foto.setAttribute("aria-label", "Foto o dibujo de la página");
    var ayuda = document.createElement("p"); ayuda.className = "ayuda";
    ayuda.textContent = "Puedes subir la foto de la página en vez de escribir el texto, o las dos cosas.";
    var previa = document.createElement("img");
    previa.className = "previa"; previa.alt = "Vista previa de la página"; previa.hidden = true;
    var quitarFoto = document.createElement("button");
    quitarFoto.type = "button"; quitarFoto.className = "btn-quitar"; quitarFoto.hidden = true;
    quitarFoto.textContent = "Quitar la foto";
    foto.addEventListener("change", function(){
      var archivo = this.files && this.files[0];
      if (!archivo) return;
      procesarImagen(archivo, function(datos){
        fs._imagen = datos;
        previa.src = datos; previa.hidden = false;
        quitarFoto.hidden = false;
      }, function(){ mostrarAviso("Esa foto no es una imagen válida."); });
    });
    quitarFoto.addEventListener("click", function(){
      fs._imagen = null; foto.value = "";
      previa.hidden = true; quitarFoto.hidden = true;
    });
    subida.appendChild(foto); subida.appendChild(ayuda);
    subida.appendChild(previa);
    var envoltorio = document.createElement("div"); envoltorio.appendChild(quitarFoto);
    subida.appendChild(envoltorio);
    campoFoto.appendChild(etiquetaFoto); campoFoto.appendChild(subida);
    fs.appendChild(campoFoto);

    var quitarPagina = document.createElement("button");
    quitarPagina.type = "button"; quitarPagina.className = "btn-quitar btn-quitar-pagina";
    quitarPagina.textContent = "Quitar esta página";
    quitarPagina.addEventListener("click", function(){
      paginasForm.removeChild(fs);
      renumerarPaginas();
    });
    fs.appendChild(quitarPagina);
    paginasForm.appendChild(fs);
    renumerarPaginas();
    return fs;
  }
  $("btn-anadir-pagina").addEventListener("click", function(){
    var fs = anadirPaginaForm();
    fs.querySelector("textarea").focus();
  });
  anadirPaginaForm();

  function reiniciarFormulario(){
    $("form-conto").reset();
    capaNueva = null;
    $("capa-previa").hidden = true;
    $("btn-quitar-capa").hidden = true;
    paginasForm.innerHTML = "";
    anadirPaginaForm();
    $("conto-error").hidden = true;
  }
  $("form-conto").addEventListener("submit", function(ev){
    ev.preventDefault();
    var titulo = $("conto-titulo"), autor = $("conto-autor"), categoria = $("conto-categoria");
    var paginas = [], paginasVacias = 0;
    Array.prototype.forEach.call(paginasForm.children, function(fs){
      var texto = fs.querySelector("textarea").value.trim();
      if (!texto && !fs._imagen) { paginasVacias++; return; }
      paginas.push({ texto: texto, imagen: fs._imagen });
    });
    var ok = validarCampos([[titulo, "el título"], [autor, "el autor o la dupla"]], $("conto-error"));
    if (ok && paginas.length === 0) {
      $("conto-error").textContent = "Falta al menos una página con texto o con foto.";
      $("conto-error").hidden = false;
      paginasForm.querySelector("textarea").focus();
      ok = false;
    }
    if (ok && paginasVacias > 0) {
      $("conto-error").textContent = "Hay una página vacía: escribe su texto, sube su foto o quítala.";
      $("conto-error").hidden = false;
      ok = false;
    }
    if (!ok) { $("conto-exito").hidden = true; return; }

    var tituloTxt = titulo.value.trim(), autorTxt = autor.value.trim();
    var paleta = ["#245846", "#813e30", "#354e70", "#6e4761", "#765327"];
    var libro = {
      id: "cuento-" + Date.now(),
      titulo: tituloTxt,
      autor: autorTxt,
      genero: categoria.value,
      tinta: paleta[tituloTxt.length % paleta.length],
      animacion: $("conto-animacion").value,
      capa: capaNueva || "recursos/libro-cuento.webp",
      capaAlt: capaNueva ? "Portada de " + tituloTxt
                         : "Portada genérica: libro cerrado naranja con una estrella y un corazón",
      generica: !capaNueva,
      selos: [[categoria.value, "genero"], ["Nuevo", "novo"], ["Sin audio", "sem"]],
      audio: null,
      oculto: false,
      paginas: paginas.map(function(p){
        return {
          img: p.imagen || capaNueva || "recursos/libro-abierto.webp",
          alt: p.imagen ? "Página de " + tituloTxt : "Libro abierto de fieltro",
          contida: !p.imagen && !capaNueva,
          texto: p.texto
        };
      })
    };
    LIBROS.unshift(libro);
    renderBiblioteca(); renderPanel();
    reiniciarFormulario();
    $("conto-exito-texto").textContent = "«" + tituloTxt + "» ya está en la estantería, listo para leer.";
    $("conto-exito").hidden = false;
    $("conto-exito").scrollIntoView({ behavior: sinMovimiento ? "auto" : "smooth", block: "center" });
    mostrarAviso("«" + tituloTxt + "» añadido a la biblioteca.");
  });
  $("btn-exito-biblioteca").addEventListener("click", function(){ irA("#biblioteca"); });
  $("btn-exito-otro").addEventListener("click", function(){
    $("conto-exito").hidden = true;
    $("conto-titulo").focus();
  });

  /* ---------- Arranque ---------- */
  renderPanel();
  enrutar();
  if (vistaActual === "intro" && !sinMovimiento) {
    var intento = video.play();
    if (intento) intento.catch(function(){});
  }
})();
