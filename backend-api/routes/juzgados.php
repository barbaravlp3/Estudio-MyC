
<?php

require_once __DIR__ . '/../controllers/JuzgadoController.php';

$juzgadoController = new JuzgadoController($conexion);

$metodo = $_SERVER['REQUEST_METHOD'];
$ruta = $_GET['ruta'] ?? '';

switch ($metodo) {

    // GET: listar u obtener un juzgado
    case 'GET':

        if ($ruta === '' || $ruta === '/') {
            $juzgadoController->listar();
        } elseif (is_numeric($ruta)) {
            $juzgadoController->obtener((int)$ruta);
        } else {
            http_response_code(404);
            echo json_encode([
                'error' => 'Ruta no encontrada'
            ]);
        }

        break;

    // POST: registrar un juzgado
    case 'POST':

        if ($ruta === '' || $ruta === '/') {
            $juzgadoController->crear();
        } else {
            http_response_code(404);
            echo json_encode([
                'error' => 'Ruta no encontrada'
            ]);
        }

        break;

    // PUT: modificar un juzgado
    case 'PUT':

        if (is_numeric($ruta)) {
            $juzgadoController->actualizar((int)$ruta);
        } else {
            http_response_code(404);
            echo json_encode([
                'error' => 'Ruta no encontrada'
            ]);
        }

        break;

    // DELETE: eliminar un juzgado
    case 'DELETE':

        if (is_numeric($ruta)) {
            $juzgadoController->eliminar((int)$ruta);
        } else {
            http_response_code(404);
            echo json_encode([
                'error' => 'Ruta no encontrada'
            ]);
        }

        break;

    default:

        http_response_code(405);
        echo json_encode([
            'error' => 'Método no permitido'
        ]);

        break;
}

?>
