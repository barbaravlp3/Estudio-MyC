
<?php

// Orígenes permitidos para el frontend
$origenesPermitidos = [
    'http://localhost:5173',
    'http://localhost:5174'
];

$origen = $_SERVER['HTTP_ORIGIN'] ?? '';

if (in_array($origen, $origenesPermitidos, true)) {
    header("Access-Control-Allow-Origin: $origen");
    header("Access-Control-Allow-Credentials: true");
    header("Vary: Origin");
}

// Métodos y encabezados permitidos
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=UTF-8");

// Responder solicitudes OPTIONS
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// Conexión a la base de datos
require_once __DIR__ . '/config/db.php';

// Obtener recurso solicitado
$ruta = $_GET['recurso'] ?? '';

// Cargar rutas correspondientes
switch ($ruta) {

    case 'autenticacion':
        require_once __DIR__ . '/routes/autenticacion.php';
        break;

    case 'registro':
        require_once __DIR__ . '/routes/registro.php';
        break;

    case 'gestionUsuarios':
        require_once __DIR__ . '/routes/gestionUsuarios.php';
        break;

    case 'clientes':
        require_once __DIR__ . '/routes/clientes.php';
        break;

    case 'juzgados':
        require_once __DIR__ . '/routes/juzgados.php';
        break;

    case 'expedientes':
        require_once __DIR__ . '/routes/expedientes.php';
        break;

    case 'clienteExpediente':
        require_once __DIR__ . '/routes/clienteExpediente.php';
        break;

    default:
        http_response_code(404);

        echo json_encode([
            'error' => 'Recurso no encontrado.'
        ]);

        break;
}

?>

