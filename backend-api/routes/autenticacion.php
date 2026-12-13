
<?php

require_once __DIR__ . '/../controllers/AutenticacionController.php';

// Crear controlador
$autenticacionController = new AutenticacionController($conexion);

// Obtener método HTTP y acción solicitada
$metodo = $_SERVER['REQUEST_METHOD'];
$ruta = $_GET['ruta'] ?? '';

// Definir rutas de autenticación
switch ($metodo) {

    case 'POST':

        if ($ruta === 'login') {
            $autenticacionController->login();

        } elseif ($ruta === 'logout') {
            $autenticacionController->logout();

        } else {
            http_response_code(404);
            echo json_encode([
                'error' => 'Ruta de autenticación no encontrada'
            ]);
        }

        break;

    case 'GET':

        if ($ruta === 'usuario') {
            $autenticacionController->usuarioActual();

        } else {
            http_response_code(404);
            echo json_encode([
                'error' => 'Ruta de autenticación no encontrada'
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
