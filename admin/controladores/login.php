<?php
session_start();
header('Content-Type: application/json; charset=utf-8');

function abrirBaseDeDatos($soloLectura = true) {
    $candidatas = [
        __DIR__ . '/../../basededatos/Biblioteca Infantil - Base De Datos/biblioteca_infantil.db',
        __DIR__ . '/../../basededatos/biblioteca_infantil.db',
        __DIR__ . '/../../basededatos/cuentos.db',
    ];

    foreach ($candidatas as $ruta) {
        if (is_file($ruta)) {
            return new SQLite3($ruta, $soloLectura ? SQLITE3_OPEN_READONLY : SQLITE3_OPEN_READWRITE);
        }
    }

    return null;
}

$datos = json_decode(file_get_contents('php://input'), true) ?: [];
$accion = $datos['accion'] ?? 'sesion';

if ($accion === 'salir') {
    session_destroy();
    echo json_encode(['ok' => true]);
    exit;
}

if ($accion === 'sesion') {
    echo json_encode(['usuario' => $_SESSION['usuario'] ?? null]);
    exit;
}

$usuario = trim($datos['usuario'] ?? '');
$contrasena = $datos['contrasena'] ?? '';

if ($usuario === '' || $contrasena === '') {
    http_response_code(400);
    echo json_encode(['error' => 'Escribe usuario y contraseña.']);
    exit;
}

$basededatos = abrirBaseDeDatos($accion !== 'registrar');

if ($basededatos === null) {
    http_response_code(503);
    echo json_encode(['error' => 'No se encontró la base de datos biblioteca_infantil.db']);
    exit;
}

if ($accion === 'registrar') {

    // Comprobar que el código existe en la base de datos
    $codigo = trim($datos['codigo'] ?? '');

    $comprobarCodigo = $basededatos->prepare(
        'SELECT COUNT(*) FROM Usuarios WHERE codigo = :codigo'
    );

    $comprobarCodigo->bindValue(':codigo', $codigo, SQLITE3_TEXT);

    $resultadoCodigo = $comprobarCodigo->execute()->fetchArray(SQLITE3_NUM);

    if (!$resultadoCodigo || $resultadoCodigo[0] == 0) {
        http_response_code(403);
        echo json_encode(['error' => 'Código de invitación incorrecto.']);
        exit;
    }

    // Comprobar si el usuario ya existe
    $existe = $basededatos->prepare(
        'SELECT COUNT(*) FROM Usuarios WHERE usuario = :u'
    );

    $existe->bindValue(':u', $usuario, SQLITE3_TEXT);

    if ($existe->execute()->fetchArray(SQLITE3_NUM)[0] > 0) {
        http_response_code(409);
        echo json_encode(['error' => 'Ese usuario ya existe.']);
        exit;
    }

    // Registrar nuevo usuario
    $sentencia = $basededatos->prepare(
        'INSERT INTO Usuarios (usuario, "contraseña", personas, codigo)
         VALUES (:u, :c, :p, :codigo)'
    );

    $sentencia->bindValue(':u', $usuario, SQLITE3_TEXT);
    $sentencia->bindValue(':c', password_hash($contrasena, PASSWORD_DEFAULT), SQLITE3_TEXT);
    $sentencia->bindValue(':p', trim($datos['personas'] ?? ''), SQLITE3_TEXT);
    $sentencia->bindValue(':codigo', $codigo, SQLITE3_TEXT);

    $sentencia->execute();

    $_SESSION['usuario_id'] = $basededatos->lastInsertRowID();
    $_SESSION['usuario'] = $usuario;

    echo json_encode(['ok' => true, 'usuario' => $usuario]);
    exit;
}

// Iniciar sesión
$sentencia = $basededatos->prepare(
    'SELECT id, "contraseña" FROM Usuarios WHERE usuario = :u'
);

$sentencia->bindValue(':u', $usuario, SQLITE3_TEXT);

$fila = $sentencia->execute()->fetchArray(SQLITE3_ASSOC);

// Comprobar contraseña
$correcta = $fila && (
    password_verify($contrasena, $fila['contraseña'])
    || hash_equals((string) $fila['contraseña'], $contrasena)
);

if (!$correcta) {
    http_response_code(401);
    echo json_encode(['error' => 'Usuario o contraseña incorrectos.']);
    exit;
}

$_SESSION['usuario_id'] = $fila['id'];
$_SESSION['usuario'] = $usuario;

echo json_encode(['ok' => true, 'usuario' => $usuario]);
?>