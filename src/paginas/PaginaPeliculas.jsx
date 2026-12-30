import { useState, useEffect } from "react";

import {
    obtenerPeliculas,
    eliminarPelicula
} from "../servicios/api";

import TarjetaPelicula from "../componentes/TarjetaPelicula";
import FormularioPelicula from "../componentes/FormularioPelicula";
import DetallePelicula from "../componentes/DetallePelicula";
import logoStrea from "../assets/Strea-01.svg";

function PaginaPeliculas({ alCerrarSesion }) {

    const [peliculas, setPeliculas] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos");
    const [estadoSeleccionado, setEstadoSeleccionado] = useState("Todos");
    const [busqueda, setBusqueda] = useState("");
    const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
    const [modoEdicion, setModoEdicion] = useState(false);

    // Obtener películas del usuario autenticado.
    useEffect(() => {
        let activo = true;

        async function cargarPeliculas() {
            try {
                const datos = await obtenerPeliculas();

                if (activo) {
                    setPeliculas(datos);
                    setError("");
                }

            } catch (error) {
                if (activo) {
                    setError(error.message);
                }

            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarPeliculas();

        return () => {
            activo = false;
        };
    }, []);

    // Normalizar texto para las búsquedas.
    function normalizarTexto(texto) {
        return String(texto || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase()
            .trim();
    }

    // Filtrar películas.
    const peliculasFiltradas = peliculas.filter(pelicula => {

        const genero = pelicula.genero || pelicula.genre || "";

        const titulo = pelicula.titulo ||
            pelicula.title ||
            pelicula.nombre ||
            "";

        const coincideGenero =
            generoSeleccionado === "Todos" ||
            normalizarTexto(genero) === normalizarTexto(generoSeleccionado);

        const estado = pelicula.status ||
            (pelicula.watched ? "vista" : "pendiente");

        const coincideEstado =
            estadoSeleccionado === "Todos" ||
            estado === estadoSeleccionado;

        const textoBusqueda = normalizarTexto(busqueda);

        const coincideBusqueda =
            textoBusqueda === "" ||
            normalizarTexto(titulo).includes(textoBusqueda) ||
            normalizarTexto(genero).includes(textoBusqueda);

        return coincideGenero && coincideEstado && coincideBusqueda;
    });

    // Volver al catálogo.
    function volverAlCatalogo() {
        setPeliculaSeleccionada(null);
        setMostrarFormulario(false);
        setModoEdicion(false);
        setError("");
    }

    // Abrir formulario de edición.
    function abrirEdicion() {
        setModoEdicion(true);
        setMostrarFormulario(true);
    }

    // Eliminar película.
    async function manejarEliminacion(id) {
        try {
            await eliminarPelicula(id);

            setPeliculas(peliculasActuales =>
                peliculasActuales.filter(
                    pelicula => pelicula._id !== id
                )
            );

            setPeliculaSeleccionada(null);
            setError("");

        } catch (error) {
            setError(error.message);
        }
    }

    // Estado de carga.
    if (cargando) {
        return <p role="status">Cargando películas...</p>;
    }

    // Error al cargar el catálogo.
    if (error && peliculas.length === 0) {
        return (
            <div className="pagina-peliculas">
                <p className="error-login" role="alert">
                    Error: {error}
                </p>
            </div>
        );
    }

    return (
        <div className="pagina-peliculas">

            {mostrarFormulario ? (

                <FormularioPelicula
                    peliculaEditar={modoEdicion ? peliculaSeleccionada : null}

                    alAgregar={pelicula => {
                        setPeliculas(peliculasActuales => [
                            ...peliculasActuales,
                            pelicula
                        ]);

                        setMostrarFormulario(false);
                        setError("");
                    }}

                    alActualizar={peliculaActualizada => {
                        setPeliculas(peliculasActuales =>
                            peliculasActuales.map(pelicula =>
                                pelicula._id === peliculaActualizada._id
                                    ? peliculaActualizada
                                    : pelicula
                            )
                        );

                        setPeliculaSeleccionada(peliculaActualizada);
                        setMostrarFormulario(false);
                        setModoEdicion(false);
                        setError("");
                    }}

                    alCancelar={() => {
                        setMostrarFormulario(false);
                        setModoEdicion(false);
                    }}
                />

            ) : peliculaSeleccionada ? (

                <DetallePelicula
                    pelicula={peliculaSeleccionada}
                    alVolver={volverAlCatalogo}
                    alEditar={abrirEdicion}
                    alEliminar={manejarEliminacion}
                />

            ) : (

                <>
                    <header className="cabecera">

                        <div className="espacio-logo">
                            <img
                                src={logoStrea}
                                alt="Strea"
                                style={{
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "contain"
                                }}
                            />
                        </div>

                        <span>Películas</span>

                        <button
                            type="button"
                            className="boton-cerrar-sesion"
                            onClick={alCerrarSesion}
                        >
                            Cerrar sesión
                        </button>

                    </header>

                    <section className="encabezado-catalogo">

                        <div>
                            <p>COLECCIÓN PERSONAL</p>
                            <h1>Mi catálogo</h1>
                        </div>

                        <div className="acciones-catalogo">

                            <input
                                type="text"
                                placeholder="Buscar por título o género..."
                                className="buscador"
                                aria-label="Buscar películas por título o género"
                                value={busqueda}
                                onChange={evento => setBusqueda(evento.target.value)}
                            />

                            <button
                                type="button"
                                className="boton-agregar"
                                onClick={() => {
                                    setModoEdicion(false);
                                    setMostrarFormulario(true);
                                }}
                            >
                                + Añadir película
                            </button>

                        </div>

                    </section>

                    <div className="filtros-genero">

                        {["Todos", "Ciencia ficción", "Acción", "Drama", "Comedia"].map(genero => (

                            <button
                                key={genero}
                                type="button"
                                className={`filtro ${generoSeleccionado === genero ? "activo" : ""}`}
                                aria-pressed={generoSeleccionado === genero}
                                onClick={() => setGeneroSeleccionado(genero)}
                            >
                                {genero}
                            </button>

                        ))}

                    </div>

                    <div className="filtros-genero filtros-estados">

                        {[
                            { valor: "Todos", nombre: "Todas" },
                            { valor: "vista", nombre: "Vista" },
                            { valor: "pendiente", nombre: "Pendiente" },
                            { valor: "por-ver", nombre: "Por ver" }
                        ].map(estado => (

                            <button
                                key={estado.valor}
                                type="button"
                                className={`filtro filtro-estado filtro-${estado.valor === "Todos" ? "todas" : estado.valor} ${estadoSeleccionado === estado.valor ? "activo" : ""}`}
                                aria-pressed={estadoSeleccionado === estado.valor}
                                onClick={() => setEstadoSeleccionado(estado.valor)}
                            >
                                {estado.nombre}
                            </button>

                        ))}

                    </div>

                    <div className="lista-peliculas">

                        {peliculasFiltradas.length > 0 ? (

                            peliculasFiltradas.map(pelicula => (

                                <TarjetaPelicula
                                    key={pelicula._id}
                                    pelicula={pelicula}
                                    alSeleccionar={setPeliculaSeleccionada}
                                />

                            ))

                        ) : (

                            <p>No hay películas que coincidan con estos filtros.</p>

                        )}

                    </div>
                </>

            )}

            {error && peliculas.length > 0 && (
                <p role="alert">{error}</p>
            )}

        </div>
    );
}

export default PaginaPeliculas;
