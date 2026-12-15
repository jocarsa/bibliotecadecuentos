<?php

$idCuento = (int) $_GET['id_cuento'];
$pagina = (int) $_GET['pagina'];

// Nos conectamos a la base de datos
$basededatos = new SQLite3('cuentos.db');

// Le pedimos algo a la base de datos interpolando los enteros
$resultado = $basededatos->query(
    "SELECT imagen FROM paginas WHERE cuento_id = {$idCuento} AND numero_pagina = {$pagina}"
);

// Creo una cadena que al principio no vale nada
$cadena = [];

// A la cadena le voy metiendo cada fila como array de PHP
while ($fila = $resultado->fetchArray(SQLITE3_ASSOC)) {
		$cadena[] = $fila; ////////// Esta es la linea importante
}

// Y ahora lo devuelvo como json
echo json_encode($cadena);

// Y cerramos la conexión
$basededatos->close();

?>
