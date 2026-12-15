<?php
$basededatos = new SQLite3('../../basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db');

$resultado = $basededatos->query("SELECT * FROM Cuentos");

$cadena = [];
while ($fila = $resultado->fetchArray(SQLITE3_ASSOC)) {
    $cadena[] = $fila;
}

echo json_encode($cadena);
$basededatos->close();
?>