<?php
// CUENTITOS - lista de cuentos registrados
session_start();
header('Content-Type: application/json; charset=utf-8');

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Primero entra en el panel del administrador.']);
    exit;
}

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
    echo json_encode(['error' => 'No se pudo conectar con la base de datos. Comprueba su ubicación y permisos.']);
    exit;
}

// Comprobar que existen las tablas necesarias
$tablaUsuarios = $basededatos->querySingle(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='Usuarios'"
);

$tablaCuentos = $basededatos->querySingle(
    "SELECT name FROM sqlite_master WHERE type='table' AND name='Cuentos'"
);

if (!$tablaUsuarios || !$tablaCuentos) {
    http_response_code(500);
    echo json_encode(['error' => 'No se encontraron las tablas Usuarios o Cuentos.']);
    $basededatos->close();
    exit;
}

// Comprobar si es el administrador principal
$administradorPrincipal = $basededatos->querySingle(
    "SELECT MIN(id) FROM Usuarios"
);

$esProfesor = (int) $_SESSION['usuario_id'] === (int) $administradorPrincipal;

// Obtener cuentos
$resultado = $basededatos->query(
    "SELECT id, usuario_id, titulo, autores, numerodepaginas, genero
     FROM Cuentos
     ORDER BY id DESC"
);

if (!$resultado) {
    http_response_code(500);
    echo json_encode(['error' => 'No se pudieron consultar los cuentos.']);
    $basededatos->close();
    exit;
}

$cadena = [];

while ($fila = $resultado->fetchArray(SQLITE3_ASSOC)) {

    $fila['puede_borrar'] = $esProfesor ||
        (int) $fila['usuario_id'] === (int) $_SESSION['usuario_id'];

    unset($fila['usuario_id']);

    $cadena[] = $fila;
}

echo json_encode($cadena, JSON_UNESCAPED_UNICODE);

$basededatos->close();
?>
