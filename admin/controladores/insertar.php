<?php
// CUENTITOS - registrar (y borrar) cuentos desde el panel del administrador
// Acciones (JSON, con sesión): insertar | eliminar
session_start();
header('Content-Type: application/json; charset=utf-8');

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Primero entra en el panel del administrador.']);
    exit;
}

function abrirBaseDeDatos() {
    $candidatas = [
        __DIR__ . '/../../basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db',
        __DIR__ . '/../../basededatos/biblioteca_infantil.db',
        __DIR__ . '/../../basededatos/cuentos.db',
    ];
    foreach ($candidatas as $ruta) {
        if (is_file($ruta)) {
            return new SQLite3($ruta, SQLITE3_OPEN_READWRITE);
        }
    }
    return null;
}

$basededatos = abrirBaseDeDatos();
if ($basededatos === null) {
    http_response_code(503);
    echo json_encode(['error' => 'No se encontró la base de datos biblioteca_infantil.db']);
    exit;
}

$datos = json_decode(file_get_contents('php://input'), true) ?: [];
$accion = $datos['accion'] ?? 'insertar';

if ($accion === 'eliminar') {
    $id = (int) ($datos['id'] ?? 0);
    // Cada pareja borra solo sus cuentos; la primera cuenta (profesor) puede borrar cualquiera.
    $dueno = $basededatos->prepare("SELECT usuario_id FROM Cuentos WHERE id = :id");
    $dueno->bindValue(':id', $id, SQLITE3_INTEGER);
    $fila = $dueno->execute()->fetchArray(SQLITE3_ASSOC);
    $esProfesor = (int) $_SESSION['usuario_id'] === (int) $basededatos->querySingle("SELECT MIN(id) FROM Usuarios");
    if (!$fila || (!$esProfesor && (int) $fila['usuario_id'] !== (int) $_SESSION['usuario_id'])) {
        http_response_code(403);
        echo json_encode(['error' => 'Solo puedes borrar los cuentos de tu pareja.']);
        exit;
    }
    $basededatos->exec('BEGIN');
    $s1 = $basededatos->prepare("DELETE FROM Paginas WHERE cuento_id = :id");
    $s1->bindValue(':id', $id, SQLITE3_INTEGER);
    $s1->execute();
    $s2 = $basededatos->prepare("DELETE FROM Cuentos WHERE id = :id");
    $s2->bindValue(':id', $id, SQLITE3_INTEGER);
    $s2->execute();
    $basededatos->exec('COMMIT');
    echo json_encode(['ok' => true]);
    exit;
}

// insertar un cuento nuevo con sus páginas
$titulo = trim($datos['titulo'] ?? '');
$autores = trim($datos['autores'] ?? '');
if ($titulo === '' || $autores === '') {
    http_response_code(400);
    echo json_encode(['error' => 'El cuento necesita título y autores.']);
    exit;
}
$paginas = array_values(array_filter(array_map(
    fn($p) => trim((string) $p),
    is_array($datos['paginas'] ?? null) ? $datos['paginas'] : []
)));

$basededatos->exec('BEGIN');
$sentencia = $basededatos->prepare(
    "INSERT INTO Cuentos
        (usuario_id, titulo, autores, numerodepaginas, descripcion, genero, sonido, animacion, imagenportada)
     VALUES (:usuario_id, :titulo, :autores, :numerodepaginas, :descripcion, :genero, :sonido, :animacion, :imagenportada)"
);
$sentencia->bindValue(':usuario_id', $_SESSION['usuario_id'], SQLITE3_INTEGER);
$sentencia->bindValue(':titulo', $titulo, SQLITE3_TEXT);
$sentencia->bindValue(':autores', $autores, SQLITE3_TEXT);
$sentencia->bindValue(':numerodepaginas', count($paginas), SQLITE3_INTEGER);
$sentencia->bindValue(':descripcion', trim($datos['descripcion'] ?? ''), SQLITE3_TEXT);
$sentencia->bindValue(':genero', trim($datos['genero'] ?? ''), SQLITE3_TEXT);
$sentencia->bindValue(':sonido', trim($datos['sonido'] ?? ''), SQLITE3_TEXT);
$sentencia->bindValue(':animacion', trim($datos['animacion'] ?? ''), SQLITE3_TEXT);
$sentencia->bindValue(':imagenportada', trim($datos['imagenportada'] ?? ''), SQLITE3_TEXT);
$sentencia->execute();
$idCuento = $basededatos->lastInsertRowID();

$sentenciaPagina = $basededatos->prepare(
    "INSERT INTO Paginas (cuento_id, numero_pagina, imagen) VALUES (:cuento_id, :numero_pagina, :imagen)"
);
foreach ($paginas as $i => $imagen) {
    $sentenciaPagina->bindValue(':cuento_id', $idCuento, SQLITE3_INTEGER);
    $sentenciaPagina->bindValue(':numero_pagina', $i + 1, SQLITE3_INTEGER);
    $sentenciaPagina->bindValue(':imagen', $imagen, SQLITE3_TEXT);
    $sentenciaPagina->execute();
    $sentenciaPagina->reset();
}
$basededatos->exec('COMMIT');

echo json_encode(['ok' => true, 'id' => $idCuento], JSON_UNESCAPED_UNICODE);
?>
