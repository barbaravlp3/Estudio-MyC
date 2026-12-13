
<?php

require_once __DIR__ . '/../models/Usuario.php';
require_once __DIR__ . '/../config/sesion.php';

class AutenticacionController
{
    private Usuario $modelo;

    public function __construct(PDO $conexion)
    {
        $this->modelo = new Usuario($conexion);
    }

    // POST: iniciar sesión
    public function login()
    {
        $datos = json_decode(file_get_contents('php://input'), true);

        if (
            !is_array($datos) ||
            empty($datos['Email']) ||
            empty($datos['Contrasena'])
        ) {
            http_response_code(400);

            echo json_encode([
                'error' => 'Ingresá tu email y contraseña.'
            ]);

            return;
        }

        $email = trim($datos['Email']);
        $contrasena = $datos['Contrasena'];

        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(400);

            echo json_encode([
                'error' => 'El email ingresado no es válido.'
            ]);

            return;
        }

        // Buscar usuario por email
        $usuario = $this->modelo->obtenerPorEmail($email);

        // Comprobar credenciales y estado
        if (
            !$usuario ||
            !password_verify($contrasena, $usuario['Contrasena']) ||
            (int) $usuario['Estado'] !== 1
        ) {
            http_response_code(401);

            echo json_encode([
                'error' => 'Email o contraseña incorrectos.'
            ]);

            return;
        }

        // Comprobar que el rol sea válido
        if (!in_array(
            $usuario['Rol'],
            ['ADMINISTRADOR', 'ABOGADO'],
            true
        )) {
            http_response_code(403);

            echo json_encode([
                'error' => 'El usuario no tiene un rol válido.'
            ]);

            return;
        }

        // Iniciar sesión con la configuración segura
        iniciarSesionSegura();

        // Renovar identificador para evitar fijación de sesión
        session_regenerate_id(true);

        // Guardar datos del usuario autenticado
        $datosUsuario = [
            'IdUsuario' => (int) $usuario['IdUsuario'],
            'Nombre' => $usuario['Nombre'],
            'Apellido' => $usuario['Apellido'],
            'Email' => $usuario['Email'],
            'Rol' => $usuario['Rol']
        ];

        $_SESSION['datosUsuario'] = $datosUsuario;

        echo json_encode([
            'mensaje' => 'Inicio de sesión correcto.',
            'datosUsuario' => $datosUsuario
        ]);
    }

    // POST: cerrar sesión
    public function logout()
    {
        iniciarSesionSegura();

        $_SESSION = [];

        if (ini_get('session.use_cookies')) {
            $parametros = session_get_cookie_params();

            setcookie(
                session_name(),
                '',
                [
                    'expires' => time() - 42000,
                    'path' => $parametros['path'],
                    'domain' => $parametros['domain'],
                    'secure' => $parametros['secure'],
                    'httponly' => $parametros['httponly'],
                    'samesite' => $parametros['samesite'] ?? 'Lax'
                ]
            );
        }

        session_destroy();

        echo json_encode([
            'mensaje' => 'Sesión cerrada correctamente.'
        ]);
    }

    // GET: consultar usuario autenticado
    public function usuarioActual()
    {
        require_once __DIR__ . '/../middlewares/verificarSesion.php';

        $usuario = verificarSesion();

        echo json_encode([
            'datosUsuario' => $usuario
        ]);
    }
}

?>

