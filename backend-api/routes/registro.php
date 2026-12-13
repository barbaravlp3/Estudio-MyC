
<?php

require_once __DIR__ . '/../controllers/RegistroController.php';

// Crear controlador
$registroController = new RegistroController($conexion);

// Obtener método HTTP y ruta solicitada
$metodo = $_SERVER['REQUEST_METHOD'];
$ruta = $_GET['ruta'] ?? '';

// Definir rutas
switch ($metodo) {

    case 'POST':

        if ($ruta === 'registrar') {
            $registroController->registrar();

        } else {
            http_response_code(404);

            echo json_encode([
                'error' => 'Ruta de registro no encontrada.'
            ]);
        }

        break;

    default:

        http_response_code(405);

        echo json_encode([
            'error' => 'Método no permitido.'
        ]);

        break;
}

?>
