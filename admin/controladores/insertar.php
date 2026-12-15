<?php
$basededatos = new SQLite3('../../basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db');

$usuario_id = $_REQUEST['usuario_id'] ?? '';
$titulo = $_REQUEST['titulo'] ?? '';
$autores = $_REQUEST['autores'] ?? '';
$numerodepaginas = $_REQUEST['numerodepaginas'] ?? 0;
$descripcion = $_REQUEST['descripcion'] ?? '';
$genero = $_REQUEST['genero'] ?? '';
$sonido = $_REQUEST['sonido'] ?? '';
$animacion = $_REQUEST['animacion'] ?? '';
$imagenportada = $_REQUEST['imagenportada'] ?? '';

$sentencia = $basededatos->prepare("
    INSERT INTO Cuentos (usuario_id, titulo, autores, numerodepaginas, descripcion, genero, sonido, animacion, imagenportada)
    VALUES (:usuario_id, :titulo, :autores, :numerodepaginas, :descripcion, :genero, :sonido, :animacion, :imagenportada)
");

$sentencia->bindValue(':usuario_id', $usuario_id, SQLITE3_INTEGER);
$sentencia->bindValue(':titulo', $titulo, SQLITE3_TEXT);
$sentencia->bindValue(':autores', $autores, SQLITE3_TEXT);
$sentencia->bindValue(':numerodepaginas', $numerodepaginas, SQLITE3_INTEGER);
$sentencia->bindValue(':descripcion', $descripcion, SQLITE3_TEXT);
$sentencia->bindValue(':genero', $genero, SQLITE3_TEXT);
$sentencia->bindValue(':sonido', $sonido, SQLITE3_TEXT);
$sentencia->bindValue(':animacion', $animacion, SQLITE3_TEXT);
$sentencia->bindValue(':imagenportada', $imagenportada, SQLITE3_TEXT);

$resultado = $sentencia->execute();

if ($resultado) {
    echo json_encode(["ok" => true, "id" => $basededatos->lastInsertRowID()]);
} else {
    echo json_encode(["ok" => false, "error" => "No se ha podido insertar el cuento"]);
}

$basededatos->close();
?>