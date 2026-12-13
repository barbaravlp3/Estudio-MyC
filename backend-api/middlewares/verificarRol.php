
<?php

require_once __DIR__ . '/verificarSesion.php';

function verificarRol(array $rolesPermitidos)
{
    // Comprobar primero que exista una sesión activa
    $usuario = verificarSesion();

    // Comprobar si el rol del usuario está permitido
    if (!in_array($usuario['Rol'], $rolesPermitidos, true)) {

        http_response_code(403);

        echo json_encode([
            'error' => 'No tenés permisos para acceder a este recurso.'
        ]);

        exit;
    }

    // Devolver los datos del usuario autorizado
    return $usuario;
}

?>
