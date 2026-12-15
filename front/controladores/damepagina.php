<?php
// CUENTITOS - dame una página de un cuento
// Uso: damepagina.php?id_cuento=1&pagina=2
// Corrección de conexión: ver listarcuentos.php (ruta real de la base de datos).

header('Content-Type: application/json; charset=utf-8');

// Guardo como variable en php los parámetros recibidos
$idCuento = isset($_GET['id_cuento']) ? (int) $_GET['id_cuento'] : 0;
$pagina   = isset($_GET['pagina'])    ? (int) $_GET['pagina']    : 1;

function abrirBaseDeDatos() {
    $candidatas = [
        __DIR__ . '/../../basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db',
        __DIR__ . '/../../basededatos/biblioteca_infantil.db',
        __DIR__ . '/../../basededatos/cuentos.db',
        __DIR__ . '/cuentos.db',
    ];
    foreach ($candidatas as $ruta) {
        if (is_file($ruta)) {
            return new SQLite3($ruta, SQLITE3_OPEN_READONLY);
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

// Sentencia preparada: los números nunca se pegan directamente en el SQL
$sentencia = $basededatos->prepare(
    "SELECT numero_pagina, imagen FROM Paginas
     WHERE cuento_id = :id_cuento AND numero_pagina = :pagina"
);
$sentencia->bindValue(':id_cuento', $idCuento, SQLITE3_INTEGER);
$sentencia->bindValue(':pagina', $pagina, SQLITE3_INTEGER);
$resultado = $sentencia->execute();

$cadena = [];
while ($fila = $resultado->fetchArray(SQLITE3_ASSOC)) {
    $cadena[] = $fila;
}

echo json_encode($cadena, JSON_UNESCAPED_UNICODE);

$basededatos->close();
?>
