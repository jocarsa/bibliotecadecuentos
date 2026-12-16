<?php
// CUENTITOS - registrar (y borrar) cuentos desde el panel del administrador
// Acciones: insertar | eliminar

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

function responderError($mensaje, $codigo = 400) {
    http_response_code($codigo);
    echo json_encode(['error' => $mensaje], JSON_UNESCAPED_UNICODE);
    exit;
}

$basededatos = abrirBaseDeDatos();

if ($basededatos === null) {
    responderError('No se encontró la base de datos biblioteca_infantil.db', 503);
}

// Permite recibir tanto JSON como FormData.
if (!empty($_POST)) {
    $datos = $_POST;
} else {
    $datos = json_decode(file_get_contents('php://input'), true) ?: [];
}

$accion = $datos['accion'] ?? 'insertar';

// ELIMINAR CUENTO
if ($accion === 'eliminar') {
    $id = (int) ($datos['id'] ?? 0);

    // Cada pareja borra solo sus cuentos; la primera cuenta puede borrar cualquiera.
    $dueno = $basededatos->prepare(
        "SELECT usuario_id FROM Cuentos WHERE id = :id"
    );

    $dueno->bindValue(':id', $id, SQLITE3_INTEGER);

    $fila = $dueno->execute()->fetchArray(SQLITE3_ASSOC);

    $esProfesor = (int) $_SESSION['usuario_id'] ===
        (int) $basededatos->querySingle("SELECT MIN(id) FROM Usuarios");

    if (
        !$fila ||
        (!$esProfesor && (int) $fila['usuario_id'] !== (int) $_SESSION['usuario_id'])
    ) {
        responderError('Solo puedes borrar los cuentos de tu pareja.', 403);
    }

    $basededatos->exec('BEGIN');

    $s1 = $basededatos->prepare(
        "DELETE FROM Paginas WHERE cuento_id = :id"
    );

    $s1->bindValue(':id', $id, SQLITE3_INTEGER);
    $s1->execute();

    $s2 = $basededatos->prepare(
        "DELETE FROM Cuentos WHERE id = :id"
    );

    $s2->bindValue(':id', $id, SQLITE3_INTEGER);
    $s2->execute();

    $basededatos->exec('COMMIT');

    echo json_encode(['ok' => true]);
    exit;
}

// INSERTAR CUENTO
$titulo = trim($datos['titulo'] ?? '');
$autores = trim($datos['autores'] ?? '');

if ($titulo === '' || $autores === '') {
    responderError('El cuento necesita título y autores.');
}

// Obtener las páginas.
$paginasRecibidas = $datos['paginas'] ?? [];

if (is_string($paginasRecibidas)) {
    $paginasRecibidas = json_decode($paginasRecibidas, true) ?: [];
}

$paginas = array_values(array_filter(array_map(
    fn($p) => trim((string) $p),
    is_array($paginasRecibidas) ? $paginasRecibidas : []
)));

// AUDIO PERSONALIZADO
$sonido = trim($datos['sonido'] ?? '');
$rutaAudioGuardado = null;

if (isset($_FILES['audio']) && $_FILES['audio']['error'] !== UPLOAD_ERR_NO_FILE) {

    if ($_FILES['audio']['error'] !== UPLOAD_ERR_OK) {
        responderError('No se ha podido subir el archivo de audio.');
    }

    $archivoAudio = $_FILES['audio'];

    // Tamaño máximo: 30 MB.
    if ($archivoAudio['size'] > 30 * 1024 * 1024) {
        responderError('El audio no puede superar los 30 MB.');
    }

    $extensionesPermitidas = [
        'mp3',
        'wav',
        'ogg',
        'm4a',
        'webm'
    ];

    $extension = strtolower(
        pathinfo($archivoAudio['name'], PATHINFO_EXTENSION)
    );

    if (!in_array($extension, $extensionesPermitidas, true)) {
        responderError('Formato de audio no permitido. Usa MP3, WAV, OGG, M4A o WEBM.');
    }

    // Comprobar que realmente sea un archivo de audio.
    $finfo = new finfo(FILEINFO_MIME_TYPE);
    $tipoArchivo = $finfo->file($archivoAudio['tmp_name']);

    $tiposPermitidos = [
        'audio/mpeg',
        'audio/mp3',
        'audio/wav',
        'audio/x-wav',
        'audio/ogg',
        'application/ogg',
        'audio/mp4',
        'audio/x-m4a',
        'audio/webm',
        'application/octet-stream'
    ];

    if (!in_array($tipoArchivo, $tiposPermitidos, true)) {
        responderError('El archivo seleccionado no parece ser un audio válido.');
    }

    // Carpeta donde se guardarán los audios.
    $carpetaAudios = __DIR__ . '/../../audios/';

    if (!is_dir($carpetaAudios)) {
        if (!mkdir($carpetaAudios, 0755, true)) {
            responderError('No se ha podido crear la carpeta de audios.', 500);
        }
    }

    // Nombre único para evitar sobrescribir otros audios.
    $nombreAudio = bin2hex(random_bytes(16)) . '.' . $extension;

    $destinoAudio = $carpetaAudios . $nombreAudio;

    if (!move_uploaded_file($archivoAudio['tmp_name'], $destinoAudio)) {
        responderError('No se ha podido guardar el audio en el servidor.', 500);
    }

    // Ruta que se guardará en la base de datos.
    $sonido = '/audios/' . $nombreAudio;
    $rutaAudioGuardado = $destinoAudio;
}

