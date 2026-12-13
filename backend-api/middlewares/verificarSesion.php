
<?php

require_once __DIR__ . '/../config/sesion.php';

function verificarSesion()
{
    // Iniciar sesión con la configuración segura
    iniciarSesionSegura();

    // Comprobar si existe un usuario autenticado
    if (!isset($_SESSION['datosUsuario'])) {
        http_response_code(401);

        echo json_encode([
            'error' => 'No hay una sesión activa. Iniciá sesión nuevamente.'
        ]);

        exit;
    }

    // Devolver los datos del usuario autenticado
    return $_SESSION['datosUsuario'];
}

?>
