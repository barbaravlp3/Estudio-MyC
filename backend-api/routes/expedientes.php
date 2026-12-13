
<?php

require_once __DIR__ . '/../controllers/ExpedienteController.php';

$controlador = new ExpedienteController($conexion);

$metodo = $_SERVER['REQUEST_METHOD'];
$id = $_GET['ruta'] ?? null;

switch ($metodo) {

    case 'GET':
        if ($id) {
            $controlador->obtener($id);
        } else {
            $controlador->listar();
        }
        break;

    case 'POST':
        $controlador->crear();
        break;

    case 'PUT':
        if (!$id) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Falta indicar el ID del expediente'
            ]);
            break;
        }

        $controlador->actualizar($id);
        break;

    case 'DELETE':
        if (!$id) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Falta indicar el ID del expediente'
            ]);
            break;
        }

        $controlador->eliminar($id);
        break;

    default:
        http_response_code(405);
        echo json_encode([
            'error' => 'Método no permitido'
        ]);
        break;
}

?>
