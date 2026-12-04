import "../App.css";

function TarjetaPelicula({ pelicula }) {
    return (
        <article className="tarjeta-pelicula">

            <div className="imagen-pelicula">
                {/* Espacio reservado para la portada */}
            </div>

            <h3>{pelicula.title}</h3>

            <div className="informacion-pelicula">
                <p>Año: {pelicula.year}</p>
                <p>Género: {pelicula.genre}</p>
            </div>

            <span className={pelicula.watched ? "estado vista" : "estado pendiente"}>
                {pelicula.watched ? "Vista" : "Pendiente"}
            </span>

        </article>
    );
}

export default TarjetaPelicula;