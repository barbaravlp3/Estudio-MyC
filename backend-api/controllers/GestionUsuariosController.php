
<?php

require_once __DIR__ . '/../models/Usuario.php';
require_once __DIR__ . '/../middlewares/verificarRol.php';

class GestionUsuariosController
{
    private Usuario $modelo;

    public function __construct(PDO $conexion)
    {
        $this->modelo = new Usuario($conexion);
    }

    // GET: listar usuarios
    public function listar()
    {
        verificarRol(['ADMINISTRADOR']);

        $usuarios = $this->modelo->obtenerTodos();

        echo json_encode([
            'usuarios' => $usuarios
        ]);
    }

    // PUT: aprobar o rechazar una solicitud
    public function resolverSolicitud(int $idUsuario)
    {
        verificarRol(['ADMINISTRADOR']);

        $datos = json_decode(file_get_contents('php://input'), true);
        $accion = $datos['accion'] ?? '';

        if (!in_array($accion, ['aprobar', 'rechazar'], true)) {
            http_response_code(400);
            echo json_encode([
                'error' => 'La acción solicitada no es válida.'
            ]);
            return;
        }

        $usuarios = $this->modelo->obtenerTodos();
        $usuarioEncontrado = null;

        foreach ($usuarios as $usuario) {
            if ((int) $usuario['IdUsuario'] === $idUsuario) {
                $usuarioEncontrado = $usuario;
                break;
            }
        }

        if (!$usuarioEncontrado) {
            http_response_code(404);
            echo json_encode([
                'error' => 'El usuario no existe.'
            ]);
            return;
        }

        if (
            $usuarioEncontrado['Rol'] !== 'ADMINISTRADOR' ||
            (int) $usuarioEncontrado['Estado'] !== 2
        ) {
            http_response_code(400);
            echo json_encode([
                'error' => 'El usuario no tiene una solicitud pendiente.'
            ]);
            return;
        }

        $nuevoEstado = ($accion === 'aprobar') ? 1 : 3;

        $this->modelo->actualizarEstado($idUsuario, $nuevoEstado);

        echo json_encode([
            'mensaje' => $accion === 'aprobar'
                ? 'Solicitud de administrador aprobada correctamente.'
                : 'Solicitud de administrador rechazada correctamente.'
        ]);
    }

    // PUT: dar de baja o reactivar una cuenta
    public function cambiarEstadoCuenta(int $idUsuario)
    {
        $administrador = verificarRol(['ADMINISTRADOR']);

        // Evitar que el administrador se dé de baja a sí mismo
        if ((int) $administrador['IdUsuario'] === $idUsuario) {
            http_response_code(400);
            echo json_encode([
                'error' => 'No podés dar de baja tu propia cuenta.'
            ]);
            return;
        }

        $datos = json_decode(file_get_contents('php://input'), true);
        $accion = $datos['accion'] ?? '';

        if (!in_array($accion, ['dar_baja', 'reactivar'], true)) {
            http_response_code(400);
            echo json_encode([
                'error' => 'La acción solicitada no es válida.'
            ]);
            return;
        }

        // Buscar el usuario
        $usuarios = $this->modelo->obtenerTodos();
        $usuarioEncontrado = null;

        foreach ($usuarios as $usuario) {
            if ((int) $usuario['IdUsuario'] === $idUsuario) {
                $usuarioEncontrado = $usuario;
                break;
            }
        }

        if (!$usuarioEncontrado) {
            http_response_code(404);
            echo json_encode([
                'error' => 'El usuario no existe.'
            ]);
            return;
        }

        $estadoActual = (int) $usuarioEncontrado['Estado'];

        if ($accion === 'dar_baja') {

            if ($estadoActual !== 1) {
                http_response_code(400);
                echo json_encode([
                    'error' => 'Solo se pueden dar de baja cuentas activas.'
                ]);
                return;
            }

            $nuevoEstado = 0;

        } else {

            if ($estadoActual !== 0) {
                http_response_code(400);
                echo json_encode([
                    'error' => 'Solo se pueden reactivar cuentas dadas de baja.'
                ]);
                return;
            }

            $nuevoEstado = 1;
        }

        $this->modelo->actualizarEstado($idUsuario, $nuevoEstado);

        echo json_encode([
            'mensaje' => $accion === 'dar_baja'
                ? 'La cuenta fue dada de baja correctamente.'
                : 'La cuenta fue reactivada correctamente.'
        ]);
    }
}

?>

