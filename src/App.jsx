
import { useEffect, useState } from 'react';
import './App.css';

import VistaAcceso from './vistas/VistaAcceso';
import VistaClientes from './vistas/VistaClientes';
import VistaJuzgados from './vistas/VistaJuzgados';
import VistaExpedientes from './vistas/VistaExpedientes';
import VistaGestionUsuarios from './vistas/VistaGestionUsuarios';

import {
    obtenerUsuarioActual,
    cerrarSesion
} from './api/autenticacionApi';

import { obtenerUsuarios } from './api/gestionUsuariosApi';

function App() {
    const [usuario, setUsuario] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [seccionActiva, setSeccionActiva] = useState('expedientes');
    const [solicitudesPendientes, setSolicitudesPendientes] = useState(0);

    // Consultar solicitudes pendientes
    const cargarSolicitudesPendientes = async () => {
        try {
            const respuesta = await obtenerUsuarios();

            const pendientes = (respuesta.usuarios || []).filter(
                item =>
                    item.Rol === 'ADMINISTRADOR' &&
                    Number(item.Estado) === 2
            ).length;

            setSolicitudesPendientes(pendientes);
        } catch (error) {
            console.error('Error al consultar solicitudes:', error);
        }
    };

    // Comprobar sesión al abrir la aplicación
    useEffect(() => {
        const comprobarSesion = async () => {
            try {
                const respuesta = await obtenerUsuarioActual();
                const datosUsuario = respuesta.datosUsuario;

                setUsuario(datosUsuario);

                setSeccionActiva(
                    datosUsuario.Rol === 'ADMINISTRADOR'
                        ? 'clientes'
                        : 'expedientes'
                );

                if (datosUsuario.Rol === 'ADMINISTRADOR') {
                    await cargarSolicitudesPendientes();
                }

            } catch (error) {
                setUsuario(null);
            } finally {
                setCargando(false);
            }
        };

        comprobarSesion();
    }, []);

    // Menú administrador
    const menuAdministrador = [
        {
            id: 'usuarios',
            icono: '♙',
            titulo: 'Usuarios',
            detalle: 'Gestión de cuentas'
        },
        {
            id: 'clientes',
            icono: '♙',
            titulo: 'Clientes',
            detalle: 'Personas físicas y jurídicas'
        },
        {
            id: 'expedientes',
            icono: '▤',
            titulo: 'Expedientes',
            detalle: 'Gestión de causas'
        },
        {
            id: 'juzgados',
            icono: '⚖',
            titulo: 'Juzgados',
            detalle: 'Organismos judiciales'
        }
    ];

    const menuAbogado = [
        {
            id: 'expedientes',
            icono: '▤',
            titulo: 'Expedientes',
            detalle: 'Gestión de causas'
        }
    ];

    const menu = usuario?.Rol === 'ADMINISTRADOR'
        ? menuAdministrador
        : menuAbogado;

    const seccionActual = menu.find(
        item => item.id === seccionActiva
    );

    // Iniciar sesión
    const manejarLogin = async (datosUsuario) => {
        setUsuario(datosUsuario);

        setSeccionActiva(
            datosUsuario.Rol === 'ADMINISTRADOR'
                ? 'clientes'
                : 'expedientes'
        );

        if (datosUsuario.Rol === 'ADMINISTRADOR') {
            await cargarSolicitudesPendientes();
        } else {
            setSolicitudesPendientes(0);
        }
    };

    // Cerrar sesión
    const manejarLogout = async () => {
        try {
            await cerrarSesion();
        } catch (error) {
            console.error('Error al cerrar sesión:', error);
        } finally {
            setUsuario(null);
            setSolicitudesPendientes(0);
            setSeccionActiva('expedientes');
        }
    };

    // Cargando
    if (cargando) {
        return (
            <div className="pantalla-cargando">
                <p>Verificando sesión...</p>
            </div>
        );
    }

    if (!usuario) {
        return <VistaAcceso onLogin={manejarLogin} />;
    }

    // Mostrar sección
    const renderizarSeccion = () => {
        switch (seccionActiva) {
            case 'usuarios':
                return usuario.Rol === 'ADMINISTRADOR'
                    ? (
                        <VistaGestionUsuarios
                            onSolicitudesActualizadas={cargarSolicitudesPendientes}
                        />
                    )
                    : <VistaExpedientes />;

            case 'clientes':
                return usuario.Rol === 'ADMINISTRADOR'
                    ? <VistaClientes />
                    : <VistaExpedientes />;

            case 'juzgados':
                return usuario.Rol === 'ADMINISTRADOR'
                    ? <VistaJuzgados />
                    : <VistaExpedientes />;

            case 'expedientes':
                return <VistaExpedientes />;

            default:
                return <VistaExpedientes />;
        }
    };

    return (
        <div className="aplicacion">

            <aside className="barra-lateral">

                <div className="marca-estudio">
                    <img
                        className="marca-icono"
                        src="https://i.pinimg.com/1200x/e9/0f/e8/e90fe8c7080640fb6086b80530a1678c.jpg"
                        alt="Logo del Estudio MYC"
                    />

                    <div>
                        <h2>ESTUDIO MYC</h2>
                        <span>GESTIÓN JURÍDICA</span>
                    </div>
                </div>

                <div className="separador-menu"></div>

                <p className="titulo-menu">MENÚ PRINCIPAL</p>

                <nav className="menu-lateral">
                    {menu.map(item => (
                        <button
                            key={item.id}
                            className={
                                seccionActiva === item.id
                                    ? 'opcion-menu activa'
                                    : 'opcion-menu'
                            }
                            onClick={() => setSeccionActiva(item.id)}
                        >
                            <span className="icono-menu">
                                {item.icono}
                            </span>

                            <span className="texto-menu">
                                <strong>{item.titulo}</strong>
                                <small>{item.detalle}</small>
                            </span>

                            {item.id === 'usuarios' &&
                                solicitudesPendientes > 0 && (
                                    <span className="contador-solicitudes">
                                        {solicitudesPendientes}
                                    </span>
                                )}
                        </button>
                    ))}
                </nav>

            </aside>

            <div className="zona-principal">

                <header className="encabezado-superior">

                    <div>
                        <p className="ruta-encabezado">
                            ESTUDIO MYC / GESTIÓN
                        </p>

                        <h1>{seccionActual?.titulo}</h1>
                    </div>

                    <div className="usuario-encabezado">

                        {usuario.Rol === 'ADMINISTRADOR' &&
                            solicitudesPendientes > 0 && (
                                <button
                                    className="alerta-solicitudes"
                                    onClick={() => setSeccionActiva('usuarios')}
                                >
                                    <span>🔔</span>
                                    {solicitudesPendientes === 1
                                        ? '1 solicitud pendiente'
                                        : `${solicitudesPendientes} solicitudes pendientes`}
                                </button>
                            )}

                        <div className="avatar-usuario">
                            {usuario.Nombre?.charAt(0).toUpperCase()}
                        </div>

                        <div className="datos-usuario-encabezado">
                            <strong>
                                {usuario.Nombre} {usuario.Apellido}
                            </strong>

                            <small>{usuario.Rol}</small>
                        </div>

                        <button
                            className="boton-cerrar-sesion"
                            onClick={manejarLogout}
                        >
                            Cerrar sesión
                        </button>

                    </div>

                </header>

                <main className="contenido-principal">
                    {renderizarSeccion()}
                </main>

                <footer className="pie-principal">
                    Estudio MYC · Sistema de gestión jurídica
                </footer>

            </div>

        </div>
    );
}

export default App;