
import "../App.css";

function TarjetaPelicula({ pelicula, alSeleccionar }) {
    return (
        <article
            className="tarjeta-pelicula"
            onClick={() => alSeleccionar(pelicula)}
            role="button"
            tabIndex={0}
            onKeyDown={e => {
                if (e.key === "Enter" || e.key === " ") {
                    alSeleccionar(pelicula);
                }
            }}
        >

            <div className="imagen-pelicula">
                {pelicula.poster ? (
                    <img
                        src={pelicula.poster}
                        alt={`Portada de ${pelicula.title}`}
                    />
                ) : (
                    <span>Sin portada</span>
                )}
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
