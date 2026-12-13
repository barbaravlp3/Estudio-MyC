
<?php

class ClienteExpediente
{
    private PDO $conexion;

    public function __construct(PDO $conexion)
    {
        $this->conexion = $conexion;
    }

    // Obtener los clientes relacionados con un expediente
    public function obtenerPorExpediente($idExpediente)
    {
        $sql = "SELECT
                    c.Id,
                    c.TipoPersona,
                    c.TipoDni,
                    c.ApellidoRsocial,
                    c.Nombres,
                    c.Domicilio,
                    c.Telefono,
                    c.Email,
                    ce.Demandante
                FROM Cliente_Expediente ce
                INNER JOIN Clientes c
                    ON ce.idCliente = c.Id
                WHERE ce.idExpediente = :idExpediente
                ORDER BY c.ApellidoRsocial ASC";

        $consulta = $this->conexion->prepare($sql);

        $consulta->execute([
            ':idExpediente' => $idExpediente
        ]);

        return $consulta->fetchAll(PDO::FETCH_ASSOC);
    }

    // Guardar los clientes relacionados con un expediente
    public function guardarRelaciones($idExpediente, $clientes)
    {
        $this->conexion->beginTransaction();

        try {

            // Eliminar las relaciones anteriores del expediente
            $sqlEliminar = "DELETE FROM Cliente_Expediente
                            WHERE idExpediente = :idExpediente";

            $consultaEliminar = $this->conexion->prepare($sqlEliminar);

            $consultaEliminar->execute([
                ':idExpediente' => $idExpediente
            ]);

            // Preparar la inserción de las nuevas relaciones
            $sqlInsertar = "INSERT INTO Cliente_Expediente (
                                idCliente,
                                idExpediente,
                                Demandante
                            ) VALUES (
                                :idCliente,
                                :idExpediente,
                                :demandante
                            )";

            $consultaInsertar = $this->conexion->prepare($sqlInsertar);

            foreach ($clientes as $cliente) {

                $consultaInsertar->execute([
                    ':idCliente' => $cliente['idCliente'],
                    ':idExpediente' => $idExpediente,
                    ':demandante' => $cliente['Demandante']
                ]);
            }

            // Confirmar todas las operaciones
            $this->conexion->commit();

            return true;

        } catch (Exception $e) {

            // Revertir todo si ocurre un error
            if ($this->conexion->inTransaction()) {
                $this->conexion->rollBack();
            }

            throw $e;
        }
    }
}

?>
