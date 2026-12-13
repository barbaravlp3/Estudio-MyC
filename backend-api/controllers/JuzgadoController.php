
<?php

require_once __DIR__ . '/../models/Juzgado.php';

class JuzgadoController
{
    private Juzgado $modelo;

    public function __construct(PDO $conexion)
    {
        $this->modelo = new Juzgado($conexion);
    }

    // GET: listar todos los juzgados
    public function listar()
    {
        try {
            $juzgados = $this->modelo->obtenerTodos();
            echo json_encode($juzgados);
        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudieron obtener los juzgados'
            ]);
        }
    }

    // GET: obtener un juzgado por ID
    public function obtener($id)
    {
        try {
            $juzgado = $this->modelo->obtenerPorId($id);

            if (!$juzgado) {
                http_response_code(404);
                echo json_encode([
                    'error' => 'Juzgado no encontrado'
                ]);
                return;
            }

            echo json_encode($juzgado);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudo obtener el juzgado'
            ]);
        }
    }

    // POST: registrar un juzgado
    public function crear()
    {
        $datos = json_decode(file_get_contents('php://input'), true);

        if (
            !is_array($datos) ||
            empty($datos['NroJuzgado']) ||
            empty($datos['NombreJuzgado'])
        ) {
            http_response_code(400);
            echo json_encode([
                'error' => 'El número y el nombre del juzgado son obligatorios'
            ]);
            return;
        }

        try {
            $id = $this->modelo->crear($datos);

            http_response_code(201);
            echo json_encode([
                'mensaje' => 'Juzgado registrado correctamente',
                'id' => $id
            ]);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudo registrar el juzgado. Verificá que el número no esté repetido.'
            ]);
        }
    }

    // PUT: modificar un juzgado
    public function actualizar($id)
    {
        $datos = json_decode(file_get_contents('php://input'), true);

        if (
            !is_array($datos) ||
            empty($datos['NroJuzgado']) ||
            empty($datos['NombreJuzgado'])
        ) {
            http_response_code(400);
            echo json_encode([
                'error' => 'El número y el nombre del juzgado son obligatorios'
            ]);
            return;
        }

        try {
            $juzgado = $this->modelo->obtenerPorId($id);

            if (!$juzgado) {
                http_response_code(404);
                echo json_encode([
                    'error' => 'Juzgado no encontrado'
                ]);
                return;
            }

            $this->modelo->actualizar($id, $datos);

            echo json_encode([
                'mensaje' => 'Juzgado modificado correctamente'
            ]);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudo modificar el juzgado'
            ]);
        }
    }

    // DELETE: eliminar un juzgado
    public function eliminar($id)
    {
        try {
            $juzgado = $this->modelo->obtenerPorId($id);

            if (!$juzgado) {
                http_response_code(404);
                echo json_encode([
                    'error' => 'Juzgado no encontrado'
                ]);
                return;
            }

            $this->modelo->eliminar($id);

            echo json_encode([
                'mensaje' => 'Juzgado eliminado correctamente'
            ]);

        } catch (PDOException $e) {
            http_response_code(409);
            echo json_encode([
                'error' => 'No se puede eliminar este juzgado porque está relacionado con uno o más expedientes.'
            ]);
        }
    }
}

?>
