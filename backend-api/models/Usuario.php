
<?php

class Usuario
{
    private PDO $conexion;

    public function __construct(PDO $conexion)
    {
        $this->conexion = $conexion;
    }

    // Buscar un usuario por su email
    public function obtenerPorEmail(string $email)
    {
        $sql = "SELECT
                    IdUsuario,
                    Nombre,
                    Apellido,
                    Email,
                    Contrasena,
                    Rol,
                    Estado
                FROM Usuarios
                WHERE Email = :email
                LIMIT 1";

        $consulta = $this->conexion->prepare($sql);
        $consulta->bindParam(':email', $email);
        $consulta->execute();

        return $consulta->fetch(PDO::FETCH_ASSOC);
    }

    // Registrar un nuevo usuario
    public function crear(array $datos)
    {
        $sql = "INSERT INTO Usuarios
                (Nombre, Apellido, Email, Contrasena, Rol, Estado)
                VALUES
                (:nombre, :apellido, :email, :contrasena, :rol, :estado)";

        $consulta = $this->conexion->prepare($sql);

        return $consulta->execute([
            ':nombre' => $datos['Nombre'],
            ':apellido' => $datos['Apellido'],
            ':email' => $datos['Email'],
            ':contrasena' => $datos['Contrasena'],
            ':rol' => $datos['Rol'],
            ':estado' => $datos['Estado']
        ]);
    }

    // Listar todos los usuarios
    public function obtenerTodos()
    {
        $sql = "SELECT
                    IdUsuario,
                    Nombre,
                    Apellido,
                    Email,
                    Rol,
                    Estado,
                    FechaAlta
                FROM Usuarios
                ORDER BY FechaAlta DESC";

        $consulta = $this->conexion->prepare($sql);
        $consulta->execute();

        return $consulta->fetchAll(PDO::FETCH_ASSOC);
    }

    // Cambiar el estado de un usuario
    public function actualizarEstado(int $idUsuario, int $estado)
    {
        $sql = "UPDATE Usuarios
                SET Estado = :estado
                WHERE IdUsuario = :idUsuario";

        $consulta = $this->conexion->prepare($sql);

        return $consulta->execute([
            ':estado' => $estado,
            ':idUsuario' => $idUsuario
        ]);
    }
}

?>
