import "../App.css";
import logoStrea from "../assets/Strea-01.svg";

function DetallePelicula({
    pelicula,
    alVolver,
    alEditar,
    alEliminar
}) {
    if (!pelicula) {
        return null;
    }

    const estado = pelicula.status ||
        (pelicula.watched ? "vista" : "pendiente");

    const nombresEstados = {
        vista: "Vista",
        pendiente: "Pendiente",
        "por-ver": "Por ver"
    };

    // Confirmar antes de eliminar una película.
    function manejarEliminacion() {
        const confirmar = window.confirm(
            "¿Seguro que deseas eliminar esta película?"
        );

        if (confirmar) {
            alEliminar(pelicula._id);
        }
    }

    return (
        <div className="pagina-detalle">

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
            </header>

            <button
                type="button"
                className="boton-volver"
                onClick={alVolver}
            >
                ← Volver al catálogo
            </button>

            <section
                className="detalle-pelicula"
                aria-labelledby="titulo-detalle"
            >

                <div className="detalle-poster">
                    {pelicula.poster ? (
                        <img
                            src={pelicula.poster}
                            alt={`Portada de ${pelicula.title || "película"}`}
                            loading="lazy"
                        />
                    ) : (
                        <span>Sin portada</span>
                    )}
                </div>

                <div className="detalle-informacion">

                    <span className={`detalle-estado ${estado}`}>
                        {nombresEstados[estado] || "Pendiente"}
                    </span>

                    <h1 id="titulo-detalle">
                        {pelicula.title || "Sin título"}
                    </h1>

                    <div className="detalle-metadatos">
                        <span>
                            {pelicula.year || "Año no especificado"}
                        </span>

                        <span>
                            {pelicula.genre || "Género no especificado"}
                        </span>
                    </div>

                    <div className="detalle-acciones">

                        <button
                            type="button"
                            className="boton-editar"
                            onClick={alEditar}
                            aria-label={`Editar ${pelicula.title || "película"}`}
                        >
                            ✎ Editar
                        </button>

                        <button
                            type="button"
                            className="boton-eliminar"
                            onClick={manejarEliminacion}
                            aria-label={`Eliminar ${pelicula.title || "película"}`}
                        >
                            Eliminar
                        </button>

                    </div>

                </div>

                <div className="detalle-descripcion">
                    <h2>Sinopsis</h2>

                    <p>
                        {pelicula.description ||
                            "No hay una descripción disponible para esta película."}
                    </p>
                </div>

            </section>

        </div>
    );
}

export default DetallePelicula;
