
<?php

class Juzgado
{
    private PDO $conexion;

    public function __construct(PDO $conexion)
    {
        $this->conexion = $conexion;
    }

    // GET: obtener todos los juzgados
    public function obtenerTodos()
    {
        $sql = "SELECT * FROM juzgado ORDER BY NroJuzgado ASC";

        $consulta = $this->conexion->prepare($sql);
        $consulta->execute();

        return $consulta->fetchAll(PDO::FETCH_ASSOC);
    }

    // GET: obtener un juzgado por ID
    public function obtenerPorId($id)
    {
        $sql = "SELECT * FROM juzgado WHERE Id = :id";

        $consulta = $this->conexion->prepare($sql);
        $consulta->bindValue(':id', $id, PDO::PARAM_INT);
        $consulta->execute();

        return $consulta->fetch(PDO::FETCH_ASSOC);
    }

    // POST: registrar un juzgado
    public function crear($datos)
    {
        $sql = "INSERT INTO juzgado (
            NroJuzgado,
            NombreJuzgado,
            Jueztram,
            Secretario,
            Telefono
        ) VALUES (
            :nroJuzgado,
            :nombreJuzgado,
            :jueztram,
            :secretario,
            :telefono
        )";

        $consulta = $this->conexion->prepare($sql);

        $consulta->execute([
            ':nroJuzgado' => $datos['NroJuzgado'],
            ':nombreJuzgado' => $datos['NombreJuzgado'],
            ':jueztram' => $datos['Jueztram'],
            ':secretario' => $datos['Secretario'],
            ':telefono' => $datos['Telefono']
        ]);

        return $this->conexion->lastInsertId();
    }

    // PUT: modificar un juzgado
    public function actualizar($id, $datos)
    {
        $sql = "UPDATE juzgado SET
            NroJuzgado = :nroJuzgado,
            NombreJuzgado = :nombreJuzgado,
            Jueztram = :jueztram,
            Secretario = :secretario,
            Telefono = :telefono
            WHERE Id = :id";

        $consulta = $this->conexion->prepare($sql);

        return $consulta->execute([
            ':nroJuzgado' => $datos['NroJuzgado'],
            ':nombreJuzgado' => $datos['NombreJuzgado'],
            ':jueztram' => $datos['Jueztram'],
            ':secretario' => $datos['Secretario'],
            ':telefono' => $datos['Telefono'],
            ':id' => $id
        ]);
    }

    // DELETE: eliminar un juzgado
    public function eliminar($id)
    {
        $sql = "DELETE FROM juzgado WHERE Id = :id";

        $consulta = $this->conexion->prepare($sql);
        $consulta->bindValue(':id', $id, PDO::PARAM_INT);

        return $consulta->execute();
    }
}

?>
