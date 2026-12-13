
<?php

require_once __DIR__ . '/../controllers/GestionUsuariosController.php';

// Crear controlador
$gestionUsuariosController = new GestionUsuariosController($conexion);

// Obtener método HTTP y ruta solicitada
$metodo = $_SERVER['REQUEST_METHOD'];
$ruta = $_GET['ruta'] ?? '';

switch ($metodo) {

    case 'GET':

        if ($ruta === 'listar') {

            $gestionUsuariosController->listar();

        } else {

            http_response_code(404);

            echo json_encode([
                'error' => 'Ruta de gestión de usuarios no encontrada.'
            ]);
        }

        break;

    case 'PUT':

        // Aprobar o rechazar solicitudes de administrador
        if (preg_match('/^resolver\/([0-9]+)$/', $ruta, $coincidencias)) {

            $gestionUsuariosController->resolverSolicitud(
                (int) $coincidencias[1]
            );

        // Dar de baja o reactivar cuentas
        } elseif (preg_match('/^estado\/([0-9]+)$/', $ruta, $coincidencias)) {

            $gestionUsuariosController->cambiarEstadoCuenta(
                (int) $coincidencias[1]
            );

        } else {

            http_response_code(404);

            echo json_encode([
                'error' => 'Ruta de gestión de usuarios no encontrada.'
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

