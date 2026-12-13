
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
