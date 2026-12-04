import { useState, useEffect } from "react";
import { obtenerPeliculas } from "../servicios/api";
import TarjetaPelicula from "../componentes/TarjetaPelicula";
import FormularioPelicula from "../componentes/FormularioPelicula";

function PaginaPeliculas() {

    const [peliculas, setPeliculas] = useState([]);
    const [mostrarFormulario, setMostrarFormulario] = useState(false);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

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
                        <button type="button" className="filtro activo">Todos</button>
                        <button type="button" className="filtro">Ciencia ficción</button>
                        <button type="button" className="filtro">Acción</button>
                        <button type="button" className="filtro">Drama</button>
                        <button type="button" className="filtro">Comedia</button>
                    </div>

                    <div className="lista-peliculas">
                        {peliculas.map(pelicula => (
                            <TarjetaPelicula
                                key={pelicula._id}
                                pelicula={pelicula}
                            />
                        ))}
                    </div>
                </>
            )}

        </div>
    );
}

export default PaginaPeliculas;
