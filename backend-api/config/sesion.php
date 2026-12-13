
<?php

function iniciarSesionSegura()
{
    if (session_status() === PHP_SESSION_NONE) {

        // Evitar aceptar identificadores de sesión no inicializados
        ini_set('session.use_strict_mode', '1');

        // Configuración de la cookie de sesión
        session_set_cookie_params([
            'lifetime' => 0,
            'path' => '/',
            'domain' => '',
            'secure' => false,
            'httponly' => true,
            'samesite' => 'Lax'
        ]);

        session_start();
    }
}

?>
