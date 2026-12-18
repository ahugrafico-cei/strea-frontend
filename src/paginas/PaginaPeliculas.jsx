import { useState, useEffect } from "react";
import { obtenerPeliculas } from "../servicios/api";
import TarjetaPelicula from "../componentes/TarjetaPelicula";
import FormularioPelicula from "../componentes/FormularioPelicula";

function PaginaPeliculas() {

    const [peliculas, setPeliculas] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos");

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

    if (cargando) {
        return <p>Cargando películas...</p>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (
        <div className="pagina-peliculas">

            {mostrarFormulario ? (
                <>
                    <button
                        className="boton-volver"
                        onClick={() => setMostrarFormulario(false)}
                    >
                        ← Volver al catálogo
                    </button>

                    <FormularioPelicula
                        alAgregar={pelicula => {
                            setPeliculas([...peliculas, pelicula]);
                            setMostrarFormulario(false);
                        }}
                    />
                </>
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
                                onClick={() => setMostrarFormulario(true)}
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
                                />
                            ))
                        ) : (
                            <p>No hay películas de este género.</p>
                        )}
                    </div>
                </>
            )}

        </div>
    );
}

export default PaginaPeliculas;
