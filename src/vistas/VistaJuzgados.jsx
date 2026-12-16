
import { useEffect, useState } from 'react';
import './VistaJuzgados.css';

import {
    obtenerJuzgados,
    crearJuzgado,
    actualizarJuzgado,
    eliminarJuzgado
} from '../api/juzgadosApi';

function VistaJuzgados() {
    const formularioInicial = {
        NroJuzgado: '',
        NombreJuzgado: '',
        Jueztram: '',
        Secretario: '',
        Telefono: ''
    };

    const [juzgados, setJuzgados] = useState([]);
    const [formulario, setFormulario] = useState(formularioInicial);
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(true);
    const [idEditando, setIdEditando] = useState(null);

    const cargarJuzgados = async () => {
        try {
            const datos = await obtenerJuzgados();
            setJuzgados(Array.isArray(datos) ? datos : []);
        } catch (error) {
            console.error(error);
            setMensaje(
                error.response?.data?.mensaje ||
                error.response?.data?.error ||
                'Error al cargar los juzgados'
            );
        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarJuzgados();
    }, []);

    const manejarCambio = (e) => {
        const { name, value } = e.target;

        setFormulario(previo => ({
            ...previo,
            [name]: value
        }));
    };

    const cancelarEdicion = () => {
        setIdEditando(null);
        setFormulario(formularioInicial);
        setMensaje('');
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setMensaje('');

        try {
            if (idEditando !== null) {
                await actualizarJuzgado(idEditando, formulario);
                setMensaje('Juzgado modificado correctamente');
            } else {
                await crearJuzgado(formulario);
                setMensaje('Juzgado registrado correctamente');
            }

            setIdEditando(null);
            setFormulario(formularioInicial);
            await cargarJuzgados();

        } catch (error) {
            console.error(error);
            setMensaje(
                error.response?.data?.mensaje ||
                error.response?.data?.error ||
                'No se pudo guardar el juzgado'
            );
        }
    };

    const iniciarEdicion = (juzgado) => {
        setIdEditando(juzgado.Id);

        setFormulario({
            NroJuzgado: juzgado.NroJuzgado || '',
            NombreJuzgado: juzgado.NombreJuzgado || '',
            Jueztram: juzgado.Jueztram || '',
            Secretario: juzgado.Secretario || '',
            Telefono: juzgado.Telefono || ''
        });

        setMensaje('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const manejarEliminacion = async (id) => {
        const confirmar = window.confirm(
            '¿Estás seguro de que deseas eliminar este juzgado? Esta acción no se puede deshacer.'
        );

        if (!confirmar) return;

        try {
            await eliminarJuzgado(id);

            if (Number(idEditando) === Number(id)) {
                setIdEditando(null);
                setFormulario(formularioInicial);
            }

            setMensaje('Juzgado eliminado correctamente');
            await cargarJuzgados();

        } catch (error) {
            console.error(error);
            setMensaje(
                error.response?.data?.mensaje ||
                error.response?.data?.error ||
                'No se pudo eliminar el juzgado'
            );
        }
    };

    return (
        <main className="contenedor-juzgados">

            <header className="encabezado-juzgados">
                <span>ESTUDIO MYC / GESTIÓN</span>
                <h1>Gestión de Juzgados</h1>
            </header>

            <section className="panel-juzgados">

                <div className="titulo-panel-juzgados">
                    <h2>
                        {idEditando !== null
                            ? 'Modificar juzgado'
                            : 'Registrar juzgado'}
                    </h2>

                    <p>Completá los datos del organismo judicial.</p>
                </div>

                <form
                    className="formulario-juzgados"
                    onSubmit={manejarEnvio}
                >

                    <div className="campo-juzgado">
                        <label htmlFor="NroJuzgado">
                            Número de juzgado
                        </label>
                        <input
                            id="NroJuzgado"
                            type="text"
                            name="NroJuzgado"
                            value={formulario.NroJuzgado}
                            onChange={manejarCambio}
                            required
                        />
                    </div>

                    <div className="campo-juzgado">
                        <label htmlFor="NombreJuzgado">
                            Nombre del juzgado
                        </label>
                        <input
                            id="NombreJuzgado"
                            type="text"
                            name="NombreJuzgado"
                            value={formulario.NombreJuzgado}
                            onChange={manejarCambio}
                            required
                        />
                    </div>

                    <div className="campo-juzgado">
                        <label htmlFor="Jueztram">
                            Juez de trámite
                        </label>
                        <input
                            id="Jueztram"
                            type="text"
                            name="Jueztram"
                            value={formulario.Jueztram}
                            onChange={manejarCambio}
                        />
                    </div>

                    <div className="campo-juzgado">
                        <label htmlFor="Secretario">
                            Secretario
                        </label>
                        <input
                            id="Secretario"
                            type="text"
                            name="Secretario"
                            value={formulario.Secretario}
                            onChange={manejarCambio}
                        />
                    </div>

                    <div className="campo-juzgado">
                        <label htmlFor="Telefono">
                            Teléfono
                        </label>
                        <input
                            id="Telefono"
                            type="tel"
                            name="Telefono"
                            value={formulario.Telefono}
                            onChange={manejarCambio}
                        />
                    </div>

                    <div className="acciones-formulario-juzgados">
                        <button
                            type="submit"
                            className="boton-principal-juzgados"
                        >
                            {idEditando !== null
                                ? 'Guardar cambios'
                                : 'Registrar juzgado'}
                        </button>

                        {idEditando !== null && (
                            <button
                                type="button"
                                className="boton-cancelar-juzgados"
                                onClick={cancelarEdicion}
                            >
                                Cancelar
                            </button>
                        )}
                    </div>

                </form>

                {mensaje && (
                    <p className="mensaje-juzgados">
                        {mensaje}
                    </p>
                )}

            </section>

            <section className="panel-juzgados listado-panel-juzgados">

                <div className="titulo-panel-juzgados">
                    <h2>Listado de juzgados</h2>
                    <p>Organismos judiciales registrados en el sistema.</p>
                </div>

                {cargando ? (
                    <p className="estado-listado-juzgados">
                        Cargando juzgados...
                    </p>
                ) : juzgados.length === 0 ? (
                    <p className="estado-listado-juzgados">
                        No hay juzgados registrados.
                    </p>
                ) : (
                    <ul className="lista-juzgados">
                        {juzgados.map(juzgado => (
                            <li
                                key={juzgado.Id}
                                className="tarjeta-juzgado"
                            >

                                <div className="numero-tarjeta-juzgado">
                                    JUZGADO N.º {juzgado.NroJuzgado}
                                </div>

                                <h3>{juzgado.NombreJuzgado}</h3>

                                <div className="datos-tarjeta-juzgado">
                                    <p>
                                        <strong>Juez de trámite:</strong>
                                        {' '}{juzgado.Jueztram || 'No informado'}
                                    </p>

                                    <p>
                                        <strong>Secretario:</strong>
                                        {' '}{juzgado.Secretario || 'No informado'}
                                    </p>

                                    <p>
                                        <strong>Teléfono:</strong>
                                        {' '}{juzgado.Telefono || 'No informado'}
                                    </p>
                                </div>

                                <div className="acciones-tarjeta-juzgado">
                                    <button
                                        type="button"
                                        className="boton-modificar-juzgado"
                                        onClick={() => iniciarEdicion(juzgado)}
                                    >
                                        Modificar
                                    </button>

                                    <button
                                        type="button"
                                        className="boton-eliminar-juzgado"
                                        onClick={() => manejarEliminacion(juzgado.Id)}
                                    >
                                        Eliminar
                                    </button>
                                </div>

                            </li>
                        ))}
                    </ul>
                )}

            </section>

        </main>
    );
}

export default VistaJuzgados;
