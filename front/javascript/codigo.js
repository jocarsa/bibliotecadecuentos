(async () => {
  'use strict';
  const muestras = [
    {
      "titulo": "El bosque mágico",
      "autor": "Ana López",
      "genero": "Fantasía",
      "tinta": "#134837",
      "inicio": "Leo oyó que alguien pasaba una página dentro del roble. Llamó con los nudillos y, entre dos raíces, se abrió una puerta diminuta.",
      "final": "Un búho le ofreció un libro en blanco. «Te toca a ti», le dijo. Leo escribió la primera palabra y, allá arriba, al roble le brotó una hoja."
    },
    {
      "titulo": "La princesa valiente",
      "autor": "Laura García",
      "genero": "Aventura",
      "tinta": "#942d3a",
      "inicio": "A Inés le temblaban las rodillas cada vez que cruzaba el puente. Aquella tarde, al otro lado, un cervatillo llamaba a su madre.",
      "final": "Inés dio un paso. El cervatillo dio otro. Se encontraron en el centro y terminaron de cruzar juntos, los dos con las rodillas temblando."
    },
    {
      "titulo": "El dragón de colores",
      "autor": "Marta Ruiz",
      "genero": "Fantasía",
      "tinta": "#13567b",
      "inicio": "Cuando los demás dragones estornudaban, salían llamas. Cuando estornudaba Lino, salían colores. Por eso siempre llevaba un pañuelo enorme.",
      "final": "Un día llegó a un valle donde todo era gris. Una margarita le hizo cosquillas en la nariz. ¡Achís! Desde entonces, cada primavera, las flores invitan a Lino."
    },
    {
      "titulo": "Un viaje a la luna",
      "autor": "Carlos Pérez",
      "genero": "Espacio",
      "tinta": "#253768",
      "inicio": "Nico llevó dos bocadillos a la Luna. Uno para el viaje de ida y otro para la vuelta. Al aterrizar, vio dos orejas blancas.",
      "final": "Compartió el segundo con el conejo lunar. A cambio, el conejo le prestó su rincón favorito para ver salir la Tierra. ¡Era azul hasta por los bordes!"
    },
    {
      "titulo": "El pequeño explorador",
      "autor": "Sofía Martín",
      "genero": "Aventura",
      "tinta": "#355133",
      "inicio": "El mapa de Bruno terminaba al pie de una cascada. Un tucán le quitó el lápiz del bolsillo y dibujó una flecha hacia arriba.",
      "final": "Bruno levantó la vista. Entre las copas asomaba un templo dorado. El tucán le devolvió el lápiz y juntos dibujaron el resto del camino."
    },
    {
      "titulo": "La estrella perdida",
      "autor": "Elena Torres",
      "genero": "Fantasía",
      "tinta": "#513878",
      "inicio": "Vera encontró una estrella en el bolsillo de su vestido. Al mirar al cielo, vio que a la Osa Mayor le faltaba la punta de la cola.",
      "final": "Subió por una escalera de nubes y colocó la estrella en su sitio. Desde entonces, cada vez que Vera se asoma a la ventana, la Osa mueve la cola."
    },
    {
      "titulo": "El gato aventurero",
      "autor": "Pablo Sánchez",
      "genero": "Aventura",
      "tinta": "#8f3227",
      "inicio": "En su primer día de explorador, Mico oyó un pío bajo una teja. Era una golondrina tan pequeña que le cabía en el sombrero.",
      "final": "Con la pasajera entre las plumas del sombrero, trepó hasta el campanario. Al llegar al nido, tres picos diminutos le dieron la bienvenida al club de los exploradores."
    },
    {
      "titulo": "La tortuga y la liebre",
      "autor": "Adaptación tradicional",
      "genero": "Fábula",
      "tinta": "#335637",
      "inicio": "La liebre salió disparada. La tortuga avanzó pasito a pasito. A mitad del camino, la liebre vio una sombra fresca y cerró los ojos un momento.",
      "final": "Al despertar, la tortuga ya había cruzado la meta. La esperaba bajo un árbol con dos tajadas de sandía. Esta vez, la liebre se tomó su tiempo."
    },
    {
      "titulo": "El jardín secreto",
      "autor": "Lucía Romero",
      "genero": "Fantasía",
      "tinta": "#852845",
      "inicio": "En el costurero de la abuela, Julia encontró una llave dorada. La puerta que abría llevaba tantos años cerrada que le habían crecido rosas.",
      "final": "Al otro lado, la abuela cavaba un hoyo. «¡Por fin!», dijo, y le tendió un rosal. Juntas plantaron la primera flor de un jardín que ya era de las dos."
    },
    {
      "titulo": "Mi amigo el dinosaurio",
      "autor": "Daniel Flores",
      "genero": "Amistad",
      "tinta": "#16514c",
      "inicio": "A Teo le daba miedo la oscuridad. A su dinosaurio también, aunque era tan grande que podía asomarse por encima de los árboles.",
      "final": "Decidieron hacer guardia por turnos. Teo contaría las estrellas y Dino, los cometas. Por la mañana seguían abrazados. Solo habían contado hasta tres."
    },
    {
      "titulo": "La nube viajera",
      "autor": "Isabel Díaz",
      "genero": "Naturaleza",
      "tinta": "#1a5d7c",
      "inicio": "Una nube recorrió el mundo en busca de un sitio donde dejar la lluvia. Sobre el mar había agua de sobra y en la ciudad todos abrían paraguas.",
      "final": "Junto al molino, un pajarito abrió las alas. Los girasoles alzaron la cabeza. ¡Por fin alguien la esperaba! La nube dejó caer su primera gota."
    },
    {
      "titulo": "El pirata del arcoíris",
      "autor": "Miguel Castro",
      "genero": "Aventura",
      "tinta": "#183c66",
      "inicio": "Cada vez que llovía, el capitán Sol perseguía el final del arcoíris. Un martes, su loro gritó «¡Tierra!» y señaló una isla de arena dorada.",
      "final": "El cofre guardaba siete caracolas. Al acercarlas al oído, cada una cantaba una nota distinta. Aquella noche, la tripulación bailó al son de los siete colores."
    },
    {
      "titulo": "La pequeña astronauta",
      "autor": "Andrea Morales",
      "genero": "Espacio",
      "tinta": "#483768",
      "inicio": "En el bolsillo de su traje espacial, Ada encontró una semilla de girasol. «¿Hacia dónde mirarás aquí arriba?», le preguntó mientras la plantaba.",
      "final": "Al amanecer, la flor se inclinó hacia la Tierra. Allí, en la ventana de su casa, el hermano de Ada la saludaba con una linterna."
    },
    {
      "titulo": "El misterio del castillo",
      "autor": "Natalia Vega",
      "genero": "Misterio",
      "tinta": "#104458",
      "inicio": "A medianoche, después de las doce campanadas, sonaban tres golpes en la torre. Martín subió con su farol y pegó la oreja al viejo reloj.",
      "final": "Toc, toc, toc. Abrió la puerta del reloj y descubrió tres mochuelos en un nido. Cada uno quería dar su propia campanada antes de dormir."
    },
    {
      "titulo": "El mundo de los animales",
      "autor": "Carmen Gil",
      "genero": "Naturaleza",
      "tinta": "#725021",
      "inicio": "El león afinó su guitarra. La jirafa probó la trompeta. El elefante levantó las patas sobre el tambor. Faltaba alguien que marcara el ritmo.",
      "final": "La cebra, que solo había venido a escuchar, dio dos saltitos de impaciencia. ¡Ta, ta! Todos entraron a la vez. Así empezó el primer concierto de la sabana."
    }
  ];
  const raiz = document.getElementById('bosque-cuentos');
  const buscar = selector => raiz.querySelector(selector);
  const biblioteca = buscar('.bc-biblioteca');
  const grilla = buscar('#bc-libros');
  const filtro = buscar('select');
  const campo = buscar('input');
  const lector = buscar('.bc-lectura');
  const atril = buscar('.bc-atril');
  const mesa = buscar('.bc-mesa');
  const capa = buscar('.bc-fondo');
  const cabecera = buscar('.bc-utiles');
  const barra = buscar('.bc-nav');
  const atras = buscar('.bc-antes');
  const adelante = buscar('.bc-despues');
  const cerrar = buscar('.bc-cerrar');
  const pausado = matchMedia('(prefers-reduced-motion: reduce)');
  const punteroFino = matchMedia('(any-hover:hover) and (any-pointer:fine)');
  const curva = t => t * t * (3 - 2 * t);
  const limitar = (a,v,b) => Math.min(b,Math.max(a,v));
  const tramo = (v,a=0,b=1) => curva(limitar(0,(v-a)/(b-a),1));
  const normalizar = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
  const px = v => v + 'px';
  const icono = '<svg class="bc-adorno" viewBox="0 0 124 16" aria-hidden="true"><path d="M1 8Q16 6.7 47 8 21 9.3 1 8Zm122 0q-15-1.3-46 0 26 1.3 46 0ZM62 0c-1 5-2 6.3-7 8 5 1.7 6 3 7 8 1-5 2-6.3 7-8-5-1.7-6-3-7-8Z" fill="currentColor"/><circle cx="50" cy="8" r="1.5" fill="currentColor"/><circle cx="74" cy="8" r="1.5" fill="currentColor"/></svg>';
  // El servidor del grupo usa front/controladores. Al abrir el HTML como archivo se usa la muestra.
  const base = new URL(location.pathname.includes('/static/front/') ? '../../front/controladores/' : './controladores/', location.href);
  const servidor = /^https?:$/.test(location.protocol);
  const escapar = valor => {
    const nodo = document.createElement('span');
    nodo.textContent = valor;
    return nodo.innerHTML;
  };
  async function consultar(ruta) {
    const res = await fetch(new URL(ruta,base), {signal:AbortSignal.timeout(3500),cache:'no-store'});
    if (!res.ok) throw Error('HTTP '+res.status);
    const datos=await res.json();
    if (!Array.isArray(datos)) throw Error('Catálogo no disponible');
    return datos;
  }
  let cuentos=muestras.map((c,arte)=>({...c,arte}));
  if (servidor) {
    try {
      const datos=await consultar('listarcuentos.php');
      cuentos=datos.filter(c=>c && c.titulo && Number(c.id)>0).map(c=>{
        const titulo=String(c.titulo);
        const arte=muestras.findIndex(m=>normalizar(m.titulo)===normalizar(titulo));
        const m=muestras[arte];
        return {arte,id:Number(c.id),titulo,autor:String(c.autores||''),genero:String(c.genero||'Otros'),
          tinta:m?.tinta||'#275844',inicio:m?.inicio||String(c.descripcion||'Este cuento aún no tiene páginas publicadas.').slice(0,170),
          final:m?.final||'Las páginas estarán aquí cuando se publiquen.',
          total:Number(c.disponible)===0?0:Math.max(0,Number(c.numerodepaginas)||0),
          portada:c.imagenportada};
      });
    } catch {
      const aviso=document.createElement('p');
      aviso.textContent='Catálogo de muestra · No se pudo conectar con la biblioteca.';
      aviso.setAttribute('role','status');
      buscar('.bc-catalogo').append(aviso);
    }
  }
  if (!cuentos.length) {
    buscar('.bc-cuenta').textContent='Todavía no hay cuentos publicados.';
    buscar('.bc-ayuda').hidden=true;
    buscar('.bc-filtros').hidden=true;
    buscar('.bc-explorar').onclick=()=>buscar('.bc-catalogo').scrollIntoView();
    return;
  }
  async function imagenPagina(c,pagina) {
    const [dato]=await consultar('damepagina.php?id_cuento='+c.id+'&pagina='+pagina);
    if(!dato?.imagen) throw Error('Página pendiente');
    const url=new URL(dato.imagen,location.href);
    if(url.origin!==location.origin || !/^https?:$/.test(url.protocol)) throw Error('Imagen no disponible');
    const img=new Image();
    img.className='bc-imagen';
    img.alt='Página '+pagina;
    img.src=url.href;
    await img.decode();
    return img;
  }
  function cargarPagina(c,pagina,cara) {
    const aviso=document.createElement('span');
    aviso.className='bc-pagina-carga';
    aviso.textContent='Cargando…';
    cara.replaceChildren(aviso);
    imagenPagina(c,pagina).then(img=>aviso.replaceWith(img)).catch(()=>{aviso.textContent='Imagen no disponible.';});
  }
  function presentar(v,num) {
    const c=cuentos[v.n];
    const izq=v.capas[2].lastElementChild,der=v.capas[3].firstElementChild;
    if(num>0) cargarPagina(c,num*2,izq);
    else izq.replaceChildren(v.interior.cloneNode(true));
    if(num*2+1<=c.total) cargarPagina(c,num*2+1,der);
    else der.replaceChildren(v.fin.cloneNode(true));
  }
  function pasarReal(v,num) {
    const c=cuentos[v.n],prev=v.hoja;
    if(v.paso || num===prev || num<0 || num>=v.pliegos) return;
    const hoja=v.capas[3],izq=v.capas[2].lastElementChild,der=v.capas[4].firstElementChild;
    const frente=hoja.firstElementChild,reverso=hoja.lastElementChild;
    const adelante=num>prev;
    const a=adelante?prev:num,b=a+1;
    if(adelante){
      cargarPagina(c,b*2,reverso);
      if(b*2+1<=c.total) cargarPagina(c,b*2+1,der);
      else der.replaceChildren(v.fin.cloneNode(true));
    }else{
      reverso.replaceChildren(...izq.childNodes);
      der.replaceChildren(...frente.childNodes);
      girarPagina(v,1);
      presentar(v,a);
    }
    v.hoja=num;
    controles(v);
    animar(v,'paso',adelante?0:1,adelante?1:0,760,p=>girarPagina(v,p),()=>{
      if(adelante){
        izq.replaceChildren(...reverso.childNodes);
        frente.replaceChildren(...der.childNodes);
      }
      girarPagina(v,0);
    });
  }
  const lista = [];
  let vista = null, muestra = null, enPuntero = null, reloj = 0, altoOriginal = '', cuentaCapas = 1;
  let hecho = false, sinHover = null, comienzo = null;

  function animar(obj,clave,desde,hasta,duracion,aplicar,alFinal,instantaneo=false) {
    cancelAnimationFrame(obj[clave]);
    const inicio = performance.now();
    function paso(ahora) {
      const t = (instantaneo || pausado.matches || !duracion) ? 1 : limitar(0,(ahora-inicio)/duracion,1);
      aplicar(desde+(hasta-desde)*t,t);
      if (t < 1) obj[clave] = requestAnimationFrame(paso);
      else {obj[clave] = 0; if (alFinal) alFinal();}
    }
    paso(inicio);
  }

  function formato(n) {
    const k=Math.max(0,cuentos[n].arte), fila=k%6, serie=1+Math.floor(k/6);
    return '--tinta:'+cuentos[n].tinta+';--x:'+['.24%','50%','99.76%'][n%3]+
      ';--alto:'+(serie===3?'100%':'201.6%')+';--y:'+(fila>2?'99.65%':'.35%');
  }

  function crearTomo(n,grande=false) {
    const cuento=cuentos[n], tomo=document.createElement('span');
    tomo.className='bc-tomo '+(cuento.arte<0?'bc-nuevo':'bc-serie'+(1+Math.floor(cuento.arte/6)));
    tomo.style.cssText=formato(n);
    tomo.setAttribute('aria-hidden','true');
    const guarda='<span class="bc-guarda"></span>';
    const estampa='<span class="bc-estampa"></span>';
    const frente='<span class="bc-cara bc-portada">'+estampa+'</span>';
    const dorso='<span class="bc-cara bc-vuelta">'+guarda+'</span>';
    const pintura='<span class="bc-cara bc-vuelta bc-lamina">'+estampa+'</span>';
    const papel='<span class="bc-cara">'+guarda+'</span>';
    const primera='<span class="bc-cara"><span class="bc-texto bc-inicio">'+
      '<span class="bc-rubro">'+escapar(cuento.genero)+'</span><span class="bc-titulo-libro">'+escapar(cuento.titulo)+
      '</span><span class="bc-firma">'+escapar(cuento.autor)+'</span>'+icono+
      '<span class="bc-parrafo">'+escapar(cuento.inicio)+'</span><span class="bc-folio">2</span></span></span>';
    const segunda='<span class="bc-cara bc-vuelta"><span class="bc-texto bc-final">'+icono+
      '<span class="bc-parrafo">'+escapar(cuento.final)+'</span>'+icono+'<span class="bc-folio">3</span></span></span>';
    const colofon='<span class="bc-hoja bc-derecha"><span class="bc-cara"><span class="bc-despedida">'+
      '<span class="bc-retrato">'+estampa+'</span><span class="bc-fin">Fin</span>'+icono+'</span></span></span>';
    tomo.innerHTML='<span class="bc-tabla"></span>'+
      '<span class="bc-hoja bc-carton">'+frente+dorso+'</span>'+
      '<span class="bc-hoja bc-primera">'+papel+dorso+'</span>'+
      '<span class="bc-hoja bc-segunda">'+papel+pintura+'</span>'+
      '<span class="bc-hoja bc-pasar">'+primera+(grande?segunda:'')+'</span>'+(grande?colofon:'');
    if(cuento.arte<0) {
      tomo.querySelectorAll('.bc-estampa').forEach(el=>el.textContent=cuento.titulo);
      const poner=img=>tomo.querySelector('.bc-portada').replaceChildren(img);
      if(cuento.total>0) imagenPagina(cuento,1).then(poner).catch(()=>{});
      else if(cuento.portada){
        try {
          const url=new URL(cuento.portada,location.href);
          if(url.origin===location.origin && /^https?:$/.test(url.protocol)) {
            const img=new Image();img.className='bc-imagen';img.alt='';img.src=url.href;
            img.decode().then(()=>poner(img)).catch(()=>{});
          }
        } catch {}
      }
    }
    return {n,tomo,capas:Array.from(tomo.querySelectorAll('.bc-hoja')),apertura:0,lectura:0};
  }

  // Cada pliego atraviesa el canto a su tiempo. El orden de apilado se invierte al cruzar el lomo.
  function girar(libro,i,t) {
    const hoja=libro.capas[i];
    const grados=t*180;
    hoja.style.zIndex=t>.5?String(2+i):String(10-i);
    hoja.style.transform=t===0?'none':'perspective('+px(libro.ancho*4.85)+') rotateY(-'+grados.toFixed(3)+'deg)';
    if (t>0 && t<1) {
      const sombra=Math.sin(t*Math.PI);
      hoja.style.boxShadow=(Math.cos(Math.PI*t)*sombra*libro.ancho*.09).toFixed(2)+'px 2px '+
        px(sombra*libro.ancho*.106)+' rgba(63,38,12,'+(.31*sombra).toFixed(2)+')';
    } else hoja.style.boxShadow='none';
  }
  function desplegar(libro,p) {
    libro.apertura=p;
    girar(libro,0,tramo(p,0,.81));
    girar(libro,1,tramo(p,.13,.91));
    girar(libro,2,tramo(p,.26,1));
  }
  function girarPagina(libro,p) {
    libro.lectura=p;
    girar(libro,3,curva(p));
  }

  // La doble página se mantiene dentro del ancho útil, también en las dos esquinas.
  function situar(libro) {
    const caja=libro.hueco.getBoundingClientRect();
    const borde=raiz.getBoundingClientRect();
    libro.ancho=caja.width;
    const escala=Math.min(1.075,(borde.width-18)/(caja.width*2));
    libro.zoom=escala;
    const margen=escala*caja.width+8;
    libro.dx=limitar(borde.left+margen-caja.left,caja.width*.5,borde.right-margen-caja.left);
  }
  function colocar(libro,p) {
    const subir=tramo(p,0,.76);
    const x=libro.dx*tramo(p,0,.75);
    const escala=1+(libro.zoom-1)*subir;
    const y=-(.081*libro.ancho)*subir;
    libro.tomo.style.transform=p===0?'none':'translate('+px(x)+','+px(y)+') scale('+escala+')';
    libro.pos={x,y,escala};
    desplegar(libro,p);
  }
  function previsualizar(libro,si) {
    if (!libro || libro.boton.hidden || (vista && vista.n===libro.n)) return;
    if (si) {
      if (muestra && muestra!==libro) previsualizar(muestra,false);
      muestra=libro;
      libro.boton.style.zIndex=String(++cuentaCapas);
      situar(libro);
    } else {
      if (muestra===libro) muestra=null;
      libro.boton.classList.remove('bc-abierto');
    }
    const meta=+si;
    animar(libro,'anim',libro.apertura,meta,(si?1040:700)*Math.abs(meta-libro.apertura),
      p=>colocar(libro,p),()=>{
        if (!si) libro.boton.style.zIndex='';
        else libro.boton.classList.add('bc-abierto');
      });
  }
  function detener() {
    clearTimeout(reloj);
    hecho=true;
    if (muestra && enPuntero!==muestra) previsualizar(muestra,false);
  }
  function demo(retardo) {
    clearTimeout(reloj);
    if (pausado.matches) return;
    hecho=true;
    reloj=setTimeout(()=>{
      if (vista || muestra || enPuntero) return;
      const libro=lista.find(l=>!l.boton.hidden);
      if (!libro) return;
      previsualizar(libro,true);
      reloj=setTimeout(()=>{if (muestra===libro && !enPuntero) previsualizar(libro,false);},2550);
    },retardo);
  }
  cuentos.forEach((cuento,n)=>{
    const libro=crearTomo(n);
    lista.push(libro);
    const boton=document.createElement('button');
    boton.type='button';
    boton.className='bc-ficha';
    boton.setAttribute('aria-label','Abrir '+cuento.titulo+', '+cuento.autor);
    boton.setAttribute('aria-haspopup','dialog');
    boton.innerHTML='<span class="bc-hueco"></span><span class="bc-nombre">'+escapar(cuento.titulo)+
      '</span><span class="bc-autor">'+escapar(cuento.autor)+'</span>';
    libro.hueco=boton.firstElementChild;
    libro.boton=boton;
    libro.hueco.appendChild(libro.tomo);
    grilla.appendChild(boton);
    boton.addEventListener('pointerenter',ev=>{
      if (ev.pointerType!=='mouse' || !punteroFino.matches || pausado.matches || vista || sinHover===libro) return;
      sinHover=null;
      enPuntero=libro;
      detener();
      reloj=setTimeout(()=>{if (!vista && muestra!==libro && enPuntero===libro) previsualizar(libro,true);},170);
    });
    boton.addEventListener('pointerleave',()=>{
      if (sinHover===libro) sinHover=null;
      if (enPuntero!==libro) return;
      enPuntero=null;
      clearTimeout(reloj);
      if (!vista && muestra===libro) previsualizar(libro,false);
    });
    boton.addEventListener('click',()=>abrir(libro));
  });

  const generos=[...new Set(cuentos.map(c=>c.genero))].sort((a,b)=>a.localeCompare(b,'es'));
  generos.forEach(g=>filtro.add(new Option(g,g)));
  function filtrar() {
    const texto=normalizar(campo.value);
    let cantidad=0;
    for (const l of lista) {
      const c=cuentos[l.n];
      const coincide=(!filtro.value || c.genero===filtro.value) && normalizar(c.titulo).includes(texto);
      l.boton.hidden=!coincide;
      if (coincide) cantidad++;
      if (l.apertura>0 || l.anim) {
        cancelAnimationFrame(l.anim);
        colocar(l,0);
        l.boton.classList.remove('bc-abierto');
        l.boton.style.zIndex='';
      }
    }
    muestra=null;
    buscar('.bc-cuenta').textContent=cantidad+(cantidad===1?' libro':' libros');
    buscar('.bc-vacio').hidden=cantidad!==0;
  }
  function resultados() {
    detener();filtrar();
  }
  campo.addEventListener('input',resultados);
  filtro.addEventListener('change',resultados);
  buscar('.bc-restaurar').addEventListener('click',()=>{
    campo.value='';filtro.value='';resultados();campo.focus({preventScroll:true});
  });
  buscar('.bc-explorar').addEventListener('click',()=>{
    detener();
    buscar('.bc-catalogo').scrollIntoView({block:'start',behavior:pausado.matches?'instant':'smooth'});
    demo(670);
  });
  filtrar();

  function ajustarLector(v) {
    const origen=v.mini.hueco.getBoundingClientRect(), marco=lector.getBoundingClientRect();
    const ancho=marco.width;
    const alto=marco.height;
    const horizontal=alto<=520 && ancho>alto;
    const anchoUtil=ancho-(horizontal?132:ancho<540?24:72);
    const altoUtil=alto-(horizontal?32:172);
    const w=Math.min(394,Math.floor(anchoUtil/2),Math.floor(Math.max(altoUtil,160)*.76));
    const h=Math.min(Math.max(160,altoUtil),Math.max(Math.round(w*1.335),w<270?340:0));
    const cX=ancho/2;
    const cY=alto/2-(horizontal?0:6);
    const arriba=cY-h/2;
    Object.assign(atril.style,{left:px(cX-w),top:px(arriba),width:px(2*w),height:px(h)});
    v.ancho=w;
    v.origen={x:origen.left-marco.left-cX,y:origen.top-marco.top-arriba,w:origen.width,h:origen.height};
    // En móviles estrechos se recorta la lámina en lugar de deformarla.
    const factor=Math.max(1,h/(w*1.335));
    v.tomo.style.setProperty('--zoom-arte',302.9*factor+'%');
    const foco=(Math.max(0,cuentos[v.n].arte)%3+.5)*(3.029/3);
    v.tomo.style.setProperty('--foco',((factor*foco-.5)/(3.029*factor-1))*100+'%');
    const areas=v.tomo.querySelectorAll('.bc-texto');
    for (const texto of areas) {
      const parrafo=texto.querySelector('.bc-parrafo');
      const numero=texto.querySelector('.bc-folio');
      parrafo.style.fontSize='';
      let medida=parseFloat(getComputedStyle(parrafo).fontSize);
      const adornos=texto.querySelectorAll('.bc-adorno');
      const ultimo=adornos.length===2?adornos[1]:parrafo;
      for (let i=0;i<15 && (ultimo.offsetTop+ultimo.offsetHeight>numero.offsetTop-5 ||
               texto.firstElementChild.offsetTop<8);i++) {
        medida-=.45;
        parrafo.style.fontSize=px(medida);
      }
    }
  }

  function encuadrar(v,p,esCierre) {
    const t=tramo(p,0,.95);
    const o=v.origen;
    const pos=esCierre?null:v.pos;
    const sx=(pos?.escala||1)*o.w/v.ancho;
    const sy=(pos?.escala||1)*o.h/atril.offsetHeight;
    const x=o.x+(pos?.x||0);
    const y=o.y+(pos?.y||0)+o.h*(1-(pos?.escala||1))*.5;
    const elevar=Math.sin(Math.PI*t)*Math.min(18,o.h*.09);
    v.tomo.style.transform=t===1?'none':
      'translate('+px((1-t)*x)+','+px((1-t)*y-elevar)+') scale('+(sx+(1-sx)*t)+','+(sy+(1-sy)*t)+')';
    capa.style.opacity=tramo(p,0,.91);
    const botones=tramo(p,.56,.99);
    cabecera.style.opacity=botones;
    barra.style.opacity=botones;
    barra.style.transform='translateY('+px((1-botones)*8)+')';
    v.encuadre=p;
  }
  function controles(v) {
    const final=v.hoja===v.pliegos-1, c=cuentos[v.n];
    if (!v.hoja && document.activeElement===atras) adelante.focus({preventScroll:true});
    atras.disabled=v.hoja===0;
    adelante.querySelector('span').textContent=v.pliegos===1?'Cerrar':final?'Volver a leer':'Siguiente';
    adelante.setAttribute('aria-label',v.pliegos===1?'Cerrar':final?'Volver a leer':'Página siguiente');
    adelante.querySelector('path').setAttribute('d',final?'M3 11a9 9 0 1 1 2.5 7M3 5v6h6':'M4 12h16m-7-7 7 7-7 7');
    buscar('.bc-numero').textContent=(v.hoja+1)+' / '+v.pliegos;
    buscar('.bc-solo-voz').textContent=c.total?c.titulo+' · '+(v.hoja+1)+' / '+v.pliegos:final?c.final+' Fin.':c.titulo+'. '+c.autor+'. '+c.inicio;
  }

  function abrir(mini,instantaneo=false,hoja=0) {
    if (vista || mini.boton.hidden) return;
    clearTimeout(reloj);
    hecho=true;
    enPuntero=null;
    if (muestra && muestra!==mini) previsualizar(muestra,false);
    muestra=null;
    cancelAnimationFrame(mini.anim);
    const v=crearTomo(mini.n,true);
    vista=v;
    v.pos=mini.pos;
    v.mini=mini;
    v.hoja=hoja;
    v.saliendo=false;
    const p0=mini.apertura;
    const duracion=1110-570*p0;
    mesa.replaceChildren(v.tomo);
    const c=cuentos[v.n];
    v.pliegos=c.total?Math.ceil((c.total+1)/2):2;
    const estado=c.total?c.titulo:(c.arte>=0?'Lectura de muestra':'Ficha del cuento');
    cabecera.querySelector('span').textContent=estado;
    lector.setAttribute('aria-label',c.titulo+'. '+estado);
    if(c.total) {
      v.interior=v.capas[2].lastElementChild.firstElementChild.cloneNode(true);
      v.fin=v.capas[4].firstElementChild.firstElementChild.cloneNode(true);
      presentar(v,0);
    }
    lector.hidden=false;
    altoOriginal=document.documentElement.style.overflow;
    document.documentElement.style.overflow='hidden';
    mini.boton.classList.add('bc-seleccionado');
    biblioteca.inert=true;
    ajustarLector(v);
    controles(v);
    cerrar.focus({preventScroll:true});
    girarPagina(v,hoja);
    animar(v,'anim',0,1,duracion,progreso=>{
      encuadrar(v,progreso,false);
      desplegar(v,p0+(1-p0)*limitar(0,(progreso-.08)/.92,1));
    },null,instantaneo);
  }
  function volver(instantaneo=false) {
    const v=vista;
    if (!v || (v.saliendo && !instantaneo)) return;
    v.saliendo=true;
    cancelAnimationFrame(v.paso);
    const desde=v.apertura, otra=v.lectura, zoom=v.encuadre;
    const mini=v.mini;
    const duracion=875*Math.max(desde,zoom);
    animar(v,'anim',0,1,duracion,t=>{
      if (otra) girarPagina(v,otra*(1-limitar(0,t/.66,1)));
      desplegar(v,desde*(1-limitar(0,(t-.05)/.93,1)));
      encuadrar(v,zoom*(1-t),true);
    },()=>{
      document.documentElement.style.overflow=altoOriginal;
      if (mini.apertura || mini.pos) colocar(mini,0);
      mini.boton.classList.remove('bc-seleccionado','bc-abierto');
      mini.boton.style.zIndex='';
      sinHover=mini;
      requestAnimationFrame(()=>{if (!mini.boton.matches(':hover') && sinHover===mini) sinHover=null;});
      lector.hidden=true;
      mesa.replaceChildren();
      biblioteca.inert=false;
      vista=null;
      mini.boton.focus({preventScroll:true});
    },instantaneo);
  }
  function cambiar(hoja,instantaneo=false) {
    const v=vista;
    if (!v || v.saliendo || (v.hoja===hoja && !instantaneo)) return;
    if (v.anim && !instantaneo) return;
    if(cuentos[v.n].total) {pasarReal(v,hoja);return;}
    v.hoja=hoja;
    animar(v,'paso',v.lectura,hoja,850*Math.abs(hoja-v.lectura),p=>girarPagina(v,p),null,instantaneo);
    controles(v);
  }
  cerrar.addEventListener('click',()=>volver());
  capa.addEventListener('click',()=>volver());
  const mover=paso=>{if(vista)cambiar(limitar(0,vista.hoja+paso,vista.pliegos-1));};
  atras.addEventListener('click',()=>mover(-1));
  adelante.addEventListener('click',()=>{if(vista.hoja===vista.pliegos-1){if(vista.pliegos===1)volver();else cambiar(0);}else mover(1);});
  mesa.addEventListener('pointerdown',ev=>{
    comienzo=ev.clientX;
    if (ev.isPrimary) mesa.setPointerCapture(ev.pointerId);
  });
  mesa.addEventListener('pointercancel',()=>{comienzo=null;});
  mesa.addEventListener('pointerup',ev=>{
    if (comienzo===null || !ev.isPrimary) return;
    const delta=ev.clientX-comienzo;
    comienzo=null;
    if (Math.abs(delta)>30) mover(delta<0?1:-1);
    else mover(ev.clientX>mesa.getBoundingClientRect().left+mesa.offsetWidth/2?1:-1);
  });
  lector.addEventListener('keydown',ev=>{
    if (ev.key==='Escape') volver();
    else if (ev.key==='ArrowRight') mover(1);
    else if (ev.key==='ArrowLeft') mover(-1);
    else if (ev.key==='Tab') {
      const enfocados=[cerrar,atras,adelante].filter(b=>!b.disabled);
      const indice=enfocados.indexOf(document.activeElement);
      enfocados[(indice+(ev.shiftKey?-1:1)+enfocados.length)%enfocados.length].focus({preventScroll:true});
    } else return;
    ev.preventDefault();
  });
  function reajustar() {
    if (vista && !vista.saliendo) {
      ajustarLector(vista);
      encuadrar(vista,vista.encuadre,false);
    }
    if (muestra && !vista) {situar(muestra);colocar(muestra,muestra.apertura);}
  }
  new ResizeObserver(reajustar).observe(raiz);
  window.addEventListener('resize',reajustar);

  const observar=new IntersectionObserver(entradas=>{
    if (entradas[0].isIntersecting && entradas[0].intersectionRatio>=.68) {
      if (!hecho) demo(1550);
      observar.disconnect();
    }
  },{threshold:.68});
  observar.observe(lista[0].hueco);
})();
