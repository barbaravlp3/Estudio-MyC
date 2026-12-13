
CREATE DATABASE IF NOT EXISTS MYC
CHARACTER SET utf8mb4
COLLATE utf8mb4_general_ci;

USE MYC;

-- =====================================
-- TABLA: Juzgado
-- =====================================

CREATE TABLE Juzgado (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    NroJuzgado INT NOT NULL UNIQUE,
    NombreJuzgado VARCHAR(150) NOT NULL,
    Jueztram VARCHAR(150),
    Secretario VARCHAR(150),
    Telefono VARCHAR(30)
) ENGINE=InnoDB;

-- =====================================
-- TABLA: Clientes
-- =====================================

CREATE TABLE Clientes (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    TipoPersona TINYINT NOT NULL,
    TipoDni VARCHAR(50) NOT NULL,
    ApellidoRsocial VARCHAR(150) NOT NULL,
    Nombres VARCHAR(150),
    Domicilio VARCHAR(200),
    Telefono VARCHAR(30),
    Email VARCHAR(150),
    Localidad VARCHAR(100),
    Cpostal VARCHAR(15),
    Fnacimiento DATE,
    Falta DATE NOT NULL,
    Fbaja DATE
) ENGINE=InnoDB;

-- =====================================
-- TABLA: Expedientes
-- =====================================

CREATE TABLE Expedientes (
    Id INT AUTO_INCREMENT PRIMARY KEY,
    TipoExpediente CHAR(1) NOT NULL,
    NroExpediente VARCHAR(50),
    Juzgado INT,
    Caratula VARCHAR(250) NOT NULL,
    FechaInicio DATE NOT NULL,
    TipoJuicio VARCHAR(100),
    Acargode VARCHAR(150),
    FechaFin DATE,
    Estado VARCHAR(50) NOT NULL,
    FechaBaja DATE,

    CONSTRAINT fk_expediente_juzgado
    FOREIGN KEY (Juzgado)
    REFERENCES Juzgado(NroJuzgado)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT chk_tipo_expediente
    CHECK (TipoExpediente IN ('J', 'E'))
) ENGINE=InnoDB;

-- =====================================
-- TABLA: Cliente_Expediente
-- =====================================

CREATE TABLE Cliente_Expediente (
    idCliente INT NOT NULL,
    idExpediente INT NOT NULL,
    Demandante TINYINT(1) NOT NULL,

    PRIMARY KEY (idCliente, idExpediente),

    CONSTRAINT fk_cliente_expediente_cliente
    FOREIGN KEY (idCliente)
    REFERENCES Clientes(Id)
    ON UPDATE CASCADE
    ON DELETE CASCADE,

    CONSTRAINT fk_cliente_expediente_expediente
    FOREIGN KEY (idExpediente)
    REFERENCES Expedientes(Id)
    ON UPDATE CASCADE
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- =====================================
-- TABLA: Usuarios
-- Incluye los seis registros exportados desde la base MYC original.
-- =====================================

-- Estructura de tabla para la tabla `usuarios`
--

CREATE TABLE `usuarios` (
  `IdUsuario` int NOT NULL,
  `Nombre` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `Apellido` varchar(100) COLLATE utf8mb4_general_ci NOT NULL,
  `Email` varchar(150) COLLATE utf8mb4_general_ci NOT NULL,
  `Contrasena` varchar(255) COLLATE utf8mb4_general_ci NOT NULL,
  `Rol` enum('ADMINISTRADOR','ABOGADO') COLLATE utf8mb4_general_ci NOT NULL,
  `Estado` tinyint(1) NOT NULL DEFAULT '1',
  `FechaAlta` timestamp NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Volcado de datos para la tabla `usuarios`
--

INSERT INTO `usuarios` (`IdUsuario`, `Nombre`, `Apellido`, `Email`, `Contrasena`, `Rol`, `Estado`, `FechaAlta`) VALUES
(1, 'Barbara', 'Volpe', 'admin.myc@gmail.com', '$2y$10$juVf5iwN16jpyfRwRpz7y.k717wesOu0ryc4P6mu6f4BdURpHrR/6', 'ADMINISTRADOR', 1, '2026-12-07 02:51:33'),
(2, 'Luis', 'Gallardo', 'luis.abogado@gmail.com', '$2y$10$YhwDSvxbz6uaFjR.4KFtZOWRH6GwGJKGkL/7.SWuBddzI0T1icU..', 'ABOGADO', 1, '2026-12-07 03:52:09'),
(3, 'Julio', 'Rodriguez', 'julio2018@gmail.com', '$2y$10$5sC5VUZzwUD8hgXLKYAy.ubJils.csN6eocrW51eDqgP7bRQjiLny', 'ADMINISTRADOR', 0, '2026-12-07 04:01:02'),
(4, 'Julian', 'Alvarez', 'juli2019@gmail.com', '$2y$10$m04uNrLErVspptuWw3MYeOjM8vBe0BkBiAYp0KWncNq9e4xzp1Hxi', 'ADMINISTRADOR', 0, '2026-12-09 01:59:58'),
(5, 'Enzo', 'Fernandez', 'enzofer10@gmail.com', '$2y$10$shrxCz7JHFUUSI4P3NZMUumk4anrqHmyihXG0vwgyu4J0wdsZoukW', 'ADMINISTRADOR', 1, '2026-12-09 02:09:39'),
(6, 'Licha', 'Martinez', 'ellicha2020@gmail.com', '$2y$10$uQdeaB3F/rWyn/737HwPDO9PYWJNPSa1dN9itsyK7D9fuD1rF8JWG', 'ADMINISTRADOR', 2, '2026-12-09 02:12:06');

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  ADD PRIMARY KEY (`IdUsuario`),
  ADD UNIQUE KEY `Email` (`Email`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `usuarios`
--
ALTER TABLE `usuarios`
  MODIFY `IdUsuario` int NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;
COMMIT;
