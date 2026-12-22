import { useState, useEffect } from "react";
import { crearPelicula, actualizarPelicula } from "../servicios/api";

function FormularioPelicula({ alAgregar, peliculaEditar, alActualizar, alCancelar }) {

    const [titulo, setTitulo] = useState("");
    const [anio, setAnio] = useState("");
    const [genero, setGenero] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [imagen, setImagen] = useState(null);
    const [vistaPrevia, setVistaPrevia] = useState("");
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    const modoEdicion = Boolean(peliculaEditar);

    useEffect(() => {
        if (peliculaEditar) {
            setTitulo(peliculaEditar.title || "");
            setAnio(peliculaEditar.year || "");
            setGenero(peliculaEditar.genre || "");
            setDescripcion(peliculaEditar.description || "");
            setVistaPrevia(peliculaEditar.poster || "");
        } else {
            setTitulo("");
            setAnio("");
            setGenero("");
            setDescripcion("");
            setVistaPrevia("");
        }

        setImagen(null);
        setError("");
    }, [peliculaEditar]);

    function manejarImagen(e) {
        const archivo = e.target.files[0];

        if (archivo) {
            setImagen(archivo);
            setVistaPrevia(URL.createObjectURL(archivo));
        }
    }

    async function manejarEnvio(e) {
        e.preventDefault();
        setCargando(true);
        setError("");

        try {
            let poster = peliculaEditar?.poster || "";

            if (imagen) {
                const datosImagen = new FormData();
                datosImagen.append("file", imagen);
                datosImagen.append("upload_preset", "strea_posters");

                const respuestaImagen = await fetch(
                    "https://api.cloudinary.com/v1_1/zr5fm9po/image/upload",
                    {
                        method: "POST",
                        body: datosImagen
                    }
                );

                if (!respuestaImagen.ok) {
                    throw new Error("Error al subir la portada");
                }

                const imagenSubida = await respuestaImagen.json();
                poster = imagenSubida.secure_url;
            }

            const pelicula = {
                title: titulo,
                year: Number(anio),
                genre: genero,
                description: descripcion,
                watched: peliculaEditar ? peliculaEditar.watched : false,
                userId: peliculaEditar ? peliculaEditar.userId : "user_001",
                poster
            };

            if (modoEdicion) {
                const peliculaActualizada = await actualizarPelicula(
                    peliculaEditar._id,
                    pelicula
                );

                alActualizar(peliculaActualizada);
            } else {
                const nuevaPelicula = await crearPelicula(pelicula);
                alAgregar(nuevaPelicula);
            }

        } catch (error) {
            setError(error.message);
        } finally {
            setCargando(false);
        }
    }

    return (
        <form className="formulario-pelicula" onSubmit={manejarEnvio}>

            <div className="encabezado-formulario">
                <p>{modoEdicion ? "MODIFICAR COLECCIÓN" : "NUEVA ENTRADA"}</p>

                <h2>{modoEdicion ? "Editar película" : "Añadir película"}</h2>

                <span>
                    {modoEdicion
                        ? "Actualiza la información de tu película."
                        : "Introduce los datos básicos de la película para tu catálogo."
                    }
                </span>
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

            <div className="campo-formulario">
                <label>Descripción (opcional)</label>
                <textarea
                    placeholder="Escribe una descripción de la película..."
                    rows="5"
                    value={descripcion}
                    onChange={e => setDescripcion(e.target.value)}
                />
            </div>

            <div className="campo-formulario">
                <label>Portada de la película (opcional)</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={manejarImagen}
                />

                {vistaPrevia && (
                    <img
                        src={vistaPrevia}
                        alt="Vista previa de la portada"
                        style={{
                            width: "150px",
                            marginTop: "12px",
                            borderRadius: "8px"
                        }}
                    />
                )}
            </div>

            {error && <p>{error}</p>}

            <button type="submit" disabled={cargando}>
                {cargando
                    ? "Guardando..."
                    : modoEdicion
                        ? "Guardar cambios"
                        : "Guardar película"
                }
            </button>

            {modoEdicion && (
                <button
                    type="button"
                    className="boton-volver"
                    onClick={alCancelar}
                    disabled={cargando}
                >
                    Cancelar
                </button>
            )}

        </form>
    );
}

export default FormularioPelicula;
