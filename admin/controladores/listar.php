<?php
// CUENTITOS - Lista de cuentos registrados
// Lectura pública (biblioteca sin iniciar sesión); con sesión, cada
// cuento trae además puede_borrar según la pareja o el profesor.
session_start();

header('Content-Type: application/json; charset=utf-8');

// Comprobar si hay un usuario conectado (no es obligatorio para leer)
$usuarioId = isset($_SESSION['usuario_id'])
    ? (int) $_SESSION['usuario_id']
    : 0;

// Localizar la base de datos
$raizProyecto = dirname(__DIR__, 2);

$candidatas = [
    $raizProyecto . '/basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db',
    $raizProyecto . '/basededatos/biblioteca_infantil.db',
    $raizProyecto . '/basededatos/cuentos.db',
    $raizProyecto . '/biblioteca_infantil.db',
    __DIR__ . '/../../basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db',
    __DIR__ . '/../../basededatos/biblioteca_infantil.db'
];

$basededatos = null;

foreach ($candidatas as $ruta) {
    if (is_file($ruta) && is_readable($ruta)) {
        try {
            $basededatos = new SQLite3($ruta, SQLITE3_OPEN_READONLY);
            break;
        } catch (Exception $e) {
            $basededatos = null;
        }
    }
}

if ($basededatos === null) {
    http_response_code(503);
    echo json_encode([
        'error' => 'No se pudo conectar con la base de datos.'
    ]);
    exit;
}

// Comprobar las tablas
$tablaUsuarios = $basededatos->querySingle(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='Usuarios'"
);

$tablaCuentos = $basededatos->querySingle(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='Cuentos'"
);

$tablaPaginas = $basededatos->querySingle(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='Paginas'"
);

if (!$tablaUsuarios || !$tablaCuentos || !$tablaPaginas) {
    http_response_code(500);
    echo json_encode([
        'error' => 'No se encontraron las tablas necesarias.'
    ]);

    $basededatos->close();
    exit;
}

// Identificar al administrador principal
$administradorPrincipal = (int) $basededatos->querySingle(
    "SELECT MIN(id) FROM Usuarios"
);

$esProfesor = $usuarioId > 0 &&
    $usuarioId === $administradorPrincipal;

// Obtener las páginas de todos los cuentos, ya ordenadas
$paginasPorCuento = [];

$resultadoPaginas = $basededatos->query(
    "SELECT cuento_id, numero_pagina, imagen
     FROM Paginas
     ORDER BY cuento_id ASC, numero_pagina ASC, id ASC"
);

if ($resultadoPaginas) {
    while ($pagina = $resultadoPaginas->fetchArray(SQLITE3_ASSOC)) {
        $cuentoId = (int) $pagina['cuento_id'];
        if (!isset($paginasPorCuento[$cuentoId])) {
            $paginasPorCuento[$cuentoId] = [];
        }
        $paginasPorCuento[$cuentoId][] = [
            'numero_pagina' => (int) $pagina['numero_pagina'],
            'imagen' => $pagina['imagen']
        ];
    }
    $resultadoPaginas->finalize();
}

// Obtener todos los cuentos
$resultado = $basededatos->query(
    "SELECT
        id,
        usuario_id,
        titulo,
        autores,
        numerodepaginas,
        descripcion,
        genero,
        sonido,
        animacion,
        imagenportada
     FROM Cuentos
     ORDER BY id DESC"
);

if (!$resultado) {
    http_response_code(500);
    echo json_encode([
        'error' => 'No se pudieron consultar los cuentos.'
    ]);

    $basededatos->close();
    exit;
}

// Preparar los resultados (sin ningún dato de Usuarios)
$cuentos = [];

while ($fila = $resultado->fetchArray(SQLITE3_ASSOC)) {
    $cuentoId = (int) $fila['id'];
    $duenoId = (int) $fila['usuario_id'];

    $cuentos[] = [
        'id' => $cuentoId,
        'titulo' => $fila['titulo'],
        'autores' => $fila['autores'],
        'numerodepaginas' => (int) $fila['numerodepaginas'],
        'descripcion' => $fila['descripcion'],
        'genero' => $fila['genero'],
        'sonido' => $fila['sonido'],
        'animacion' => $fila['animacion'],
        'imagenportada' => $fila['imagenportada'],
        'paginas' => isset($paginasPorCuento[$cuentoId])
            ? $paginasPorCuento[$cuentoId]
            : [],
        'puede_borrar' => $usuarioId > 0 &&
            ($esProfesor || $duenoId === $usuarioId)
    ];
}

$resultado->finalize();
$basededatos->close();

echo json_encode(
    $cuentos,
    JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE
);
