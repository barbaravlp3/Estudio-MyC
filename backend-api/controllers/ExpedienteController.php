
<?php

require_once __DIR__ . '/../models/Expediente.php';

class ExpedienteController
{
    private Expediente $modelo;

    public function __construct(PDO $conexion)
    {
        $this->modelo = new Expediente($conexion);
    }

    // GET: listar todos los expedientes activos
    public function listar()
    {
        try {
            $expedientes = $this->modelo->obtenerTodos();
            echo json_encode($expedientes);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudieron obtener los expedientes'
            ]);
        }
    }

    // GET: obtener un expediente por ID
    public function obtener($id)
    {
        try {
            $expediente = $this->modelo->obtenerPorId($id);

            if (!$expediente) {
                http_response_code(404);
                echo json_encode([
                    'error' => 'Expediente no encontrado'
                ]);
                return;
            }

            echo json_encode($expediente);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudo obtener el expediente'
            ]);
        }
    }

    // POST: registrar un expediente
    public function crear()
    {
        $datos = json_decode(file_get_contents('php://input'), true);

        if (
            !is_array($datos) ||
            empty($datos['TipoExpediente']) ||
            empty($datos['NroExpediente']) ||
            empty($datos['Caratula']) ||
            empty($datos['FechaInicio']) ||
            empty($datos['Estado'])
        ) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Faltan datos obligatorios del expediente'
            ]);
            return;
        }

        try {
            $id = $this->modelo->crear($datos);

            http_response_code(201);
            echo json_encode([
                'mensaje' => 'Expediente registrado correctamente',
                'id' => $id
            ]);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudo registrar el expediente. Verificá los datos y las relaciones con los juzgados.'
            ]);
        }
    }

    // PUT: modificar un expediente
    public function actualizar($id)
    {
        $datos = json_decode(file_get_contents('php://input'), true);

        if (
            !is_array($datos) ||
            empty($datos['TipoExpediente']) ||
            empty($datos['NroExpediente']) ||
            empty($datos['Caratula']) ||
            empty($datos['FechaInicio']) ||
            empty($datos['Estado'])
        ) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Faltan datos obligatorios del expediente'
            ]);
            return;
        }

        try {
            $expediente = $this->modelo->obtenerPorId($id);

            if (!$expediente) {
                http_response_code(404);
                echo json_encode([
                    'error' => 'Expediente no encontrado'
                ]);
                return;
            }

            $this->modelo->actualizar($id, $datos);

            echo json_encode([
                'mensaje' => 'Expediente modificado correctamente'
            ]);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudo modificar el expediente'
            ]);
        }
    }

    // DELETE: dar de baja un expediente
    public function eliminar($id)
    {
        try {
            $expediente = $this->modelo->obtenerPorId($id);

            if (!$expediente) {
                http_response_code(404);
                echo json_encode([
                    'error' => 'Expediente no encontrado'
                ]);
                return;
            }

            $this->modelo->darDeBaja($id);

            echo json_encode([
                'mensaje' => 'Expediente dado de baja correctamente'
            ]);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudo dar de baja el expediente'
            ]);
        }
    }
}

?>
