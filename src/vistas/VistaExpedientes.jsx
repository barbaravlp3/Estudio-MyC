
import { useEffect, useState } from 'react';
import './VistaExpedientes.css';

import {
    obtenerExpedientes,
    obtenerDatosFormularioExpedientes,
    crearExpediente,
    actualizarExpediente,
    eliminarExpediente
} from '../api/expedientesApi';

import {
    obtenerClientesExpediente,
    guardarClientesExpediente
} from '../api/clienteExpedienteApi';

function VistaExpedientes() {

    const formularioInicial = {
        TipoExpediente: 'J',
        NroExpediente: '',
        Juzgado: '',
        Caratula: '',
        FechaInicio: '',
        TipoJuicio: '',
        Acargode: '',
        FechaFin: '',
        Estado: ''
    };

    const [formulario, setFormulario] = useState(formularioInicial);

    const [expedientes, setExpedientes] = useState([]);
    const [clientes, setClientes] = useState([]);
    const [juzgados, setJuzgados] = useState([]);

    const [clientesSeleccionados, setClientesSeleccionados] = useState([]);

    const [idEditando, setIdEditando] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [mensaje, setMensaje] = useState('');

    useEffect(() => {
        cargarDatos();
    }, []);

    // Convertir fechas al formato DD/MM/AAAA sin alterar el día
    const formatearFecha = (fecha) => {
        if (!fecha) return 'No registrada';

        const fechaCorta = String(fecha).slice(0, 10);
        const partes = fechaCorta.split('-');

        if (partes.length !== 3) return 'No registrada';

        const [anio, mes, dia] = partes;

        if (!anio || !mes || !dia) return 'No registrada';

        return `${dia}/${mes}/${anio}`;
    };

    // Cargar expedientes, datos del formulario y sus relaciones
    const cargarDatos = async () => {
        try {
            setCargando(true);

            const [datosExpedientes, datosFormulario] =
                await Promise.all([
                    obtenerExpedientes(),
                    obtenerDatosFormularioExpedientes()
                ]);

            const expedientesConClientes = await Promise.all(
                datosExpedientes.map(async (expediente) => {

                    const relaciones = await obtenerClientesExpediente(
                        expediente.Id
                    );

                    return {
                        ...expediente,
                        ClientesRelacionados: relaciones
                    };
                })
            );

            setExpedientes(expedientesConClientes);
            setClientes(datosFormulario.clientes || []);
            setJuzgados(datosFormulario.juzgados || []);

        } catch (error) {
            console.error(error);

            setMensaje(
                error.response?.data?.mensaje ||
                error.response?.data?.error ||
                'No se pudieron cargar los datos del servidor.'
            );

        } finally {
            setCargando(false);
        }
    };

    // Actualizar los campos del formulario
    const manejarCambio = (e) => {
        const { name, value } = e.target;

        setFormulario({
            ...formulario,
            [name]: value
        });
    };

    // Seleccionar o deseleccionar un cliente
    const manejarSeleccionCliente = (clienteId, seleccionado) => {

        if (seleccionado) {
            setClientesSeleccionados([
                ...clientesSeleccionados,
                {
                    idCliente: clienteId,
                    Demandante: 0
                }
            ]);

        } else {
            setClientesSeleccionados(
                clientesSeleccionados.filter(
                    cliente => Number(cliente.idCliente) !== Number(clienteId)
                )
            );
        }
    };

    // Indicar si un cliente es demandante
    const manejarDemandante = (clienteId, esDemandante) => {

        setClientesSeleccionados(
            clientesSeleccionados.map(cliente =>
                Number(cliente.idCliente) === Number(clienteId)
                    ? {
                        ...cliente,
                        Demandante: esDemandante ? 1 : 0
                    }
                    : cliente
            )
        );
    };

    // Limpiar el formulario
    const limpiarFormulario = () => {
        setFormulario(formularioInicial);
        setClientesSeleccionados([]);
        setIdEditando(null);
    };

    // Registrar o modificar expediente
    const manejarEnvio = async (e) => {
        e.preventDefault();
        setMensaje('');

        try {
            const datos = {
                ...formulario,
                Juzgado: formulario.Juzgado || null,
                FechaFin: formulario.FechaFin || null
            };

            let idExpediente;

            if (idEditando) {

                await actualizarExpediente(idEditando, datos);
                idExpediente = idEditando;

            } else {

                const respuesta = await crearExpediente(datos);
                idExpediente = respuesta.id;
            }

            await guardarClientesExpediente(
                idExpediente,
                clientesSeleccionados
            );

            setMensaje(
                idEditando
                    ? 'Expediente modificado correctamente.'
                    : 'Expediente registrado correctamente.'
            );

            limpiarFormulario();
            await cargarDatos();

        } catch (error) {
            console.error(error);

            setMensaje(
                error.response?.data?.mensaje ||
                error.response?.data?.error ||
                'No se pudo guardar el expediente. Revisá los datos.'
            );
        }
    };

    // Cargar expediente para modificar
    const manejarEdicion = async (expediente) => {

        try {
            setMensaje('');

            setFormulario({
                TipoExpediente: expediente.TipoExpediente || 'J',
                NroExpediente: expediente.NroExpediente || '',
                Juzgado: expediente.Juzgado || '',
                Caratula: expediente.Caratula || '',
                FechaInicio: expediente.FechaInicio?.slice(0, 10) || '',
                TipoJuicio: expediente.TipoJuicio || '',
                Acargode: expediente.Acargode || '',
                FechaFin: expediente.FechaFin?.slice(0, 10) || '',
                Estado: expediente.Estado || ''
            });

            const relaciones = await obtenerClientesExpediente(expediente.Id);

            setClientesSeleccionados(
                relaciones.map(cliente => ({
                    idCliente: Number(cliente.Id),
                    Demandante: Number(cliente.Demandante)
                }))
            );

            setIdEditando(expediente.Id);

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

        } catch (error) {
            console.error(error);
            setMensaje('No se pudieron cargar los datos del expediente.');
        }
    };

    // Dar de baja expediente
    const manejarBaja = async (id) => {

        const confirmar = window.confirm(
            '¿Estás seguro de que querés dar de baja este expediente?'
        );

        if (!confirmar) return;

        try {
            await eliminarExpediente(id);

            setMensaje('Expediente dado de baja correctamente.');

            if (Number(idEditando) === Number(id)) {
                limpiarFormulario();
            }

            await cargarDatos();

        } catch (error) {
            console.error(error);
            setMensaje('No se pudo dar de baja el expediente.');
        }
    };

    // Obtener el nombre del cliente
    const obtenerNombreCliente = (cliente) => {

        if (Number(cliente.TipoPersona) === 2) {
            return cliente.ApellidoRsocial;
        }

        return `${cliente.Nombres || ''} ${cliente.ApellidoRsocial || ''}`.trim();
    };

    return (
        <main className="contenedor-expedientes">

            <h1>Gestión de Expedientes</h1>

            {mensaje && (
                <p>{mensaje}</p>
            )}

            <section>

                <h2>
                    {idEditando
                        ? 'Modificar expediente'
                        : 'Registrar nuevo expediente'}
                </h2>

                <form onSubmit={manejarEnvio}>

                    <label>Tipo de expediente</label>

                    <select
                        name="TipoExpediente"
                        value={formulario.TipoExpediente}
                        onChange={manejarCambio}
                        required
                    >
                        <option value="J">Judicial</option>
                        <option value="E">Extrajudicial</option>
                    </select>

                    <label>Número de expediente</label>

                    <input
                        type="text"
                        name="NroExpediente"
                        value={formulario.NroExpediente}
                        onChange={manejarCambio}
                        required
                    />

                    <label>Juzgado</label>

                    <select
                        name="Juzgado"
                        value={formulario.Juzgado}
                        onChange={manejarCambio}
                    >
                        <option value="">Seleccionar juzgado</option>

                        {juzgados.map(juzgado => (
                            <option
                                key={juzgado.Id}
                                value={juzgado.NroJuzgado}
                            >
                                {juzgado.NroJuzgado} - {juzgado.NombreJuzgado}
                            </option>
                        ))}

                    </select>

                    <label>Carátula</label>

                    <input
                        type="text"
                        name="Caratula"
                        value={formulario.Caratula}
                        onChange={manejarCambio}
                        required
                    />

                    <label>Fecha de inicio</label>

                    <input
                        type="date"
                        name="FechaInicio"
                        value={formulario.FechaInicio}
                        onChange={manejarCambio}
                        required
                    />

                    <label>Tipo de juicio</label>

                    <input
                        type="text"
                        name="TipoJuicio"
                        value={formulario.TipoJuicio}
                        onChange={manejarCambio}
                    />

                    <label>A cargo de</label>

                    <input
                        type="text"
                        name="Acargode"
                        value={formulario.Acargode}
                        onChange={manejarCambio}
                    />

                    <label>Fecha de finalización</label>

                    <input
                        type="date"
                        name="FechaFin"
                        value={formulario.FechaFin}
                        onChange={manejarCambio}
                    />

                    <label>Estado</label>

                    <input
                        type="text"
                        name="Estado"
                        value={formulario.Estado}
                        onChange={manejarCambio}
                        required
                    />

                    <h3>Clientes relacionados</h3>

                    {clientes.length === 0 ? (

                        <p>No hay clientes registrados.</p>

                    ) : (

                        <div>

                            {clientes.map(cliente => {

                                const seleccionado =
                                    clientesSeleccionados.find(
                                        item =>
                                            Number(item.idCliente) === Number(cliente.Id)
                                    );

                                return (
                                    <div key={cliente.Id}>

                                        <label>
                                            <input
                                                type="checkbox"
                                                checked={!!seleccionado}
                                                onChange={(e) =>
                                                    manejarSeleccionCliente(
                                                        cliente.Id,
                                                        e.target.checked
                                                    )
                                                }
                                            />

                                            {obtenerNombreCliente(cliente)}
                                        </label>

                                        {seleccionado && (

                                            <label>
                                                <input
                                                    type="checkbox"
                                                    checked={Number(seleccionado.Demandante) === 1}
                                                    onChange={(e) =>
                                                        manejarDemandante(
                                                            cliente.Id,
                                                            e.target.checked
                                                        )
                                                    }
                                                />

                                                Es demandante
                                            </label>

                                        )}

                                    </div>
                                );
                            })}

                        </div>
                    )}

                    <button type="submit">
                        {idEditando
                            ? 'Guardar cambios'
                            : 'Registrar expediente'}
                    </button>

                    {idEditando && (

                        <button
                            type="button"
                            onClick={limpiarFormulario}
                        >
                            Cancelar
                        </button>

                    )}

                </form>

            </section>

            <section>

                <h2>Listado de expedientes</h2>

                {cargando ? (

                    <p>Cargando expedientes...</p>

                ) : expedientes.length === 0 ? (

                    <p>No hay expedientes registrados.</p>

                ) : (

                    <ul className="lista-expedientes">

                        {expedientes.map(expediente => (

                            <li key={expediente.Id}>

                                <h3>{expediente.Caratula}</h3>

                                <p>
                                    <strong>Número:</strong>{' '}
                                    {expediente.NroExpediente || 'No asignado'}
                                </p>

                                <p>
                                    <strong>Tipo:</strong>{' '}
                                    {expediente.TipoExpediente === 'J'
                                        ? 'Judicial'
                                        : 'Extrajudicial'}
                                </p>

                                <p>
                                    <strong>Fecha de inicio:</strong>{' '}
                                    {formatearFecha(expediente.FechaInicio)}
                                </p>

                                <p>
                                    <strong>Fecha de finalización:</strong>{' '}
                                    {formatearFecha(expediente.FechaFin)}
                                </p>

                                <p>
                                    <strong>Estado:</strong>{' '}
                                    {expediente.Estado}
                                </p>

                                <p>
                                    <strong>Juzgado:</strong>{' '}
                                    {expediente.NombreJuzgado
                                        ? `${expediente.Juzgado} - ${expediente.NombreJuzgado}`
                                        : expediente.Juzgado || 'No asignado'}
                                </p>

                                <h4>Clientes relacionados</h4>

                                {expediente.ClientesRelacionados?.length > 0 ? (

                                    <ul>

                                        {expediente.ClientesRelacionados.map(cliente => (

                                            <li key={cliente.Id}>

                                                <strong>
                                                    {obtenerNombreCliente(cliente)}
                                                </strong>

                                                {' — '}

                                                {Number(cliente.Demandante) === 1
                                                    ? 'Demandante'
                                                    : 'No demandante'}

                                            </li>

                                        ))}

                                    </ul>

                                ) : (

                                    <p>No hay clientes relacionados.</p>

                                )}

                                <button
                                    type="button"
                                    onClick={() => manejarEdicion(expediente)}
                                >
                                    Modificar
                                </button>

                                <button
                                    type="button"
                                    onClick={() => manejarBaja(expediente.Id)}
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

export default VistaExpedientes;
