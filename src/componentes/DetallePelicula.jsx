import "../App.css";

function DetallePelicula({ pelicula, alVolver, alEditar, alEliminar }) {

    if (!pelicula) {
        return null;
    }

    return (
        <div className="pagina-detalle">

            <header className="cabecera">
                <div className="espacio-logo">Strea</div>
                <span>Películas</span>
            </header>

            <button
                className="boton-volver"
                onClick={alVolver}
            >
                ← Volver al catálogo
            </button>

            <section className="detalle-pelicula">

                <div className="detalle-poster">
                    {pelicula.poster ? (
                        <img
                            src={pelicula.poster}
                            alt={`Portada de ${pelicula.title}`}
                        />
                    ) : (
                        <span>Sin portada</span>
                    )}
                </div>

                <div className="detalle-informacion">

                    <span className="detalle-estado">
                        {pelicula.watched ? "Vista" : "Pendiente"}
                    </span>

                    <h1>{pelicula.title}</h1>

                    <div className="detalle-metadatos">
                        <span>{pelicula.year}</span>
                        <span>{pelicula.genre}</span>
                    </div>

                    <div className="detalle-acciones">

                        <button
                            className="boton-editar"
                            onClick={alEditar}
                        >
                            ✎ Editar
                        </button>

                        <button
                            className="boton-eliminar"
                            onClick={() => {
                                if (window.confirm("¿Seguro que deseas eliminar esta película?")) {
                                    alEliminar(pelicula._id);
                                }
                            }}
                        >
                            Eliminar
                        </button>

                    </div>

                </div>

                <div className="detalle-descripcion">
                    <h2>Sinopsis</h2>

                    <p>
                        {pelicula.description || "No hay una descripción disponible para esta película."}
                    </p>
                </div>

            </section>

        </div>
    );
}

export default DetallePelicula;
