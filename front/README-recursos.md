# CUENTITOS — recursos novos añadidos al front

Se añadieron los recursos de fieltro y, por orden expresa,
se retiró del front público el camino para añadir cuentos:
la página de los libros solo muestra los libros; añadir
cuentos es solo en el panel del administrador.

## Qué se añadió

Archivos nuevos:

- `front/recursos/` — 8 imágenes WebP ligeras con transparencia
  (boton-empezar, boton-escuchar, casa-inicio, flecha-siguiente,
  libro-abierto, libro-cuento, login-candado, lupa-buscar).
  Los PNG originales pesaban 1,4–2,5 MB cada uno; estas
  versiones suman unos 222 KB en total.
- `front/estilo/recursos.css` — estilos nuevos de los recursos
  (sombra suave sobre el papel crema, foco visible de 3px).
- `front/javascript/recursos.js` — coloca cada imagen junto al
  elemento que ya existía, sin borrar ni cambiar ninguno.

Líneas nuevas en archivos existentes (solo inserciones):

- `front/index.html` — 2 líneas: el CSS y el JS de recursos.
- `front/biblioteca.html` — 2 líneas: el CSS y el JS de recursos.

## Único punto retirado (por orden expresa)

- `front/biblioteca.html` — salió el enlace «Añadir un cuento»
  del estado vacío de la página pública.
- `front/javascript/codigo.js` — salió la línea que mostraba u
  ocultaba ese enlace, para que el estado vacío no se rompa.
- El lápiz de fieltro (`lapiz-registrar`) dejó de entrar en el
  front y su archivo salió de `front/recursos/`; queda
  guardado para el admin, fuera de esta copia.

El enlace discreto «Panel del administrador» de la intro se
queda: es la puerta del panel, donde sí se añaden los cuentos
con login. Ningún otro archivo se tocó: admin, PHP y base de
datos quedan exactamente como estaban.

## Dónde entró cada recurso

- Intro: botón «¡Empezar!» de fieltro y candado junto al enlace
  «Panel del administrador».
- Biblioteca: libro abierto en el banner y en el estado vacío,
  lupa junto a «Buscar por título» y libro de cuento como
  portada genérica cuando un cuento no tiene imagen.
- Lector: botón «Escuchar», casita «Inicio» en el botón de
  cerrar el libro y flecha en «Siguiente» / «Anterior» (girada).

Quedaron fuera, como en la muestra aprobada: boton-entrar (es
del admin), sonido-play (se confunde con la flecha),
boton-registrar y lapiz-registrar (añadir es solo en el admin).

## Para usarlo

Sustituye la carpeta del proyecto por esta. La base de datos
va incluida igual que en el original.
