
import { useEffect, useState } from 'react';
import './VistaGestionUsuarios.css';

import {
    obtenerUsuarios,
    resolverSolicitud,
    cambiarEstadoCuenta
} from '../api/gestionUsuariosApi';

function VistaGestionUsuarios() {
    const [usuarios, setUsuarios] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');
    const [procesando, setProcesando] = useState(null);

    const cargarUsuarios = async () => {
        setCargando(true);
        setError('');

        try {
            const respuesta = await obtenerUsuarios();
            setUsuarios(respuesta.usuarios || []);
        } catch (err) {
            setError(
                err.response?.data?.mensaje ||
                err.response?.data?.error ||
                'No se pudieron cargar los usuarios.'
            );
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarUsuarios();
    }, []);

    // Aprobar o rechazar solicitudes de administrador
    const manejarSolicitud = async (idUsuario, accion) => {
        const confirmacion = window.confirm(
            accion === 'aprobar'
                ? '¿Querés aprobar esta solicitud de administrador?'
                : '¿Querés rechazar esta solicitud?'
        );

        if (!confirmacion) return;

        setProcesando(idUsuario);
        setError('');

        try {
            await resolverSolicitud(idUsuario, accion);
            await cargarUsuarios();
        } catch (err) {
            setError(
                err.response?.data?.mensaje ||
                err.response?.data?.error ||
                'No se pudo resolver la solicitud.'
            );
        } finally {
            setProcesando(null);
        }
    };

    // Dar de baja o reactivar cuentas
    const manejarCambioEstado = async (idUsuario, accion) => {
        const confirmacion = window.confirm(
            accion === 'dar_baja'
                ? '¿Estás seguro de que querés dar de baja esta cuenta?'
                : '¿Querés reactivar esta cuenta?'
        );

        if (!confirmacion) return;

        setProcesando(idUsuario);
        setError('');

        try {
            await cambiarEstadoCuenta(idUsuario, accion);
            await cargarUsuarios();
        } catch (err) {
            setError(
                err.response?.data?.mensaje ||
                err.response?.data?.error ||
                'No se pudo modificar el estado de la cuenta.'
            );
        } finally {
            setProcesando(null);
        }
    };

    const obtenerEstado = (estado) => {
        switch (Number(estado)) {
            case 0:
                return 'Dado de baja';
            case 1:
                return 'Activo';
            case 2:
                return 'Pendiente';
            case 3:
                return 'Rechazado';
            default:
                return 'Desconocido';
        }
    };

    return (
        <div className="contenedor-gestion-usuarios">

            <div className="encabezado-usuarios">
                <div>
                    <h2>Gestión de usuarios</h2>
                    <p>
                        Administrá las cuentas y las solicitudes
                        de acceso al sistema.
                    </p>
                </div>

                <button
                    className="boton-actualizar-usuarios"
                    onClick={cargarUsuarios}
                    disabled={cargando || procesando !== null}
                >
                    Actualizar
                </button>
            </div>

            {error && (
                <div className="error-usuarios">
                    {error}
                </div>
            )}

            <div className="resumen-usuarios">

                <div className="tarjeta-resumen-usuarios">
                    <span>Total de usuarios</span>
                    <strong>{usuarios.length}</strong>
                </div>

                <div className="tarjeta-resumen-usuarios">
                    <span>Solicitudes pendientes</span>
                    <strong>
                        {usuarios.filter(
                            usuario =>
                                usuario.Rol === 'ADMINISTRADOR' &&
                                Number(usuario.Estado) === 2
                        ).length}
                    </strong>
                </div>

                <div className="tarjeta-resumen-usuarios">
                    <span>Cuentas activas</span>
                    <strong>
                        {usuarios.filter(
                            usuario => Number(usuario.Estado) === 1
                        ).length}
                    </strong>
                </div>

            </div>

            <div className="tabla-usuarios-contenedor">

                <div className="titulo-tabla-usuarios">
                    <h3>Usuarios registrados</h3>
                </div>

                {cargando ? (
                    <p className="estado-tabla-usuarios">
                        Cargando usuarios...
                    </p>
                ) : usuarios.length === 0 ? (
                    <p className="estado-tabla-usuarios">
                        Todavía no hay usuarios registrados.
                    </p>
                ) : (
                    <div className="tabla-usuarios-scroll">

                        <table className="tabla-gestion-usuarios">

                            <thead>
                                <tr>
                                    <th>Nombre</th>
                                    <th>Email</th>
                                    <th>Rol</th>
                                    <th>Estado</th>
                                    <th>Fecha de alta</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>

                            <tbody>
                                {usuarios.map(usuario => {
                                    const estado = Number(usuario.Estado);
                                    const estaProcesando =
                                        procesando === Number(usuario.IdUsuario);

                                    return (
                                        <tr key={usuario.IdUsuario}>

                                            <td>
                                                {usuario.Nombre} {usuario.Apellido}
                                            </td>

                                            <td>{usuario.Email}</td>

                                            <td>{usuario.Rol}</td>

                                            <td>
                                                <span className={
                                                    `estado-usuario estado-${estado}`
                                                }>
                                                    {obtenerEstado(estado)}
                                                </span>
                                            </td>

                                            <td>
                                                {usuario.FechaAlta
                                                    ? new Date(
                                                        usuario.FechaAlta
                                                    ).toLocaleDateString('es-AR')
                                                    : '-'}
                                            </td>

                                            <td>
                                                <div className="acciones-usuarios">

                                                    {usuario.Rol === 'ADMINISTRADOR' &&
                                                    estado === 2 ? (
                                                        <>
                                                            <button
                                                                className="boton-aprobar"
                                                                onClick={() =>
                                                                    manejarSolicitud(
                                                                        usuario.IdUsuario,
                                                                        'aprobar'
                                                                    )
                                                                }
                                                                disabled={procesando !== null}
                                                            >
                                                                {estaProcesando
                                                                    ? 'Procesando...'
                                                                    : 'Aprobar'}
                                                            </button>

                                                            <button
                                                                className="boton-rechazar"
                                                                onClick={() =>
                                                                    manejarSolicitud(
                                                                        usuario.IdUsuario,
                                                                        'rechazar'
                                                                    )
                                                                }
                                                                disabled={procesando !== null}
                                                            >
                                                                Rechazar
                                                            </button>
                                                        </>
                                                    ) : estado === 1 ? (
                                                        <button
                                                            className="boton-baja-usuario"
                                                            onClick={() =>
                                                                manejarCambioEstado(
                                                                    usuario.IdUsuario,
                                                                    'dar_baja'
                                                                )
                                                            }
                                                            disabled={procesando !== null}
                                                        >
                                                            {estaProcesando
                                                                ? 'Procesando...'
                                                                : 'Dar de baja'}
                                                        </button>
                                                    ) : estado === 0 ? (
                                                        <button
                                                            className="boton-reactivar-usuario"
                                                            onClick={() =>
                                                                manejarCambioEstado(
                                                                    usuario.IdUsuario,
                                                                    'reactivar'
                                                                )
                                                            }
                                                            disabled={procesando !== null}
                                                        >
                                                            {estaProcesando
                                                                ? 'Procesando...'
                                                                : 'Reactivar'}
                                                        </button>
                                                    ) : (
                                                        <span className="sin-acciones-usuario">
                                                            Sin acciones
                                                        </span>
                                                    )}

                                                </div>
                                            </td>

                                        </tr>
                                    );
                                })}
                            </tbody>

                        </table>

                    </div>
                )}

            </div>

        </div>
    );
}

export default VistaGestionUsuarios;
