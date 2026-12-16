```php
<?php
// CUENTITOS - Lista de cuentos registrados
session_start();

header('Content-Type: application/json; charset=utf-8');

// Comprobar si hay un usuario conectado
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

if (!$tablaUsuarios || !$tablaCuentos) {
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

// Preparar los resultados
$cadena = [];

while ($fila = $resultado->fetchArray(SQLITE