// INSERTAR EN LA BASE DE DATOS
$basededatos->exec('BEGIN');

try {

    $sentencia = $basededatos->prepare(
        "INSERT INTO Cuentos
            (
                usuario_id,
                titulo,
                autores,
                numerodepaginas,
                descripcion,
                genero,
                sonido,
                animacion,
                imagenportada
            )
        VALUES
            (
                :usuario_id,
                :titulo,
                :autores,
                :numerodepaginas,
                :descripcion,
                :genero,
                :sonido,
                :animacion,
                :imagenportada
            )"
    );

    $sentencia->bindValue(':usuario_id', $_SESSION['usuario_id'], SQLITE3_INTEGER);
    $sentencia->bindValue(':titulo', $titulo, SQLITE3_TEXT);
    $sentencia->bindValue(':autores', $autores, SQLITE3_TEXT);
    $sentencia->bindValue(':numerodepaginas', count($paginas), SQLITE3_INTEGER);
    $sentencia->bindValue(':descripcion', trim($datos['descripcion'] ?? ''), SQLITE3_TEXT);
    $sentencia->bindValue(':genero', trim($datos['genero'] ?? ''), SQLITE3_TEXT);
    $sentencia->bindValue(':sonido', $sonido, SQLITE3_TEXT);
    $sentencia->bindValue(':animacion', trim($datos['animacion'] ?? ''), SQLITE3_TEXT);
    $sentencia->bindValue(':imagenportada', trim($datos['imagenportada'] ?? ''), SQLITE3_TEXT);

    if (!$sentencia->execute()) {
        throw new Exception('No se ha podido insertar el cuento.');
    }

    $idCuento = $basededatos->lastInsertRowID();

    // INSERTAR LAS PÁGINAS
    $sentenciaPagina = $basededatos->prepare(
        "INSERT INTO Paginas
            (cuento_id, numero_pagina, imagen)
         VALUES
            (:cuento_id, :numero_pagina, :imagen)"
    );

    foreach ($paginas as $i => $imagen) {

        $sentenciaPagina->bindValue(':cuento_id', $idCuento, SQLITE3_INTEGER);
        $sentenciaPagina->bindValue(':numero_pagina', $i + 1, SQLITE3_INTEGER);
        $sentenciaPagina->bindValue(':imagen', $imagen, SQLITE3_TEXT);

        if (!$sentenciaPagina->execute()) {
            throw new Exception('No se ha podido guardar una de las páginas.');
        }

        $sentenciaPagina->reset();
    }

    $basededatos->exec('COMMIT');

    echo json_encode([
        'ok' => true,
        'id' => $idCuento,
        'sonido' => $sonido
    ], JSON_UNESCAPED_UNICODE);

} catch (Throwable $e) {

    $basededatos->exec('ROLLBACK');

    // Si falla la inserción, eliminar el audio que se había subido.
    if ($rutaAudioGuardado !== null && is_file($rutaAudioGuardado)) {
        unlink($rutaAudioGuardado);
    }

    responderError('Error al guardar el cuento: ' . $e->getMessage(), 500);
}

?>
