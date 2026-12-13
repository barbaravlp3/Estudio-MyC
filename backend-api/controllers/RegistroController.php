
<?php

require_once __DIR__ . '/../models/Usuario.php';

class RegistroController
{
    private Usuario $modelo;

    public function __construct(PDO $conexion)
    {
        $this->modelo = new Usuario($conexion);
    }

    // POST: registrar un usuario
    public function registrar()
    {
        $datos = json_decode(file_get_contents('php://input'), true);

        if (!is_array($datos)) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Los datos enviados no son válidos.'
            ]);
            return;
        }

        $nombre = trim($datos['Nombre'] ?? '');
        $apellido = trim($datos['Apellido'] ?? '');
        $email = trim($datos['Email'] ?? '');
        $contrasena = $datos['Contrasena'] ?? '';
        $rol = $datos['Rol'] ?? '';

        // Validar campos obligatorios
        if (
            $nombre === '' ||
            $apellido === '' ||
            $email === '' ||
            $contrasena === '' ||
            $rol === ''
        ) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Completá todos los campos.'
            ]);
            return;
        }

        // Validar email
        if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
            http_response_code(400);
            echo json_encode([
                'error' => 'El email ingresado no es válido.'
            ]);
            return;
        }

        // Validar longitud de contraseña
        if (strlen($contrasena) < 8) {
            http_response_code(400);
            echo json_encode([
                'error' => 'La contraseña debe tener al menos 8 caracteres.'
            ]);
            return;
        }

        // Validar rol solicitado
        if (!in_array($rol, ['ADMINISTRADOR', 'ABOGADO'], true)) {
            http_response_code(400);
            echo json_encode([
                'error' => 'El rol seleccionado no es válido.'
            ]);
            return;
        }

        // Comprobar si el email ya está registrado
        if ($this->modelo->obtenerPorEmail($email)) {
            http_response_code(409);
            echo json_encode([
                'error' => 'Ya existe una cuenta registrada con ese email.'
            ]);
            return;
        }

        // Determinar el estado inicial según el rol
        $estado = ($rol === 'ADMINISTRADOR') ? 2 : 1;

        // Cifrar contraseña
        $hash = password_hash($contrasena, PASSWORD_DEFAULT);

        try {

            $this->modelo->crear([
                'Nombre' => $nombre,
                'Apellido' => $apellido,
                'Email' => $email,
                'Contrasena' => $hash,
                'Rol' => $rol,
                'Estado' => $estado
            ]);

            http_response_code(201);

            if ($rol === 'ADMINISTRADOR') {
                echo json_encode([
                    'mensaje' => 'Tu solicitud de administrador fue enviada. Esperá la aprobación de un administrador existente.'
                ]);
            } else {
                echo json_encode([
                    'mensaje' => 'Tu cuenta de abogado fue creada correctamente. Ya podés iniciar sesión.'
                ]);
            }

        } catch (PDOException $e) {

            http_response_code(500);

            echo json_encode([
                'error' => 'No se pudo completar el registro.'
            ]);
        }
    }
}

?>
