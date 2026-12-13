
<?php

class Cliente
{
    private PDO $conexion;

    public function __construct(PDO $conexion)
    {
        $this->conexion = $conexion;
    }

    // Obtener todos los clientes activos
    public function obtenerTodos()
    {
        $sql = "SELECT *
                FROM Clientes
                WHERE Fbaja IS NULL
                ORDER BY ApellidoRsocial ASC";

        $consulta = $this->conexion->prepare($sql);
        $consulta->execute();

        return $consulta->fetchAll(PDO::FETCH_ASSOC);
    }

    // Obtener un cliente por su ID
    public function obtenerPorId($id)
    {
        $sql = "SELECT *
                FROM Clientes
                WHERE Id = :id AND Fbaja IS NULL";

        $consulta = $this->conexion->prepare($sql);
        $consulta->bindValue(':id', $id, PDO::PARAM_INT);
        $consulta->execute();

        return $consulta->fetch(PDO::FETCH_ASSOC);
    }

    // Registrar un cliente
    public function crear($datos)
    {
        $sql = "INSERT INTO Clientes (
                    TipoPersona,
                    TipoDni,
                    ApellidoRsocial,
                    Nombres,
                    Domicilio,
                    Telefono,
                    Email,
                    Localidad,
                    Cpostal,
                    Fnacimiento,
                    Falta
                ) VALUES (
                    :tipoPersona,
                    :tipoDni,
                    :apellidoRsocial,
                    :nombres,
                    :domicilio,
                    :telefono,
                    :email,
                    :localidad,
                    :cpostal,
                    :fnacimiento,
                    CURDATE()
                )";

        $consulta = $this->conexion->prepare($sql);

        $consulta->execute([
            ':tipoPersona' => $datos['TipoPersona'],
            ':tipoDni' => $datos['TipoDni'],
            ':apellidoRsocial' => $datos['ApellidoRsocial'],
            ':nombres' => $datos['Nombres'] ?? null,
            ':domicilio' => $datos['Domicilio'] ?? null,
            ':telefono' => $datos['Telefono'] ?? null,
            ':email' => $datos['Email'] ?? null,
            ':localidad' => $datos['Localidad'] ?? null,
            ':cpostal' => $datos['Cpostal'] ?? null,
            ':fnacimiento' => $datos['Fnacimiento'] ?: null
        ]);

        return $this->conexion->lastInsertId();
    }

    // Modificar un cliente
    public function actualizar($id, $datos)
    {
        $sql = "UPDATE Clientes SET
                    TipoPersona = :tipoPersona,
                    TipoDni = :tipoDni,
                    ApellidoRsocial = :apellidoRsocial,
                    Nombres = :nombres,
                    Domicilio = :domicilio,
                    Telefono = :telefono,
                    Email = :email,
                    Localidad = :localidad,
                    Cpostal = :cpostal,
                    Fnacimiento = :fnacimiento
                WHERE Id = :id AND Fbaja IS NULL";

        $consulta = $this->conexion->prepare($sql);

        return $consulta->execute([
            ':tipoPersona' => $datos['TipoPersona'],
            ':tipoDni' => $datos['TipoDni'],
            ':apellidoRsocial' => $datos['ApellidoRsocial'],
            ':nombres' => $datos['Nombres'] ?? null,
            ':domicilio' => $datos['Domicilio'] ?? null,
            ':telefono' => $datos['Telefono'] ?? null,
            ':email' => $datos['Email'] ?? null,
            ':localidad' => $datos['Localidad'] ?? null,
            ':cpostal' => $datos['Cpostal'] ?? null,
            ':fnacimiento' => $datos['Fnacimiento'] ?: null,
            ':id' => $id
        ]);
    }

    // Dar de baja a un cliente
    public function darDeBaja($id)
    {
        $sql = "UPDATE Clientes
                SET Fbaja = CURDATE()
                WHERE Id = :id AND Fbaja IS NULL";

        $consulta = $this->conexion->prepare($sql);
        $consulta->bindValue(':id', $id, PDO::PARAM_INT);

        return $consulta->execute();
    }
}

?>
