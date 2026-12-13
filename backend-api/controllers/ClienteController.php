
<?php

require_once __DIR__ . '/../models/Cliente.php';

class ClienteController
{
    private Cliente $modelo;

    public function __construct(PDO $conexion)
    {
        $this->modelo = new Cliente($conexion);
    }

    // GET: listar todos los clientes
    public function listar()
    {
        $clientes = $this->modelo->obtenerTodos();

        echo json_encode($clientes);
    }

    // GET: obtener un cliente por ID
    public function obtener($id)
    {
        $cliente = $this->modelo->obtenerPorId($id);

        if (!$cliente) {
            http_response_code(404);
            echo json_encode([
                'error' => 'Cliente no encontrado'
            ]);
            return;
        }

        echo json_encode($cliente);
    }

    // POST: registrar un cliente
    public function crear()
    {
        $datos = json_decode(file_get_contents('php://input'), true);

        if (
            empty($datos['TipoPersona']) ||
            empty($datos['TipoDni']) ||
            empty($datos['ApellidoRsocial'])
        ) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Faltan datos obligatorios'
            ]);
            return;
        }

        $id = $this->modelo->crear($datos);

        http_response_code(201);
        echo json_encode([
            'mensaje' => 'Cliente registrado correctamente',
            'id' => $id
        ]);
    }

    // PUT: modificar un cliente
    public function actualizar($id)
    {
        $datos = json_decode(file_get_contents('php://input'), true);

        if (
            empty($datos['TipoPersona']) ||
            empty($datos['TipoDni']) ||
            empty($datos['ApellidoRsocial'])
        ) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Faltan datos obligatorios'
            ]);
            return;
        }

        $actualizado = $this->modelo->actualizar($id, $datos);

        if (!$actualizado) {
            http_response_code(404);
            echo json_encode([
                'error' => 'No se pudo modificar el cliente'
            ]);
            return;
        }

        echo json_encode([
            'mensaje' => 'Cliente modificado correctamente'
        ]);
    }

    // DELETE: dar de baja a un cliente
    public function eliminar($id)
    {
        $eliminado = $this->modelo->darDeBaja($id);

        if (!$eliminado) {
            http_response_code(404);
            echo json_encode([
                'error' => 'No se pudo dar de baja al cliente'
            ]);
            return;
        }

        echo json_encode([
            'mensaje' => 'Cliente dado de baja correctamente'
        ]);
    }
}

?>
