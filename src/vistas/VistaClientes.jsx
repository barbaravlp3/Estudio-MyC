
import { useEffect, useState } from 'react';
import './VistaClientes.css';

import {
    obtenerClientes,
    crearCliente,
    actualizarCliente,
    eliminarCliente
} from '../api/clientesApi';

function VistaClientes() {

    const [pestana, setPestana] = useState('fisicas');
    const [clientes, setClientes] = useState([]);
    const [mensaje, setMensaje] = useState('');
    const [cargando, setCargando] = useState(true);
    const [idEditando, setIdEditando] = useState(null);

    const formularioInicial = {
        TipoPersona: '1',
        TipoDni: '',
        ApellidoRsocial: '',
        Nombres: '',
        Domicilio: '',
        Telefono: '',
        Email: '',
        Localidad: '',
        Cpostal: '',
        Fnacimiento: ''
    };

    const [formulario, setFormulario] = useState(formularioInicial);

    // Formatear fecha como DD/MM/AAAA sin alterar el día
    const formatearFecha = (fecha) => {
        if (!fecha) return 'Sin fecha registrada';

        const fechaCorta = String(fecha).slice(0, 10);
        const partes = fechaCorta.split('-');

        if (partes.length !== 3) return 'Sin fecha registrada';

        const [anio, mes, dia] = partes;

        if (!anio || !mes || !dia) return 'Sin fecha registrada';

        return `${dia}/${mes}/${anio}`;
    };

    const cargarClientes = async () => {
        try {
            const datos = await obtenerClientes();
            setClientes(Array.isArray(datos) ? datos : []);

        } catch (error) {
            console.error(error);
            setMensaje('Error al cargar los clientes');

        } finally {
            setCargando(false);
        }
    };

    useEffect(() => {
        cargarClientes();
    }, []);

    const cambiarPestana = (tipo) => {
        setPestana(tipo);
        cancelarEdicion();
        setMensaje('');
    };

    const manejarCambio = (e) => {
        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    };

    const cancelarEdicion = () => {
        setIdEditando(null);

        setFormulario({
            ...formularioInicial,
            TipoPersona: pestana === 'fisicas' ? '1' : '2'
        });
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        setMensaje('');

        try {
            const datos = {
                ...formulario,
                TipoPersona: pestana === 'fisicas' ? '1' : '2',
                Nombres: pestana === 'fisicas' ? formulario.Nombres : ''
            };

            if (idEditando !== null) {
                await actualizarCliente(idEditando, datos);
                setMensaje('Cliente modificado correctamente');

            } else {
                await crearCliente(datos);
                setMensaje('Cliente registrado correctamente');
            }

            cancelarEdicion();
            await cargarClientes();

        } catch (error) {
            console.error(error);

            setMensaje(
                error.response?.data?.mensaje ||
                error.response?.data?.error ||
                'No se pudo guardar el cliente'
            );
        }
    };

    const iniciarEdicion = (cliente) => {
        setIdEditando(cliente.Id);

        setFormulario({
            TipoPersona: String(cliente.TipoPersona),
            TipoDni: cliente.TipoDni || '',
            ApellidoRsocial: cliente.ApellidoRsocial || '',
            Nombres: cliente.Nombres || '',
            Domicilio: cliente.Domicilio || '',
            Telefono: cliente.Telefono || '',
            Email: cliente.Email || '',
            Localidad: cliente.Localidad || '',
            Cpostal: cliente.Cpostal || '',
            Fnacimiento: cliente.Fnacimiento
                ? String(cliente.Fnacimiento).slice(0, 10)
                : ''
        });

        setMensaje('');

        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const manejarBaja = async (id) => {
        const confirmar = window.confirm(
            '¿Estás seguro de que deseas dar de baja a este cliente?'
        );

        if (!confirmar) return;

        try {
            await eliminarCliente(id);

            if (Number(idEditando) === Number(id)) {
                cancelarEdicion();
            }

            setMensaje('Cliente dado de baja correctamente');
            await cargarClientes();

        } catch (error) {
            console.error(error);

            setMensaje(
                error.response?.data?.mensaje ||
                error.response?.data?.error ||
                'No se pudo dar de baja al cliente'
            );
        }
    };

    const clientesFiltrados = clientes.filter(cliente =>
        Number(cliente.TipoPersona) === (pestana === 'fisicas' ? 1 : 2)
    );

    const mostrarNombre = (cliente) => {
        if (Number(cliente.TipoPersona) === 1) {
            return `${cliente.Nombres || ''} ${cliente.ApellidoRsocial || ''}`.trim();
        }

        return cliente.ApellidoRsocial || 'Razón social sin nombre';
    };

    const etiquetaFecha = pestana === 'fisicas'
        ? 'Fecha de nacimiento'
        : 'Fecha de constitución';

    return (
        <main className="contenedor-clientes">

            <h1>Gestión de Clientes</h1>

            <nav className="pestanas-clientes">

                <button
                    type="button"
                    className={pestana === 'fisicas' ? 'activo' : ''}
                    onClick={() => cambiarPestana('fisicas')}
                >
                    Personas físicas
                </button>

                <button
                    type="button"
                    className={pestana === 'juridicas' ? 'activo' : ''}
                    onClick={() => cambiarPestana('juridicas')}
                >
                    Personas jurídicas
                </button>

            </nav>

            <section>

                <h2>
                    {idEditando !== null
                        ? 'Modificar cliente'
                        : pestana === 'fisicas'
                            ? 'Registrar persona física'
                            : 'Registrar persona jurídica'}
                </h2>

                <form onSubmit={manejarEnvio}>

                    <label>DNI / Documento</label>

                    <input
                        type="text"
                        name="TipoDni"
                        value={formulario.TipoDni}
                        onChange={manejarCambio}
                        required
                    />

                    {pestana === 'fisicas' ? (
                        <>
                            <label>Nombre</label>

                            <input
                                type="text"
                                name="Nombres"
                                value={formulario.Nombres}
                                onChange={manejarCambio}
                                required
                            />

                            <label>Apellido</label>

                            <input
                                type="text"
                                name="ApellidoRsocial"
                                value={formulario.ApellidoRsocial}
                                onChange={manejarCambio}
                                required
                            />
                        </>
                    ) : (
                        <>
                            <label>Razón social</label>

                            <input
                                type="text"
                                name="ApellidoRsocial"
                                value={formulario.ApellidoRsocial}
                                onChange={manejarCambio}
                                required
                            />
                        </>
                    )}

                    <label>Domicilio</label>

                    <input
                        type="text"
                        name="Domicilio"
                        value={formulario.Domicilio}
                        onChange={manejarCambio}
                        required
                    />

                    <label>Teléfono</label>

                    <input
                        type="tel"
                        name="Telefono"
                        value={formulario.Telefono}
                        onChange={manejarCambio}
                        required
                    />

                    <label>Email</label>

                    <input
                        type="email"
                        name="Email"
                        value={formulario.Email}
                        onChange={manejarCambio}
                        required
                    />

                    <label>Localidad</label>

                    <input
                        type="text"
                        name="Localidad"
                        value={formulario.Localidad}
                        onChange={manejarCambio}
                        required
                    />

                    <label>Código postal</label>

                    <input
                        type="text"
                        name="Cpostal"
                        value={formulario.Cpostal}
                        onChange={manejarCambio}
                        required
                    />

                    <label>{etiquetaFecha}</label>

                    <input
                        type="date"
                        name="Fnacimiento"
                        value={formulario.Fnacimiento}
                        onChange={manejarCambio}
                        required
                    />

                    <button type="submit">
                        {idEditando !== null
                            ? 'Guardar cambios'
                            : `Registrar ${pestana === 'fisicas' ? 'persona física' : 'persona jurídica'}`}
                    </button>

                    {idEditando !== null && (
                        <button
                            type="button"
                            onClick={cancelarEdicion}
                        >
                            Cancelar
                        </button>
                    )}

                </form>

                {mensaje && <p>{mensaje}</p>}

            </section>

            <section>

                <h2>
                    Listado de {pestana === 'fisicas'
                        ? 'personas físicas'
                        : 'personas jurídicas'}
                </h2>

                {cargando ? (

                    <p>Cargando clientes...</p>

                ) : clientesFiltrados.length === 0 ? (

                    <p>No hay registros en esta sección.</p>

                ) : (

                    <ul className="lista-clientes">

                        {clientesFiltrados.map(cliente => (

                            <li key={cliente.Id}>

                                <strong>{mostrarNombre(cliente)}</strong>

                                <p>
                                    {pestana === 'fisicas' ? 'DNI: ' : 'Documento: '}
                                    {cliente.TipoDni}
                                </p>

                                <p>Teléfono: {cliente.Telefono}</p>
                                <p>Email: {cliente.Email}</p>
                                <p>Domicilio: {cliente.Domicilio}</p>
                                <p>Localidad: {cliente.Localidad}</p>
                                <p>Código postal: {cliente.Cpostal}</p>

                                <p>
                                    <strong>
                                        {etiquetaFecha}:
                                    </strong>{' '}
                                    {formatearFecha(cliente.Fnacimiento)}
                                </p>

                                <button
                                    type="button"
                                    onClick={() => iniciarEdicion(cliente)}
                                >
                                    Modificar
                                </button>

                                <button
                                    type="button"
                                    onClick={() => manejarBaja(cliente.Id)}
                                >
                                    Dar de baja
                                </button>

                            </li>

                        ))}

                    </ul>

                )}

            </section>

        </main>
    );
}

export default VistaClientes;


