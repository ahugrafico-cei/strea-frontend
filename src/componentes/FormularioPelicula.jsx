import { useState } from "react";
import { crearPelicula } from "../servicios/api";

function FormularioPelicula({ alAgregar }) {

    const [titulo, setTitulo] = useState("");
    const [anio, setAnio] = useState("");
    const [genero, setGenero] = useState("");

    async function manejarEnvio(e) {
        e.preventDefault();

        const pelicula = {
            title: titulo,
            year: Number(anio),
            genre: genero,
            watched: false,
            userId: "user_001"
        };

        try {
            const nuevaPelicula = await crearPelicula(pelicula);
            alAgregar(nuevaPelicula);
            setTitulo("");
            setAnio("");
            setGenero("");
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <form className="formulario-pelicula" onSubmit={manejarEnvio}>

            <div className="encabezado-formulario">
                <p>NUEVA ENTRADA</p>
                <h2>Añadir película</h2>
                <span>Introduce los datos básicos de la película para tu catálogo.</span>
            </div>

            <div className="campo-formulario">
                <label>Título</label>
                <input
                    type="text"
                    placeholder="Ej. Blade Runner 2049"
                    required
                    value={titulo}
                    onChange={e => setTitulo(e.target.value)}
                />
            </div>

            <div className="campo-formulario">
                <label>Año de estreno</label>
                <input
                    type="number"
                    placeholder="Ej. 2017"
                    required
                    value={anio}
                    onChange={e => setAnio(e.target.value)}
                />
            </div>

            <div className="campo-formulario">
                <label>Género</label>
                <input
                    type="text"
                    placeholder="Ej. Ciencia ficción"
                    required
                    value={genero}
                    onChange={e => setGenero(e.target.value)}
                />
            </div>

            <button type="submit">Guardar película</button>

        </form>
    );
}

export default FormularioPelicula;
