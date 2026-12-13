
<?php

require_once __DIR__ . '/../models/ClienteExpediente.php';
require_once __DIR__ . '/../models/Cliente.php';
require_once __DIR__ . '/../models/Expediente.php';

class ClienteExpedienteController
{
    private ClienteExpediente $modelo;
    private Cliente $modeloCliente;
    private Expediente $modeloExpediente;

    public function __construct(PDO $conexion)
    {
        $this->modelo = new ClienteExpediente($conexion);
        $this->modeloCliente = new Cliente($conexion);
        $this->modeloExpediente = new Expediente($conexion);
    }

    // GET: obtener los clientes relacionados con un expediente
    public function listar($idExpediente)
    {
        try {
            $expediente = $this->modeloExpediente->obtenerPorId($idExpediente);

            if (!$expediente) {
                http_response_code(404);
                echo json_encode([
                    'error' => 'Expediente no encontrado'
                ]);
                return;
            }

            $clientes = $this->modelo->obtenerPorExpediente($idExpediente);

            echo json_encode($clientes);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudieron obtener los clientes del expediente'
            ]);
        }
    }

    // POST: guardar los clientes relacionados con un expediente
    public function guardar($idExpediente)
    {
        $datos = json_decode(file_get_contents('php://input'), true);

        if (
            !is_array($datos) ||
            !isset($datos['clientes']) ||
            !is_array($datos['clientes'])
        ) {
            http_response_code(400);
            echo json_encode([
                'error' => 'Los datos de los clientes no son válidos'
            ]);
            return;
        }

        try {
            // Verificar que el expediente exista y esté activo
            $expediente = $this->modeloExpediente->obtenerPorId($idExpediente);

            if (!$expediente) {
                http_response_code(404);
                echo json_encode([
                    'error' => 'El expediente no existe o está dado de baja'
                ]);
                return;
            }

            // Validar clientes y evitar duplicados
            $idsClientes = [];

            foreach ($datos['clientes'] as $cliente) {

                if (
                    !is_array($cliente) ||
                    !isset($cliente['idCliente']) ||
                    !filter_var($cliente['idCliente'], FILTER_VALIDATE_INT) ||
                    !isset($cliente['Demandante']) ||
                    !in_array((string) $cliente['Demandante'], ['0', '1'], true)
                ) {
                    http_response_code(400);
                    echo json_encode([
                        'error' => 'Cada cliente debe tener un ID válido y especificar si es demandante'
                    ]);
                    return;
                }

                $idCliente = (int) $cliente['idCliente'];

                if (in_array($idCliente, $idsClientes, true)) {
                    http_response_code(400);
                    echo json_encode([
                        'error' => 'No se puede relacionar dos veces al mismo cliente con un expediente'
                    ]);
                    return;
                }

                $idsClientes[] = $idCliente;

                // Verificar que el cliente exista y esté activo
                $clienteActivo = $this->modeloCliente->obtenerPorId($idCliente);

                if (!$clienteActivo) {
                    http_response_code(400);
                    echo json_encode([
                        'error' => 'Uno de los clientes seleccionados no existe o está dado de baja'
                    ]);
                    return;
                }
            }

            // Guardar las relaciones
            $this->modelo->guardarRelaciones(
                $idExpediente,
                $datos['clientes']
            );

            echo json_encode([
                'mensaje' => 'Clientes relacionados con el expediente correctamente'
            ]);

        } catch (PDOException $e) {
            http_response_code(500);
            echo json_encode([
                'error' => 'No se pudieron guardar las relaciones del expediente'
            ]);
        }
    }
}

?>
