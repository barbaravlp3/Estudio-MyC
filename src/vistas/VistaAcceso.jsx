
import { useState } from 'react';
import './VistaAcceso.css';

import { iniciarSesion } from '../api/autenticacionApi';
import { registrarUsuario } from '../api/registroApi';

function VistaAcceso({ onLogin }) {
    const [pantalla, setPantalla] = useState('inicio');

    const [datosLogin, setDatosLogin] = useState({
        Email: '',
        Contrasena: ''
    });

    const [datosRegistro, setDatosRegistro] = useState({
        Nombre: '',
        Apellido: '',
        Email: '',
        Contrasena: '',
        ConfirmarContrasena: '',
        Rol: 'ABOGADO'
    });

    const [mensaje, setMensaje] = useState('');
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(false);

    const manejarLogin = async (e) => {
        e.preventDefault();

        setError('');
        setMensaje('');
        setCargando(true);

        try {
            const respuesta = await iniciarSesion(datosLogin);
            onLogin(respuesta.datosUsuario);
        } catch (err) {
            setError(
                err.response?.data?.error ||
                'No se pudo iniciar sesión. Intentá nuevamente.'
            );
        } finally {
            setCargando(false);
        }
    };

    const manejarRegistro = async (e) => {
        e.preventDefault();

        setError('');
        setMensaje('');

        if (
            datosRegistro.Contrasena !==
            datosRegistro.ConfirmarContrasena
        ) {
            setError('Las contraseñas no coinciden.');
            return;
        }

        setCargando(true);

        try {
            const datos = {
                Nombre: datosRegistro.Nombre,
                Apellido: datosRegistro.Apellido,
                Email: datosRegistro.Email,
                Contrasena: datosRegistro.Contrasena,
                Rol: datosRegistro.Rol
            };

            const respuesta = await registrarUsuario(datos);

            setMensaje(respuesta.mensaje);
            setPantalla('login');

            setDatosLogin({
                Email: datosRegistro.Email,
                Contrasena: ''
            });

            setDatosRegistro({
                Nombre: '',
                Apellido: '',
                Email: '',
                Contrasena: '',
                ConfirmarContrasena: '',
                Rol: 'ABOGADO'
            });

        } catch (err) {
            setError(
                err.response?.data?.error ||
                'No se pudo completar el registro.'
            );
        } finally {
            setCargando(false);
        }
    };

    const volverInicio = () => {
        setPantalla('inicio');
        setError('');
        setMensaje('');
    };

    return (
        <div className="pantalla-acceso">

            <div className="tarjeta-acceso">

                <div className="acceso-marca">
                    <img
                        src="https://i.pinimg.com/1200x/e9/0f/e8/e90fe8c7080640fb6086b80530a1678c.jpg"
                        alt="Logo Estudio MYC"
                    />

                    <h1>ESTUDIO MYC</h1>
                    <p>SISTEMA DE GESTIÓN JURÍDICA</p>
                </div>

                {pantalla === 'inicio' && (
                    <div className="acceso-inicio">

                        <h2>Bienvenido</h2>

                        <p>
                            Ingresá al sistema para gestionar
                            la actividad del estudio jurídico.
                        </p>

                        <button
                            className="boton-acceso principal"
                            onClick={() => {
                                setPantalla('login');
                                setError('');
                                setMensaje('');
                            }}
                        >
                            Iniciar sesión
                        </button>

                        <button
                            className="boton-acceso secundario"
                            onClick={() => {
                                setPantalla('registro');
                                setError('');
                                setMensaje('');
                            }}
                        >
                            Registrarme
                        </button>

                    </div>
                )}

                {pantalla === 'login' && (
                    <div className="formulario-acceso">

                        <h2>Iniciar sesión</h2>

                        <p className="subtitulo-acceso">
                            Ingresá tus credenciales para continuar.
                        </p>

                        {mensaje && (
                            <div className="mensaje-acceso">
                                {mensaje}
                            </div>
                        )}

                        {error && (
                            <div className="error-acceso">
                                {error}
                            </div>
                        )}

                        <form onSubmit={manejarLogin}>

                            <label>Email</label>

                            <input
                                type="email"
                                value={datosLogin.Email}
                                onChange={(e) =>
                                    setDatosLogin({
                                        ...datosLogin,
                                        Email: e.target.value
                                    })
                                }
                                placeholder="Ingresá tu email"
                                required
                            />

                            <label>Contraseña</label>

                            <input
                                type="password"
                                value={datosLogin.Contrasena}
                                onChange={(e) =>
                                    setDatosLogin({
                                        ...datosLogin,
                                        Contrasena: e.target.value
                                    })
                                }
                                placeholder="Ingresá tu contraseña"
                                required
                            />

                            <button
                                type="submit"
                                className="boton-acceso principal"
                                disabled={cargando}
                            >
                                {cargando ? 'Ingresando...' : 'Ingresar'}
                            </button>

                        </form>

                        <button
                            className="enlace-acceso"
                            onClick={volverInicio}
                        >
                            Volver al inicio
                        </button>

                    </div>
                )}

                {pantalla === 'registro' && (
                    <div className="formulario-acceso formulario-registro">

                        <h2>Crear cuenta</h2>

                        <p className="subtitulo-acceso">
                            Completá tus datos para registrarte.
                        </p>

                        {error && (
                            <div className="error-acceso">
                                {error}
                            </div>
                        )}

                        <form onSubmit={manejarRegistro}>

                            <div className="campos-dobles">

                                <div>
                                    <label>Nombre</label>

                                    <input
                                        type="text"
                                        value={datosRegistro.Nombre}
                                        onChange={(e) =>
                                            setDatosRegistro({
                                                ...datosRegistro,
                                                Nombre: e.target.value
                                            })
                                        }
                                        placeholder="Nombre"
                                        required
                                    />
                                </div>

                                <div>
                                    <label>Apellido</label>

                                    <input
                                        type="text"
                                        value={datosRegistro.Apellido}
                                        onChange={(e) =>
                                            setDatosRegistro({
                                                ...datosRegistro,
                                                Apellido: e.target.value
                                            })
                                        }
                                        placeholder="Apellido"
                                        required
                                    />
                                </div>

                            </div>

                            <label>Email</label>

                            <input
                                type="email"
                                value={datosRegistro.Email}
                                onChange={(e) =>
                                    setDatosRegistro({
                                        ...datosRegistro,
                                        Email: e.target.value
                                    })
                                }
                                placeholder="correo@ejemplo.com"
                                required
                            />

                            <label>Contraseña</label>

                            <input
                                type="password"
                                minLength="8"
                                value={datosRegistro.Contrasena}
                                onChange={(e) =>
                                    setDatosRegistro({
                                        ...datosRegistro,
                                        Contrasena: e.target.value
                                    })
                                }
                                placeholder="Mínimo 8 caracteres"
                                required
                            />

                            <label>Confirmar contraseña</label>

                            <input
                                type="password"
                                value={datosRegistro.ConfirmarContrasena}
                                onChange={(e) =>
                                    setDatosRegistro({
                                        ...datosRegistro,
                                        ConfirmarContrasena: e.target.value
                                    })
                                }
                                placeholder="Repetí tu contraseña"
                                required
                            />

                            <label>Tipo de cuenta</label>

                            <select
                                value={datosRegistro.Rol}
                                onChange={(e) =>
                                    setDatosRegistro({
                                        ...datosRegistro,
                                        Rol: e.target.value
                                    })
                                }
                            >
                                <option value="ABOGADO">Abogado</option>
                                <option value="ADMINISTRADOR">Administrador</option>
                            </select>

                            <p className="aclaracion-rol">
                                Las cuentas de administrador requieren
                                aprobación antes de poder iniciar sesión.
                            </p>

                            <button
                                type="submit"
                                className="boton-acceso principal"
                                disabled={cargando}
                            >
                                {cargando ? 'Registrando...' : 'Crear cuenta'}
                            </button>

                        </form>

                        <button
                            className="enlace-acceso"
                            onClick={volverInicio}
                        >
                            Volver al inicio
                        </button>

                    </div>
                )}

                <div className="pie-acceso">
                    ESTUDIO MYC · GESTIÓN JURÍDICA
                </div>

            </div>

        </div>
    );
}

export default VistaAcceso;
