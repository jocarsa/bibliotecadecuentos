<?php
$basededatos = new SQLite3('../../basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db');

$usuario = $_REQUEST['usuario'] ?? '';
$contrasena = $_REQUEST['contrasena'] ?? '';

// AJUSTA EL NOMBRE DE LA COLUMNA SEGÚN TU .DB REAL (con o sin ñ)
$sentencia = $basededatos->prepare("SELECT id, usuario, personas FROM Usuarios WHERE usuario = :usuario AND contraseña = :contrasena");
$sentencia->bindValue(':usuario', $usuario, SQLITE3_TEXT);
$sentencia->bindValue(':contrasena', $contrasena, SQLITE3_TEXT);

$resultado = $sentencia->execute();
$fila = $resultado->fetchArray(SQLITE3_ASSOC);

if ($fila) {
    echo json_encode(["ok" => true, "usuario" => $fila]);
} else {
    echo json_encode(["ok" => false, "error" => "Usuario o contraseña incorrectos"]);
}

$basededatos->close();
?>