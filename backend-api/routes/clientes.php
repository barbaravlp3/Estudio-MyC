
<?php

require_once __DIR__ . '/../controllers/ClienteController.php';

// Crear el controlador
$clienteController = new ClienteController($conexion);

// Obtener método HTTP y ruta solicitada
$metodo = $_SERVER['REQUEST_METHOD'];
$ruta = $_GET['ruta'] ?? '';

// Definir las rutas
switch ($metodo) {

    case 'GET':

        if ($ruta === '' || $ruta === '/') {
            $clienteController->listar();
        } elseif (is_numeric($ruta)) {
            $clienteController->obtener((int) $ruta);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Ruta no encontrada']);
        }

        break;

    case 'POST':

        if ($ruta === '' || $ruta === '/') {
            $clienteController->crear();
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Ruta no encontrada']);
        }

        break;

    case 'PUT':

        if (is_numeric($ruta)) {
            $clienteController->actualizar((int) $ruta);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Ruta no encontrada']);
        }

        break;

    case 'DELETE':

        if (is_numeric($ruta)) {
            $clienteController->eliminar((int) $ruta);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Ruta no encontrada']);
        }

        break;

    default:

        http_response_code(405);
        echo json_encode(['error' => 'Método no permitido']);

        break;
}

?>
