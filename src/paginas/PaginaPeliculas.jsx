import { useState, useEffect } from "react";

import {
    obtenerPeliculas,
    eliminarPelicula
} from "../servicios/api";

import TarjetaPelicula from "../componentes/TarjetaPelicula";
import FormularioPelicula from "../componentes/FormularioPelicula";
import DetallePelicula from "../componentes/DetallePelicula";

function PaginaPeliculas() {

    const [peliculas, setPeliculas] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos");
    const [peliculaSeleccionada, setPeliculaSeleccionada] = useState(null);
    const [modoEdicion, setModoEdicion] = useState(false);

    useEffect(() => {

        obtenerPeliculas()
            .then(datos => {
                setPeliculas(datos);
            })
            .catch(error => {
                setError(error.message);
            })
            .finally(() => {
                setCargando(false);
            });

    }, []);

    const peliculasFiltradas = peliculas.filter(pelicula => {

        if (generoSeleccionado === "Todos") {
            return true;
        }

        const genero = pelicula.genero || pelicula.genre || "";

        return genero.toLowerCase() === generoSeleccionado.toLowerCase();
    });

    function volverAlCatalogo() {
        setPeliculaSeleccionada(null);
        setMostrarFormulario(false);
        setModoEdicion(false);
    }

    function abrirEdicion() {
        setModoEdicion(true);
        setMostrarFormulario(true);
    }

    async function manejarEliminacion(id) {
        try {
            await eliminarPelicula(id);

            setPeliculas(peliculasActuales =>
                peliculasActuales.filter(pelicula => pelicula._id !== id)
            );

            setPeliculaSeleccionada(null);
            setError("");

        } catch (error) {
            setError(error.message);
        }
    }

    if (cargando) {
        return <p>Cargando películas...</p>;
    }

    if (error && peliculas.length === 0) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className="pagina-peliculas">

            {mostrarFormulario ? (

                <>
                    <button
                        className="boton-volver"
                        onClick={() => {
                            setMostrarFormulario(false);
                            setModoEdicion(false);
                        }}
                    >
                        ← Volver
                    </button>

                    <FormularioPelicula
                        peliculaEditar={modoEdicion ? peliculaSeleccionada : null}

                        alAgregar={pelicula => {
                            setPeliculas(peliculasActuales => [
                                ...peliculasActuales,
                                pelicula
                            ]);

                            setMostrarFormulario(false);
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
                        }}

                        alCancelar={() => {
                            setMostrarFormulario(false);
                            setModoEdicion(false);
                        }}
                    />
                </>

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
                        <div className="espacio-logo">Strea</div>
                        <span>Películas</span>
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
                            />

                            <button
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
                                onClick={() => setGeneroSeleccionado(genero)}
                            >
                                {genero}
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

                            <p>No hay películas de este género.</p>

                        )}

                    </div>
                </>

            )}

            {error && <p>{error}</p>}

        </div>
    );
}

export default PaginaPeliculas;
