
<?php

require_once __DIR__ . '/../controllers/ClienteExpedienteController.php';

$controlador = new ClienteExpedienteController($conexion);

$metodo = $_SERVER['REQUEST_METHOD'];
$idExpediente = $_GET['idExpediente'] ?? null;

if (!$idExpediente || !ctype_digit((string) $idExpediente)) {
    http_response_code(400);
    echo json_encode([
        'error' => 'Falta indicar un ID de expediente válido'
    ]);
    exit;
}

switch ($metodo) {

    case 'GET':
        $controlador->listar($idExpediente);
        break;

    case 'POST':
        $controlador->guardar($idExpediente);
        break;

    default:
        http_response_code(405);
        echo json_encode([
            'error' => 'Método no permitido'
        ]);
        break;
}

?>
