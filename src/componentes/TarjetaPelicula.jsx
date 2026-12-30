import "../App.css";

function TarjetaPelicula({ pelicula, alSeleccionar }) {

    const estado = pelicula.status ||
        (pelicula.watched ? "vista" : "pendiente");

    const nombresEstados = {
        vista: "Vista",
        pendiente: "Pendiente",
        "por-ver": "Por ver"
    };

    function manejarTeclado(evento) {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            alSeleccionar(pelicula);
        }
    }

    return (
        <article
            className="tarjeta-pelicula"
            onClick={() => alSeleccionar(pelicula)}
            role="button"
            tabIndex={0}
            aria-label={`Ver detalles de ${pelicula.title || "película"}`}
            onKeyDown={manejarTeclado}
        >

            <div className="imagen-pelicula">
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

            <h3>{pelicula.title || "Sin título"}</h3>

            <div className="informacion-pelicula">
                <p>Año: {pelicula.year || "No especificado"}</p>
                <p>Género: {pelicula.genre || "No especificado"}</p>
            </div>

            <span className={`estado ${estado}`}>
                {nombresEstados[estado] || "Pendiente"}
            </span>

        </article>
    );
}

export default TarjetaPelicula;
