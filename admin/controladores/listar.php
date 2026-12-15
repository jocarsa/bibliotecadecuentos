<?php
// CUENTITOS - lista de cuentos registrados, para el panel del administrador
session_start();
header('Content-Type: application/json; charset=utf-8');

if (empty($_SESSION['usuario_id'])) {
    http_response_code(401);
    echo json_encode(['error' => 'Primero entra en el panel del administrador.']);
    exit;
}

$candidatas = [
    __DIR__ . '/../../basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db',
    __DIR__ . '/../../basededatos/biblioteca_infantil.db',
    __DIR__ . '/../../basededatos/cuentos.db',
];
$basededatos = null;
foreach ($candidatas as $ruta) {
    if (is_file($ruta)) {
        $basededatos = new SQLite3($ruta, SQLITE3_OPEN_READONLY);
        break;
    }
}
if ($basededatos === null) {
    http_response_code(503);
    echo json_encode(['error' => 'No se encontró la base de datos biblioteca_infantil.db']);
    exit;
}

$esProfesor = (int) $_SESSION['usuario_id'] === (int) $basededatos->querySingle("SELECT MIN(id) FROM Usuarios");
$resultado = $basededatos->query(
    "SELECT id, usuario_id, titulo, autores, numerodepaginas, genero FROM Cuentos ORDER BY id DESC"
);
$cadena = [];
while ($fila = $resultado->fetchArray(SQLITE3_ASSOC)) {
    $fila['puede_borrar'] = $esProfesor || (int) $fila['usuario_id'] === (int) $_SESSION['usuario_id'];
    unset($fila['usuario_id']);
    $cadena[] = $fila;
}
echo json_encode($cadena, JSON_UNESCAPED_UNICODE);
$basededatos->close();
?>
