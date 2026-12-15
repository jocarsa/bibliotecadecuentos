<?php
// CUENTITOS - entrada del administrador
// Acciones (JSON): entrar | registrar (cada pareja crea su propia cuenta) | salir | sesion
session_start();
header('Content-Type: application/json; charset=utf-8');

// Código de invitación de la sala: el profesor lo comparte solo en clase
// y cada pareja crea su propia cuenta con él. El código REAL nunca va en
// el repositorio (es público): se guarda en el servidor, en el archivo
// codigo-sala.txt de la raíz del proyecto (está en .gitignore) o en la
// variable de entorno CUENTITOS_CODIGO. Sin ese archivo vale el de ejemplo.
$codigoSala = getenv('CUENTITOS_CODIGO');
if (!$codigoSala && is_file(__DIR__ . '/../../codigo-sala.txt')) {
    $codigoSala = trim(file_get_contents(__DIR__ . '/../../codigo-sala.txt'));
}
define('CODIGO_INVITACION', $codigoSala ?: 'SALA-CUENTITOS');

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
    // Cada pareja crea su propia cuenta, pero solo con el código de la sala:
    // leer es público; enviar cuentos es solo para quien tiene el código.
    if (!hash_equals(CODIGO_INVITACION, trim($datos['codigo'] ?? ''))) {
        http_response_code(403);
        echo json_encode(['error' => 'Código de invitación incorrecto. Pídeselo a tu profesor en clase.']);
        exit;
    }
    $existe = $basededatos->prepare("SELECT COUNT(*) FROM Usuarios WHERE usuario = :u");
    $existe->bindValue(':u', $usuario, SQLITE3_TEXT);
    if ($existe->execute()->fetchArray(SQLITE3_NUM)[0] > 0) {
        http_response_code(409);
        echo json_encode(['error' => 'Ese usuario ya existe. Entra con tu contraseña o elige otro nombre.']);
        exit;
    }
    $sentencia = $basededatos->prepare(
        "INSERT INTO Usuarios (usuario, contrasena, personas) VALUES (:u, :c, :p)"
    );
    $sentencia->bindValue(':u', $usuario, SQLITE3_TEXT);
    $sentencia->bindValue(':c', password_hash($contrasena, PASSWORD_DEFAULT), SQLITE3_TEXT);
    $sentencia->bindValue(':p', trim($datos['personas'] ?? ''), SQLITE3_TEXT);
    $sentencia->execute();
    $_SESSION['usuario_id'] = $basededatos->lastInsertRowID();
    $_SESSION['usuario'] = $usuario;
    echo json_encode(['ok' => true, 'usuario' => $usuario]);
    exit;
}

// entrar
$sentencia = $basededatos->prepare("SELECT id, contrasena FROM Usuarios WHERE usuario = :u");
$sentencia->bindValue(':u', $usuario, SQLITE3_TEXT);
$fila = $sentencia->execute()->fetchArray(SQLITE3_ASSOC);

// Acepta contraseña guardada con hash (nueva) o en texto (datos de clase ya existentes)
$correcta = $fila && (password_verify($contrasena, $fila['contrasena'])
                      || hash_equals((string) $fila['contrasena'], $contrasena));
if (!$correcta) {
    http_response_code(401);
    echo json_encode(['error' => 'Usuario o contraseña incorrectos.']);
    exit;
}
$_SESSION['usuario_id'] = $fila['id'];
$_SESSION['usuario'] = $usuario;
echo json_encode(['ok' => true, 'usuario' => $usuario]);
?>
