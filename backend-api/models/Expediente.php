
<?php

class Expediente
{
    private PDO $conexion;

    public function __construct(PDO $conexion)
    {
        $this->conexion = $conexion;
    }

    // GET: obtener todos los expedientes activos
    public function obtenerTodos()
    {
        $sql = "SELECT * FROM Expedientes
                WHERE FechaBaja IS NULL
                ORDER BY Id DESC";

        $consulta = $this->conexion->prepare($sql);
        $consulta->execute();

        return $consulta->fetchAll(PDO::FETCH_ASSOC);
    }

    // GET: obtener un expediente por ID
    public function obtenerPorId($id)
    {
        $sql = "SELECT * FROM Expedientes
                WHERE Id = :id
                AND FechaBaja IS NULL";

        $consulta = $this->conexion->prepare($sql);
        $consulta->bindValue(':id', $id, PDO::PARAM_INT);
        $consulta->execute();

        return $consulta->fetch(PDO::FETCH_ASSOC);
    }

    // POST: registrar un expediente
    public function crear($datos)
    {
        $sql = "INSERT INTO Expedientes (
            TipoExpediente,
            NroExpediente,
            Juzgado,
            Caratula,
            FechaInicio,
            TipoJuicio,
            Acargode,
            FechaFin,
            Estado,
            FechaBaja
        ) VALUES (
            :tipoExpediente,
            :nroExpediente,
            :juzgado,
            :caratula,
            :fechaInicio,
            :tipoJuicio,
            :acargode,
            :fechaFin,
            :estado,
            NULL
        )";

        $consulta = $this->conexion->prepare($sql);

        $consulta->execute([
            ':tipoExpediente' => $datos['TipoExpediente'],
            ':nroExpediente' => $datos['NroExpediente'],
            ':juzgado' => $datos['Juzgado'] ?: null,
            ':caratula' => $datos['Caratula'],
            ':fechaInicio' => $datos['FechaInicio'],
            ':tipoJuicio' => $datos['TipoJuicio'] ?? null,
            ':acargode' => $datos['Acargode'] ?? null,
            ':fechaFin' => $datos['FechaFin'] ?: null,
            ':estado' => $datos['Estado']
        ]);

        return $this->conexion->lastInsertId();
    }

    // PUT: modificar un expediente
    public function actualizar($id, $datos)
    {
        $sql = "UPDATE Expedientes SET
            TipoExpediente = :tipoExpediente,
            NroExpediente = :nroExpediente,
            Juzgado = :juzgado,
            Caratula = :caratula,
            FechaInicio = :fechaInicio,
            TipoJuicio = :tipoJuicio,
            Acargode = :acargode,
            FechaFin = :fechaFin,
            Estado = :estado
            WHERE Id = :id
            AND FechaBaja IS NULL";

        $consulta = $this->conexion->prepare($sql);

        return $consulta->execute([
            ':tipoExpediente' => $datos['TipoExpediente'],
            ':nroExpediente' => $datos['NroExpediente'],
            ':juzgado' => $datos['Juzgado'] ?: null,
            ':caratula' => $datos['Caratula'],
            ':fechaInicio' => $datos['FechaInicio'],
            ':tipoJuicio' => $datos['TipoJuicio'] ?? null,
            ':acargode' => $datos['Acargode'] ?? null,
            ':fechaFin' => $datos['FechaFin'] ?: null,
            ':estado' => $datos['Estado'],
            ':id' => $id
        ]);
    }

    // DELETE: dar de baja un expediente
    public function darDeBaja($id)
    {
        $sql = "UPDATE Expedientes
                SET FechaBaja = CURDATE()
                WHERE Id = :id
                AND FechaBaja IS NULL";

        $consulta = $this->conexion->prepare($sql);
        $consulta->bindValue(':id', $id, PDO::PARAM_INT);

        return $consulta->execute();
    }
}

?>
