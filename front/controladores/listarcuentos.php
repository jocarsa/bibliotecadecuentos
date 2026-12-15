<?php
// CUENTITOS - listar cuentos para la vista del usuario
// Corrección de conexión: la base de datos real del repo está en
// basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db
// (antes se abría 'cuentos.db' junto a este archivo, que no existe,
//  y SQLite creaba una base vacía sin tablas).

header('Content-Type: application/json; charset=utf-8');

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

// Le pedimos los cuentos a la base de datos (sin datos de usuarios)
$resultado = $basededatos->query(
    "SELECT id, titulo, autores, numerodepaginas, descripcion, genero, sonido, animacion, imagenportada
     FROM Cuentos ORDER BY titulo"
);

$cadena = [];
while ($fila = $resultado->fetchArray(SQLITE3_ASSOC)) {
    $cadena[] = $fila;
}

// Y ahora lo devolvemos como json
echo json_encode($cadena, JSON_UNESCAPED_UNICODE);

$basededatos->close();
?>
